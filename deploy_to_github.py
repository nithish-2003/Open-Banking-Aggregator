#!/usr/bin/env python3
"""
GitHub Deployment Script for Open Account Aggregator
Automates the process of pushing the project to GitHub
"""

import os
import subprocess
import sys
from pathlib import Path

def run_command(command, cwd=None):
    """Run a shell command and return the result"""
    try:
        result = subprocess.run(
            command, 
            shell=True, 
            cwd=cwd,
            capture_output=True, 
            text=True,
            check=True
        )
        return result.stdout.strip()
    except subprocess.CalledProcessError as e:
        print(f"Error running command '{command}': {e}")
        print(f"stderr: {e.stderr}")
        return None

def check_git_status():
    """Check if current directory is a git repository"""
    result = run_command("git rev-parse --is-inside-work-tree")
    return result == "true"

def main():
    print("🚀 Open Account Aggregator - GitHub Deployment Script")
    print("=" * 60)
    
    # Check if we're in a git repository
    if not check_git_status():
        print("❌ Error: Not in a git repository")
        print("Please run 'git init' first")
        return False
    
    # Get repository information
    print("\n📋 Repository Information:")
    repo_name = input("Enter GitHub repository name (e.g., open-account-aggregator): ").strip()
    username = input("Enter your GitHub username: ").strip()
    
    if not repo_name or not username:
        print("❌ Error: Repository name and username are required")
        return False
    
    # Create GitHub repository URL
    repo_url = f"https://github.com/{username}/{repo_name}.git"
    
    print(f"\n🔧 Setting up remote repository...")
    print(f"Repository URL: {repo_url}")
    
    # Add remote origin
    print("Adding remote origin...")
    result = run_command(f"git remote add origin {repo_url}")
    if result is None:
        # Remote might already exist, try to set URL instead
        print("Remote 'origin' already exists, updating URL...")
        result = run_command(f"git remote set-url origin {repo_url}")
        if result is None:
            print("❌ Failed to set remote URL")
            return False
    
    # Verify remote was added
    remote_result = run_command("git remote -v")
    if remote_result and repo_url in remote_result:
        print("✅ Remote repository configured successfully")
    else:
        print("❌ Failed to configure remote repository")
        return False
    
    # Push to GitHub
    print("\n📤 Pushing to GitHub...")
    print("This will push the 'master' branch to GitHub")
    
    # Push master branch and set upstream
    push_result = run_command("git push -u origin master")
    if push_result is not None:
        print("✅ Successfully pushed to GitHub!")
        print(f"\n🌐 Your repository is now live at:")
        print(f"   https://github.com/{username}/{repo_name}")
        print(f"\n🔗 Quick links:")
        print(f"   Repository: https://github.com/{username}/{repo_name}")
        print(f"   Issues: https://github.com/{username}/{repo_name}/issues")
        print(f"   Pull Requests: https://github.com/{username}/{repo_name}/pulls")
        return True
    else:
        print("❌ Failed to push to GitHub")
        print("Please check your internet connection and GitHub credentials")
        return False

if __name__ == "__main__":
    try:
        success = main()
        if success:
            print("\n🎉 Deployment completed successfully!")
            print("Your Open Account Aggregator project is now on GitHub!")
        else:
            print("\n❌ Deployment failed. Please check the errors above.")
            sys.exit(1)
    except KeyboardInterrupt:
        print("\n\n⚠️  Deployment cancelled by user")
        sys.exit(1)
    except Exception as e:
        print(f"\n❌ Unexpected error: {e}")
        sys.exit(1)