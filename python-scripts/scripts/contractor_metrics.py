"""
METRICS FOR CONTRACTORS:

The Better Builder Score (BBS) is a composite index ranging from 0 to 100 designed to quantify the performance of infrastructure contractors. It weighs three core behaviors:

Execution Index (50%): Adherence to project timelines.

Financial Integrity (30%): Alignment of payments with physical progress.

Transparency (20%): Availability of real-time monitoring and reporting.
"""

import pandas as pd
from supabase import create_client, Client
import os
from pathlib import Path
from dotenv import load_dotenv
from datetime import datetime

# Load .env from root directory
script_dir = Path(__file__).parent
python_scripts_dir = script_dir.parent
root_dir = python_scripts_dir.parent
load_dotenv(root_dir / '.env')

# Supabase configuration
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

if not SUPABASE_URL or not SUPABASE_KEY:
    raise ValueError("SUPABASE_URL and SUPABASE_KEY must be set in .env file")

# Initialize Supabase client
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)


def calculate_execution_score(project):
    """
    Calculate the Execution Score for a single project (0-100).
    Uses Schedule Performance Ratio (SPR) = (progress / 100) / time_ratio
    
    Weight: 50% of final BBS
    """
    try:
        # Check for missing dates
        start_date_str = project.get('startDate')
        end_date_str = project.get('completionDate')
        
        if not start_date_str or not end_date_str:
            # Missing dates - use progress as-is for ongoing projects
            status = project.get('status', '')
            if status in ['Terminated', 'Rescinded']:
                return 0.0
            else:
                # For ongoing projects without dates, use progress directly
                return project.get('progress', 0)
        
        # Parse dates
        start_date = datetime.strptime(start_date_str, '%Y-%m-%d')
        end_date = datetime.strptime(end_date_str, '%Y-%m-%d')
        current_date = datetime.now()
        
        # Calculate time elapsed ratio (0.0 to 1.0)
        total_duration = (end_date - start_date).days
        elapsed_days = (current_date - start_date).days
        
        # Clamp time_ratio between 0 and 1
        time_ratio = max(0, min(1, elapsed_days / total_duration if total_duration > 0 else 0))
        
        # Calculate SPR (Schedule Performance Ratio)
        if time_ratio == 0:
            spr = 1.0
        else:
            progress_decimal = project['progress'] / 100.0
            spr = progress_decimal / time_ratio
        
        # Determine score
        status = project.get('status', '')
        if status in ['Terminated', 'Rescinded']:
            return 0.0
        elif spr >= 1.0:
            return 100.0
        else:
            return spr * 100.0
            
    except Exception as e:
        # Fallback: return progress as-is
        return project.get('progress', 0)


def calculate_transparency_score(project):
    """
    Calculate the Transparency Score for a single project (0-100).
    
    Components:
    - Data Completeness (60 pts): 8 critical fields must be filled
    - Activity Metric (40 pts): reportCount per month of duration
    
    Weight: 20% of final BBS
    """
    try:
        # Part 1: Data Completeness (60 pts)
        critical_fields = [
            'description', 'category', 'budget', 'startDate',
            'completionDate', 'sourceOfFunds', 'location_province', 'programName'
        ]
        
        filled_count = 0
        for field in critical_fields:
            value = project.get(field)
            if value is not None and str(value).strip() != '':
                filled_count += 1
        
        completeness_pts = (filled_count / 8.0) * 60
        
        # Part 2: Activity Metric (40 pts)
        start_date_str = project.get('startDate')
        end_date_str = project.get('completionDate')
        
        activity_pts = 0
        
        if start_date_str and end_date_str:
            start_date = datetime.strptime(start_date_str, '%Y-%m-%d')
            end_date = datetime.strptime(end_date_str, '%Y-%m-%d')
            total_duration = (end_date - start_date).days
            duration_months = max(1, total_duration / 30)
            
            report_count = project.get('reportCount', 0) or 0
            report_ratio = report_count / duration_months
            activity_pts = min(report_ratio, 1.0) * 40
        elif start_date_str:
            # Only start date available - use time since start
            start_date = datetime.strptime(start_date_str, '%Y-%m-%d')
            current_date = datetime.now()
            total_duration = (current_date - start_date).days
            duration_months = max(1, total_duration / 30)
            
            report_count = project.get('reportCount', 0) or 0
            report_ratio = report_count / duration_months
            activity_pts = min(report_ratio, 1.0) * 40
        
        return completeness_pts + activity_pts
        
    except Exception as e:
        # Fallback: return only completeness score
        critical_fields = [
            'description', 'category', 'budget', 'startDate',
            'completionDate', 'sourceOfFunds', 'location_province', 'programName'
        ]
        filled_count = sum(1 for field in critical_fields 
                          if project.get(field) is not None and str(project.get(field)).strip() != '')
        return (filled_count / 8.0) * 60


