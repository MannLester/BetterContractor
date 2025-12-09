from scripts.clean_data import clean_dataset
from scripts.migration import load_data_to_supabase

if __name__ == "__main__":
    print("="*60)
    print("STEP 1: CLEANING DATA")
    print("="*60)
    clean_dataset()
    
    print("\n\n")
    print("="*60)
    print("STEP 2: MIGRATING TO SUPABASE")
    print("="*60)
    
    response = input("\nProceed with migration to Supabase? (y/n): ")
    if response.lower() == 'y':
        load_data_to_supabase()
    else:
        print("Migration cancelled.")