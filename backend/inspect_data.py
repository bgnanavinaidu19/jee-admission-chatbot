import pandas as pd
df = pd.read_csv("../data/final_dataset.csv", low_memory=False)
# Standardize columns to lower case for inspection if needed, but main.py uses them as is
print("Columns:", df.columns.tolist())
for col in ['category', 'quota', 'gender', 'year', 'counselling']:
    if col in df.columns:
        print(f"Unique {col}:", df[col].unique().tolist())
    else:
        # Check case-insensitive
        match = [c for c in df.columns if c.lower() == col]
        if match:
            print(f"Unique {match[0]}:", df[match[0]].unique().tolist())
