# AWS Photo Gallery — Week 1

A responsive static photo gallery built with HTML, CSS and JavaScript. Gallery content is loaded from `photos.json`, and all eight JPEG images are included locally in the `photos/` folder.

## Project files

- `index.html` — page structure
- `style.css` — responsive layout and styling
- `script.js` — loads the JSON data and controls the image lightbox
- `photos.json` — titles, descriptions and relative image paths
- `photos/` — eight locally stored JPEG photos

## Run locally

Because the page loads JSON with `fetch()`, run it using VS Code Live Server or another local HTTP server. Opening `index.html` directly as a `file://` page may block the JSON request.

## Upload to an S3 bucket

1. Enable **Static website hosting** in the bucket Properties and set `index.html` as the index document.
2. From this project folder, use AWS CLI with your current authorized lab credentials:

   ```powershell
   aws s3 sync . s3://YOUR_BUCKET_NAME/ --exclude "README.md"
   ```

3. Configure only the public read access required by your course/lab instructions. Keep AWS credentials private and never upload them to this repository.
4. Open the bucket's S3 website endpoint to test the site.

Replace `YOUR_BUCKET_NAME` with your own bucket name. AWS Academy Learner Lab policies may restrict static website hosting or public access.

## Notes

The eight scenic image files in `photos/` are generated illustrative assets for this learning project. Check your course's rules before submitting generated imagery, and identify it honestly if asked. No AWS credentials are included.
