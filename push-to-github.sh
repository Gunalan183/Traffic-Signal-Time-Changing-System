#!/bin/bash

echo "========================================"
echo "Pushing to GitHub Repository"
echo "========================================"
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "ERROR: Git is not installed"
    echo "Please install Git first"
    exit 1
fi

echo "Git is installed"
echo ""

# Initialize git repository if not already initialized
if [ ! -d ".git" ]; then
    echo "Initializing Git repository..."
    git init
    echo ""
fi

# Add remote repository
echo "Adding remote repository..."
git remote remove origin 2>/dev/null
git remote add origin https://github.com/Gunalan183/Traffic-Signal-Time-Changing-System.git
echo ""

# Configure git user (optional - update with your details)
echo "Configuring Git user..."
git config user.name "Gunalan183"
git config user.email "your-email@example.com"
echo ""

# Add all files
echo "Adding all files..."
git add .
echo ""

# Commit changes
echo "Committing changes..."
git commit -m "Initial commit: Adaptive Traffic Signal Time Changing System"
echo ""

# Push to GitHub
echo "Pushing to GitHub..."
echo "You may be prompted for your GitHub credentials"
echo ""
git branch -M main
git push -u origin main
echo ""

echo "========================================"
echo "Push completed!"
echo "========================================"
