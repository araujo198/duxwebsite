# DUX website

1. Extract the frames straight into `public/dux/` (no subfolder), from the project root:
   - macOS/Linux: `unzip -j ~/Downloads/2026121706231-jpg-frames.zip -d public/dux`
   - Windows PowerShell: `Expand-Archive "$HOME\Downloads\2026121706231-jpg-frames.zip" public\dux`
2. `npm install`
3. `npm run dev`, then open http://localhost:3000 (Node 18.17 or newer)

Before launch: replace `duxxangola@gmail.com` in `app/page.tsx`, and compress the frames (about 88 MB now, all preloaded).

## Sharper hero frames

The hero reads `public/dux/ezgif-frame-001.jpg` and onwards. For maximum sharpness, replace them with larger frames (1920x1080 or 3840x2160, WebP quality 85 to 90 works well) and set `FRAME_EXT` and `FRAME_COUNT` in `components/ScrollHero.tsx`. To turn a high-resolution video into frames:

    ffmpeg -i hero.mp4 -vf "fps=24,scale=1920:-2" -c:v libwebp -quality 88 public/dux/ezgif-frame-%03d.webp

The canvas already renders at the screen's pixel ratio (up to 2x), so no other change is needed.
