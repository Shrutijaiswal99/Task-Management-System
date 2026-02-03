# API Documentation

## Overview

This Task Management Application uses Supabase as the backend, providing a secure REST API through the Supabase JavaScript client. All operations are protected by Row Level Security (RLS) policies.

## Authentication

### Base Configuration

```typescript
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  VITE_SUPABASE_URL,
  VITE_SUPABASE_ANON_KEY
);
```

### Register User

**Method**: `signUp`

**Request**:
```typescript
const { data, error } = await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'securepassword123'
});
```

**Response**:
```typescript
{
  data: {
    user: {
      id: 'uuid',
      email: 'user@example.com',
      created_at: 'timestamp'
    },
    session: {
      access_token: 'jwt_token',
      refresh_token: 'refresh_token'
    }
  },
  error: null
}
```

**Error Responses**:
- `400`: Invalid email or password format
- `422`: User already exists

---

### Login User

**Method**: `signInWithPassword`

**Request**:
```typescript
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'securepassword123'
});
```

**Response**:
```typescript
{
  data: {
    user: {
      id: 'uuid',
      email: 'user@example.com'
    },
    session: {
      access_token: 'jwt_token',
      refresh_token: 'refresh_token'
    }
  },
  error: null
}
```

**Error Responses**:
- `400`: Invalid credentials
- `401`: Email not confirmed (if email confirmation is enabled)

---

### Logout User

**Method**: `signOut`

**Request**:
```typescript
const { error } = await supabase.auth.signOut();
```

**Response**:
```typescript
{
  error: null
}
```

---

### Get Current Session

**Method**: `getSession`

**Request**:
```typescript
const { data: { session }, error } = await supabase.auth.getSession();
```

**Response**:
```typescript
{
  data: {
    session: {
      access_token: 'jwt_token',
      user: {
        id: 'uuid',
        email: 'user@example.com'
      }
    }
  },
  error: null
}
```

---

## Task Management

All task operations require authentication. The user's JWT token is automatically included in requests.

### List Tasks

**Method**: Query with filters

**Request**:
```typescript
const { data, error, count } = await supabase
  .from('tasks')
  .select('*', { count: 'exact' })
  .order('created_at', { ascending: false })
  .range(0, 9);  // Pagination: first 10 items
```

**With Filters**:
```typescript
// Filter by status
.eq('status', 'pending')

// Search by title
.ilike('title', '%search term%')

// Pagination
.range(10, 19)  // Items 11-20
```

**Response**:
```typescript
{
  data: [
    {
      id: 'uuid',
      user_id: 'uuid',
      title: 'Complete project',
      description: 'Finish the task manager',
      status: 'pending',
      created_at: '2024-01-01T12:00:00Z',
      updated_at: '2024-01-01T12:00:00Z'
    }
  ],
  count: 25,
  error: null
}
```

**Error Responses**:
- `401`: Unauthorized (no valid session)
- `500`: Database error

---

### Create Task

**Method**: Insert

**Request**:
```typescript
const { data, error } = await supabase
  .from('tasks')
  .insert({
    title: 'New Task',
    description: 'Task description',
    user_id: user.id
  });
```

**Response**:
```typescript
{
  data: null,
  error: null
}
```

**Error Responses**:
- `400`: Missing required fields (title, user_id)
- `401`: Unauthorized
- `403`: RLS policy violation (user_id mismatch)

---

### Get Single Task

**Method**: Query by ID

**Request**:
```typescript
const { data, error } = await supabase
  .from('tasks')
  .select('*')
  .eq('id', taskId)
  .maybeSingle();
```

**Response**:
```typescript
{
  data: {
    id: 'uuid',
    user_id: 'uuid',
    title: 'Task title',
    description: 'Task description',
    status: 'pending',
    created_at: '2024-01-01T12:00:00Z',
    updated_at: '2024-01-01T12:00:00Z'
  },
  error: null
}
```

**Error Responses**:
- `401`: Unauthorized
- `404`: Task not found or access denied

---

### Update Task

**Method**: Update

**Request**:
```typescript
const { data, error } = await supabase
  .from('tasks')
  .update({
    title: 'Updated title',
    description: 'Updated description'
  })
  .eq('id', taskId);
```

**Response**:
```typescript
{
  data: null,
  error: null
}
```

**Error Responses**:
- `400`: Invalid data
- `401`: Unauthorized
- `403`: Not owner of task
- `404`: Task not found

---

### Toggle Task Status

