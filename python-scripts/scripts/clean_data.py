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
    
    # 2. Handle infinity values FIRST in all numeric columns
    print("\n2. Handling infinity and NaN values in ALL columns...")
    df = df.replace([np.inf, -np.inf, np.nan], None)
    df = df.replace({pd.NaT: None, pd.NA: None})
    
    # 3. Validate and clean specific columns
    print("\n3. Validating specific columns...")
    
    # Boolean columns
    if 'isLive' in df.columns:
        df['isLive'] = df['isLive'].fillna(False)
        print(f"   Cleaned 'isLive' column")
    
    # Ensure progress is between 0 and 100 (or None)
    if 'progress' in df.columns:
        invalid_progress = ((df['progress'] < 0) | (df['progress'] > 100)) & df['progress'].notna()
        if invalid_progress.any():
            print(f"   Found {invalid_progress.sum()} invalid progress values, setting to None")
            df.loc[invalid_progress, 'progress'] = None
    
    # Validate latitude and longitude ranges
    if 'latitude' in df.columns:
        invalid_lat = ((df['latitude'] < -90) | (df['latitude'] > 90)) & df['latitude'].notna()
        if invalid_lat.any():
            print(f"   Found {invalid_lat.sum()} invalid latitude values, setting to None")
            df.loc[invalid_lat, 'latitude'] = None
    
    if 'longitude' in df.columns:
        invalid_lon = ((df['longitude'] < -180) | (df['longitude'] > 180)) & df['longitude'].notna()
        if invalid_lon.any():
            print(f"   Found {invalid_lon.sum()} invalid longitude values, setting to None")
            df.loc[invalid_lon, 'longitude'] = None
    
    # 3. Clean string columns - strip whitespace, replace empty strings with None
    print("\n4. Cleaning string columns...")
    string_cols = df.select_dtypes(include=['object']).columns
    for col in string_cols:
        if col in df.columns:
            df[col] = df[col].apply(lambda x: x.strip() if isinstance(x, str) and x.strip() else None)
    
    # 4. Convert all numpy types to native Python types for JSON serialization
    print("\n5. Converting numpy types to native Python types for JSON compliance...")
    for col in df.columns:
        # Integer types
        if df[col].dtype.kind in 'iu':  # integer, unsigned integer
            df[col] = df[col].apply(lambda x: int(x) if pd.notna(x) and x is not None else None)
            print(f"   Converted '{col}' to native int")
        # Float types
        elif df[col].dtype.kind == 'f':  # float
            df[col] = df[col].apply(lambda x: float(x) if pd.notna(x) and x is not None and not np.isinf(x) else None)
            print(f"   Converted '{col}' to native float")
        # Boolean types
        elif df[col].dtype == 'bool':
            df[col] = df[col].apply(lambda x: bool(x) if pd.notna(x) and x is not None else None)
            print(f"   Converted '{col}' to native bool")
        # Object/string types
        elif df[col].dtype == 'object':
            df[col] = df[col].apply(lambda x: str(x) if x is not None and pd.notna(x) else None)
    
    # 5. Final safety check - replace any remaining NaN/inf
    print("\n6. Final safety check...")
    df = df.replace([np.inf, -np.inf, np.nan], None)
    df = df.where(pd.notna(df), None)
    
    # 6. Test JSON serialization on sample rows
    print("\n7. Testing JSON serialization on sample rows...")
    try:
        sample_records = df.head(100).to_dict('records')
        json.dumps(sample_records)  # This will fail if there are any non-JSON compliant values
        print("   ✓ Sample rows are JSON compliant")
    except (ValueError, TypeError) as e:
        print(f"   ✗ Sample rows failed JSON test: {e}")
        print("   Attempting to identify problematic values...")
        for i, record in enumerate(sample_records[:10]):
            try:
                json.dumps(record)
            except Exception as err:
                print(f"   Record {i} failed: {err}")
                print(f"   Problematic record: {record}")
    
    # Save cleaned data
    print(f"\nSaving cleaned data to: {output_file}")
    df.to_parquet(output_file, index=False)
    
    print("\n" + "="*60)
    print("CLEANING COMPLETED!")
    print("="*60)
    print(f"Cleaned - Rows: {len(df)}, Columns: {len(df.columns)}")
    print(f"\nCleaned file saved to: {output_file}")
    
    # Show sample of cleaned data
    print("\nSample of cleaned data:")
    print(df.head())
    
    return df

if __name__ == "__main__":
    clean_dataset()