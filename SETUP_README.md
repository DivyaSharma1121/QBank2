# 📚 Quiz Platform Admin - Integration Setup Guide

A production-ready Quiz Management Admin Panel featuring Quiz Creation, Question CRUD, and Question Bank management. **Currently powered by mock data, designed for seamless backend integration.**

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Current State](#current-state)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Service Layer](#service-layer)
- [Integration Guide](#integration-guide)
- [API Contract](#api-contract)
- [Feature Modules](#feature-modules)
- [Development Workflow](#development-workflow)

---

## Overview

This module is **not a demo or isolated frontend prototype**. It's a scalable subsystem of the Quiz Platform built to:

✅ Work independently with mock data initially  
✅ Integrate seamlessly with backend APIs later  
✅ Follow production-level architecture patterns  
✅ Maintain clean separation of concerns  
✅ Support real-world features like import, filtering, pagination  

The key principle: **UI components never directly access data sources**. Everything flows through the service layer.

---

## Architecture

### Current: Mock Data Flow

```
UI Components
    ↓
Custom Hooks (useQuizzes, useQuestions, etc.)
    ↓
Service Layer (quizService, questionService, importService)
    ↓
Mock Data (simulated API responses)
```

### Future: API Integration

```
UI Components
    ↓
Custom Hooks (useQuizzes, useQuestions, etc.)  [NO CHANGES]
    ↓
Service Layer (quizService, questionService, importService)  [MODIFIED]
    ↓
HTTP Requests (Axios/Fetch)
    ↓
Backend APIs
```

**Notice:** Only the service layer changes. Components remain untouched.

---

## Current State

### ✅ Implemented Features

**T8 - Quiz Creation & Edit UI**
- Create new quizzes with full settings
- Edit existing quizzes
- Configure quiz duration, marks, passing score
- Shuffle options, negative marking settings
- Publish/Archive quizzes
- Question selection interface

**T9 - Question CRUD & Import System**
- Create/Edit/Delete questions
- Support for 4 question types (Multiple Choice, True/False, Short Answer, Paragraph)
- Dynamic option handling
- Question validation
- Bulk delete operations
- CSV/JSON import parsing (local)
- Import error reporting with row/field details

**T10 - Question Bank UI**
- Searchable question list
- Filter by category, difficulty, type
- Sorting and pagination
- Question preview with metadata
- Bulk selection for operations
- Responsive table layout

### 🎨 UI/UX Features
- Modern dashboard design
- Responsive components
- Form validation
- Error handling
- Loading states
- Empty states
- Modal dialogs
- Accordion components
- Tabs interface

### 🏗️ Architecture Features
- Service layer abstraction
- Custom React hooks
- Mock data simulation
- Type-safe with TypeScript
- Modular components
- Utility functions
- Constants management
- Tailwind CSS styling

---

## Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint

# Format code
npm run format
```

Development server runs on `http://localhost:3000`

---

## Project Structure

```
src/
├── pages/                          # Page components
│   ├── DashboardPage.tsx          # Main dashboard (T8, T9, T10 overview)
│   ├── QuizManagementPage.tsx     # Quiz listing (T8)
│   ├── QuizEditorPage.tsx         # Quiz creation/edit (T8)
│   ├── QuestionManagementPage.tsx # Question listing (T9)
│   └── QuestionBankPage.tsx       # Question bank (T10)
│
├── components/
│   ├── common/                     # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── FormInputs.tsx         # Input, Textarea, Select, Checkbox
│   │   ├── Layout.tsx             # Card, Badge, Alert, Spinner
│   │   ├── Modal.tsx              # Modal, Drawer, Tabs, Accordion
│   │   └── Table.tsx              # Table, Pagination
│   │
│   ├── quiz-builder/              # Quiz editing components
│   │   ├── QuizSettingsPanel.tsx
│   │   ├── QuestionSelector.tsx
│   │   └── QuizPublishPanel.tsx
│   │
│   ├── question-form/             # Question editing
│   │   └── QuestionForm.tsx
│   │
│   ├── question-bank/             # Question bank components
│   │   ├── FilterBar.tsx
│   │   └── QuestionPreview.tsx
│   │
│   └── import/                     # Import components
│       ├── FileUpload.tsx
│       └── ImportErrorView.tsx
│
├── services/                       # Service layer (API abstraction)
│   ├── ApiService.ts              # Base service class
│   ├── quizService.ts             # Quiz CRUD operations
│   ├── questionService.ts         # Question CRUD operations
│   ├── importService.ts           # File import handling
│   └── index.ts
│
├── hooks/                          # Custom React hooks
│   └── index.ts                    # useQuizzes, useQuestions, etc.
│
├── mock/                           # Mock data layer
│   └── data.ts                     # Mock quizzes, questions, helpers
│
├── utils/                          # Utility functions
│   └── index.ts                    # Validation, formatting, export functions
│
├── constants/                      # Application constants
│   └── index.ts                    # DIFFICULTY_LEVELS, QUESTION_TYPES, etc.
│
├── types/                          # TypeScript type definitions
│   └── index.ts                    # Quiz, Question, ImportResult, etc.
│
├── store/                          # State management (ready for Zustand)
│   └── (empty - ready for integration)
│
├── App.tsx                         # Main app with routing
├── main.tsx                        # Entry point
└── index.css                       # Global styles & Tailwind

config/
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.cjs
└── index.html
```

---

## Service Layer

### How It Works

Services are the **single source of truth** for data operations. They:
- Handle all CRUD operations
- Simulate API calls with configurable delays
- Return consistent response objects
- Can be swapped with real APIs without changing components

### Quiz Service

```typescript
// services/quizService.ts
class QuizService extends ApiService {
  async getAllQuizzes(params?: PaginationParams): Promise<ApiResponse<PaginatedResponse<Quiz>>>
  async getQuizById(quizId: string): Promise<ApiResponse<Quiz>>
  async createQuiz(quizData: Partial<Quiz>): Promise<ApiResponse<Quiz>>
  async updateQuiz(quizId: string, quizData: Partial<Quiz>): Promise<ApiResponse<Quiz>>
  async deleteQuiz(quizId: string): Promise<ApiResponse<{ success: boolean }>>
  async publishQuiz(quizId: string): Promise<ApiResponse<Quiz>>
  async archiveQuiz(quizId: string): Promise<ApiResponse<Quiz>>
  async addQuestionsToQuiz(quizId: string, questionIds: string[]): Promise<ApiResponse<Quiz>>
  async getQuizStats(): Promise<ApiResponse<any>>
}
```

### Question Service

```typescript
// services/questionService.ts
class QuestionService extends ApiService {
  async getAllQuestions(params?: PaginationParams & Partial<FilterOptions>): Promise<...>
  async getQuestionById(questionId: string): Promise<ApiResponse<Question>>
  async createQuestion(questionData: Partial<Question>): Promise<ApiResponse<Question>>
  async updateQuestion(questionId: string, questionData: Partial<Question>): Promise<...>
  async deleteQuestion(questionId: string): Promise<ApiResponse<{ success: boolean }>>
  async deleteQuestions(questionIds: string[]): Promise<ApiResponse<{ deleted: number }>>
  async searchQuestions(searchTerm: string, filters?: Partial<FilterOptions>): Promise<...>
  async getQuestionsByCategory(category: string): Promise<ApiResponse<Question[]>>
  async getQuestionsByDifficulty(difficulty: string): Promise<ApiResponse<Question[]>>
  async validateQuestion(questionData: Partial<Question>): Promise<...>
  async getCategories(): Promise<ApiResponse<string[]>>
  async getTags(): Promise<ApiResponse<string[]>>
  async getQuestionStats(): Promise<ApiResponse<any>>
}
```

### Import Service

```typescript
// services/importService.ts
class ImportService extends ApiService {
  async parseCSV(file: File): Promise<ApiResponse<ImportedRow[]>>
  async parseJSON(file: File): Promise<ApiResponse<ImportedRow[]>>
  validateFile(file: File, maxSize?: number): ApiResponse<boolean>
  async importQuestions(file: File): Promise<ApiResponse<ImportResult>>
  async generatePreview(file: File, maxRows?: number): Promise<ApiResponse<any>>
  getImportTemplate(format: 'csv' | 'json'): string
}
```

---

## Integration Guide

### Step 1: Prepare Backend APIs

Ensure your backend provides these endpoints:

#### Quiz Endpoints
```
GET    /api/quizzes                    # List all quizzes (paginated)
POST   /api/quizzes                    # Create quiz
GET    /api/quizzes/:id                # Get single quiz
PUT    /api/quizzes/:id                # Update quiz
DELETE /api/quizzes/:id                # Delete quiz
POST   /api/quizzes/:id/publish        # Publish quiz
POST   /api/quizzes/:id/archive        # Archive quiz
POST   /api/quizzes/:id/questions      # Add questions to quiz
GET    /api/quizzes/stats              # Get statistics
```

#### Question Endpoints
```
GET    /api/questions                  # List all questions (paginated)
POST   /api/questions                  # Create question
GET    /api/questions/:id              # Get single question
PUT    /api/questions/:id              # Update question
DELETE /api/questions/:id              # Delete question
DELETE /api/questions/bulk             # Bulk delete (POST with IDs)
GET    /api/questions/search           # Search questions
GET    /api/questions/categories       # Get all categories
GET    /api/questions/tags             # Get all tags
POST   /api/questions/validate         # Validate question
GET    /api/questions/stats            # Get statistics
```

#### Import Endpoints
```
POST   /api/import/preview             # Preview import file
POST   /api/import/questions           # Import questions (async recommended)
GET    /api/import/template/:format    # Get import template (csv/json)
```

### Step 2: Replace Mock Data in Services

**Before:**
```typescript
// services/quizService.ts
async getAllQuizzes(params?: PaginationParams) {
  // Returns mock data simulation
  return this.simulateApiCall({...});
}
```

**After:**
```typescript
// services/quizService.ts
private http = axios.create({ baseURL: API_BASE_URL });

async getAllQuizzes(params?: PaginationParams) {
  try {
    const response = await this.http.get('/quizzes', { params });
    return { success: true, data: response.data };
  } catch (error) {
    return this.handleError(error);
  }
}
```

### Step 3: Update API Configuration

```typescript
// In env file or constants
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// services/ApiService.ts
constructor(baseUrl: string = API_BASE_URL) {
  this.baseUrl = baseUrl;
  // Initialize axios or fetch
}
```

### Step 4: Test Integration

No component code needs to change. Just verify:
- ✅ Quiz creation saves to database
- ✅ Question CRUD syncs correctly
- ✅ Import processes files on backend
- ✅ Filtering/pagination works
- ✅ Error handling displays correctly

---

## API Contract

All services follow this response format:

```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
```

### Example: Quiz Creation

**Request:**
```json
{
  "title": "JavaScript Fundamentals",
  "description": "Basic concepts of JavaScript",
  "category": "Programming",
  "difficulty": "medium",
  "duration": 30,
  "totalMarks": 100,
  "passingScore": 60,
  "settings": { ... }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "quiz-123",
    "title": "JavaScript Fundamentals",
    "createdAt": "2024-01-23T10:00:00Z",
    "updatedAt": "2024-01-23T10:00:00Z",
    ...
  }
}
```

---

## Feature Modules

### T8: Quiz Creation & Edit UI

**Location:** `src/pages/QuizEditorPage.tsx`  
**Components:** `QuizSettingsPanel`, `QuestionSelector`, `QuizPublishPanel`

**Features:**
- Create new quizzes
- Edit existing quizzes
- Configure all settings
- Select questions
- Preview publish state

**Service Methods Used:**
- `quizService.createQuiz()`
- `quizService.updateQuiz()`
- `quizService.publishQuiz()`
- `questionService.getAllQuestions()`

### T9: Question CRUD & Import

**Location:** `src/pages/QuestionManagementPage.tsx`  
**Components:** `QuestionForm`, `FileUpload`, `ImportErrorView`

**Features:**
- Create/Edit/Delete questions
- Support multiple question types
- Dynamic option management
- CSV/JSON import
- Import error reporting
- Bulk operations

**Service Methods Used:**
- `questionService.createQuestion()`
- `questionService.updateQuestion()`
- `questionService.deleteQuestion()`
- `importService.parseCSV()`
- `importService.parseJSON()`
- `importService.importQuestions()`

### T10: Question Bank UI

**Location:** `src/pages/QuestionBankPage.tsx`  
**Components:** `FilterBar`, `QuestionPreview`, `Table`, `Pagination`

**Features:**
- Browse all questions
- Filter by category, difficulty, type
- Search by text
- Pagination
- Bulk selection
- Delete selected questions
- Responsive layout

**Service Methods Used:**
- `questionService.getAllQuestions()`
- `questionService.searchQuestions()`
- `questionService.deleteQuestion()`
- `questionService.deleteQuestions()`

---

## Development Workflow

### Adding a New Feature

**1. Define Types** (`src/types/index.ts`)
```typescript
interface NewEntity {
  id: string;
  name: string;
  // ...
}
```

**2. Create Service** (`src/services/newService.ts`)
```typescript
class NewService extends ApiService {
  async getAllItems(): Promise<...> { }
  async createItem(data): Promise<...> { }
}
```

**3. Create Hook** (`src/hooks/index.ts`)
```typescript
export const useNewItems = () => {
  // Use service, manage state
};
```

**4. Build Component** (`src/components/new/NewComponent.tsx`)
```typescript
const NewComponent = () => {
  const { data, loading } = useNewItems();
  return <div>{/* Render component */}</div>;
};
```

**5. Add Page** (`src/pages/NewPage.tsx`)
```typescript
export const NewPage = () => {
  return <div><NewComponent /></div>;
};
```

**6. Add Route** (`src/App.tsx`)
```typescript
<Route path="/new" element={<NewPage />} />
```

---

## Deployment

### Build for Production

```bash
npm run build
# Output in ./dist directory
```

### Environment Variables

```env
REACT_APP_API_URL=https://api.quiz-platform.com
REACT_APP_NODE_ENV=production
```

### Deployment Options

- **Vercel:** `npm install -g vercel && vercel`
- **Netlify:** Connect GitHub repo to Netlify
- **Docker:** 
  ```dockerfile
  FROM node:18 AS builder
  WORKDIR /app
  COPY . .
  RUN npm install && npm run build
  
  FROM nginx:alpine
  COPY --from=builder /app/dist /usr/share/nginx/html
  EXPOSE 80
  ```

---

## Troubleshooting

### Common Issues

**Q: Mock data not showing?**
A: Check `src/mock/data.ts` - ensure mock data is populated

**Q: Services not returning data?**
A: Verify service methods are being called in hooks correctly

**Q: Components not updating after API call?**
A: Ensure you're calling `refetch()` or updating state properly

**Q: Types not matching?**
A: Check `src/types/index.ts` - ensure all interfaces match your API

---

## Performance Tips

- Use React.memo for expensive components
- Implement virtualization for large lists
- Lazy load pages with React.lazy()
- Debounce search inputs
- Use pagination instead of loading all data
- Implement proper error boundaries

---

## Security Notes

- ⚠️ Never store sensitive data in localStorage without encryption
- Validate all user inputs on backend
- Use HTTPS for all API calls
- Implement proper authentication/authorization
- Sanitize CSV/JSON imports
- Implement rate limiting on backend

---

## Next Steps

1. **Backend Integration:** Implement the API endpoints (see API Contract)
2. **Authentication:** Add login/session management
3. **Error Handling:** Implement comprehensive error logging
4. **Testing:** Add unit tests and E2E tests
5. **Monitoring:** Set up error tracking and analytics
6. **Documentation:** Maintain API documentation

---

## Support & Documentation

- **TypeScript Types:** See `src/types/index.ts`
- **Service Documentation:** See individual service files
- **Component Props:** Check component files for prop interfaces
- **Configuration:** See `src/constants/index.ts`

---

## License

This project is part of the Quiz Platform system.

---

**Ready to integrate? Start with Step 1 in the [Integration Guide](#integration-guide)!**
