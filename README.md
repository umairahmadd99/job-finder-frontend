# Job App Frontend

React frontend application for the job matching platform built with Vite, React Query, and Tailwind CSS.

## Features

- User authentication (Login/Register)
- Protected job listings page
- Job details page with full information
- Responsive design with Tailwind CSS
- React Query for data fetching and caching
- Axios for API calls with automatic token refresh

## Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **React Query** - Data fetching and state management
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first CSS framework

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
Create a `.env` file in the root directory:
```
VITE_API_URL=http://localhost:3000
```

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Project Structure

```
src/
├── components/      # Reusable components (ProtectedRoute)
├── context/         # React context (AuthContext)
├── pages/           # Page components (Login, Register, JobsList, JobDetails)
├── services/        # API service layer
├── App.jsx          # Main app component with routing
└── main.jsx         # Entry point
```

## API Integration

The app connects to the backend API at the URL specified in `VITE_API_URL`. Make sure your backend server is running before starting the frontend.

The API service automatically:
- Adds authentication tokens to requests
- Handles token refresh on 401 errors
- Redirects to login on authentication failure

## Pages

- `/login` - User login page
- `/register` - User registration page
- `/jobs` - Protected job listings (requires authentication)
- `/jobs/:id` - Protected job details page (requires authentication)
