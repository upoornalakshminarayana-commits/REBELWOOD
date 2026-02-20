---
description: How to deploy the Rebelhood World application
---

# Deploying Rebelhood World

This project is built with **Vite** and **React**, which makes it extremely easy to deploy to modern cloud platforms.

## Prerequisites
1.  Ensure all your latest changes are pushed to your **GitHub** (or GitLab/Bitbucket) repository.
2.  Run a local build to ensure everything is perfect:
    ```bash
    npm run build
    ```

---

## Option 1: Vercel (Recommended)
Vercel is the easiest platform for React apps. It offers automatic deployments whenever you push code.

1.  Go to [Vercel.com](https://vercel.com) and sign in.
2.  Click **"New Project"**.
3.  Import your GitHub repository.
4.  Vercel will automatically detect **Vite**.
5.  Click **Deploy**.
6.  **Done!** Your site is live at `your-project.vercel.app`.

---

## Option 2: Netlify
Netlify is another excellent choice with great performance.

1.  Sign in to [Netlify.com](https://netlify.com).
2.  Click **"Add new site"** > **"Import an existing project"**.
3.  Connect your GitHub.
4.  The Build Command should be `npm run build` and the Publish Directory should be `dist`.
5.  Click **Deploy site**.

---

## Option 3: GitHub Pages
If you want to host it for free on GitHub:

1.  In your `vite.config.js`, add the `base` property:
    ```javascript
    export default defineConfig({
      base: '/rebelhood-world/', // Replace with your repository name
      plugins: [react()],
    })
    ```
2.  Install the `gh-pages` package:
    ```bash
    npm install gh-pages --save-dev
    ```
3.  Add these scripts to `package.json`:
    ```json
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
    ```
4.  Run the deployment:
    ```bash
    npm run deploy
    ```

---

## Performance Tip
Since our project uses many high-quality images and a background video, ensure you are using a Global Content Delivery Network (CDN) like the ones provided by Vercel or Netlify for the best "Cinematic" experience for your users worldwide.
