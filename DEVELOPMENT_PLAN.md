# Ship System MVP - Development Plan

## Phase 1: Foundation & Design System (Week 1)

### Goals
- Set up Next.js 14 project with TypeScript
- Implement Functional Minimal Tech design system
- Create core UI components
- Establish project structure

### Tasks
1. **Project Setup**
   - Initialize Next.js 14 with TypeScript
   - Configure Tailwind CSS with custom design tokens
   - Set up shadcn/ui components
   - Install required dependencies

2. **Design System Implementation**
   - Create CSS custom properties for colors and spacing
   - Implement Geist Mono typography system
   - Build component library (Cards, Status Labels, Progress Indicators)
   - Create layout components (Header, Navigation, Container)

3. **Core UI Components**
   - StatusLabel component (green/yellow/blue/red states)
   - ProgressIndicator (circular and linear)
   - TaskCard component
   - Navigation components
   - Form components

### Deliverables
- Working Next.js app with design system
- Component library with Storybook (optional)
- Responsive layout structure

---

## Phase 2: Core Functionality (Week 2)

### Goals
- Implement data models and state management
- Build idea queue system
- Create basic CRUD operations
- Add local storage persistence

### Tasks
1. **Data Models**
   - Define TypeScript interfaces for Project, Stage, User
   - Create data validation schemas
   - Implement state management (Zustand or Context)

2. **Idea Queue System**
   - Implement 3-idea limit logic
   - Create idea creation/editing forms
   - Build idea archive functionality
   - Add idea prioritization

3. **Stage Management**
   - Implement 10-day cycle stages
   - Create stage progression logic
   - Build stage completion tracking
   - Add stage validation rules

4. **Persistence**
   - Implement local storage for data
   - Add data migration system
   - Create backup/export functionality

### Deliverables
- Functional idea management system
- Working stage progression
- Data persistence layer

---

## Phase 3: Constraints & Lockouts (Week 3)

### Goals
- Implement time-based constraints
- Add lockout enforcement
- Build reality check system
- Create deadline management

### Tasks
1. **Time-Based Constraints**
   - Implement 7pm daily lockout
   - Create timezone handling
   - Add countdown timers
   - Build stage duration tracking

2. **Lockout Logic**
   - Enforce read-only state after lockout
   - Prevent retroactive completion
   - Add lockout notifications
   - Create lockout recovery system

3. **Reality Checks**
   - Implement scope validation prompts
   - Add "product vs feature" checks
   - Create 2-week feasibility validation
   - Build scope creep prevention

4. **Deadline Management**
   - Track stage deadlines
   - Send deadline reminders
   - Handle missed deadlines
   - Create deadline extension prevention

### Deliverables
- Working constraint system
- Enforced time-boxing
- Reality check integration

---

## Phase 4: Gamification & Polish (Week 4)

### Goals
- Implement XP and streak tracking
- Add progress visualization
- Polish UI/UX
- Prepare for deployment

### Tasks
1. **Gamification System**
   - Implement XP calculation
   - Add streak tracking
   - Create achievement system
   - Build progress visualization

2. **UI/UX Polish**
   - Refine animations and transitions
   - Improve responsive design
   - Add loading states
   - Optimize performance

3. **Testing & Quality**
   - Add unit tests for core logic
   - Implement integration tests
   - Add error handling
   - Create user testing plan

4. **Deployment**
   - Set up Vercel deployment
   - Configure environment variables
   - Add analytics tracking
   - Create deployment documentation

### Deliverables
- Complete MVP with gamification
- Deployed application
- Test coverage and documentation

---

## Technical Architecture

### Frontend Stack
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + CSS Custom Properties
- **Components:** shadcn/ui + custom components
- **State:** Zustand or React Context
- **Storage:** Local Storage + IndexedDB

### Key Features Implementation

#### Time-Boxed Stages
```typescript
interface Stage {
  id: string;
  name: string;
  duration: number; // in days
  startDate: Date;
  endDate: Date;
  isLocked: boolean;
  isCompleted: boolean;
}
```

#### Idea Queue
```typescript
interface Project {
  id: string;
  title: string;
  description: string;
  status: 'active' | 'archived' | 'completed';
  currentStage: number;
  stages: Stage[];
  createdAt: Date;
  xpEarned: number;
}
```

#### XP System
```typescript
interface UserProgress {
  totalXP: number;
  currentStreak: number;
  longestStreak: number;
  projectsCompleted: number;
  level: number;
}
```

## Success Metrics

- **Technical:** 100% TypeScript coverage, <3s load time
- **Functional:** All core features working, constraint enforcement
- **User Experience:** Intuitive navigation, clear progress indication
- **Performance:** Fast interactions, smooth animations

## Risk Mitigation

1. **Scope Creep:** Strict phase boundaries, no feature additions mid-phase
2. **Technical Debt:** Regular refactoring, clean code practices
3. **Time Management:** Daily progress tracking, buffer time built-in
4. **User Testing:** Early feedback integration, iterative improvements
