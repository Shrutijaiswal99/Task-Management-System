# Task Management Application

A production-ready full-stack task management application with secure authentication, CRUD operations, search, filtering, and pagination.

## Features

### Authentication & Security
- User registration and login with email/password
- JWT-based authentication via Supabase Auth
- Secure password handling
- Row Level Security (RLS) ensures users can only access their own tasks
- Automatic token refresh to maintain sessions

### Task Management
- **Create** new tasks with title and description
- **Read** tasks with pagination (10 per page)
- **Update** existing tasks
- **Delete** tasks with confirmation
- **Toggle** task status between pending and completed

### Advanced Features
- **Search**: Real-time search by task title
- **Filter**: Filter tasks by status (all, pending, completed)
- **Pagination**: Navigate through large task lists
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Real-time Updates**: Instant feedback for all operations
- **Toast Notifications**: Success and error messages

## Tech Stack

### Backend
- **Database**: PostgreSQL (Supabase)
- **Authentication**: Supabase Auth (JWT tokens)
- **ORM**: Supabase Client (direct PostgreSQL access)
- **Security**: Row Level Security policies

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Context API

## Project Structure

```
src/
├── components/
│   ├── Login.tsx              # Login page component
│   ├── Register.tsx           # Registration page component
│   └── TaskDashboard.tsx      # Main task management interface
├── contexts/
│   └── AuthContext.tsx        # Authentication context and hooks
├── lib/
│   └── supabase.ts           # Supabase client configuration
├── App.tsx                    # Main application component
├── main.tsx                   # Application entry point
└── index.css                  # Global styles with Tailwind
```

## Database Schema

### Tasks Table

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key (auto-generated) |
| user_id | uuid | Foreign key to auth.users |
| title | text | Task title (required) |
| description | text | Task description (optional) |
| status | text | 'pending' or 'completed' |
| created_at | timestamptz | Creation timestamp |
| updated_at | timestamptz | Last update timestamp |

### Security Policies

All operations are protected by Row Level Security:
- Users can only read their own tasks
- Users can only insert tasks with their own user_id
- Users can only update their own tasks
- Users can only delete their own tasks

## API Operations

All operations are handled through the Supabase client with automatic authentication:

### Authentication
- `POST /auth/signUp` - Register new user
- `POST /auth/signIn` - Login user
- `POST /auth/signOut` - Logout user

### Tasks
- `GET /tasks` - List tasks (with search, filter, pagination)
- `POST /tasks` - Create new task
- `PATCH /tasks/:id` - Update task
- `DELETE /tasks/:id` - Delete task
- `PATCH /tasks/:id/status` - Toggle task status

## Setup Instructions

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Environment variables are already configured in `.env`:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

5. Preview production build:
```bash
npm run preview
```

## Usage Guide

### Getting Started

1. **Register**: Create a new account with your email and password (minimum 6 characters)
2. **Login**: Sign in with your credentials
3. **Add Tasks**: Click the "Add Task" button to create new tasks
4. **Manage Tasks**:
   - Click the circle icon to toggle completion status
   - Click the edit icon to modify task details
   - Click the trash icon to delete tasks
5. **Search & Filter**: Use the search bar and filter dropdown to find specific tasks
6. **Navigate**: Use pagination controls to browse through your task list

### Features in Detail

#### Search
Type in the search bar to filter tasks by title in real-time.

#### Filter
Select from the dropdown:
- **All Tasks**: Show all tasks
- **Pending**: Show only incomplete tasks
- **Completed**: Show only completed tasks

#### Pagination
Navigate through tasks 10 at a time using Previous/Next buttons.

## Security Features

1. **Authentication Required**: All task operations require a valid user session
2. **Row Level Security**: Database-level security ensures data isolation
3. **JWT Tokens**: Secure, short-lived access tokens
4. **Automatic Refresh**: Sessions are maintained automatically
5. **Password Hashing**: Passwords are never stored in plain text
6. **SQL Injection Prevention**: All queries use parameterized statements

## Proof of Concept Screenshots

![1](PoC_Screenshots/1.png) <br/><br/>
![2](PoC_Screenshots/2.png) <br/><br/>
![3](PoC_Screenshots/3.png) <br/><br/>
![4](PoC_Screenshots/4.png) <br/><br/>
![5](PoC_Screenshots/5.png) <br/><br/>
![6](PoC_Screenshots/6.png) <br/><br/>
![7](PoC_Screenshots/7.png) <br/><br/>

## Performance Optimizations

- Indexed database columns for fast queries
- Pagination to limit data transfer
- Efficient re-rendering with React hooks
- Optimized bundle size with Vite
- Lazy loading of components

## Responsive Design

The application is fully responsive and works on:
- Desktop computers (1920px and above)
- Laptops (1366px - 1920px)
- Tablets (768px - 1366px)
- Mobile phones (320px - 768px)

## Error Handling

- Form validation with clear error messages
- Network error handling
- Authentication error feedback
- Database operation error handling
- User-friendly error notifications

## Future Enhancements

Potential features for future versions:
- Task categories/tags
- Due dates and reminders
- Task priority levels
- Collaborative tasks (sharing with other users)
- Task attachments
- Dark mode
- Bulk operations
- Advanced sorting options
- Export tasks to CSV/PDF

## License

This project is open source and available for educational purposes.
