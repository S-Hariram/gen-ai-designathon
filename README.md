# GenAI Hackathon Platform 🚀

A full-stack, enterprise-grade Hackathon application powered by **FastAPI (Python)** and **React (JavaScript / JSX)**, engineered for high performance, modularity, and rapid team collaboration.

---

## 🏗️ Architecture Overview

The system strictly follows a clean 4-tier layered architecture:

```
[ Frontend: React + JSX + Tailwind ]
                       │
                  REST / JSON
                       ▼
[ API Layer: FastAPI Routers ] (backend/app/api/v1)
                       │
[ Service Layer: Business & AI Logic ] (backend/app/services)
                       │
[ Repository Layer: DB Queries & CRUD ] (backend/app/repositories)
                       │
[ Storage: SQLite / PostgreSQL ] (backend/app/models)
```

For complete architectural rules and layer boundaries, refer to [SKILLS.md](file:///c:/Users/2000163737/Downloads/Gen%20AI%20Designathon/SKILLS.md).

---

## ⚡ Quick Start (1-Click Launch)

### Run Both Backend & Frontend Simultaneously:

**Linux / Mac / Git Bash:**
```bash
./start.sh    # Starts both FastAPI & React Vite, saves PIDs
./stop.sh     # Cleanly terminates all services & frees ports 8000 & 5173
```

**Windows PowerShell:**
```powershell
.\start.ps1   # Launches Backend & Frontend in separate windows
.\stop.ps1    # Cleanly stops both processes & frees ports
```

---

## 🛠️ Manual Step-by-Step Setup
```bash
# Navigate to backend
cd backend

# Create & activate virtual environment
python -m venv .venv
# Windows:
.venv\Scripts\activate
# Mac/Linux:
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Setup environment variables
cp .env.example .env

# Run FastAPI server
uvicorn app.main:app --reload --port 8000
```
Backend API will be running at: `http://localhost:8000`  
Interactive Swagger Docs: `http://localhost:8000/docs`

---

### 2. Frontend Setup (React + Vite)
```bash
# Navigate to frontend
cd frontend

# Install packages
npm install

# Setup environment
cp .env.example .env

# Run development server
npm run dev
```
Frontend will be running at: `http://localhost:5173`

---

## 📁 Repository Structure

```
├── SKILLS.md               # Team architectural standards & coding rules
├── README.md               # Project documentation & setup
├── .gitignore              # Git ignore rules for Python & Node
├── backend/                # Python FastAPI Backend
│   ├── app/
│   │   ├── api/v1/         # Route controllers & endpoints
│   │   ├── core/           # Configuration, DB connection, security
│   │   ├── models/         # Database ORM models
│   │   ├── repositories/   # Database queries & CRUD operations
│   │   ├── schemas/        # Pydantic validation models (DTOs)
│   │   ├── services/       # Core business & GenAI services
│   │   └── main.py         # Application entry point
│   ├── requirements.txt    # Python dependencies
│   └── .env.example        # Backend environment template
└── frontend/               # React + TypeScript Frontend
    ├── src/
    │   ├── api/            # API client & endpoint calls
    │   ├── components/     # Reusable UI components
    │   ├── features/       # Feature/Page views
    │   ├── hooks/          # Custom React hooks
    │   ├── services/       # Client-side data transforms
    │   ├── types/          # TypeScript interface definitions
    │   ├── utils/          # Helpers & constants
    │   ├── App.tsx         # Main application component
    │   └── main.tsx        # React root entry
    ├── package.json        # Node dependencies & scripts
    └── .env.example        # Frontend environment template
```

---

## 🤝 Team Contribution Rules
1. Never mix DB queries in `api/` endpoints; always delegate to `repositories/`.
2. Never put business logic or LLM calls in `api/`; always place in `services/`.
3. Create feature branches: `git checkout -b feat/your-feature-name`.
4. Test both `/docs` and frontend UI before pushing to `dev` or `main`.
