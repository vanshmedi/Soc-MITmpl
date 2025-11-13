# Setup Instructions

## Required Images

Before running the application, you need to add the following images:

1. **Hero Image** (`/public/images/hero.jpg`)
   - Should be a high-quality image (1920x1080 or larger recommended)
   - Will be used as the fixed background hero image
   - Suggestion: Use a campus photo or computing-related image

2. **Logo** (`/public/logo.png`)
   - MIT Manipal logo or School of Computing logo
   - Should be transparent background PNG
   - Will be displayed in the navbar

## Supabase Setup

1. Create a new Supabase project at https://supabase.com
2. Get your project URL and anon key from Settings > API
3. Create `.env.local` file in the root directory:
   ```
   VITE_SUPABASE_URL=your-project-url
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```

4. Run the SQL schema in Supabase SQL Editor (see README.md)

5. Enable Email Auth in Supabase:
   - Go to Authentication > Providers
   - Enable Email provider
   - Create test users in Authentication > Users

## Running the Application

```bash
npm install
npm run dev
```

Visit http://localhost:5173



