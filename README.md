# CareerTrack – Job Application Tracker & Skill Gap Analyzer

CareerTrack is a full-stack MERN web application designed to help students and job seekers organize their job applications, track recruitment progress, and identify missing technical skills based on job requirements.

Developed as part of the Frigga Cloud Software Developer Internship assignment.

## Problem Statement

Students often apply to multiple companies and struggle to keep track of application statuses, deadlines, and required technical skills. Managing this information manually through spreadsheets or notes can become difficult.

CareerTrack provides a centralized platform for managing job applications and identifying skill gaps, helping students organize their job search and focus on relevant technical skills.

## Key Features

### User Authentication
- User registration, login and logout.
- JWT-based authentication using HTTP-only cookies.
- Secure password hashing using bcrypt.
- Protected routes and user-specific data access.

### Job Application Management
- Create, view, update and delete job applications.
- Store company name, job position, job type, required skills, application date, deadline, job link and notes.
- Track application status: Saved, Applied, Assessment, Interview, Offer and Rejected.
- Search applications by company name or job position.
- Filter applications by status and job type.

### Personal Skill Management
- Add, remove and update personal technical skills.
- Normalize skill names and common aliases.
- Remove duplicate skill entries.

### Automatic Skill Extraction
- Extract technical skills from pasted job descriptions.
- Recognize technologies using a predefined skill dictionary and regular expressions.
- Support common technical skill aliases.
- Allow users to review and modify extracted skills before saving.

### Skill Gap Analysis
- Compare personal skills with job requirements.
- Identify matched and missing skills.
- Calculate skill match percentage dynamically.
- Recalculate results when users update their skills.
- Display N/A when no required skills are specified.

### Dashboard
- Display total applications and current application status counts.
- Visualize application progress through status distribution.
- Display recently added applications.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcrypt, HTTP-only cookies |
| API Communication | Axios, REST APIs |
| Routing | React Router |
| UI Components | Lucide React, React Hot Toast |
| Testing | Node.js built-in test runner |
| Version Control | Git, GitHub |
| AI-Assisted Development | Code0 |

## System Architecture

CareerTrack follows a modular client-server architecture with an MVC-inspired backend structure.

```
React Frontend
      |
      | Axios / REST API
      v
Express Routes
      |
      v
Authentication Middleware
      |
      v
Controllers
      |
      +---- Skill Normalization
      |
      +---- Skill Gap Analysis
      |
      v
Mongoose Models
      |
      v
MongoDB Atlas
```

The frontend manages user interactions and communicates with the backend through REST APIs. The backend handles authentication, authorization, validation, business logic and database operations.

## Project Structure

```
CareerTrack/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── applicationController.js
│   │   ├── userController.js
│   │   └── dashboardController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── originMiddleware.js
│   │   └── rateLimiter.js
│   ├── models/
│   │   ├── User.js
│   │   └── Application.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── applicationRoutes.js
│   │   ├── userRoutes.js
│   │   └── dashboardRoutes.js
│   ├── utils/
│   │   ├── generateToken.js
│   │   ├── normalizeSkills.js
│   │   └── skillGap.js
│   ├── tests/
│   │   └── skillGap.test.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── .gitignore
├── AI_USAGE.md
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js 24 recommended
- npm
- Git
- MongoDB Atlas account or a local MongoDB instance

### 1. Clone the Repository

```bash
git clone https://github.com/varshitha3456/careertrack.git
cd careertrack
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory using `.env.example` as a reference.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Replace the placeholder values with a valid MongoDB connection string and a secure JWT secret.

Start the backend server:

```bash
npm run dev
```

Backend URL:

```
http://localhost:5000
```

Health check endpoint:

```
http://localhost:5000/api/health
```

### 3. Frontend Setup

Open a separate terminal from the project root.

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the application in your browser:

```
http://localhost:5173
```

## REST API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in a user |
| GET | `/api/auth/me` | Retrieve authenticated user |
| POST | `/api/auth/logout` | Log out a user |

### Application Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/applications` | Create an application |
| GET | `/api/applications` | Retrieve user applications |
| GET | `/api/applications/:id` | Retrieve a specific application |
| PATCH | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

Supported query parameters for retrieving applications:

- `search` – Search by company name or position.
- `status` – Filter by application status.
- `jobType` – Filter by job type.

### User Management

| Method | Endpoint | Description |
|---|---|---|
| PATCH | `/api/users/skills` | Update personal skills |

