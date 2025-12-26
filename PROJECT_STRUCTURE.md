# ENSA-SMS Project Structure

## 📁 Directory Structure

```
gestion-pedagogique/
├── app/
│   ├── (auth)/                    # Auth route group
│   │   └── login/
│   │       └── page.tsx          # Login page
│   │
│   ├── (dashboard)/               # Dashboard route group
│   │   ├── admin/
│   │   │   ├── layout.tsx       # Admin layout
│   │   │   └── page.tsx         # Admin dashboard
│   │   ├── assistant/
│   │   │   ├── layout.tsx       # Assistant layout
│   │   │   └── page.tsx         # Assistant dashboard
│   │   └── teacher/
│   │       ├── layout.tsx       # Teacher layout
│   │       └── page.tsx        # Teacher dashboard
│   │
│   └── api/                      # API routes
│       ├── auth/
│       │   ├── login/route.ts   # Login endpoint
│       │   └── me/route.ts      # Current user endpoint
│       ├── courses/
│       │   └── modules/route.ts  # Modules CRUD
│       ├── schedules/
│       │   └── route.ts          # EmploiDuTemps CRUD
│       └── meetings/
│           └── route.ts         # Reunions CRUD
│
├── components/
│   ├── auth/
│   │   └── login-form.tsx       # Login form component
│   ├── dashboard/
│   │   ├── admin-dashboard.tsx   # Admin dashboard widget
│   │   ├── assistant-dashboard.tsx
│   │   └── teacher-dashboard.tsx
│   ├── forms/                    # Form components (to be added)
│   ├── layouts/
│   │   └── dashboard-layout.tsx  # Reusable dashboard layout
│   └── ui/                       # shadcn/ui components
│       ├── button.tsx
│       └── card.tsx
│
└── lib/
    ├── api/                      # API client functions
    │   ├── client.ts            # Base API client
    │   ├── auth.ts              # Auth API functions
    │   ├── courses.ts           # Courses API functions
    │   ├── schedules.ts          # Schedules API functions
    │   ├── meetings.ts          # Meetings API functions
    │   └── index.ts             # API exports
    ├── types/
    │   └── index.ts             # TypeScript interfaces
    └── utils.ts                 # Utility functions
```

## 🎯 TypeScript Interfaces

All interfaces are defined in `lib/types/index.ts`:

### User Types
- **BaseUser**: Base interface for all user types
- **Admin**: Extends BaseUser with permissions
- **ProfesseurAssistant**: Extends BaseUser with specialite and module relations
- **ProfesseurVacataire**: Extends BaseUser with contrat dates

### Formation Types
- **BaseFormation**: Base interface for formations
- **FormationInitiale**: Initial training with niveau
- **FormationContinue**: Continuing education with organisme and prix

### Core Entities
- **Module**: Course module with relations to Formation and Professors
- **CahierCharges**: Course specifications/syllabus
- **EmploiDuTemps**: Schedule/timetable entries
- **Reunion**: Meeting with participants and agenda

### Enums
- `UserRole`: admin, professeur_assistant, professeur_vacataire
- `UserStatus`: active, inactive, suspended
- `FormationType`: initiale, continue
- `FormationStatus`: active, archived, planned
- `ModuleStatus`: actif, inactif, en_preparation
- `JourSemaine`: lundi through dimanche
- `TypeSeance`: cours, td, tp, examen, reunion
- `ReunionType`: pedagogique, administrative, coordination, urgente
- `ReunionStatus`: planifiee, en_cours, terminee, annulee

## 🔌 API Client

The API client (`lib/api/client.ts`) provides:
- Automatic token management
- Type-safe request/response handling
- Error handling
- Base URL configuration

API functions are organized by domain:
- `authApi`: Authentication operations
- `coursesApi`: Modules and Formations management
- `schedulesApi`: EmploiDuTemps management
- `meetingsApi`: Reunions management

## 🎨 Components

### Authentication
- `LoginForm`: Mobile-first login form with validation

### Dashboards
- `AdminDashboard`: Admin-specific dashboard with full system stats
- `AssistantDashboard`: Assistant professor dashboard
- `TeacherDashboard`: Visiting professor dashboard

### Layouts
- `DashboardLayout`: Reusable layout with:
  - Mobile-responsive sidebar
  - Role-based navigation
  - User info display
  - Logout functionality

## 🛣️ Routes

### Public Routes
- `/login` - Authentication page

### Protected Routes (require authentication)
- `/admin` - Admin dashboard
- `/assistant` - Assistant professor dashboard
- `/teacher` - Visiting professor dashboard

### API Routes
- `POST /api/auth/login` - User authentication
- `GET /api/auth/me` - Get current user
- `GET /api/courses/modules` - List modules
- `POST /api/courses/modules` - Create module
- `GET /api/schedules` - List schedules
- `POST /api/schedules` - Create schedule
- `GET /api/meetings` - List meetings
- `POST /api/meetings` - Create meeting

## 📝 Next Steps

1. **Database Integration**: Connect API routes to actual database
2. **Authentication**: Implement JWT token validation
3. **Form Components**: Create forms for CRUD operations
4. **Additional Pages**: 
   - Module management pages
   - Formation management pages
   - Schedule calendar view
   - Meeting management
5. **Validation**: Add form validation with zod or similar
6. **State Management**: Consider adding Zustand or React Context for global state
7. **Error Handling**: Implement comprehensive error boundaries

## 🔐 Security Notes

- All API routes should validate authentication tokens
- Password hashing should be implemented server-side
- Role-based access control (RBAC) should be enforced
- Input validation and sanitization required
- CORS configuration for production

