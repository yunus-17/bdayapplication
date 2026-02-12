---
description: how to deploy the application to Vercel
---

# Deploying to Vercel

Follow these steps to deploy your birthday website to Vercel.

## Option 1: Vercel CLI (Quickest from Terminal)

1. **Install Vercel CLI** (if you haven't already):
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   Run the following command in the project root (`d:\mom\ammi-bday`):
   ```bash
   vercel
   ```
   - **Set up and deploy?** Yes
   - **Which scope?** (Select your account)
   - **Link to existing project?** No
   - **Project Name?** `ammi-bday`
   - **Directory?** `./`
   - **Modify settings?** No (Vercel automatically detects Vite and setting `dist` as the output directory).

4. **Production Deploy**:
   Once you're happy with the preview, deploy to production:
   ```bash
   vercel --prod
   ```

## Option 2: GitHub Integration (Recommended for Continuous Deployment)

1. **Push your code to GitHub**:
   - Create a new repository on GitHub.
   - Initialize git, commit, and push your code.
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**:
   - Go to [vercel.com](https://vercel.com).
   - Click **Add New** > **Project**.
   - Import your GitHub repository.
   - Click **Deploy**. Vercel will handle the Vite build automatically.

## Important Note for Vite
Vercel recognizes Vite projects and correctly sets the build command to `npm run build` and the output directory to `dist`. You don't need to change any default settings.
