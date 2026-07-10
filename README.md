# Kensington Chambers

Barristers’ chambers website for 勤盛 Kensington Chambers.

- **GitHub:** https://github.com/lawsonrry168/Kensington
- **Production:** https://kensington-eta.vercel.app

## Design docs

See `.design/kensington-chambers/` for Brand DNA, IA, and logo concepts.

## Develop

```bash
npm install
npm run dev
```

- Public site (EN): http://localhost:3017
- Public site (繁): http://localhost:3017/zh
- CMS (file-based admin): http://localhost:3017/admin

## Deploy

Vercel project: `honestabeauty/kensington`  
CLI deploy: `npx vercel --prod`  
To enable auto-deploy on `git push`, connect the GitHub repo in [Vercel → kensington → Settings → Git](https://vercel.com/honestabeauty/kensington/settings/git) (authorize the Vercel GitHub App for `lawsonrry168/Kensington`).

## Content

Case updates live in `content/updates/*.md` (frontmatter + markdown body). Edit via `/admin` or directly in files.

Language switch (`EN | 繁`) keeps you on the equivalent page path.