**Method**: Update status field

**Request**:
```typescript
const { data, error } = await supabase
  .from('tasks')
  .update({ status: 'completed' })
  .eq('id', taskId);
```

**Valid Status Values**:
- `pending`
- `completed`

**Response**:
```typescript
{
  data: null,
  error: null
}
```

**Error Responses**:
- `400`: Invalid status value
- `401`: Unauthorized
- `403`: Not owner of task

---

### Delete Task

**Method**: Delete

**Request**:
```typescript
const { data, error } = await supabase
  .from('tasks')
  .delete()
  .eq('id', taskId);
```

**Response**:
```typescript
{
  data: null,
  error: null
}
```

**Error Responses**:
- `401`: Unauthorized
- `403`: Not owner of task
- `404`: Task not found

---

## Query Parameters

### Pagination

```typescript
// Page 1 (items 0-9)
.range(0, 9)

// Page 2 (items 10-19)
.range(10, 19)

// General formula
const from = (page - 1) * limit;
const to = from + limit - 1;
.range(from, to)
```

### Filtering

```typescript
// Exact match
.eq('status', 'pending')

// Pattern match (case-insensitive)
.ilike('title', '%search%')

// Multiple filters
.eq('status', 'pending')
.ilike('title', '%search%')
```

### Sorting

```typescript
// Descending order (newest first)
.order('created_at', { ascending: false })

// Ascending order (oldest first)
.order('created_at', { ascending: true })

// Multiple sort fields
.order('status', { ascending: true })
.order('created_at', { ascending: false })
```

---

## Error Handling

### Common Error Codes

| Code | Description | Solution |
|------|-------------|----------|
| 400 | Bad Request | Check input validation |
| 401 | Unauthorized | User needs to login |
| 403 | Forbidden | RLS policy violation |
| 404 | Not Found | Resource doesn't exist |
| 500 | Server Error | Contact support |

### Error Response Format

```typescript
{
  error: {
    message: 'Error description',
    details: 'Additional details',
    hint: 'Suggestion to fix',
    code: 'ERROR_CODE'
  }
}
```

---

## Security

### Row Level Security Policies

#### Select Policy
```sql
CREATE POLICY "Users can read own tasks"
  ON tasks FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);
```

#### Insert Policy
```sql
CREATE POLICY "Users can insert own tasks"
  ON tasks FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);
```

#### Update Policy
```sql
CREATE POLICY "Users can update own tasks"
  ON tasks FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
```

#### Delete Policy
```sql
CREATE POLICY "Users can delete own tasks"
  ON tasks FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);
```

### Authentication Flow

1. User submits credentials
2. Supabase validates and returns JWT tokens
3. Access token stored in memory
4. Refresh token stored in browser storage
5. Access token automatically included in requests
6. RLS policies enforce data isolation

---

## Rate Limits

Supabase applies the following rate limits:

- **Authentication**: 30 requests per hour per IP
- **Database Operations**: Based on your plan
- **API Requests**: Based on your plan

---

## Best Practices

1. **Always use maybeSingle()** for single record queries to handle null results gracefully
2. **Implement pagination** for large datasets
3. **Add loading states** during async operations
4. **Handle errors** with user-friendly messages
5. **Validate input** before making requests
6. **Use TypeScript types** for better type safety
7. **Cache results** when appropriate
8. **Implement optimistic updates** for better UX

---

## Example Usage

### Complete Task Workflow

```typescript
// 1. Create a new task
const { error: createError } = await supabase
  .from('tasks')
  .insert({
    title: 'Learn TypeScript',
    description: 'Complete TypeScript tutorial',
    user_id: user.id
  });

// 2. Load tasks with search and filter
const { data: tasks, error: loadError } = await supabase
  .from('tasks')
  .select('*')
  .eq('status', 'pending')
  .ilike('title', '%typescript%')
  .order('created_at', { ascending: false })
  .range(0, 9);

// 3. Update task status
const { error: updateError } = await supabase
  .from('tasks')
  .update({ status: 'completed' })
  .eq('id', taskId);

// 4. Delete completed task
const { error: deleteError } = await supabase
  .from('tasks')
  .delete()
  .eq('id', taskId);
```

---

## TypeScript Types

```typescript
interface Task {
  id: string;
  user_id: string;
  title: string;
  description: string;
  status: 'pending' | 'completed';
  created_at: string;
  updated_at: string;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signUp: (email: string, password: string) => Promise<{ error: any }>;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
}
```
