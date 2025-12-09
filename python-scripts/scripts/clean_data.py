import pandas as pd
import numpy as np
from pathlib import Path
import json

def clean_dataset():
    """Clean and preprocess the DPWH dataset"""
    
    # Paths
    script_dir = Path(__file__).parent
    python_scripts_dir = script_dir.parent
    root_dir = python_scripts_dir.parent
    
    input_file = root_dir / "dataset" / "dpwh_transparency_data.parquet"
    output_file = root_dir / "dataset" / "dpwh_transparency_data_cleaned.parquet"
    
    print("Reading parquet file...")
    df = pd.read_parquet(input_file)
    
    print(f"Original - Rows: {len(df)}, Columns: {len(df.columns)}")
    print(f"\nColumns: {df.columns.tolist()}")
    
    # Show data types and null counts
    print("\n" + "="*60)
    print("DATA QUALITY REPORT")
    print("="*60)
    print("\nNull/NaN counts per column:")
    null_counts = df.isnull().sum()
    for col, count in null_counts.items():
        if count > 0:
            percentage = (count / len(df)) * 100
            print(f"  {col}: {count} ({percentage:.2f}%)")
    
    # Clean the data
    print("\n" + "="*60)
    print("CLEANING DATA...")
    print("="*60)
    
    # 1. Remove duplicate contractIds (keep first occurrence)
    print("\n1. Checking and removing duplicate contractIds...")
    duplicate_count = df.duplicated(subset=['contractId']).sum()
    if duplicate_count > 0:
        print(f"   Found {duplicate_count} duplicate contractIds, keeping first occurrence")
        df = df.drop_duplicates(subset=['contractId'], keep='first')
        print(f"   Removed {duplicate_count} duplicates. New row count: {len(df)}")
    else:
        print("   No duplicates found")
    
    # 2. Replace ONLY infinity values and NaN with None (for JSON compliance)
    print("\n2. Replacing infinity and NaN values with None...")
    df = df.replace([np.inf, -np.inf], None)
    
    # 3. Convert numpy NaN to None for JSON serialization
    print("\n3. Converting NaN to None for JSON compliance...")
    # Use a more careful approach - only convert actual NaN values
    for col in df.columns:
        if df[col].dtype in ['float64', 'float32', 'int64', 'int32']:
            # Replace NaN with None, but keep all valid numbers
            mask = pd.isna(df[col])
            if mask.any():
                df.loc[mask, col] = None
    
    # 4. Handle boolean column
    print("\n4. Handling boolean column...")
    if 'isLive' in df.columns:
        df['isLive'] = df['isLive'].fillna(False)
        print(f"   Set 'isLive' NaN values to False")
    
    # 5. Convert to native Python types for JSON (but preserve values!)
    print("\n5. Converting to native Python types...")
    records = []
    for idx, row in df.iterrows():
        record = {}
        for col in df.columns:
            val = row[col]
            # Only convert type, DON'T change the value
            if pd.isna(val) or val is None:
                record[col] = None
            elif isinstance(val, (np.integer, np.int64, np.int32)):
                record[col] = int(val)
            elif isinstance(val, (np.floating, np.float64, np.float32)):
                if np.isfinite(val):
                    record[col] = float(val)
                else:
                    record[col] = None
            elif isinstance(val, (bool, np.bool_)):
                record[col] = bool(val)
            else:
                record[col] = str(val) if val != '' else None
        records.append(record)
        
        if (idx + 1) % 10000 == 0:
            print(f"   Processed {idx + 1} rows...")
    
    # Convert back to DataFrame
    df = pd.DataFrame(records)
    
    # 6. Test JSON serialization
    print("\n6. Testing JSON serialization on sample rows...")
    try:
        sample_records = df.head(100).to_dict('records')
        json.dumps(sample_records)
        print("   ✓ Sample rows are JSON compliant")
    except (ValueError, TypeError) as e:
        print(f"   ✗ Sample failed: {e}")
    
    # Save cleaned data
    print(f"\nSaving cleaned data to: {output_file}")
    df.to_parquet(output_file, index=False)
    
    print("\n" + "="*60)
    print("CLEANING COMPLETED!")
    print("="*60)
    print(f"Cleaned - Rows: {len(df)}, Columns: {len(df.columns)}")
    
    # Show sample with budget/progress/lat/lon
    print("\nSample of cleaned data (checking budget, progress, lat, lon):")
    sample_cols = ['contractId', 'budget', 'amountPaid', 'progress', 'latitude', 'longitude']
    print(df[sample_cols].head(10))
    
    return df

if __name__ == "__main__":
    clean_dataset()