# YuboZhang.github.io

![Build Status](https://github.com/YuboZhang/YuboZhang.github.io/actions/workflows/githubpages.yml/badge.svg)

Source for [Yubo Zhang's personal blog](https://yubozhang.github.io/), built with [Hexo](https://hexo.io/) and a [NexT](https://github.com/YuboZhang/hexo-theme-next) theme fork.

## Local development

Requires Node.js 20.19+ and npm (CI uses Node.js 24).

```bash
git clone --recurse-submodules https://github.com/YuboZhang/YuboZhang.github.io.git
cd YuboZhang.github.io
npm ci
npm run server
```

If the repository was cloned without submodules, fetch the theme first:

```bash
git submodule update --init --recursive
```

The development server listens on `http://localhost:4000` by default.

## Build

```bash
npm run clean
npm run build
```

The generated site is written to `public/`. Both `public/` and `db.json` are ignored build artifacts and should not be committed.

## Deployment

Pushing to `main` triggers the [GitHub Actions workflow](.github/workflows/githubpages.yml). It builds the site and publishes `public/` to the `gh-pages` branch. Do not edit `gh-pages` directly.

## Content

- Posts: `source/_posts/`
- Pages: `source/about/`, `source/404/`, `source/categories/`, `source/tags/`
- Images: `source/images/`
