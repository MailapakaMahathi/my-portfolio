# Creative Developer Portfolio

A responsive React + Vite portfolio with a dark navy, cyan and electric-blue theme, Framer Motion scroll reveals, animated UI details, and a custom SVG girl-developer illustration animated with CSS.

## 1. Requirements
Install Node.js (LTS) and VS Code.

## 2. Run locally
Open this folder in VS Code, open Terminal, and run:

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal (usually http://localhost:5173).

## 3. Personalize before publishing
Open `src/App.jsx` and update the `profile` object:
- `name`
- `role`
- `email`
- `github`
- `linkedin`

Then update project repository links, descriptions, education and experience if anything needs correction.

Place your PDF resume in the `public` folder and name it `resume.pdf`, or change `profile.resume` to match your file name.

## 4. Build for deployment
```bash
npm run build
```
The production website is generated in the `dist` folder. Deploy the project to Vercel or GitHub Pages.

## Notes
- Project GitHub links are placeholders and must be replaced with the correct repository URLs.
- The contact button opens the visitor's email app. A working in-page form requires a form service or backend.
- The developer illustration is an original inline SVG in `src/App.jsx`; its floating/orbit effects are animated in CSS.
