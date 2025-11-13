# MIT Manipal - School of Computing Website

A React web application for the School of Computing, MIT Manipal, powered by Supabase for authentication and content management.

## 🎨 Design Inspiration

- **Hero Section**: Stanford University style with fixed hero image
- **Layout**: Princeton CS academic structure
- **Branding**: MIT Manipal orange (#F7831E), dark gray (#2E2D29), and white

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Supabase account

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd mit-manipal-school-of-computing
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your Supabase credentials:
```
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

4. Set up Supabase database:

Run these SQL commands in your Supabase SQL Editor:

```sql
-- Faculty table
create table faculty (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  title text,
  bio text,
  photo_url text,
  created_at timestamptz default now()
);

-- Research table
create table research (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text,
  image_url text,
  created_at timestamptz default now()
);

-- News table
create table news (
  id uuid primary key default uuid_generate_v4(),
  title text,
  summary text,
  image_url text,
  published_at timestamptz default now()
);

-- Events table
create table events (
  id uuid primary key default uuid_generate_v4(),
  title text,
  date date,
  location text,
  description text,
  created_at timestamptz default now()
);
```

5. Add placeholder images:
   - Place `hero.jpg` in `/public/images/hero.jpg`
   - Place `logo.png` in `/public/logo.png`

6. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 📁 Project Structure

```
/src
  /components
    Hero.jsx          # Stanford-style fixed hero section
    Navbar.jsx        # Navigation with login functionality
    Research.jsx      # Research section with Supabase integration
    Faculty.jsx       # Faculty grid with cards
    News.jsx          # News & events with orange background
    Calendar.jsx      # Calendar with events
    Footer.jsx        # Footer component
  /pages
    Home.jsx          # Main home page
    Dashboard.jsx     # Protected dashboard route
  /lib
    supabaseClient.js # Supabase client configuration
  /styles
    index.css         # Global styles
/public
  /images
    hero.jpg          # Hero background image
  logo.png            # MIT logo
```

## 🔐 Authentication

- Login button in the top-right of the navbar
- Uses Supabase Auth (email + password)
- Protected `/dashboard` route (only accessible to authenticated users)
- Create test users in Supabase Auth dashboard

## 🎯 Features

- ✅ Stanford-style fixed hero section
- ✅ Princeton-style academic layout
- ✅ Dynamic content from Supabase (Faculty, Research, News, Events)
- ✅ Authentication with protected routes
- ✅ Responsive design
- ✅ MIT Manipal branding (orange, dark gray, white)

## 🚢 Deployment

### Frontend (Vercel)

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy

### Backend (Supabase)

Your Supabase project is already hosted. Just ensure:
- RLS (Row Level Security) policies are set appropriately
- Tables are created as per the schema above

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **Routing**: React Router v6
- **Deployment**: Vercel (frontend) + Supabase (backend)

## 📝 License

MIT License


