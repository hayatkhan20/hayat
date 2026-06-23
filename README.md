# Hayat Ullah Abid | Academic Portfolio

Static React + Vite academic portfolio prepared for GitHub Pages.

## Install Dependencies

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
```

The production files will be generated in `dist/`.

## Replace Profile Photo

Replace `public/profile.jpg` with your final profile image.

Keep the filename as `profile.jpg`, or update the `profileImage` value in `src/App.jsx`.

## Replace CV

Replace `public/cv.pdf` with your full academic CV.

Keep the filename as `cv.pdf`, or update the `links.cv` value in `src/App.jsx`.

## Update Profile Links

Open `src/App.jsx` and update the `links` object near the top of the file:

```js
const links = {
  cv: `${import.meta.env.BASE_URL}cv.pdf`,
  email: 'mailto:hayatgcmhs@gmail.com',
  github: 'https://github.com/hayatkhan20',
  linkedin: 'https://www.linkedin.com/in/hayat-gis/',
  twitter: 'https://x.com/yousafzai_hayat',
  scholar: 'https://scholar.google.com/citations?user=_1o81_cAAAAJ&hl=en',
};
```

## GitHub Pages Base Path

Open `vite.config.js` before deploying.

For a user or organization site such as:

```text
https://username.github.io
```

keep:

```js
base: '/',
```

For a project site such as:

```text
https://username.github.io/repository-name
```

set:

```js
base: '/repository-name/',
```

Use your actual GitHub repository name.

## Deploy With npm

This project includes the `gh-pages` package and a deploy script.

```bash
npm run deploy
```

Then, in GitHub:

1. Go to the repository settings.
2. Open **Pages**.
3. Set the source to the `gh-pages` branch.
4. Save the settings.

## Manual GitHub Pages Deployment

You can also deploy manually:

```bash
npm run build
```

Then upload the contents of `dist/` to the branch or folder configured for GitHub Pages.
