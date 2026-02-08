# 💕 Sweetheart Suite - A Romantic Proposal Website

A beautiful, interactive web application for a personalized marriage proposal experience. Built with React, TypeScript, Tailwind CSS, and Framer Motion.

## ✨ Features

- **Welcome Screen** - Personal greeting with custom message
- **Journey Section** - Heartfelt lines and memories
- **Photo Slideshow** - Animated photo gallery with fullscreen mode (10+ images)
- **Interactive Quiz** - Fun questions with encouraging feedback
- **Proposal Screen** - The big moment with confetti animation
- **Success Screen** - Celebration with animated heart

## 🚀 Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, shadcn/ui components
- **Animations**: Framer Motion
- **Backend**: Express.js (Node.js)
- **Database**: PostgreSQL with Drizzle ORM
- **Build Tool**: Vite

## 📋 Prerequisites

- Node.js 18+
- PostgreSQL 15+
- Git

## 🛠️ Local Setup

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd Sweetheart-Suite
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up PostgreSQL**
```bash
# Create database
createdb sweetheart_suite

# Start PostgreSQL service (if not running)
brew services start postgresql@15
```

4. **Create environment file**
```bash
# Create .env.local file
echo 'DATABASE_URL=postgresql://localhost/sweetheart_suite' > .env.local
```

5. **Run development server**
```bash
DATABASE_URL="postgresql://localhost/sweetheart_suite" PORT=3000 npm run dev
```

6. **Open in browser**
```
http://localhost:3000
```

## 📝 Customization

### Edit Personal Messages
- Edit `/client/src/pages/Home.tsx` to customize:
  - Welcome greeting
  - Journey section text
  - Quiz questions and options
  - Proposal message

### Add Your Photos
- Replace images in `/client/public/images/` with your own photos
- Keep the same filenames (gallery-1.jpg through gallery-10.jpg)

### Customize Colors & Styling
- Update Tailwind configuration in `tailwind.config.ts`
- Modify theme colors in CSS variables

## 🎯 Quiz Questions

The quiz includes 6 customizable questions. Edit in `Home.tsx`:
- Who is usually right?
- Who is the better cook?
- Who loves the other more?
- Who keeps bathroom clean?
- Who is more Chapli?
- Who is more Dodh Daahyi?

## 📸 Photo Slideshow Features

- Auto-play (4 seconds per slide)
- Manual navigation with arrow buttons
- Play/Pause control
- Fullscreen mode
- Thumbnail navigation
- Smooth fade transitions

## 🌐 Deployment to Netlify

### Using Netlify CLI:

1. **Install Netlify CLI**
```bash
npm install -g netlify-cli
```

2. **Build the project**
```bash
npm run build
```

3. **Deploy to Netlify**
```bash
netlify deploy --prod --dir dist
```

### Using GitHub + Netlify Auto-Deploy:

1. Push to GitHub
2. Connect repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Add environment variables in Netlify dashboard

## 🔐 Important Security Notes

- The `.env.local` file contains your database connection string
- **Never commit `.env.local` to GitHub** (it's in .gitignore)
- For Netlify, set environment variables through their dashboard
- The database API is disabled during frontend-only mode

## 🎉 Features in Detail

### Welcome Screen
- Personalized greeting
- Custom message
- Smooth animations

### Journey Section
- Beautiful card-based layout
- Icon-based visual hierarchy
- Emotional messages

### Photo Slideshow
- Large fullscreen images
- Animated transitions
- Auto-play with controls
- Mobile responsive

### Interactive Quiz
- 6 fun questions
- Encouraging messages after each answer
- Progress indicator
- Final results screen

### Proposal Screen
- Animated text
- Two action buttons
- Confetti celebration animation
- Smooth transitions

## 📱 Responsive Design

- Mobile-first approach
- Optimized for all screen sizes
- Touch-friendly buttons and controls
- Fullscreen photo viewing

## 🛠️ Available Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm start         # Start production server
npm run check     # Type checking with TypeScript
npm run db:push   # Push database schema
```

## 📦 Project Structure

```
├── client/                 # Frontend (React)
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # UI components
│   │   ├── hooks/         # Custom hooks
│   │   └── lib/           # Utilities
│   └── public/images/     # Photo gallery
├── server/                # Backend (Express)
├── shared/                # Shared types & schemas
├── package.json
└── README.md
```

## 💝 Making It Special

1. **Personalize the Messages** - Add your own inside jokes and memories
2. **Add Real Photos** - Replace with actual photos of you two
3. **Customize Colors** - Match your favorite colors
4. **Record a Message** - Add a short video or audio
5. **Add More Questions** - Include questions unique to your relationship

## 🚀 Deployment Checklist

- [ ] Personalize all text and messages
- [ ] Add your real photos
- [ ] Test on mobile devices
- [ ] Verify all animations work
- [ ] Set up database (if using API)
- [ ] Configure environment variables
- [ ] Deploy to Netlify/Vercel
- [ ] Test production version

## 📧 Support

For issues or customization help, refer to the component files or contact the developer.

## 💕 Special Note

This project is designed to make your proposal unforgettable. Take time to personalize every detail to make it truly special for your loved one.

---

**Made with ❤️ for a special moment**
