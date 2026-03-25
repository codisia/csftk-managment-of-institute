# Smart Institute Platform

A production-ready web platform for managing an educational institute with role-based access control, built with React, FastAPI, and Supabase.

## Features

### Core Functionality

- **Public Website**: Home page, About, News, Events, Pre-registration, Contact
- **Authentication**: Supabase Auth with role-based access (admin, student, teacher)
- **Admin Dashboard**: Manage students, teachers, PFE projects, pre-registrations, statistics
- **Student Dashboard**: View profile, schedule, results, submit PFE projects
- **Teacher Dashboard**: View classes, schedule, manage PFE supervisions
- **PFE Eligibility System**: Automated eligibility checking based on credits, average, and status

### Tech Stack

- **Frontend**: React + Vite + TypeScript + Tailwind CSS + React Router
- **Backend**: FastAPI (Python) with proper API structure
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Styling**: Tailwind CSS for modern UI

## Project Structure

```text
institute_platform/
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── contexts/       # React contexts (Auth)
│   │   ├── utils/          # Utilities (Supabase client)
│   │   ├── types/          # TypeScript type definitions
│   │   └── styles.css      # Tailwind CSS imports
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── tailwind.config.js
├── backend/
│   ├── app/
│   │   ├── main.py         # FastAPI app entry point
│   │   ├── config.py       # Settings and configuration
│   │   ├── database.py     # Database connection
│   │   ├── models/         # SQLAlchemy models
│   │   ├── schemas/        # Pydantic schemas
│   │   ├── services/       # Business logic services
│   │   └── routers/        # API route handlers
│   ├── requirements.txt
│   └── .env                # Environment variables
├── database.sql            # Database schema and sample data
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm
- Python 3.8+
- Supabase account and project

### 1. Clone and Setup Frontend

```bash
cd frontend
npm install
```

Update `frontend/.env` with your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Start the development server:

```bash
npm run dev
```

### 2. Setup Backend

```bash
cd backend
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate
pip install -r requirements.txt
```

Update `backend/.env` with your configuration:

```env
DATABASE_URL=postgresql://user:password@localhost/institute_db
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
JWT_SECRET_KEY=your-secret-key-change-this-in-production
```

Start the FastAPI server:

```bash
uvicorn app.main:app --reload
```

### 3. Database Setup

1. Create a Supabase project
2. Run the SQL script in `database.sql` in your Supabase SQL editor
3. Update the connection strings in your `.env` files

### 4. API Documentation

Once the backend is running, visit `http://localhost:8000/docs` for interactive API documentation.

## Key Features Implementation

### PFE Eligibility System

The system automatically evaluates student eligibility based on:

- **Credits**: Must have ≥120 validated credits
- **Average**: Must have ≥10.0 GPA
- **Status**: Must be an active student

Returns one of three statuses:

- `eligible`: Can submit PFE projects
- `conditional`: May be eligible with additional requirements
- `not_eligible`: Cannot submit PFE projects

### Role-Based Access Control

- **Admin**: Full access to all features and management
- **Student**: Access to personal data, PFE submission (if eligible)
- **Teacher**: Access to assigned classes and PFE supervision

### API Structure

- **Authentication**: `/auth/login`, `/auth/register`
- **Dashboard**: `/dashboard/stats`, `/dashboard/student`, `/dashboard/teacher`
- **PFE**: `/pfe/eligibility`, `/pfe/` (CRUD operations)

## Development

### Frontend Development

```bash
cd frontend
npm run dev
npm run build
npm run preview
```

### Backend Development

```bash
cd backend
uvicorn app.main:app --reload
```

### Code Quality

- TypeScript for type safety
- ESLint for code linting
- Modular architecture with clear separation of concerns
- Comprehensive error handling

## Deployment

### Frontend Deployment

Build the frontend for production:

```bash
cd frontend
npm run build
```

Deploy the `dist` folder to your hosting service, such as Vercel or Netlify.

### Backend Deployment

Deploy the FastAPI app to a cloud service such as Heroku, Railway, or AWS.

## Contributing

1. Follow the existing code structure
2. Add proper TypeScript types
3. Include error handling
4. Test API endpoints
5. Update documentation

## License

This project is licensed under the MIT License.
