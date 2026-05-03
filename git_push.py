import subprocess
import os

def run_git(cmd):
    try:
        result = subprocess.run(cmd, capture_output=True, text=True, check=True)
        print(f"Success: {' '.join(cmd)}")
        print(result.stdout)
    except subprocess.CalledProcessError as e:
        print(f"Error: {' '.join(cmd)}")
        print(e.stderr)

# 1. Initialize Git
if not os.path.exists(".git"):
    run_git(["git", "init"])

# 2. Add Remote
run_git(["git", "remote", "remove", "origin"]) # Clean old remote if exists
run_git(["git", "remote", "add", "origin", "https://github.com/bgnanavinaidu19/jee-admission-chatbot.git"])

# 3. Create .gitignore if missing
gitignore_content = """
node_modules/
__pycache__/
.env
dist/
build/
*.pyc
data/final_dataset.csv
data/josaa.csv
"""
with open(".gitignore", "w") as f:
    f.write(gitignore_content)

# 4. Add and Commit
run_git(["git", "add", "."])
run_git(["git", "commit", "-m", "Finalized 2026 College Predictor with Exam Selection, Fee Stats, and AI Chatbot"])

# 5. Push
print("\n--- ATTENTION ---")
print("I have staged and committed all files.")
print("To finish the push, please open your terminal and run:")
print("git push -u origin master")
print("------------------\n")
