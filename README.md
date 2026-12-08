# Arunkumar S — Portfolio

A modern, responsive personal portfolio showcasing my technical skills, professional experience, projects, education, and certifications. Built using React and Vite, featuring an AI-powered chatbot, interactive animations, glassmorphism UI, and seamless navigation. Deployed on Vercel for accessibility and performance.

## Local setup (Windows PowerShell)

```powershell
npm.cmd ci
npm.cmd run dev
```

Open the local URL printed by Vite. For production testing run `npm.cmd run build` and `npm.cmd run preview`.

## Content

Edit `src/data/portfolio_data.js` for profile, skills, projects, experience, education and certificates. Photo: `src/assets/profile.webp`. Resume: `public/resume.pdf` (original uploaded PDF, includes phone number). Project links are from the resume; currency detector has no supplied repository URL. Project cards are curated rather than fetched dynamically. Education replaces unverified achievements.

## Contact and chatbot

Contact form opens the visitor's email client if EmailJS is not configured. To send directly, configure the three VITE_EMAILJS variables in `.env.example` with your own EmailJS account and template. The chatbot requires `GROQ_API_KEY` as a server-only environment variable on Vercel; ordinary Vite dev does not run the serverless API. Protect the API against abuse with rate limits before enabling it publicly. Never expose the Groq key as a VITE_ variable.

## Security and deployment

The original lockfile is retained. Installation and npm audit could not complete in the editing environment because npm registry DNS/network access was unavailable. The original 16 reported vulnerabilities are unresolved. Run `npm.cmd audit`, review `npm.cmd audit fix --dry-run`, then apply compatible updates and test; do not use force blindly. The production build and visual behavior are not verified. Review the public resume for privacy before deploying.

After resolving the security and permission issues, import your own GitHub repository in Vercel. The included `vercel.json` uses Vite, npm ci, npm run build and dist. Set optional environment variables in Vercel project settings. No live deployment has been made.
