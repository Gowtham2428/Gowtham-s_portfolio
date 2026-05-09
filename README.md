# Gowtham A — Developer Portfolio

A modern, premium-looking full-stack developer portfolio built with **Next.js 14**, **Tailwind CSS**, **Framer Motion**, and **TypeScript**.

![Preview](public/preview-placeholder.png)

---

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Language**: TypeScript
- **Forms**: Formspree
- **Deployment**: Vercel

---

## 📁 Folder Structure

```
gowtham-portfolio/
├── app/
│   ├── globals.css         # Global styles, fonts, utilities
│   ├── layout.tsx          # Root layout with metadata
│   └── page.tsx            # Home page (assembles all sections)
├── components/
│   ├── Navbar.tsx          # Sticky responsive navbar
│   ├── sections/
│   │   ├── Hero.tsx        # Hero with typing animation
│   │   ├── About.tsx       # About + interests
│   │   ├── Skills.tsx      # Skills grid with icons
│   │   ├── Projects.tsx    # Project cards
│   │   ├── Experience.tsx  # Timeline of internships + achievements
│   │   ├── GitHubStats.tsx # Live GitHub stat cards
│   │   ├── ResumeSection.tsx
│   │   ├── Contact.tsx     # Contact form via Formspree
│   │   └── Footer.tsx
│   └── ui/
│       ├── ScrollProgress.tsx
│       ├── CustomCursor.tsx
│       └── BackToTop.tsx
├── public/
│   ├── favicon.svg
│   └── Gowtham_A_Resume.pdf  ← PUT YOUR RESUME PDF HERE
├── tailwind.config.ts
├── next.config.js
├── tsconfig.json
└── package.json
```

---

## ⚙️ Setup & Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open in browser
http://localhost:3000
```

---

## 📋 Before Deploying — Checklist

### 1. Add your resume PDF
Place your resume at:
```
public/Gowtham_A_Resume.pdf
```

### 2. Set up Formspree (Contact Form)
1. Go to [formspree.io](https://formspree.io) and create a free account
2. Create a new form and copy your Form ID
3. Open `components/sections/Contact.tsx`
4. Replace `YOUR_FORMSPREE_ID` with your actual ID:
   ```ts
   const FORMSPREE_ID = "xabcdefg"; // your actual ID
   ```

### 3. Update GitHub username (if needed)
In `components/sections/GitHubStats.tsx`:
```ts
const USERNAME = "Gowtham2428"; // already set
```

---

## 🌐 Deploy on Vercel (Free)

1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Framework: **Next.js** (auto-detected)
5. Click **Deploy**

Your portfolio will be live at `your-project.vercel.app` in ~2 minutes!

### Custom Domain (optional)
Add your domain in Vercel → Project Settings → Domains.

---

## 🎨 Customization

| What | Where |
|------|-------|
| Colors / theme | `tailwind.config.ts` + `app/globals.css` |
| Personal info | Each section component in `components/sections/` |
| Projects | `components/sections/Projects.tsx` → `projects` array |
| Skills | `components/sections/Skills.tsx` → `categories` array |
| Experience | `components/sections/Experience.tsx` → `items` array |

---

## 📦 Key Dependencies

```json
"next": "14.2.5",
"framer-motion": "^11.3.8",
"react-type-animation": "^3.2.0",
"react-icons": "^5.2.1",
"react-intersection-observer": "^9.13.0",
"react-hot-toast": "^2.4.1"
```

---

Built by **Gowtham A** · [GitHub](https://github.com/Gowtham2428) · [LinkedIn](https://linkedin.com/in/gowtham-a)
