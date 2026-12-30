# Rule by Rule site

Static landing site for Rule by Rule. Plain HTML and CSS, plus one small script for movement on scroll. No build step and no libraries. The page reads the same with JavaScript off.

## Files

- `index.html`: the landing page
- `404.html`: the page shown for a missing address
- `styles.css`: all styles
- `script.js`: shows items as they enter the window and fills the two progress lines
- `favicon.svg`: the tab icon
- `.nojekyll`: tells GitHub Pages to serve the files as they are
- `.github/workflows/pages.yml`: the deploy workflow

## Preview

```sh
python3 -m http.server
```

Then open http://localhost:8000/.

## Deploy

1. In the GitHub repository, open Settings, then Pages.
2. Under "Build and deployment", set Source to "GitHub Actions".
3. Push to `main`. The workflow deploys the repository root.

All links are relative, so the site works from `/rule-by-rule-site/` and from a custom domain.

Known limit: GitHub Pages also serves `404.html` for missing nested addresses, such as `/rule-by-rule-site/a/b`. Relative links resolve against that address, so the styles and the home link do not work there. With a custom domain, root-relative links in `404.html` would fix this.
