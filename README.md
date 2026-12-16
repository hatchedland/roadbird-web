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
