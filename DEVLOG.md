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

> Note: I fell behind on this log. The entries below, from the layout up to 2026-12-14, were written on 2026-12-14, with AI drafting them from my git history and our chat.

## 2026-12-09: Layout

**What I did**
- Replaced Angular's welcome page with a header, a main area and a footer, each layout piece as its own component.

**Problems and fixes**
- The title showed twice because the old `<h1>` and a second header tag were still in `app.html`. I removed the extras.
- I put the footer above the page content at first. The order of the tags is the order on the page, so I moved it below `<main>`.

## 2026-12-10: Routing and recipe pages

**What I did**
- Added pages for the fridge, recipes, week plan and "not found", with links in the header.
- Added `recipes/:id`, so one detail page works for every recipe.

**Decisions**
- Used routes instead of putting all the pages in `app.html`, because only one page should show at a time and each needs its own address.

**Problems and fixes**
- VS Code auto-imported a different `NotFound` from inside Angular instead of my page. I changed the import to my own file.
- My recipe links pointed to `/recipe/1`, but the route is `/recipes/:id`.
- Opening `/fridge` directly on Netlify gave a 404, because the build only has one `index.html`. AI added a `_redirects` file that sends every address to it.

## 2026-12-11: Recipe data

**What I did**
- Wrote `Recipe` and `Ingredient` interfaces, so TypeScript reports a missing or misspelled field.
- Added `public/data/recipes.json` with the first 3 recipes.

**Where AI helped**
- AI picked these 3 recipes, wrote the JSON and calculated calories and protein from USDA values per 100 g. The values for oats and spinach were not looked up, because the USDA site's request limit was reached, so I still need to check them.

**Decisions**
- Kept the recipes in a JSON file instead of a backend, because users only read them.

## 2026-12-13: Showing the real recipes

**What I did**
- Loaded the JSON in a `RecipeService`, so all pages share the same data.
- Listed the recipes as cards with a reusable `RecipeCard` component.
- Added loading, error, empty and "recipe not found" messages.

**Problems and fixes**
- The `id` in the address is text but the `id` in the JSON is a number, so it has to be converted with `Number()` before comparing.
- I pushed a commit that didn't build, because I wrote `ingredient` instead of `ingredients`. I fixed it in the next commit.
- I copied names from an example and ended up with a `member-card` component. I deleted it and generated `recipe-card`.
- Netlify stopped deploying because the free credits ran out. The live site is stuck on an older version, so I need to move to another host.

## 2026-12-14: Fridge

**What I did**
- Built the fridge page: add a food with its grams, remove one, or clear the list. Empty names and 0 grams are blocked.
- Moved the list into a `FridgeService`, because the week planner will need it too.
- The fridge is saved in the browser with `localStorage`, so it survives a refresh.

**Where AI helped, and where it went wrong**
- AI wrote most of the form code and the `localStorage` code. I wrote the list, the clear button and the first version of the service.
- For the form, AI gave me code before explaining it. I asked for an explanation and went through it line by line.

**Next**
- Move hosting away from Netlify so the live site is up to date.
- Filter the recipes, then start on the week planner.
