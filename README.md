# Aishwarya A – Personal Portfolio

A clean, responsive personal portfolio website built with HTML5, CSS3, and
Vanilla JavaScript. No frameworks, no paid services.

---

## Folder Structure

```
portfolio/
├── index.html      ← All page content (sections, text, links)
├── style.css       ← All visual design (colours, layout, spacing)
├── script.js       ← Interactivity (navbar, animations, hamburger)
├── assets/         ← Put your photos and screenshots here
│   └── (empty for now)
└── README.md       ← This file
```

---

## Running the Website Locally

### Option A – Open directly (simplest)
1. Open VS Code and open the `portfolio` folder.
2. Right-click `index.html` → **Open with Live Server** (install the
   *Live Server* extension by Ritwick Dey if you haven't already).
3. The site opens in your browser at `http://127.0.0.1:5500`.

### Option B – Double-click the file
1. Find `index.html` in File Explorer.
2. Double-click it. It opens in your browser immediately.
   *(Google Fonts and icons require an internet connection.)*

---

## Adding Your Profile Photo

1. Save your photo as `photo.jpg` inside the `assets/` folder.
2. Open `index.html` and find this block (around line 73):

   ```html
   <div class="hero__avatar">
     <span>AA</span>
   </div>
   ```

3. Replace it with:

   ```html
   <div class="hero__avatar">
     <img src="assets/photo.jpg" alt="Aishwarya A" />
   </div>
   ```

---

## Adding the GitHub Repository Link for the Project

1. Open `index.html` and find the "View on GitHub" button (around line 134):

   ```html
   <a href="https://github.com/aishwaryaaraikar2007" ...>
   ```

2. Change the `href` to your specific repository URL, for example:

   ```html
   <a href="https://github.com/aishwaryaaraikar2007/electricity-tracker" ...>
   ```

---

## Adding a Project Screenshot

1. Save your screenshot as, say, `project-electricity.png` in `assets/`.
2. Open `index.html` and find the project card's image placeholder:

   ```html
   <div class="project-card__img" ...>
     <i class="ri-flashlight-line"></i>
   </div>
   ```

3. Replace it with:

   ```html
   <div class="project-card__img" style="padding:0; overflow:hidden;">
     <img src="assets/project-electricity.png"
          alt="Electricity Consumption Tracker screenshot"
          style="width:100%; height:100%; object-fit:cover;" />
   </div>
   ```

---

## Adding a New Project

Copy the entire `<article class="project-card">…</article>` block in
`index.html`, paste it after the existing one (before the placeholder card),
and update the title, description, tags, and GitHub link.

---

## Deploying for Free with GitHub Pages

1. Create a **new public repository** on GitHub (e.g. `portfolio`).
2. In VS Code, open the terminal (`Ctrl + \``) and run:

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/aishwaryaaraikar2007/portfolio.git
   git push -u origin main
   ```

3. On GitHub, go to your repo → **Settings** → **Pages**.
4. Under *Branch*, select **main** and click **Save**.
5. After a minute, your site is live at:
   `https://aishwaryaaraikar2007.github.io/portfolio`

---

## Changing Colours

All colours are in `style.css` at the very top inside `:root { … }`.
To change the accent colour, edit `--clr-accent` and `--clr-accent-mid`.
