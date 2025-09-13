# 🚀 Ship System MVP

A constraint-driven, gamified project management system designed to help creators consistently ship projects by enforcing time-boxed stages, constraints, and accountability.

## ✨ Features

- **🎯 Project Management**: Create, update, archive, and delete projects with a 3-project limit
- **⏰ Time Constraints**: 7 PM daily lockout system to prevent overwork
- **🎮 Gamification**: XP rewards, achievements, streaks, and level progression
- **📊 Progress Tracking**: Visual progress indicators and deadline management
- **🎨 Design System**: Clean, functional UI with dedicated design system documentation
- **💾 Data Persistence**: LocalStorage with Zustand state management

## 🏗️ Tech Stack

- **Framework**: Next.js 15.5.3 with App Router
- **Language**: TypeScript with full type safety
- **Styling**: Tailwind CSS v4 with custom design tokens
- **Components**: shadcn/ui + custom components
- **State Management**: Zustand with localStorage persistence
- **Build**: Production-ready static generation

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/ship-system-mvp.git
cd ship-system-mvp

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## 📋 Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Main Ship System page
│   ├── design-system/     # Design system showcase
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── project-card.tsx  # Project management
│   └── user-progress.tsx # XP and level tracking
├── lib/                  # Utility functions
├── store/                # Zustand state management
└── types/                # TypeScript definitions
```

## 🎯 How It Works

1. **Create Projects**: Start with a reality check to ensure project viability
2. **10-Day Cycles**: Each project follows a structured 5-stage process
3. **Time Constraints**: Work is locked after 7 PM daily to prevent burnout
4. **Gamification**: Earn XP, unlock achievements, and level up as you ship
5. **Progress Tracking**: Visual indicators show your progress and deadlines

## 🏆 Achievements System

- **Milestone Achievements**: Complete projects and stages
- **Streak Achievements**: Maintain consistent daily activity
- **Speed Achievements**: Ship projects quickly
- **Consistency Achievements**: Regular progress over time
- **Special Achievements**: Unique accomplishments

## 🎨 Design Philosophy

Built on the "Functional Minimal Tech" design philosophy:
- **Simplicity**: Clean, uncluttered interface
- **Constraints**: Enforced limits to prevent overwork
- **Function**: Every element serves a purpose
- **Shipping**: Focus on delivery over perfection

## 📊 Performance

- **Bundle Size**: 154kB main page, 118kB design system
- **Build Time**: ~1 second
- **TypeScript**: 100% type coverage
- **Static Generation**: 6/6 pages generated

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Vercel will auto-detect Next.js settings
3. Deploy with one click

### Netlify
1. Connect your GitHub repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `.next`

## 📚 Documentation

- [Development Plan](./DEVELOPMENT_PLAN.md) - 4-phase development approach
- [Test Plan](./TEST_PLAN.md) - Comprehensive testing guide
- [GitHub Setup](./GITHUB_SETUP.md) - Deployment instructions
- [Design System](/design-system) - Component documentation

## 🤝 Contributing

This is an MVP project. Feel free to fork and extend with additional features!

## 📄 License

MIT License - feel free to use this project as a starting point for your own applications.

---

**Built with ❤️ for creators who want to ship consistently and avoid perfectionism paralysis.**
