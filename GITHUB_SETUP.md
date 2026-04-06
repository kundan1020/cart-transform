# GitHub Setup Guide

Follow these steps to push your project to GitHub:

## Step 1: Create a GitHub Repository

1. Go to [GitHub.com](https://github.com)
2. Click the **+** icon in the top-right corner
3. Select **New repository**
4. Enter the repository name: `cart-expansion`
5. Add a description: "Shopify Cart Transform app with product grouping and quantity management"
6. Choose **Public** (if you want to share on YouTube) or **Private**
7. Click **Create repository**

## Step 2: Copy the Repository URL

After creating the repository, GitHub will display quick setup instructions. Copy your repository URL (it will look like):
```
https://github.com/YOUR_USERNAME/cart-expansion.git
```

## Step 3: Add Remote and Push

Run these commands in your terminal:

```bash
cd d:\cursor\new-feilds-app\cart-expansion

# Add the remote repository
git remote add origin https://github.com/YOUR_USERNAME/cart-expansion.git

# Rename branch to main (if needed)
git branch -M main

# Push your code to GitHub
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Step 4: Generate Personal Access Token (if authentication fails)

If you get authentication errors:

1. Go to GitHub Settings → Developer settings → Personal access tokens
2. Click **Generate new token**
3. Select scopes: `repo`, `write:packages`
4. Copy the token
5. Use the token as your password when prompted

## Verification

Your project is now on GitHub! Visit:
```
https://github.com/YOUR_USERNAME/cart-expansion
```

---

## Tips for YouTube

✅ Make your repository public before creating YouTube content
✅ Add a detailed README (already optimized below)
✅ Include a demo video link in your README
✅ Add screenshots or GIFs of the app in action
✅ Create clear documentation for tutorial viewers
