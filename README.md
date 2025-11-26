# CourseHub - Course Management Platform

A modern, full-stack course management application built with Next.js (App Router), NextAuth.js, Express.js, and MongoDB. This platform allows users to browse courses, and authenticated users can add and manage courses.

## Features

### Public Features
- **Landing Page** with 7 sections:
  - Sticky, responsive navbar with authentication
  - Hero section with call-to-action
  - Features section
  - Popular courses preview
  - Testimonials section
  - CTA banner
  - Footer with links and social icons

- **Course List Page** with:
  - Search functionality
  - Category filtering
  - Responsive grid layout with course cards
  - Minimum 6 course cards display

- **Course Details Page** with:
  - Large course image/banner
  - Full course description
  - Meta information (price, category, instructor, duration, level)
  - Back navigation

### Protected Features (Authentication Required)
- **Add Course Page**:
  - Form with all required fields (title, descriptions, price, category, etc.)
  - Image URL support
  - Success confirmation toast
  - Auto-redirect to manage page

- **Manage Courses Page**:
  - Table/grid view of all courses
  - View and Delete actions for each course
  - Clean, responsive layout

### Authentication
- Google OAuth integration via NextAuth.js
- Credentials-based authentication (email/password)
- Protected routes with automatic redirects
- User dropdown menu in navbar with course management links

## Technology Stack

### Frontend
- **Next.js 16.0.4** (App Router)
- **React 19.2.0**
- **NextAuth.js** (v5 beta) - Authentication
- **Tailwind CSS** - Styling
- **React Icons** - Icon library
- **Axios** - HTTP client

### Backend
- **Express.js** - Web framework
- **MongoDB Native Driver** - Direct MongoDB connection (works with MongoDB Atlas)
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

## Project Structure

```
course-management/              # Frontend (Next.js)
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/[...nextauth]/  # NextAuth configuration
│   │   │   └── courses/              # API routes (proxy to backend)
│   │   ├── courses/                  # Course listing and details
│   │   ├── add-course/               # Protected: Add new course
│   │   ├── manage-courses/           # Protected: Manage courses
│   │   ├── login/                    # Authentication page
│   │   ├── about/                    # About page
│   │   ├── contact/                  # Contact page
│   │   ├── layout.js                 # Root layout
│   │   ├── page.jsx                  # Landing page
│   │   └── globals.css               # Global styles
│   ├── components/
│   │   ├── Navbar.jsx                # Navigation component
│   │   ├── Footer.jsx                # Footer component
│   │   └── SessionProvider.jsx       # Auth session provider
│   └── lib/
│       └── auth.js                   # Auth utilities
└── package.json

course-management-server/      # Backend (Express.js)
├── index.js                    # Main server file
├── package.json
└── .env                        # Environment variables
```

## Route Summary

### Public Routes
- `/` - Landing page (home)
- `/courses` - Course list page with search and filters
- `/courses/[id]` - Individual course details page
- `/about` - About page
- `/contact` - Contact page
- `/login` - Login/Register page

### Protected Routes (Requires Authentication)
- `/add-course` - Add new course form
- `/manage-courses` - Manage all courses (view/delete)

### API Routes (Frontend Proxy)
- `/api/auth/*` - NextAuth.js authentication endpoints
- `/api/courses` - GET (list), POST (create)
- `/api/courses/[id]` - GET (single), DELETE

### Backend API Routes
- `GET /api/courses` - Get all courses (supports ?search=, ?category=)
- `GET /api/courses/:id` - Get single course
- `POST /api/courses` - Create new course
- `PUT /api/courses/:id` - Update course
- `DELETE /api/courses/:id` - Delete course
- `GET /api/categories` - Get all categories

## Setup & Installation

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd course-management-server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```env
MONGODB_URI=mongodb://localhost:27017/course-management
PORT=5000
```

4. Start MongoDB (if running locally):
```bash
# Make sure MongoDB is running on your system
```

5. Start the backend server:
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd course-management
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file:
```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here-generate-a-random-string
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

**Generate NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

**Set up Google OAuth (Optional):**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
6. Copy Client ID and Client Secret to `.env.local`

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Usage

1. **Browse Courses**: Visit the home page or `/courses` to see all available courses
2. **Search & Filter**: Use the search bar and category filter on the courses page
3. **View Details**: Click on any course card to see full details
4. **Sign In**: Click "Login" in the navbar to authenticate
   - Use Google OAuth, or
   - Use any email/password combination (demo mode)
5. **Add Course**: After logging in, use the dropdown menu to access "Add Course"
6. **Manage Courses**: View all courses and delete them from the "Manage Courses" page

## Database Schema

### Course Model
```javascript
{
  title: String (required),
  shortDescription: String (required, max 200 chars),
  fullDescription: String (required),
  price: Number (required, min 0),
  category: String (default: 'General'),
  imageUrl: String (optional),
  instructor: String (default: 'TBA'),
  duration: String (default: 'N/A'),
  level: String (enum: ['Beginner', 'Intermediate', 'Advanced']),
  createdAt: Date,
  updatedAt: Date
}
```

## Development Notes

- The application uses Next.js App Router (not Pages Router)
- NextAuth.js v5 beta is used for App Router compatibility
- Backend API is proxied through Next.js API routes for better security
- Responsive design with mobile-first approach
- All forms include validation and error handling

## Deployment

### Frontend (Vercel Recommended)
1. Push code to GitHub
2. Import project to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Backend
- Can be deployed to platforms like:
  - Railway
  - Render
  - Heroku
  - DigitalOcean
  - Or any Node.js hosting service

### MongoDB
- Use MongoDB Atlas for cloud database
- Update `MONGODB_URI` in backend `.env` file

## License

This project is open source and available for educational purposes.

## Author

CourseHub Development Team
