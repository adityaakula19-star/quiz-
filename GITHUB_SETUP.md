# How to Upload QuestArcade to GitHub

Follow these simple steps to get your quiz website on GitHub:

## Step 1: Create a GitHub Account (if you don't have one)

1. Go to [github.com](https://github.com)
2. Click "Sign up"
3. Create your account

## Step 2: Create a New Repository

1. After logging in, click the **+** icon in the top right
2. Click **"New repository"**
3. Name it: `questarcade` (or any name you like)
4. Make it **Public** (so others can see it)
5. **DO NOT** check "Add a README file" (we already have one)
6. Click **"Create repository"**

## Step 3: Install Git (if you don't have it)

1. Download Git from: [git-scm.com/download/win](https://git-scm.com/download/win)
2. Install it with default settings
3. Restart your computer if needed

## Step 4: Upload Your Files Using Git

Open **PowerShell** or **Command Prompt** and run these commands one by one:

```powershell
# Navigate to your quiz folder
cd C:\Users\ADITYA\quiz-portal

# Initialize Git
git init

# Add all files
git add .

# Make your first commit
git commit -m "Initial commit: QuestArcade quiz portal"

# Connect to your GitHub repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/questarcade.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Note:** When you run `git push`, GitHub will ask for your username and password. Use a **Personal Access Token** instead of your password:
- Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
- Generate a new token with "repo" permissions
- Use that token as your password

## Alternative: Upload via GitHub Website (Easier!)

If Git commands seem complicated, you can upload directly:

1. Go to your new repository on GitHub
2. Click **"uploading an existing file"** (or drag and drop)
3. Drag all files from `C:\Users\ADITYA\quiz-portal` into the browser:
   - `index.html`
   - `style.css`
   - `script.js`
   - `README.md`
   - `.gitignore`
4. Scroll down and click **"Commit changes"**

## Step 5: Enable GitHub Pages (Make it Live!)

1. In your repository, click **Settings** (top menu)
2. Scroll to **Pages** (left sidebar)
3. Under "Source", select **"main"** branch
4. Click **Save**
5. Wait 1-2 minutes, then visit: `https://YOUR_USERNAME.github.io/questarcade/`

Your quiz website is now live on the internet! 🎉

## Updating Your Site

If you make changes:

**Using Git:**
```powershell
cd C:\Users\ADITYA\quiz-portal
git add .
git commit -m "Updated quiz questions"
git push
```

**Using Website:**
- Edit files directly on GitHub, or
- Upload new versions of files

Changes will appear on your live site in 1-2 minutes!
