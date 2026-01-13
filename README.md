# ACE SaaS - Frontend

Next.js frontend application with multi-tenant support, featuring CRM, Task Management, Website Builder, Forms, and Chat applications.

## Tech Stack

- **Framework**: Next.js 16
- **UI Library**: React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI, shadcn/ui
- **Rich Text**: TipTap Editor
- **Real-time**: Socket.IO Client
- **Forms**: React Hook Form + Zod
- **HTTP Client**: Axios
- **Payments**: Stripe
- **Drag & Drop**: @hello-pangea/dnd, @dnd-kit
- **Icons**: Lucide React, Heroicons
- **Testing**: Jest, React Testing Library

## Project Structure

```
frontend/
├── src/
│   ├── app/              # Next.js app directory
│   │   ├── admin/        # Admin portal
│   │   ├── tenant/       # Tenant applications
│   │   │   ├── apps/     # Various apps (CRM, Tasks, Forms, etc.)
│   │   │   └── settings/ # Tenant settings
│   │   └── website/      # Website builder
│   ├── components/       # Reusable components
│   ├── lib/             # Utility functions
│   └── hooks/           # Custom React hooks
├── public/              # Static assets
├── Dockerfile           # Docker configuration
├── docker-compose.yml   # Frontend service
├── package.json         # Dependencies
├── tsconfig.json        # TypeScript configuration
├── tailwind.config.js   # Tailwind configuration
└── .env.local          # Environment variables
```

## Quick Start

### Option 1: Docker

```bash
docker-compose up
```

Access at: http://localhost:3000

### Option 2: Local Development

1. **Install dependencies**:
```bash
npm install
```

2. **Configure environment**:
```bash
cp .env.local.example .env.local
# Edit .env.local with your configuration
```

3. **Start development server**:
```bash
npm run dev
```

4. **Open in browser**:
```
http://localhost:3000
```

## Environment Variables

Create a `.env.local` file:

```env
# Frontend Configuration
NEXT_PUBLIC_FRONTEND_PROTOCOL=http
NEXT_PUBLIC_FRONTEND_HOST=localhost
NEXT_PUBLIC_FRONTEND_PORT=3000
NEXT_PUBLIC_SUBDOMAIN_DOMAIN=localhost

# Backend API Configuration
NEXT_PUBLIC_API_PROTOCOL=http
NEXT_PUBLIC_API_HOST=localhost
NEXT_PUBLIC_API_PORT=8000
```

**Note**: Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser.

## Available Scripts

```bash
# Development
npm run dev          # Start dev server on port from env (default: 3000)

# Production
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript compiler check

# Testing
npm test             # Run tests
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Run tests with coverage
npm run test:ci      # Run tests in CI mode

# Utilities
./clear-cache.sh     # Clear Next.js cache
```

## Applications

The platform includes multiple tenant applications:

### 1. CRM
- Lead management
- Deal pipeline
- Contact management
- Activities tracking

### 2. Task Management
- Kanban boards
- Task lists
- Assignees and due dates
- Custom fields

### 3. Website Builder
- Drag-and-drop page builder
- Component library
- Responsive design
- Custom domains

### 4. Forms
- Form builder
- Field validation
- Submissions management
- Integrations

### 5. Chat
- Real-time messaging
- Channels
- Direct messages
- File sharing

### 6. Automation
- Workflow automation
- Triggers and actions
- Conditional logic

## Development Guidelines

### Component Structure

```tsx
// Use TypeScript for all components
import { FC } from 'react'

interface Props {
  title: string
}

export const MyComponent: FC<Props> = ({ title }) => {
  return <div>{title}</div>
}
```

### Styling

- Use Tailwind CSS utility classes
- Follow mobile-first responsive design
- Use `clsx` or `cn` for conditional classes

```tsx
import { cn } from '@/lib/utils'

<div className={cn(
  "base-classes",
  isActive && "active-classes"
)} />
```

### State Management

- Use React hooks for local state
- Context API for shared state
- Server state with React Query (if added)

### API Calls

```tsx
import axios from 'axios'

const API_URL = `${process.env.NEXT_PUBLIC_API_PROTOCOL}://${process.env.NEXT_PUBLIC_API_HOST}:${process.env.NEXT_PUBLIC_API_PORT}`

const response = await axios.get(`${API_URL}/api/endpoint`)
```

### Real-time Features

```tsx
import { io } from 'socket.io-client'

const socket = io(API_URL)
socket.on('event', (data) => {
  // Handle real-time updates
})
```

## Routing

Next.js App Router with:
- `/admin` - Admin portal
- `/tenant/[tenantId]/apps/[app]` - Tenant applications
- `/website/[subdomain]` - Public websites

## Authentication

- JWT-based authentication
- Tokens stored in cookies
- Automatic token refresh
- Role-based access control

## Testing

```bash
# Run all tests
npm test

# Run specific test file
npm test -- ComponentName.test.tsx

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage
```

## Building for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

The build will:
- Optimize JavaScript bundles
- Generate static pages where possible
- Create optimized images
- Minify CSS and JS

## Troubleshooting

**Port already in use**:
```bash
# Change port in .env.local
NEXT_PUBLIC_FRONTEND_PORT=3001
```

**API connection issues**:
- Verify backend is running
- Check API URL in `.env.local`
- Check browser console for CORS errors

**Build errors**:
```bash
# Clear cache and rebuild
./clear-cache.sh
npm run build
```

**Module not found**:
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## Performance Optimization

- Use Next.js Image component for images
- Implement code splitting
- Lazy load components with `dynamic()`
- Use React.memo for expensive components
- Optimize bundle size with tree shaking

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Follow TypeScript best practices
2. Write tests for new features
3. Use meaningful commit messages
4. Keep components small and focused
5. Document complex logic
