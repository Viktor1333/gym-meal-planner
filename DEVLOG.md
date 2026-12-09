# Dev Log: Gym Meal Planner

## 2026-12-09: Project setup

**What I did**
- Created the Angular 22 project with `ng new gym-meal-planner` (CSS, no SSR).
- Chose no SSR because the app will be deployed to Netlify as plain static files.
- Kept the generated `CLAUDE.md`, since the project guidelines ask for AI tool files to be committed.
- Checked that the starter app runs at `localhost:4200`.
- Created this DEVLOG and set up the GitHub repository.

**Why this project**
- I go to the gym and find it hard to plan meals that hit my daily protein and calorie targets.
- The app will take what's in my fridge plus my targets, plan a week of 3 meals a day, and make a shopping list for whatever is missing.

**Next**
- Deploy the starter app to Netlify so there's a live URL from the start.

## 2026-12-09: Deployed to Netlify

**What I did**
- Pushed the project to GitHub: https://github.com/Viktor1333/gym-meal-planner
- Connected the GitHub repo to Netlify, so every push to `main` deploys automatically.
- Build command: `npm run build`. Publish directory: `dist/gym-meal-planner/browser`.
- Live URL: https://gym-meal-planner.netlify.app

**Problems and fixes**
- My first DEVLOG commit was empty because I hadn't saved the file. I saved it and committed again.
- When adding the GitHub remote, I pasted the placeholder `YOUR-USERNAME` into the URL by mistake. I fixed it with `git remote set-url`.
- The first Netlify deploy failed: the publish directory was set to `dist`, but Angular puts the files in `dist/gym-meal-planner/browser`. The build log said so, and I changed the setting.
- After it deployed, the site was private (visitors got a Netlify login page). I turned off site protection so anyone can open it.

**Next**
- Start building the app layout (header, footer, main area).