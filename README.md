# Sydney Roof Painting MVP (React)

This MVP is now a dynamic React + Vite site for demoing a modern redesign of `sydneyroofpainting.com.au`.

## Stack

- React 18
- Vite
- CSS (custom, no UI framework)

## Dynamic elements included

- Scroll-reveal animations across sections
- Animated stats counter
- Interactive FAQ accordion
- Dynamic Google testimonials (`rating >= 4`) with reviewer profile photos
- Responsive mobile navigation and interactive quote form feedback

## Project structure

- `index.html` - SEO metadata, Open Graph, JSON-LD schema, app mount
- `src/App.jsx` - Main page component and dynamic logic
- `src/main.jsx` - React entry point
- `src/styles.css` - Full responsive styling and animations
- `public/data/google-reviews.json` - Demo review feed
- `public/assets/images/*` - Site images (logo, hero, services, reviewers)
- `robots.txt`, `sitemap.xml` - SEO crawl files

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite.

For production build:

```bash
npm run build
npm run preview
```

## Google reviews feed format

The app fetches reviews from `/data/google-reviews.json` and shows only reviews with rating `>= 4`.

```json
{
  "source": "google",
  "reviews": [
    {
      "authorName": "Reviewer Name",
      "rating": 5,
      "text": "Review content...",
      "profilePhotoUrl": "https://...reviewer-photo..."
    }
  ]
}
```

Supported reviewer photo keys:
- `profilePhotoUrl` (preferred)
- `profile_photo_url`
- `authorPhotoUrl`
- `profilePhoto`

## Python venv (optional)

This project includes a local venv at `.venv`.

In this environment, activation is:

```powershell
.\.venv\bin\Activate.ps1
```

For convenience, you can also run:

```powershell
.\activate-venv.ps1
```

Then install Python dependencies (if/when added):

```powershell
pip install -r requirements.txt
```

## Next upgrades

- Replace local review JSON with `/api/google-reviews` backend endpoint
- Connect quote form to email/CRM
- Add suburb landing pages for local SEO
- Compress images and serve next-gen formats for faster loading
