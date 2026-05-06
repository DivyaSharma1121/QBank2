# Architecture Decision Record (ADR)

## ADR-001: Service Layer Abstraction

**Status:** Implemented  
**Date:** 2024-01-23

### Problem
UI components needed to work independently from mock data while remaining ready for backend integration without major refactoring.

### Decision
Implement a service layer abstraction that:
1. Handles all data operations (CRUD, search, filtering)
2. Returns consistent response objects
3. Can be swapped (mock → real API) without component changes
4. Provides clear separation of concerns

### Implementation
- Created `ApiService` base class for common patterns
- Each domain (Quiz, Question, Import) has its own service
- Services use mock data initially with configurable delays
- Later, replace `simulateApiCall()` with HTTP requests

### Consequences
✅ Components remain API-agnostic  
✅ Easy to test with mock data  
✅ Clear migration path to real APIs  
✅ No duplication of API logic  

---

## ADR-002: Hook-Based Component Interface

**Status:** Implemented  
**Date:** 2024-01-23

### Problem
Multiple components need data in different ways. Need consistent, efficient data access.

### Decision
Create custom hooks that wrap service calls with state management:
- `useQuizzes()` - fetch with pagination
- `useCreateQuiz()` - create operation
- `useDeleteQuiz()` - delete operation
- Similar patterns for questions

### Implementation
Hooks handle:
- Loading state
- Error state
- Async operation management
- Auto-refetch on dependency changes

### Consequences
✅ Components use standard React patterns  
✅ Consistent error and loading handling  
✅ Easy to add caching later  
✅ Reusable across multiple components  

---

## ADR-003: Mock Data Shape Matches Backend Response

**Status:** Implemented  
**Date:** 2024-01-23

### Problem
If mock data structure differs from API responses, refactoring will be needed during backend integration.

### Decision
Design mock data to exactly match expected backend API responses:
- Include all fields (id, timestamps, metadata)
- Use realistic data types
- Structure nested objects like production

### Example
```javascript
// Good: Matches API structure
{
  id: "quiz-123",
  createdAt: "2024-01-23T10:00:00Z",
  questions: [...],
  settings: { ... }
}

// Bad: Temporary mock structure
{
  quizId: 123,
  created: "23/01/2024",
  qs: [...]
}
```

### Consequences
✅ Seamless API integration  
✅ No component refactoring needed  
✅ UI can be tested against realistic data  
✅ Backend can provide data in expected format  

---

## ADR-004: Modular Component Design

**Status:** Implemented  
**Date:** 2024-01-23

### Problem
Large monolithic components are hard to test, maintain, and reuse.

### Decision
Build small, focused components that:
- Have single responsibility
- Accept data via props (not side effects)
- Are backend-agnostic
- Can be composed together

### Example Component Hierarchy
```
QuizEditorPage
├── QuizSettingsPanel
│   ├── Input
│   ├── Select
│   └── Checkbox
├── QuestionSelector
│   ├── Modal
│   ├── Table
│   └── Checkbox
└── QuizPublishPanel
    ├── Badge
    ├── Alert
    └── Button
```

### Consequences
✅ Easy to test each component  
✅ Reusable across different pages  
✅ Clear prop contracts  
✅ Easy to refactor later  

---

## ADR-005: Utility Function Library

**Status:** Implemented  
**Date:** 2024-01-23

### Problem
Validation, formatting, and data manipulation logic scattered in components.

### Decision
Create centralized utility functions:
- Validation: `validateQuizTitle()`, `validateMarks()`
- Formatting: `formatDuration()`, `formatDate()`
- Transformations: `exportToCSV()`, `sortBy()`
- Helpers: `truncateText()`, `deepCopy()`

### Benefits
✅ Reusable across components  
✅ Testable without rendering  
✅ Consistent behavior  
✅ Easy to update logic in one place  

---

## ADR-006: JavaScript with JSDoc for Code Clarity

**Status:** Implemented  
**Date:** 2024-01-23

### Decision
Use JavaScript (ES6+) with JSDoc annotations for:
- Modern syntax
- Better IDE support
- Self-documenting code
- Early error detection

### Example Type Definitions
```javascript
/**
 * @typedef {Object} Quiz
 * @property {string} id
 * @property {string} title
 * @property {Question[]} questions
 * @property {QuizSettings} settings
 */

/**
 * @template T
 * @typedef {Object} ApiResponse
 * @property {boolean} success
 * @property {T} [data]
 * @property {string} [error]
 */
```

### Consequences
✅ Lighter codebase (no compilation step)  
✅ Good developer experience  
✅ Self-documenting code  
✅ Easier refactoring  

---

## Migration Path: Mock → API

### Phase 1: Current State (Mock)
```javascript
// services/quizService.js
async getAllQuizzes() {
  return this.simulateApiCall({...mockData});
}
```

### Phase 2: Real API
```javascript
// services/quizService.js
async getAllQuizzes() {
  try {
    const response = await this.http.get('/quizzes');
    return { success: true, data: response.data };
  } catch (error) {
    return this.handleError(error);
  }
}
```

**Components don't change** because they only use hooks and services.

---

## Testing Strategy

### Unit Tests
- Service methods (mock implementations)
- Utility functions
- Hook logic

### Integration Tests
- Component + Service interactions
- Form submissions
- Data filtering and pagination

### E2E Tests
- Full user workflows
- Quiz creation flow
- Import process
- Question management

---

## Performance Considerations

### Current Optimizations
- Pagination (10 items per page)
- Memoized components (React.memo)
- Lazy loading routes
- Debounced search

### Future Optimizations
- Virtual scrolling for large lists
- Service worker for caching
- Indexed search
- Batch operations

---

## Security Considerations

### Current
- Input validation on client
- No sensitive data in localStorage

### Future
- HTTPS only
- CSRF tokens
- Rate limiting
- Input sanitization for imports

---

## Maintenance

### Code Quality
- ESLint configured
- Prettier for formatting
- JSDoc annotations for code clarity
- Clear component APIs

### Documentation
- Type definitions documented
- Component prop contracts
- Service method comments
- Architecture decisions (this file)

---

## Future Enhancements

1. **Authentication:** Add JWT-based auth
2. **Authorization:** Role-based access control
3. **State Management:** Add Zustand for complex state
4. **Caching:** Implement query caching
5. **Real-time:** Add WebSocket for live updates
6. **Analytics:** Track user actions
7. **Error Tracking:** Sentry integration
