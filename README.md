# Portfolio
My Portfolio is a bilingual (EN/PT) site that showcases my experience, education, and projects as a Frontend and Mobile Engineer.

# Demo
https://dionatabergmann.com

[YouTube Video](https://www.youtube.com/watch?v=TEU5gEqXnQg&t)

## Stack
Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS 4. There is no database: all content lives in files in this repository and the site is updated by commit.

## Getting Started

```bash
npm install
cp .env.example .env.local   # EmailJS and Google Analytics (optional)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing content

| What | File |
| --- | --- |
| Experience | `content/experience/*.md` |
| Education | `content/education/*.md` |
| Projects | `content/projects/*.md` |
| UI texts (hero, about, contact) | `messages/en.json` and `messages/pt.json` |
| Downloadable CVs | `public/cv/` |

- Every `.md` file keeps its fields in the frontmatter. Texts with both languages use `pt:` and `en:`.
- Items are ordered by the number in the file name (`01-`, `02-`...).
- Dates use `YYYY-MM`; `end: null` shows as "Present" / "atual".
- Links inside a bullet use Markdown: `[Label](https://...)`.

To edit on GitHub, open the file, click the pencil, change it, and commit. Vercel deploys automatically.
