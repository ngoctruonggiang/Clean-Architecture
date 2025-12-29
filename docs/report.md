# Personal Task Manager - Report

## Clean Architecture Practice Assignment

---

## 1. Introduction

This report documents the implementation of a **Personal Task Manager System** following Uncle Bob's Clean Architecture principles. The system supports creating, updating, viewing, and deleting tasks with status management (TODO → DOING → DONE).

### Technology Stack
- **Language:** Node.js (JavaScript)
- **Framework:** Express.js (Presentation/Infrastructure only)
- **Storage:** In-memory
- **API:** REST

---

## 2. Architecture Overview

### 2.1 Layer Structure

The system is organized into four distinct layers:

| Layer | Responsibility | Dependencies |
|-------|---------------|--------------|
| **Domain** | Business rules, entities | None |
| **Application** | Use cases, orchestration | Domain only |
| **Infrastructure** | Data persistence | Application |
| **Presentation** | HTTP interface | Application |

### 2.2 Dependency Rule

All dependencies point **inward** toward the Domain layer:
- Domain layer has **zero external dependencies**
- Application layer depends only on Domain
- Infrastructure implements Application interfaces
- Presentation invokes Application use cases

---

## 3. Implementation Details

### 3.1 Domain Layer

**Entities:**
- `Task` - Core business entity with embedded validation rules

**Value Objects:**
- `TaskId` - Unique identifier wrapper
- `TaskStatus` - Enum (TODO, DOING, DONE) with transition rules

**Business Rules Implemented:**
1. Task title cannot be empty
2. Status transition DONE → TODO is forbidden
3. Only valid status values are accepted

### 3.2 Application Layer

**Use Cases:**
- `CreateTask` - Creates new task with TODO status
- `UpdateTaskStatus` - Validates and updates status
- `GetTasksByStatus` - Retrieves filtered task list
- `DeleteTask` - Removes task by ID

**Port Interface:**
- `TaskRepository` - Defines persistence contract

### 3.3 Infrastructure Layer

**Persistence:**
- `InMemoryStorage` - Generic key-value storage

**Repository:**
- `InMemoryTaskRepository` - Implements TaskRepository interface

### 3.4 Presentation Layer

**Controller:**
- `TaskController` - REST API endpoints

**DTOs:**
- `HttpTaskRequest` - Incoming request mapping

---

## 4. Pros and Cons Analysis

### 4.1 Advantages

| Advantage | Description |
|-----------|-------------|
| **Testability** | Business logic isolated in pure functions/classes |
| **Flexibility** | Easy to swap database or UI framework |
| **Maintainability** | Clear separation of concerns |
| **Independence** | Domain unaware of delivery mechanism |

### 4.2 Disadvantages

| Disadvantage | Description |
|--------------|-------------|
| **Verbosity** | More files and boilerplate code |
| **Complexity** | Steeper learning curve for small projects |
| **Indirection** | Multiple layers to trace for debugging |

---

## 5. Clean Architecture vs MVC Comparison

| Aspect | Clean Architecture | MVC |
|--------|-------------------|-----|
| **Business Logic** | In Domain/Use Cases | Often in Controller/Model |
| **Framework Coupling** | Minimal (outer layers only) | Often tightly coupled |
| **Testability** | High (pure domain) | Requires mocking framework |
| **Scalability** | Better for complex domains | Simpler for small apps |
| **Learning Curve** | Steeper | Familiar to most developers |

---

## 6. Key Decisions

### Why Constructor Injection?
Use cases are injected into controllers rather than imported directly. This:
- Enables unit testing with mock implementations
- Follows Dependency Inversion Principle
- Allows runtime configuration

### Why Interface in Application Layer?
The `TaskRepository` interface resides in Application (not Infrastructure) because:
- Use cases define what they need, not how it's implemented
- Inverts the dependency direction
- Infrastructure depends on Application, not vice versa

---

## 7. Conclusion

This implementation successfully demonstrates Clean Architecture principles:

✅ Four distinct layers with clear responsibilities  
✅ Dependency Rule strictly followed  
✅ Domain layer free of framework dependencies  
✅ Business rules embedded in entities  
✅ Dependency Injection for loose coupling  

The architecture provides a solid foundation for future enhancements such as database persistence, authentication, or alternative UI implementations without modifying core business logic.

---

## References

1. Martin, R. C. (2017). *Clean Architecture: A Craftsman's Guide to Software Structure and Design*
2. Martin, R. C. (2012). *The Clean Architecture* - blog.cleancoder.com
