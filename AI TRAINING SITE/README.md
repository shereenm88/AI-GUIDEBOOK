# The Calm Prompt Library

Files: `index.html`, `style.css`, `content.js` (all your content), `app.js`, `README.md`.

## Publish on GitHub Pages
1. Sign in at github.com, click **+** > **New repository**. Name it (e.g. `prompt-library`), set it to **Public**, click **Create repository**.
2. Click **uploading an existing file**, drag in `index.html`, `style.css`, `content.js`, `app.js`, then **Commit changes**.
3. Go to **Settings > Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch **main**, folder **/(root)**, then **Save**.
4. Wait 1 to 2 minutes and refresh. Your link appears at the top of that page: `https://YOUR-USERNAME.github.io/prompt-library/`.

## Replace the placeholders
- `index.html`: `YOUR-WEBSITE-ID` (analytics) and `https://YOUR-PORTFOLIO-SITE.example`.
- `app.js`: `https://YOUR-EMAIL-SERVICE-FORM-URL` (your email service's sign-up form URL).
- `content.js`: LinkedIn issue links, bonus text, sample cards.

## Analytics (Umami Cloud, free Hobby plan, cookie-free)
1. Sign up at cloud.umami.is, click **Add website**, enter your GitHub Pages address.
2. Copy the **Website ID** and paste it over `YOUR-WEBSITE-ID` in `index.html` (one place only; every page uses it).
3. Open your site, click around, then check the dashboard. **Events** shows `copy_prompt`, `filter_tag`, `filter_tool`, `level_tab`, `signup_click`, `outbound_click`.
Free plan: 100K events/month, 1 website, 6 months of history. Section views are recorded as pageviews (/prompts, /notes, /finds, /start).

### Three numbers to check weekly
1. **Most-copied prompts:** Events > `copy_prompt` > view the *prompt* property.
2. **Top pages:** the Pages report (which sections get viewed).
3. **Where visitors come from:** the Referrers report (LinkedIn, search, direct).

## Add a new release each week
Open `content.js`, copy one release block inside `releases`, paste it at the very top, and edit the title, description, LinkedIn link, and prompts. Commit the file on GitHub and the site updates in about a minute.