def generate_contractor_rankings(all_projects):
    """
    Generate contractor rankings based on all projects.
    
    Process:
    1. Calculate per-project scores (Execution, Transparency)
    2. Aggregate contractor-level data (Budget Reliability)
    3. Compute weighted BBS for each contractor
    4. Sort and rank contractors
    
    Returns: List of contractor ranking dictionaries
    """
    contractor_map = {}
    
    # --- PHASE 1: AGGREGATE DATA ---
    print(f"Processing {len(all_projects)} projects...")
    
    for project in all_projects:
        contractor_name = project.get('contractor')
        if not contractor_name:
            continue
        
        # Initialize contractor entry if not exists
        if contractor_name not in contractor_map:
            contractor_map[contractor_name] = {
                'execution_scores': [],
                'transparency_scores': [],
                'total_budget': 0.0,
                'risk_budget': 0.0,
                'project_count': 0
            }
        
        # Calculate Execution Score
        exec_score = calculate_execution_score(project)
        contractor_map[contractor_name]['execution_scores'].append(exec_score)
        
        # Calculate Transparency Score
        trans_score = calculate_transparency_score(project)
        contractor_map[contractor_name]['transparency_scores'].append(trans_score)
        
        # Accumulate Budget Data for Reliability Score
        project_budget = project.get('budget', 0) or 0
        contractor_map[contractor_name]['total_budget'] += project_budget
        
        # Check if project is "At Risk" (Delayed or Terminated)
        try:
            start_date_str = project.get('startDate')
            end_date_str = project.get('completionDate')
            
            is_delayed = False
            
            if start_date_str and end_date_str:
                start_date = datetime.strptime(start_date_str, '%Y-%m-%d')
                end_date = datetime.strptime(end_date_str, '%Y-%m-%d')
                current_date = datetime.now()
                
                total_duration = (end_date - start_date).days
                elapsed_days = (current_date - start_date).days
                time_ratio = max(0, min(1, elapsed_days / total_duration if total_duration > 0 else 0))
                
                expected_progress = time_ratio * 100
                is_delayed = project['progress'] < (expected_progress - 10)  # 10% buffer
            
            status = project.get('status', '')
            if status == 'Terminated' or is_delayed:
                contractor_map[contractor_name]['risk_budget'] += project_budget
                
        except Exception as e:
            # If error checking risk, assume not at risk
            pass
        
        contractor_map[contractor_name]['project_count'] += 1
    
    # --- PHASE 2: FINAL CALCULATION ---
    print(f"Calculating final scores for {len(contractor_map)} contractors...")
    
    final_rankings = []
    
    for contractor_name, data in contractor_map.items():
        # 1. Average Execution (50% Weight)
        avg_exec = sum(data['execution_scores']) / len(data['execution_scores']) if data['execution_scores'] else 0
        
        # 2. Average Transparency (20% Weight)
        avg_trans = sum(data['transparency_scores']) / len(data['transparency_scores']) if data['transparency_scores'] else 0
        
        # 3. Budget Reliability (30% Weight)
        if data['total_budget'] > 0:
            risk_ratio = data['risk_budget'] / data['total_budget']
            reliability_score = (1.0 - risk_ratio) * 100
        else:
            reliability_score = 100.0  # No budget = No risk
        
        # 4. Final Weighted Average (BBS)
        final_bbs = (0.50 * avg_exec) + (0.30 * reliability_score) + (0.20 * avg_trans)
        
        # 5. Create Output Object
        contractor_result = {
            'contractor': contractor_name,
            'execution_index': round(avg_exec, 2),
            'financial_integrity': round(reliability_score, 2),
            'transparency': round(avg_trans, 2),
            'bbs': round(final_bbs, 2),
            'stats': {
                'projects_tracked': data['project_count'],
                'total_portfolio_value': round(data['total_budget'], 2)
            }
        }
        
        final_rankings.append(contractor_result)
    
    # --- PHASE 3: SORT BY BBS (Descending) ---
    final_rankings.sort(key=lambda x: x['bbs'], reverse=True)
    
    # Add ranking number
    for idx, contractor in enumerate(final_rankings, start=1):
        contractor['ranking'] = idx
    
    return final_rankings


