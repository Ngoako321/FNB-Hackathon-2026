# LinkU – Connect. Prepare. Succeed.

LinkU is a career development platform designed to help young people discover employment opportunities and prepare for the world of work.

The platform connects job seekers with jobs, internships, learnerships and graduate programmes while providing tools to support their career development.

## Features

- **User Authentication:** Register and log in securely.
- **Opportunity Discovery:** Explore employment opportunities across different industries.
- **AI-Powered Opportunity Matching:** Match user skills against opportunity requirements and calculate match percentages.
- **Skills Management:** Add, update and manage professional skills.
- **Application Management:** Submit applications and track application information.
- **Career Development:** Support young people in becoming work-ready.

## Technology Stack

### Frontend
- React
- JavaScript
- HTML
- CSS

### Backend
- Python
- FastAPI
- SQLAlchemy
- Pydantic

### Database
- PostgreSQL
- Neon

### Testing
- Pytest
- FastAPI TestClient
- HTTPX

### Deployment and Tools
- Render
- Git
- GitHub
- VS Code

## Project Structure

```text
FNB Hackathon2026/
│
├── backend/
│   ├── tests/
│   │   ├── conftest.py
│   │   ├── test_health.py
│   │   ├── test_auth.py
│   │   ├── test_opportunities.py
│   │   ├── test_skills.py
│   │   ├── test_matching.py
│   │   └── test_applications.py
│   │
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   ├── database.py
│   └── requirements.txt
│
└── frontend/
    ├── src/
    ├── public/
    └── package.json
```

## Running the Project Locally

### 1. Clone the repository

```bash
git clone https://github.com/Ngoako321/FNB-Hackathon-2026.git
cd FNB-Hackathon2026
```

### 2. Set up the backend

```bash
cd backend
pip install -r requirements.txt
```

Create a `.env` file inside the backend folder and configure your PostgreSQL connection:

```env
DATABASE_URL=your_postgresql_connection_string
```

Never commit your `.env` file or expose database credentials.

### 3. Start the backend

```bash
python -m uvicorn main:app --reload
```

Backend API: http://127.0.0.1:8000

Interactive API documentation: http://127.0.0.1:8000/docs

### 4. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Use the local URL displayed by Vite in your terminal.

## Running Backend Tests

The backend includes automated tests covering authentication, health checks, opportunities, skills management, opportunity matching and applications.

To run all tests:

```bash
cd backend
python -m pytest -v
```

**Current test result:** 25 tests passing.

## Live Demo

- **Frontend:** https://linku-frontend.onrender.com
- **Backend API:** https://linku-api-v8p8.onrender.com
- **API Documentation:** https://linku-api-v8p8.onrender.com/docs

## Project Purpose

LinkU was developed for the Youth Employment and Work Readiness challenge. Its goal is to make career opportunities more accessible and help young people identify their skills, discover relevant opportunities and take steps towards employment.

**LinkU – Connect. Prepare. Succeed.**