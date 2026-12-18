# roadbird.app

The Roadbird website: landing pages, Privacy Policy and Terms of Use. Next.js, exported as static files.

```sh
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/
```

A push to `main` builds and publishes it to https://roadbird.app (`.github/workflows/deploy.yml`, GitHub Pages).

- `app/`: one folder per page. `content/`: the wording of the Privacy Policy and Terms.
- `components/scenes.tsx`: the animated scenes. Each one draws itself from its progress (0 to 1); `still` is the moment shown when motion is turned off.

## Community riders' faces

The home page shows made-up riders as letters until real ones are added. To show community riders:

1. Only riders who said yes. Put a square photo of each (about 400 px, JPEG or WebP) in `public/img/riders/`.
2. Add `public/img/riders/riders.json`: `[{ "name": "Priya", "photo": "priya.jpg" }]`, first names only, in the order
   they should appear (the first one hosts the ride and leaves the coffee tip).
3. Build. Their faces and first names replace the letters on the hosted ride, the group map's chips and pins, and
   a "… already ride with us" row at the end. Remove someone from the file and they're gone from the next build.