def create_contractor_rankings_table():
    """
    Create the contractor_rankings table in Supabase if it doesn't exist.
    """
    print("Creating contractor_rankings table...")
    
    # SQL to create table
    create_table_sql = """
    CREATE TABLE IF NOT EXISTS contractor_rankings (
        id SERIAL PRIMARY KEY,
        contractor TEXT NOT NULL,
        execution_index NUMERIC,
        financial_integrity NUMERIC,
        transparency NUMERIC,
        bbs NUMERIC,
        ranking INTEGER,
        stats JSONB,
        created_at TIMESTAMP DEFAULT NOW()
    );
    
    CREATE INDEX IF NOT EXISTS idx_contractor_rankings_bbs ON contractor_rankings(bbs DESC);
    CREATE INDEX IF NOT EXISTS idx_contractor_rankings_ranking ON contractor_rankings(ranking);
    """
    
    try:
        # Execute via RPC or direct SQL (depends on Supabase setup)
        # Note: Supabase Python client doesn't directly support DDL
        # You may need to run this in Supabase SQL Editor first
        print("Please run the following SQL in your Supabase SQL Editor:")
        print(create_table_sql)
        print("\nOr the table should already exist if you've created it manually.")
    except Exception as e:
        print(f"Error creating table: {e}")


def save_rankings_to_supabase(rankings):
    """
    Save contractor rankings to Supabase.
    Clears existing data and inserts new rankings.
    """
    print(f"Saving {len(rankings)} contractor rankings to Supabase...")
    
    try:
        # Clear existing rankings
        supabase.table('contractor_rankings').delete().neq('id', 0).execute()
        print("Cleared existing rankings.")
        
        # Prepare data for insertion
        insert_data = []
        for ranking in rankings:
            insert_data.append({
                'contractor': ranking['contractor'],
                'execution_index': ranking['execution_index'],
                'financial_integrity': ranking['financial_integrity'],
                'transparency': ranking['transparency'],
                'bbs': ranking['bbs'],
                'ranking': ranking['ranking'],
                'stats': ranking['stats']
            })
        
        # Insert in chunks
        chunk_size = 100
        for i in range(0, len(insert_data), chunk_size):
            chunk = insert_data[i:i+chunk_size]
            supabase.table('contractor_rankings').insert(chunk).execute()
            print(f"Inserted {min(i+chunk_size, len(insert_data))}/{len(insert_data)} rankings")
        
        print("✓ Successfully saved all rankings to Supabase!")
        
    except Exception as e:
        print(f"Error saving rankings: {e}")
        raise


def fetch_all_projects():
    """
    Fetch all projects from Supabase using pagination.
    Supabase has a default limit of 1000 rows, so we need to paginate.
    """
    print("Fetching all projects from dpwh_projects...")
    
    # First, get the total count
    count_response = supabase.table('dpwh_projects').select('*', count='exact').limit(1).execute()
    total_count = count_response.count
    print(f"Total projects in database: {total_count:,}")
    
    all_projects = []
    batch_size = 1000
    
    for offset in range(0, total_count, batch_size):
        try:
            response = supabase.table('dpwh_projects').select('*').range(offset, offset + batch_size - 1).execute()
            all_projects.extend(response.data)
            print(f"  Fetched {len(all_projects):,} / {total_count:,} projects...", end='\r')
        except Exception as e:
            print(f"\n  Error fetching batch at offset {offset}: {e}")
            break
    
    print(f"\n✓ Successfully fetched {len(all_projects):,} projects\n")
    return all_projects


def main():
    """
    Main function to generate and save contractor rankings.
    """
    print("=== Better Contractor Ranking System ===\n")
    
    # Step 1: Fetch all projects from Supabase
    try:
        all_projects = fetch_all_projects()
        if not all_projects:
            print("No projects found!")
            return
    except Exception as e:
        print(f"Error fetching projects: {e}")
        return
    
    # Step 2: Generate rankings
    rankings = generate_contractor_rankings(all_projects)
    
    # Step 3: Display top 10
    print("\n=== TOP 10 CONTRACTORS ===")
    for contractor in rankings[:10]:
        print(f"{contractor['ranking']}. {contractor['contractor']}")
        print(f"   BBS: {contractor['bbs']} | Exec: {contractor['execution_index']} | "
              f"Reliability: {contractor['financial_integrity']} | Trans: {contractor['transparency']}")
        print(f"   Projects: {contractor['stats']['projects_tracked']} | "
              f"Portfolio: ₱{contractor['stats']['total_portfolio_value']:,.2f}\n")
    
    # Step 4: Save to Supabase
    save_rankings_to_supabase(rankings)
    
    print(f"\n✓ Complete! {len(rankings)} contractors ranked and saved.")


if __name__ == "__main__":
    main()


