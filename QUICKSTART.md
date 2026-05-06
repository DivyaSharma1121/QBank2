# Quick Start Guide

## Installation

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open browser to http://localhost:3000
```

## First Time Use

1. **Dashboard:** View overview of quizzes and statistics
2. **Create Quiz:** Go to Quizzes → Create Quiz
3. **Add Questions:** Go to Questions → New Question
4. **Manage Bank:** Go to Question Bank → Browse and filter

## File Structure Cheat Sheet

```
src/
├── pages/          → Main page components (QuizManagement, etc.)
├── components/     → Reusable UI components
├── services/       → Business logic & data access
├── hooks/          → Custom React hooks
├── mock/           → Mock data (gets replaced by real API later)
├── utils/          → Utility functions
├── constants/      → Constants and configurations
├── types/          → TypeScript type definitions
└── App.tsx         → Main app component with routing
```

## Common Tasks

### Adding a New Quiz
1. Click "Create Quiz" button
2. Fill in quiz details (title, category, etc.)
3. Select questions from question bank
4. Configure settings (shuffle, negative marking, etc.)
5. Click "Create Quiz"
6. From quiz list, click "Publish" to make it available

### Adding a New Question
1. Go to Questions page
2. Click "New Question"
3. Fill in question text
4. Add options (for multiple choice)
5. Mark correct answer
6. Click "Create Question"

### Importing Questions
1. Go to Questions page
2. Look for import button
3. Select CSV or JSON file
4. Review import preview
5. Confirm import

## Environment Variables

Create `.env` file:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Debugging

### In VS Code
- Set breakpoints in source code
- F5 to debug (if debugger is configured)
- Check browser DevTools (F12)

### Check Mock Data
Edit `src/mock/data.ts` to add/modify mock data

### Common Issues

**Blank page?** Check browser console for errors

**Data not updating?** Make sure to call `refetch()` after operations

**Styling issues?** Ensure Tailwind CSS is processing (check dist folder)

## Deployment

```bash
# Build for production
npm run build

# This creates a dist/ folder ready for deployment
```

Deploy `dist/` folder to:
- Vercel: Connect GitHub repo
- Netlify: Drag & drop dist folder
- Any static host (GitHub Pages, S3, etc.)

## Need Help?

1. Check SETUP_README.md for detailed integration guide
2. Check ARCHITECTURE.md for design decisions
3. Review component TypeScript interfaces for prop documentation
4. Check service files for available methods
