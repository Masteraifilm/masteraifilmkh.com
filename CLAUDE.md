# masteraifilmkh.com: notes for Claude

This is the course website for **Master AI Film with Claude**. The owner is **Ung Sambath** (the teacher). Read this whole file before doing anything here.

## How the site works
- It is a plain static site with no build step. The page is `index.html`, with images in `img/`, videos in `video/` and the prompt gallery in `prompts/`.
- Hosting: this GitHub repo (Masteraifilm/masteraifilmkh.com) is connected to **Netlify**, and Netlify publishes the `main` branch automatically to https://masteraifilmkh.com.
- **Each deploy to main costs 15 Netlify credits.** Tell Sambath the cost before publishing.
- The registration form posts to a Google Apps Script. That script saves rows to his Google Sheet "Master AI Film" and notifies his Telegram bot. The class list comes from the Sheet's "Classes" tab.

## How to work (his rules)
1. **Work on the `drafts` branch.** Never push straight to `main`.
2. **Publish only when he says "publish".** To publish:
   `git checkout main && git reset --hard origin/main && git merge --ff-only drafts && git push origin main && git checkout drafts`
3. Make website, Sheet and Apps Script changes yourself. Don't give him steps to follow.
4. Understand first and ask if anything is unclear. Build only after he says "okay".
5. Text on the site is **Khmer + English** (Khmer font: Kantumruy Pro). Keep his Khmer exactly as he types it.
6. Show only his contact: **081 777 755 · Telegram @ungsambath**. Never show the other trainers' personal phone numbers or emails.
7. Prompts and captions go on a published Copy-button page, never pasted in the chat.
8. He makes images himself in ChatGPT. Claude does not generate images.

## Things to know
- `/img/*` and `/video/*` are cached for 7 days (see `netlify.toml`). **When you replace an image, give it a new name or add `?v=N` to its link.** Otherwise visitors keep seeing the old one.
- Theme: luxury black and gold. It uses the `--gold-grad` CSS variable and the Cormorant Garamond serif font.
- Courses:
  - AI Film, one day, 12 seats.
  - Digital Marketing with AI: 12 Jan 2027, 20 seats. Morning with Sam Ath SOK, afternoon with Ung Sambath.
  - Both cost $149 (normally $499), and the price includes a Claude subscription and Higgsfield credits.
- Trainers section order: Leo SAN (សាន លីណា), Ung Sambath (middle), Sok Sam Ath.
- This repo is public. Never put passwords, keys or private details in it.
- For more course history, open the claude.ai Project "Master AI Film with Claude". Its docs include `course-status-dec-2026` and `website-posters-12jan-dec-2026`.
