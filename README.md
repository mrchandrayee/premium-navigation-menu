# Premium Navigation Menu

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/premium-navigation-menu/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable recreation of the uploaded 6.07-second vertical screen recording.

## What is visible in the video
- Title: **Premium Navigation Menu**
- Attribution: **Full video on youtube: @mzcode01**
- Tags: `#MZcode`, `#HTML`, `#CSS`
- A dark rounded navigation panel with four icons: Home, Work, Contact, Settings.
- The active item turns cyan, reveals its text label below the icon, and displays a short cyan underline.
- The Home icon is coral when it is not selected.
- The video shows a CSS code panel with these declarations:

```css
.nav-container {
  background: var(--surface);
  padding: 1.25rem 2rem;
  border-radius: 1.5rem;
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  background-color: #1e272e;
}
.nav-menu {
  display: flex;
  gap: 2.5rem;
  list-style: none;
}
.nav-item {
  position: relative;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
```

## Run locally
No dependencies or build step required:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project files
- `index.html` — semantic menu markup and code sample
- `styles.css` — styling, active state, responsive layout and transitions
- `app.js` — active menu selection and accessible state updates
- `README.md` — source notes and run instructions

## Source accuracy
The short recording shows the visual menu and only a partial CSS snippet. The CSS declarations above are transcribed from the visible code. The rest of the HTML, styling, SVG icons and JavaScript are a fresh implementation to make the demonstrated menu fully runnable; they are not the creator's recovered original files.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
