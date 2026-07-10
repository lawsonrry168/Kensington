# Kensington Chambers

Barristers’ chambers website for 勤盛 Kensington Chambers.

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

## Content

Case updates live in `content/updates/*.md` (frontmatter + markdown body). Edit via `/admin` or directly in files.

Language switch (`EN | 繁`) keeps you on the equivalent page path.
