# 🚀 Deployment Guide - Campus Navigation System

## Quick Deploy to GitHub Pages (Recommended)

GitHub Pages is the easiest way to deploy this project. It's **free, fast, and requires no server setup**.

### Prerequisites
- GitHub account ([sign up here](https://github.com/join))
- Git installed on your computer

### Step-by-Step Instructions

#### 1. Initialize Git Repository

Open terminal and navigate to the project folder:

```bash
cd /Users/mudabbir/Desktop/collegenav
```

Initialize Git:

```bash
git init
git add .
git commit -m "Initial commit: Ground Floor Campus Navigation System"
```

#### 2. Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. **Repository name**: `campus-navigation` (or your preferred name)
3. **Description**: "Ground floor campus navigation system using Dijkstra's algorithm"
4. **Public** repository (required for free GitHub Pages)
5. **DO NOT** check "Add a README file" (you already have one)
6. Click **"Create repository"**

#### 3. Connect and Push

Copy the commands GitHub shows you, or use these (replace `YOUR_USERNAME`):

```bash
git remote add origin https://github.com/YOUR_USERNAME/campus-navigation.git
git branch -M main
git push -u origin main
```

If prompted, enter your GitHub username and password (or personal access token).

#### 4. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click the **"Settings"** tab
3. In the left sidebar, click **"Pages"**
4. Under **"Source"**, select:
   - Branch: **main**
   - Folder: **/ (root)**
5. Click **"Save"**

#### 5. Wait for Deployment

GitHub will take 1-2 minutes to build and deploy your site. You'll see:
- ✅ "Your site is published at https://YOUR_USERNAME.github.io/campus-navigation/"

#### 6. Access Your Live Site

Visit: `https://YOUR_USERNAME.github.io/campus-navigation/`

🎉 Your campus navigation system is now live on the internet!

---

## 🔄 Updating Your Deployed Site

Whenever you make changes to the code:

```bash
git add .
git commit -m "Description of your changes"
git push
```

GitHub Pages will automatically rebuild and update your site within 1-2 minutes.

---

## 🎯 For Hackathon Presentation

### Share Your Live Demo Link

Instead of running a local server during your demo, just share:
```
https://YOUR_USERNAME.github.io/campus-navigation/
```

**Benefits:**
- ✅ No need to start a local server
- ✅ Works on any device with internet
- ✅ Audience can try it on their phones
- ✅ Professional URL to share
- ✅ Can be accessed anytime, anywhere

### Presentation Tips

1. **Before the demo**: Open the link and test it
2. **During presentation**: Simply open the URL in your browser
3. **For judges**: Share the GitHub repo link to show your code

---

## 🔧 Alternative Deployment Options

### Option 1: Netlify (Also Free)

1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the `collegenav` folder
3. Get instant deployment with a custom URL

### Option 2: Vercel

1. Install Vercel CLI: `npm install -g vercel`
2. Run: `vercel` in the project folder
3. Follow the prompts

### Option 3: Self-Hosted Server

If your college has a web server:

1. Copy all files to the server
2. Access via: `http://your-college-server.edu/campus-navigation/`

---

## 📱 Custom Domain (Optional)

Want a custom domain like `nav.yourcollege.edu`?

1. In GitHub Pages settings, add your custom domain
2. Update your DNS settings to point to GitHub Pages
3. Follow [GitHub's custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)

---

## 🐛 Troubleshooting

### "404 Not Found" Error
- Wait 2-3 minutes after enabling GitHub Pages
- Check that you selected the correct branch (main)
- Ensure `index.html` is in the root folder

### CORS Error Still Appearing
- GitHub Pages serves files over HTTPS, so this shouldn't happen
- Clear your browser cache
- Try incognito/private browsing mode

### Changes Not Showing Up
- Wait 1-2 minutes after pushing
- Hard refresh: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows)
- Check GitHub Actions tab to see if deployment is still running

---

## ✅ Success Checklist

- [ ] Git repository initialized
- [ ] Code pushed to GitHub
- [ ] GitHub Pages enabled
- [ ] Site is live and accessible
- [ ] Navigation works correctly
- [ ] Shared URL with team/judges
- [ ] Ready for demo!

---

## 📞 Need Help?

- GitHub Pages Docs: https://pages.github.com/
- Git Basics: https://git-scm.com/book/en/v2/Getting-Started-Git-Basics
- GitHub Desktop (GUI): https://desktop.github.com/ (if you prefer not using command line)

---

**Your project is ready for the world! 🌍**
