# Deployment

## GitHub Pages
The repository includes a GitHub Actions workflow for publishing this project.

1. Push the `master` branch to GitHub.
2. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
3. Wait for the **Deploy to GitHub Pages** workflow to finish. The site will be available at `https://shreyas-damgude.github.io/This-Year-For-Us/`.

Later pushes to `master` publish updates automatically. To deploy another branch or use a custom domain, update the workflow trigger or `VITE_BASE_PATH` in `.github/workflows/deploy.yml` to match the site URL.

## Vercel
Import the repository or run `npx vercel`. Vercel detects Vite. Use:
- Build command: `npm run build`
- Output directory: `dist`

## Netlify
Add a new project from the repository:
- Build command: `npm run build`
- Publish directory: `dist`

You may also drag the generated `dist` directory into Netlify Drop.

## Updating
Edit content, run `npm run build`, commit and push the source, or rerun the manual upload. Static hosts usually rebuild automatically.

## Privacy and asset access
Every asset under `public/` is deployed publicly. Anyone with the URL can view the site, and asset URLs can be accessed directly without a password. Do not place sensitive photographs or text on the public static host.

For genuine privacy, use private object storage or an authenticated backend, issue signed URLs, or deploy behind server-side access control. The current app is not such a private system.

## Troubleshooting
- Blank page: confirm `dist/index.html` is hosted as the entry document.
- Missing photo: verify the exact case-sensitive path and file location.
- Broken font: the app has Georgia/system fallbacks if Google Fonts is unavailable.
- Old content: purge the CDN or perform a fresh build.
