# Clean Architecture Diagram

## Personal Task Manager System

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                                                                              │
│                           ┌───────────────────────┐                          │
│                           │   DOMAIN LAYER        │                          │
│                           │   (Business Rules)    │                          │
│                           │                       │                          │
│                           │  ┌─────────────────┐  │                          │
│                           │  │     Task        │  │                          │
│                           │  │   (Entity)      │  │                          │
│                           │  └─────────────────┘  │                          │
│                           │  ┌─────────────────┐  │                          │
│                           │  │ TaskId          │  │                          │
│                           │  │ TaskStatus      │  │                          │
│                           │  │ (Value Objects) │  │                          │
│                           │  └─────────────────┘  │                          │
│                           └───────────────────────┘                          │
│                                     ▲                                        │
│                                     │ depends on                             │
│                           ┌─────────┴─────────────┐                          │
│                           │  APPLICATION LAYER    │                          │
│                           │  (Use Cases)          │                          │
│                           │                       │                          │
│                           │  ┌─────────────────┐  │                          │
│                           │  │ CreateTask      │  │                          │
│                           │  │ UpdateTaskStatus│  │                          │
│                           │  │ GetTasksByStatus│  │                          │
│                           │  │ DeleteTask      │  │                          │
│                           │  └─────────────────┘  │                          │
│                           │  ┌─────────────────┐  │                          │
│                           │  │ TaskRepository  │◄─┼──────────────┐           │
│                           │  │ (Port/Interface)│  │              │           │
│                           │  └─────────────────┘  │              │           │
│                           │  ┌─────────────────┐  │              │           │
│                           │  │ DTOs:           │  │              │           │
│                           │  │ CreateTaskReq   │  │              │           │
│                           │  │ TaskResponse    │  │              │           │
│                           │  └─────────────────┘  │              │ implements
│                           └───────────────────────┘              │           │
│                                     ▲                            │           │
│             ┌───────────────────────┴───────────────────────┐    │           │
│             │                                               │    │           │
│   ┌─────────┴─────────────┐                   ┌─────────────┴────┴───────┐   │
│   │  PRESENTATION LAYER   │                   │   INFRASTRUCTURE LAYER   │   │
│   │  (Controllers)        │                   │   (Frameworks & Drivers) │   │
│   │                       │                   │                          │   │
│   │  ┌─────────────────┐  │                   │  ┌────────────────────┐  │   │
│   │  │ TaskController  │  │                   │  │ InMemoryTaskRepo   │  │   │
│   │  │ (REST API)      │  │                   │  │ (implements Port)  │  │   │
│   │  └─────────────────┘  │                   │  └────────────────────┘  │   │
│   │  ┌─────────────────┐  │                   │  ┌────────────────────┐  │   │
│   │  │ HttpTaskRequest │  │                   │  │ InMemoryStorage    │  │   │
│   │  │ (DTO)           │  │                   │  │ (Persistence)      │  │   │
│   │  └─────────────────┘  │                   │  └────────────────────┘  │   │
│   │  ┌─────────────────┐  │                   │                          │   │
│   │  │ index.html      │  │                   │  Uses: Express.js        │   │
│   │  │ (Web UI)        │  │                   │                          │   │
│   │  └─────────────────┘  │                   │                          │   │
│   │                       │                   │                          │   │
│   │  Uses: Express.js     │                   │                          │   │
│   └───────────────────────┘                   └──────────────────────────┘   │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘

                    ═══════════════════════════════════════
                           DEPENDENCY RULE FLOW
                    ═══════════════════════════════════════
                    
                    Outer layers ──────────► Inner layers
                    
                    Presentation ──► Application ──► Domain
                    Infrastructure ──► Application ──► Domain
                    
                    ✓ Dependencies ONLY point inward
                    ✓ Domain has ZERO external dependencies
                    ✓ Application depends only on Domain
                    ✓ Infrastructure implements Application interfaces
```

## Dependency Flow Diagram

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Client    │────►│  Controller │────►│  Use Case   │
│  (Browser)  │     │             │     │             │
└─────────────┘     └─────────────┘     └──────┬──────┘
                                               │
                                               ▼
                          ┌────────────────────────────────────┐
                          │           Task Entity              │
                          │  (Business Rules Embedded)         │
                          └────────────────────────────────────┘
                                               ▲
                                               │
                    ┌──────────────────────────┴──────────────────────────┐
                    │                                                      │
                    ▼                                                      ▼
         ┌──────────────────┐                              ┌──────────────────┐
         │  TaskRepository  │ ◄────── implements ─────────►│ InMemoryTaskRepo │
         │   (Interface)    │                              │ (Implementation) │
         └──────────────────┘                              └──────────────────┘
              Application                                     Infrastructure
```
