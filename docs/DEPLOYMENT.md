# Deployment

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
Every asset under `public/` is deployed publicly. Static-host URLs can be accessed without a password, and a client-side password cannot protect those files. Do not place sensitive photographs on the public static host.

For genuine privacy, use private object storage or an authenticated backend, issue signed URLs, or deploy behind server-side access control. The current app is not such a private system.

## Troubleshooting
- Blank page: confirm `dist/index.html` is hosted as the entry document.
- Missing photo: verify the exact case-sensitive path and file location.
- Broken font: the app has Georgia/system fallbacks if Google Fonts is unavailable.
- Old content: purge the CDN or perform a fresh build.
