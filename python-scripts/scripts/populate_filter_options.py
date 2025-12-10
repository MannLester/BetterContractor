import os
from pathlib import Path
from dotenv import load_dotenv
from supabase import create_client, Client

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

def fetch_all_unique_values(column_name: str):
    """Fetch all unique non-null values for a specific column with pagination"""
    print(f"\n📊 Fetching unique values for '{column_name}'...")
    
    unique_values = set()
    batch_size = 1000
    start = 0
    
    while True:
        response = supabase.table("dpwh_projects") \
            .select(column_name) \
            .range(start, start + batch_size - 1) \
            .execute()
        
        if not response.data:
            break
        
        # Add values to set, filtering out None and empty strings
        for item in response.data:
            value = item.get(column_name)
            if value and isinstance(value, str) and value.strip():
                unique_values.add(value.strip())
        
        print(f"  ✓ Processed {start + len(response.data)} records...")
        
        if len(response.data) < batch_size:
            break
        
        start += batch_size
    
    sorted_values = sorted(unique_values)
    print(f"  ✅ Found {len(sorted_values)} unique values for '{column_name}'")
    return sorted_values

def populate_filter_options():
    """Populate the filter_options table with unique values"""
    print("\n🚀 Starting filter options population...\n")
    
    # Define columns to process
    filters = {
        'category': 'category',
        'status': 'status',
        'location_region': 'location_region'
    }
    
    # Clear existing filter options
    print("🗑️  Clearing existing filter options...")
    supabase.table("filter_options").delete().neq("id", 0).execute()
    print("  ✓ Cleared existing data\n")
    
    total_inserted = 0
    
    for filter_group, column_name in filters.items():
        # Fetch unique values
        unique_values = fetch_all_unique_values(column_name)
        
        if not unique_values:
            print(f"  ⚠️  No values found for '{filter_group}', skipping...")
            continue
        
        # Prepare data for insertion
        filter_data = [
            {
                "value": value,
                "filter_group": filter_group
            }
            for value in unique_values
        ]
        
        # Insert in batches of 100 to avoid timeout
        print(f"\n📝 Inserting {len(filter_data)} values for '{filter_group}'...")
        batch_size = 100
        
        for i in range(0, len(filter_data), batch_size):
            batch = filter_data[i:i + batch_size]
            try:
                supabase.table("filter_options").insert(batch).execute()
                print(f"  ✓ Inserted batch {i // batch_size + 1} ({len(batch)} items)")
                total_inserted += len(batch)
            except Exception as e:
                print(f"  ❌ Error inserting batch: {e}")
    
    print(f"\n✅ Successfully populated filter_options table!")
    print(f"📊 Total records inserted: {total_inserted}\n")
    
    # Display summary
    print("📋 Summary by filter group:")
    for filter_group in filters.keys():
        response = supabase.table("filter_options") \
            .select("*", count="exact") \
            .eq("filter_group", filter_group) \
            .execute()
        count = len(response.data) if response.data else 0
        print(f"  • {filter_group}: {count} options")

if __name__ == "__main__":
    try:
        populate_filter_options()
    except Exception as e:
        print(f"\n❌ Error: {e}")
        raise
