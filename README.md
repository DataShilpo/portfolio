# Uttam Kumar Mondal — Full-Stack AI Engineer Portfolio

A responsive, dark editorial portfolio built with Next.js, React, TypeScript, and Lucide icons.

## Included
- Home page with hero, About, skills, experience, education, project cards, contact, and footer.
- Three editable project case-study routes.
- Six distinctive engineering sections: Engineering Decision Log, Bug Diary, Building in Public, Explain It in Bangla, Business-to-Technology Research, and AI Evaluation Lab.
- Blog story ideas, metadata, responsive layouts, and deployment notes.

## 1. Requirements
- Node.js 20.9+ (recommended LTS)
- npm

## 2. Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## 3. Build for production
```bash
npm run build
npm start
```

## 4. Customize before publishing
Edit `data/portfolio.ts`. Replace:
- Email, GitHub, LinkedIn, Upwork links and usernames.
- Skills with only the tools you can confidently discuss.
- Experience descriptions with verified responsibilities and outcomes.
- Project placeholders with actual implementation, architecture, screenshots, test results, repository and live demo URLs.
- Blog ideas with completed articles.

**Accuracy note:** This starter intentionally uses placeholders where project evidence or contact information was not supplied. Do not publish bracketed prompts or unverified performance claims.

## 5. Add your resume
Place your PDF at `public/resume.pdf`, then add a resume link in the hero or navigation if desired. The current design does not include a fake resume download.

## 6. Deploy to Vercel
1. Push the project to a GitHub repository.
2. Import the repository into Vercel.
3. Keep the default Next.js build settings.
4. Deploy and test all project routes and external links.
5. Add your final live URL to your LinkedIn and marketplace profiles.

## Suggested next improvements
- Add a real professional headshot in `public/` and an accessible image component.
- Add actual architecture diagrams and project screenshots.
- Add a working contact form via a trusted email/API provider.
- Add a downloadable resume after placing your real PDF.
- Add completed technical blog posts and a short video introduction.

## Project structure
```text
app/
  globals.css
  layout.tsx
  page.tsx
  projects/[slug]/page.tsx
data/
  portfolio.ts
public/
README.md
```
