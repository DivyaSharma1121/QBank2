# Technical Reference Card

## ðŸš€ Project Overview

**Quiz Platform Admin** - Production-ready Quiz Management Module  
**Status:** Feature Complete | API Integration Ready  
**Tech Stack:** React 18 + JavaScript (ES6+) + Tailwind CSS + Vite

---

## ðŸ“¦ Installation & Setup

```bash
# Clone and setup
git clone <repo>
cd quiz-platform-admin
npm install

# Development
npm run dev                 # Start dev server (localhost:3000)
npm run build              # Build for production
npm run lint               # Run ESLint
npm run format             # Format with Prettier

# Environment
cp .env.example .env       # Create env file
# Edit .env with your API URL
```

---

## ðŸ—‚ï¸ Key Files Reference

### Configuration
```
vite.config.js             # Vite build config
tailwind.config.js         # Tailwind theme
postcss.config.cjs         # CSS processing
package.json               # Dependencies & scripts
.gitignore                 # Git ignore rules
```

### Documentation
```
README.md                  # Project overview
SETUP_README.md           # Backend integration guide (IMPORTANT!)
ARCHITECTURE.md           # Design decisions & patterns
QUICKSTART.md             # Quick reference
```

### Source Code
```
src/
  App.js                  # Main app with routing
  main.js                 # Entry point
  index.css               # Global styles
  
  pages/                  # Page components
    DashboardPage.js
    QuizManagementPage.js
    QuizEditorPage.js
    QuestionManagementPage.js
    QuestionBankPage.js
  
  components/common/      # Reusable UI components (20+)
  components/quiz-builder/
  components/question-form/
  components/question-bank/
  components/import/
  
  services/               # Service layer (API abstraction)
  hooks/                  # Custom React hooks
  mock/                   # Mock data
  utils/                  # Utility functions
  constants/              # App constants
  types/                  # Type definitions (JSDoc)
```

---

## ðŸŽ¯ Three Main Modules

### T8: Quiz Creation & Edit
- **File:** `src/pages/QuizEditorPage.js`
- **Components:** QuizSettingsPanel, QuestionSelector, QuizPublishPanel
- **Features:** Create, edit, configure, publish quizzes
- **Services Used:** quizService, questionService

### T9: Question CRUD & Import
- **File:** `src/pages/QuestionManagementPage.js`
- **Components:** QuestionForm, FileUpload, ImportErrorView
- **Features:** Create/edit/delete questions, CSV/JSON import
- **Services Used:** questionService, importService

### T10: Question Bank
- **File:** `src/pages/QuestionBankPage.js`
- **Components:** FilterBar, QuestionPreview, Table, Pagination
- **Features:** Browse, filter, search, select questions
- **Services Used:** questionService

---

## ðŸ—ï¸ Architecture Patterns

### Service Layer (Mock â†’ API Migration)

```javascript
// Pattern: Services handle all data operations
class QuizService extends ApiService {
  // Currently: simulateApiCall(data)
  // Later: this.http.get/post/put/delete(url)
  async getAllQuizzes(): Promise<ApiResponse<Quiz[]>>
}

// Pattern: Consistent response format
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
```

### Custom Hooks (Data Access)

```javascript
// Pattern: Encapsulate service calls with state
export const useQuizzes = (params?) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    quizService.getAllQuizzes(params).then(response => {
      setData(response.data);
    });
  }, [params]);
  
  return { data, loading, error, refetch };
};
```

### Components (UI Only)

```javascript
// Pattern: Components receive data via props/hooks
const QuizList = () => {
  const { data: quizzes, loading } = useQuizzes();
  
  return (
    <Table columns={columns} data={quizzes} loading={loading} />
  );
};
```

---

## ðŸ“ Type Definitions

### Core Types
```javascript
// Quiz
interface Quiz {
  id: string;
  title: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  duration: number;
  totalMarks: number;
  questions: Question[];
  settings: QuizSettings;
  status: 'draft' | 'published' | 'archived';
}

// Question
interface Question {
  id: string;
  text: string;
  type: 'multiple-choice' | 'true-false' | 'short-answer' | 'paragraph';
  options: Option[];
  correctAnswer: string | string[];
  marks: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

// API Response
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
```

See `src/types/index.js` for all type definitions.

---

## ðŸ”§ Service Methods Quick Reference

### Quiz Service
```javascript
quizService.getAllQuizzes(params)         // List with pagination
quizService.getQuizById(id)               // Get single
quizService.createQuiz(data)              // Create
quizService.updateQuiz(id, data)          // Update
quizService.deleteQuiz(id)                // Delete
quizService.publishQuiz(id)               // Publish
quizService.archiveQuiz(id)               // Archive
quizService.getQuizStats()                // Statistics
```

### Question Service
```javascript
questionService.getAllQuestions(params)   // List with filters
questionService.getQuestionById(id)       // Get single
questionService.createQuestion(data)      // Create
questionService.updateQuestion(id, data)  // Update
questionService.deleteQuestion(id)        // Delete
questionService.deleteQuestions(ids)      // Bulk delete
questionService.searchQuestions(term)     // Search
questionService.getCategories()           // Get categories
questionService.getTags()                 // Get tags
```

### Import Service
```javascript
importService.parseCSV(file)              // Parse CSV
importService.parseJSON(file)             // Parse JSON
importService.validateFile(file)          // Validate
importService.importQuestions(file)       // Import & validate
importService.generatePreview(file)       // Preview
importService.getImportTemplate(format)   // Get template
```

---

## ðŸŽ¨ Component Library

