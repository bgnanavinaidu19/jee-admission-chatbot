import pandas as pd

josaa = pd.read_csv("../data/josaa.csv")
csab = pd.read_csv("../data/csab-2019.csv")

# Standardize columns
for df in [josaa, csab]:
    df.columns = df.columns.str.strip().str.lower().str.replace(" ", "_")

# Rename common fields
josaa = josaa.rename(columns={
    "academic_program_name": "branch",
    "institute_name": "institute",
    "seat_type": "category"
})

csab = csab.rename(columns={
    "academic_program_name": "branch",
    "institute_name": "institute",
    "seat_type": "category"
})

# Add counselling column
josaa["counselling"] = "JoSAA"
csab["counselling"] = "CSAB"

# Merge
final_df = pd.concat([josaa, csab])

# Save
final_df.to_csv("../data/final_dataset.csv", index=False)

print("Dataset Ready!")