### Dashboard

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dashboard/stats` | Retrieve application statistics |

## Skill Gap Analysis

The skill-gap analysis module compares the user's technical skills with the skills required for a particular job.

### Example

**Personal skills:**

```
Java, React, Node.js, MongoDB
```

**Job requirements:**

```
React, Node.js, MongoDB, Docker
```

**Analysis result:**

| Metric | Result |
|---|---|
| Matched skills | React, Node.js, MongoDB |
| Missing skills | Docker |
| Total required skills | 4 |
| Matched skills count | 3 |
| Skill match percentage | 75% |

The match percentage is calculated using:

```
Match Percentage = (Matched Skills / Required Skills) × 100
```

Skill names are normalized before comparison to handle case differences, whitespace, duplicate entries and common aliases.

For example:

- NodeJS → node.js
- ReactJS → react
- Mongo DB → mongodb
- JS → javascript

Skill-gap results are calculated dynamically rather than stored in the database, ensuring that results reflect the user's latest saved skills.

## Automatic Skill Extraction

Users can paste a job description into the application form and extract recognized technical skills.

For example:

```
We are looking for a developer with experience in React,
Node.js, MongoDB, REST APIs and Docker.
```

Extracted skills:

```
react, node.js, mongodb, rest api, docker
```

The extraction module uses a predefined technical skill dictionary, regular expressions and alias recognition.

This is a lightweight, rule-based implementation that does not require an external AI API. Extracted skills can be manually reviewed and corrected by the user.

## Database Design

The application uses two primary MongoDB collections.

### Users

- Name
- Email
- Password hash
- Personal technical skills
- Creation and modification timestamps

### Applications

- User ID
- Company name
- Job position
- Job type
- Application status
- Required technical skills
- Application date
- Deadline
- Job URL
- Notes
- Creation and modification timestamps

Each application is associated with a user through a MongoDB ObjectId reference.

A compound index on user ID and creation date supports efficient user-specific application retrieval.

## Security Measures

- Password hashing using bcrypt.
- JWT-based authentication through HTTP-only cookies.
- Authentication middleware for protected API endpoints.
- User-specific ownership checks for application operations.
- Request field allowlisting to prevent unauthorized field modification.
- Input validation and MongoDB ObjectId validation.
- Rate limiting on authentication endpoints.
- CORS configuration and basic request origin validation.
- Escaping special regular expression characters in search queries.
- Sensitive environment variables excluded from version control.

## Testing

The backend includes automated unit tests for the skill-gap analysis module.

Test coverage includes:

- Normal skill matching.
- Case-insensitive matching.
- Whitespace and duplicate handling.
- Empty required skills.
- Invalid inputs.
- Malformed skill entries.
- Percentage rounding.
- Node.js alias normalization.
- MongoDB alias normalization.
- React alias normalization.
- Duplicate skill aliases.

Run backend tests:

```bash
cd backend
npm test
```

Run frontend lint checks:

```bash
cd frontend
npm run lint
```

Generate the frontend production build:

```bash
npm run build
```

## AI-Assisted Development

Code0 was used during the development and review of CareerTrack.

The documented activities include:

1. Project architecture and database design review.
2. Authentication and security review.
3. Skill-gap logic and application ownership review.
4. Final code quality, testing and submission-readiness review.

Detailed information about AI-assisted activities, findings, independent verification and outcomes is available in [AI_USAGE.md](AI_USAGE.md).

## Current Limitations

- Automatic skill extraction is limited to recognized technologies in the predefined dictionary.
- Skill extraction does not distinguish between mandatory, preferred and negated requirements.
- Skill matching measures technical skill overlap rather than predicting hiring probability.
- Application retrieval currently does not use server-side pagination.
- Automated integration testing for authentication and CRUD operations can be expanded.
- JWT logout clears the authentication cookie but does not immediately revoke an already copied token.

## Future Enhancements

- Interview scheduling and recruitment round tracking.
- Application deadline reminders.
- Application status history.
- Advanced job description analysis using NLP.
- Personalized skill-learning recommendations.
- Server-side pagination.
- Resume-based skill extraction.
- Expanded automated API integration testing.

## Author

**Varshitha Pulivarthi**

B.Tech – Computer Science and Engineering  
RGUKT RK Valley | 2027 Graduate

GitHub: [varshitha3456](https://github.com/varshitha3456)

## Conclusion

CareerTrack demonstrates practical full-stack development through secure authentication, REST API design, database management, application tracking, automated skill extraction and personalized skill-gap analysis.

The project emphasizes modular architecture, maintainable code, data security, testing and responsible AI-assisted development.