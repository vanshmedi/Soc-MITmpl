# Quick Reference Guide

## 🎯 Project Overview

This is a React + Supabase website for MIT Manipal's School of Computing, designed with:
- **Stanford-style** hero section (fixed background)
- **Princeton-style** academic layout
- **MIT Manipal** branding (orange #F7831E, dark gray #2E2D29, white)

## 📋 Quick Start Checklist

1. ✅ Project structure created
2. ✅ Configuration files set up
3. ⏳ Add images:
   - `/public/images/hero.jpg` (hero background)
   - `/public/logo.png` (navbar logo)
4. ⏳ Set up Supabase:
   - Create project
   - Run SQL schema (see README.md)
   - Configure auth
   - Create `.env.local` with credentials
5. ⏳ Install dependencies: `npm install`
6. ⏳ Run dev server: `npm run dev`

## 🗂️ Key Files

- `src/App.jsx` - Main app with routing and auth state
- `src/pages/Home.jsx` - Home page with all sections
- `src/components/` - All UI components
- `src/lib/supabaseClient.js` - Supabase configuration
- `.env.local` - Environment variables (create this)

## 🎨 Components

1. **Hero** - Fixed hero image with overlay text
2. **Navbar** - Navigation with login/logout
3. **Research** - Research section with image and content
4. **Faculty** - Faculty grid cards
5. **News** - News cards with orange background
6. **Calendar** - Calendar grid with events
7. **Footer** - Footer with links and info

## 🔐 Authentication

- Login button in navbar (top-right)
- Uses Supabase Auth
- Protected `/dashboard` route
- Create users in Supabase dashboard

## 📊 Database Tables

- `faculty` - Faculty members
- `research` - Research projects
- `news` - News articles
- `events` - Calendar events

## 🚀 Deployment

- Frontend: Vercel
- Backend: Supabase (already hosted)
- Add environment variables in Vercel dashboard

## 📝 Notes

- All content is dynamic from Supabase
- Hero image stays fixed while content scrolls
- Orange sticky bar below hero
- Fully responsive design
- No background videos or animations



