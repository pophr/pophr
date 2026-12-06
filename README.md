# POP HR Website

The POP HR homepage and the 3-Minute People Ops Diagnostic, built from **Website Spec Sheet v2**.
It's plain HTML, CSS and JavaScript: no build tools and nothing to install. It runs free on **GitHub Pages**.

---

## What's in this folder

| File | What it is |
|---|---|
| `index.html` | The homepage. All the page copy lives here. |
| `css/styles.css` | Colors, fonts and layout (Deep Navy, Slate, Soft Gray; Inter + Source Serif 4). |
| `js/config.js` | **The settings you edit**: booking link, form link, trust line, personalized headlines. |
| `js/main.js` | Small helpers. Loads the diagnostic only when it's needed. |
| `js/diagnostic.js` | The 5-question diagnostic, scoring, tiers, pillar bars and email form. |
| `404.html` | The "page not found" page. |
| `robots.txt`, `sitemap.xml` | For search engines. Update the domain once you have one. |
| `assets/` | Favicon. Put logos and images here. |

---

## Part 1: One-time setup on your Mac (about 15 minutes)

### 1. Create a GitHub account
Go to **github.com** → **Sign up**. Pick a professional username (e.g. `pophr`), because it shows up in your free web address.

### 2. Install GitHub Desktop
Go to **desktop.github.com** → download for Mac → drag it into **Applications** → open it → **Sign in to GitHub.com**.
GitHub Desktop is a point-and-click app for version control, so you don't need the Terminal.

### 3. Put the website folder somewhere permanent
Unzip `pophr-website.zip`, then move the `pophr-website` folder into your **Documents** folder (or wherever you keep projects).

### 4. Turn the folder into a repository (start version control)
In GitHub Desktop:
1. **File → Add Local Repository…**
2. Choose the `pophr-website` folder.
3. It will say *"This directory does not appear to be a Git repository."* Click **create a repository**.
4. Leave the name as `pophr-website` and click **Create Repository**.

This creates your first saved version (a "commit").

### 5. Publish it to GitHub
Click **Publish repository** (top bar).
- **Uncheck** "Keep this code private". Free GitHub Pages hosting needs a public repository. That's normal for websites, because everything in it is visible on the live site anyway.
- Click **Publish Repository**.

### 6. Turn on free hosting (GitHub Pages)
1. In GitHub Desktop: **Repository → View on GitHub**.
2. On the GitHub website: **Settings** (top tabs) → **Pages** (left sidebar).
3. Under **Build and deployment**: Source = **Deploy from a branch**, Branch = **main**, folder = **/ (root)** → **Save**.
4. Wait 1–2 minutes and refresh. Your site's address appears at the top, like:
   `https://YOUR-USERNAME.github.io/pophr-website/`

🎉 You're live.

---

## Part 2: Before you share the site, fill in these settings

Open `js/config.js` in any text editor (TextEdit works: **Format → Make Plain Text** first; the free **VS Code** editor is better).

1. **`bookingUrl`**: your Calendly (or similar) link. Every "Book a Strategy Call" button uses it.
2. **`formEndpoint`**: makes the diagnostic email form work:
   - Go to **formspree.io** → sign up free → **New Form** → name it "Diagnostic".
   - Copy the endpoint (looks like `https://formspree.io/f/abcdwxyz`) and paste it in.
   - When someone requests their breakdown, you'll get an email with their score, tier, weakest pillar and every answer. You then send the PDF report yourself.
3. **`credibilityStamp`** (optional): a short trust line on the right side of the hero. It's blank for now, so nothing shows. Only add one that's true.

Then save, and do the "everyday workflow" below to publish it.

---

## Part 3: The everyday workflow (every time you change something)

1. **Edit** a file and save it.
2. **Open GitHub Desktop.** The left side lists what changed. Red lines are removed and green lines are added.
3. **Write a summary** in the bottom-left box (e.g. "Add Calendly link").
4. Click **Commit to main**. This saves the version on your Mac.
5. Click **Push origin**. This sends it to GitHub, and the live site updates in about a minute.

That's version control: every commit is a saved snapshot you can return to.

### Undoing a mistake
- **Not committed yet:** right-click the file in GitHub Desktop → **Discard changes**.
- **Already committed:** go to the **History** tab → right-click the commit → **Revert changes in commit** → **Push origin**.

### Trying something risky? Use a branch
**Branch → New Branch** (e.g. `new-hero`) → make changes and commit → when happy, **Branch → Merge into current branch** from `main`. The live site only shows `main`.

---

## Part 4: Personalized links for outbound emails

Add a `?hook=` to the end of your site address in outreach emails. This swaps only the headline, subhead and proof line:

| Link ending | Headline shown |
|---|---|
| `?hook=manager-turnover` | "Your best individual contributors are becoming your worst-supported managers." |
| `?hook=compliance` | "You're employing people in states you haven't fully accounted for…" |
| `?hook=onboarding-chaos` | "You're hiring fast. Your new people are ramping slow…" |
| *(nothing)* | The master hero |

Example: `https://YOUR-USERNAME.github.io/pophr-website/?hook=compliance`

To add a new hook, copy one of the blocks in `js/config.js`, give it a new name, and change the text. The `compliance` hook has an empty `proof` line. Add a real compliance-cleanup result there when you have one.

---

## Part 5: Optional extras

- **Your own domain (e.g. pophr.com):** buy it from any registrar (Namecheap, Cloudflare, Squarespace Domains). Then on GitHub: **Settings → Pages → Custom domain**, enter it, and follow GitHub's DNS instructions. Tick **Enforce HTTPS**. Then update the domain in `robots.txt`, `sitemap.xml` and the commented "canonical" lines in `index.html`.
- **Client logos and pull-quotes:** they're switched off in `index.html` (search for `CLIENT LOGOS` and `PULL-QUOTES`). Only use real, approved quotes with a real title and stage.
- **Analytics:** paste a Google Analytics 4 ID into `analyticsId` in `config.js`. It loads only after a visitor interacts, so it never slows the first paint.
- **Pillar pages / blog (Spec §3.1):** the next step for SEO is one page each for People, Operations and Processes. Duplicate `index.html`, rename it (e.g. `people.html`), replace the sections with that pillar's content, and add it to `sitemap.xml`.

---

## How this meets the spec's technical rules (§3.2)

- **Near-static HTML:** the page is plain HTML. The diagnostic's code loads only when you scroll near it or click a diagnostic link.
- **No blocking third-party scripts:** scoring runs in the browser. The email form is the only network call.
- **Analytics deferred** until the first interaction.
- **No layout shift:** the diagnostic box has a reserved height, and fonts load without blocking.
- **Personalization** swaps one hero module from the `?hook=` value, with no separate landing pages.
- **Static and CDN-served:** GitHub Pages serves the files from a global CDN.

*Note on the spec:* the spec suggests Astro islands and edge personalization. This build gets the same results (static HTML, a lazy-loaded tool, a single personalized module) without a framework or a build step, so it's much easier to maintain on your own. If a developer joins later, the files can move to Astro directly.
