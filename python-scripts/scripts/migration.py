import pandas as pd
from supabase import create_client, Client
import os
from pathlib import Path
from dotenv import load_dotenv

# Load .env from root directory (2 levels up from this file)
script_dir = Path(__file__).parent  # scripts/
python_scripts_dir = script_dir.parent  # python-scripts/
root_dir = python_scripts_dir.parent  # better-contractor/
load_dotenv(root_dir / '.env')

# Supabase configuration
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

if not SUPABASE_URL or not SUPABASE_KEY:
    raise ValueError("SUPABASE_URL and SUPABASE_KEY must be set in .env file")

# Initialize Supabase client
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

# Configuration
PARQUET_FILE_PATH = root_dir / "dataset" / "dpwh_transparency_data_cleaned.parquet"
TABLE_NAME = "dpwh_projects"  # Change this to your actual table name
CHUNK_SIZE = 1000  # Insert 1000 rows at a time to prevent timeouts

def load_data_to_supabase():
    """Load parquet data into Supabase in chunks"""
    
    print("Reading parquet file...")
    df = pd.read_parquet(PARQUET_FILE_PATH)
    
    print(f"Total rows: {len(df)}")
    print(f"Columns: {df.columns.tolist()}")
    
    # Replace NaN values with None for proper JSON serialization
    df = df.replace({pd.NaT: None, pd.NA: None})
    df = df.where(pd.notnull(df), None)
    
    total_rows = len(df)
    total_chunks = (total_rows + CHUNK_SIZE - 1) // CHUNK_SIZE
    
    print(f"\nInserting data in {total_chunks} chunks of {CHUNK_SIZE} rows each...")
    
    success_count = 0
    error_count = 0
    
    for i in range(0, total_rows, CHUNK_SIZE):
        chunk = df.iloc[i:i + CHUNK_SIZE]
        chunk_num = (i // CHUNK_SIZE) + 1
        
        try:
            # Convert chunk to list of dictionaries
            records = chunk.to_dict('records')
            
            # Insert into Supabase
            response = supabase.table(TABLE_NAME).insert(records).execute()
            
            success_count += len(records)
            print(f"✓ Chunk {chunk_num}/{total_chunks} inserted successfully ({len(records)} rows) - Total: {success_count}/{total_rows}")
            
        except Exception as e:
            error_count += len(chunk)
            print(f"✗ Error inserting chunk {chunk_num}/{total_chunks}: {str(e)}")
            print(f"  Rows {i} to {i + len(chunk) - 1} failed")
    
    print(f"\n{'='*60}")
    print(f"Migration completed!")
    print(f"Success: {success_count} rows")
    print(f"Errors: {error_count} rows")
    print(f"{'='*60}")