### Common Components
```javascript
// Layout
<Card title="Title" action={<>}>
<Badge variant="success">Label</Badge>
<Alert type="error">Message</Alert>
<Spinner size="md" />
<EmptyState title="No data" />

// Forms
<Input label="Field" error="Error" />
<Textarea label="Text" rows={4} />
<Select label="Choose" options={[]} />
<Checkbox label="Check" />

// Interaction
<Button variant="primary" loading={false}>
<Modal isOpen={true} onClose={}>
<Drawer isOpen={true} position="right">
<Tabs tabs={[]} activeTab="" onChange={}>
<Accordion items={[]} />

// Data Display
<Table columns={[]} data={[]} />
<Pagination page={1} totalPages={10} />
```

---

## ðŸ”Œ Backend Integration Checklist

### Prerequisites
- [ ] Backend API ready
- [ ] All endpoints implemented (see SETUP_README.md)
- [ ] Response format matches type definitions
- [ ] CORS configured
- [ ] Authentication ready (optional but recommended)

### Integration Steps
1. [ ] Update `.env` with `REACT_APP_API_URL`
2. [ ] Install axios in services: `npm install axios`
3. [ ] Replace `simulateApiCall()` in each service with HTTP calls
4. [ ] Test CRUD operations end-to-end
5. [ ] Update error handling for real errors
6. [ ] Add loading/error indicators for slow networks

### Verification
- [ ] Create quiz flows through to database
- [ ] Questions save and retrieve correctly
- [ ] Filters and search work with real data
- [ ] Import processes files on backend
- [ ] Pagination works with large datasets
- [ ] Error messages display properly

---

## ðŸš¢ Deployment Checklist

### Pre-Deployment
- [ ] Update API URL in `.env`
- [ ] Test production build: `npm run build`
- [ ] Test in production environment
- [ ] Check browser console for errors
- [ ] Verify all links work
- [ ] Test on mobile devices
- [ ] Check performance (Network tab)

### Deployment
```bash
# Build
npm run build

# Option 1: Vercel
npm install -g vercel
vercel

# Option 2: Netlify
# Connect GitHub repo to Netlify

# Option 3: Traditional Host
# Upload dist/ folder to static hosting
```

### Post-Deployment
- [ ] Test main workflows
- [ ] Check for JavaScript errors
- [ ] Verify API calls work
- [ ] Monitor error tracking (if configured)
- [ ] Check performance metrics

---

## ðŸ› Debugging Guide

### Browser DevTools
- **Elements:** Check component structure
- **Console:** Look for errors/warnings
- **Network:** Monitor API calls
- **Performance:** Check load times

### Code Debugging
```javascript
// Add console logs
console.log('Data:', data);

// Use debugger
debugger; // pauses execution

// In DevTools
// Set breakpoints by clicking line numbers
// Step through code (F10/F11)
// Inspect variables
```

### Common Issues

| Issue | Solution |
|-------|----------|
| Blank page | Check console errors, reload cache |
| Data not loading | Verify API URL in .env, check Network tab |
| Styling broken | Ensure Tailwind processing (check dist/) |
| Types error | Check `src/types/` matches API response |
| Service error | Verify service method exists, check mock data |

---

## ðŸ“Š Performance Tips

### Development
- Use React DevTools to track renders
- Check Network tab for slow requests
- Use browser Performance tab

### Production
- Enable code splitting: Vite does this by default
- Minimize bundle size: Tree shaking enabled
- Use compression: Enable gzip on server
- Add caching headers: Configure CDN/server

---

## ðŸ”’ Security Considerations

### Current
- Client-side validation
- Code clarity with JSDoc annotations

### Recommended
- HTTPS for API calls
- Validate/sanitize on backend
- Implement rate limiting
- Add CSRF protection
- Use secure cookies for auth
- Implement proper error handling (no sensitive info in errors)

---

## ðŸ“š Documentation Index

| Document | When to Read |
|----------|--------------|
| README.md | Overview of project |
| SETUP_README.md | **Integrating with backend** |
| ARCHITECTURE.md | Understanding design decisions |
| QUICKSTART.md | Getting started quickly |
| This file | Quick reference during development |

---

## ðŸŽ“ Learning Paths

### Understanding the Code
1. Start: `src/App.js`
2. Then: `src/pages/DashboardPage.js`
3. Dive: `src/services/quizService.js`
4. Learn: `src/hooks/index.js`
5. Study: `src/components/common/Button.js`

### Adding a Feature
1. Define type in `src/types/`
2. Add method to service
3. Create hook in `src/hooks/`
4. Build component in `src/components/`
5. Add page in `src/pages/`
6. Add route in `src/App.js`

### Debugging API
1. Check `src/services/` for method
2. Verify mock data in `src/mock/`
3. Check component using hook
4. Test hook in browser DevTools
5. Trace error in service

---

## ðŸŽ¯ Quick Commands

```bash
# Install & run
npm install && npm run dev

# Build
npm run build

# Code quality
npm run lint              # Find issues
npm run format            # Auto-fix formatting

# Testing (when added)
npm run test             # Run tests
npm run test:coverage    # Coverage report

# Production deploy
npm run build && npm run preview  # Test production build
```

---

## ðŸ“ž Support & Help

- **Quick Help:** QUICKSTART.md
- **Integration Help:** SETUP_README.md
- **Architecture Questions:** ARCHITECTURE.md
- **Type Issues:** src/types/index.ts
- **Service Methods:** src/services/[service].ts

---

**Last Updated:** 2024-01-23  
**Project:** Quiz Platform Admin Module  
**Status:** Production Ready
