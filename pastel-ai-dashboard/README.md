# TechLens — Personal Technology Intelligence Platform

TechLens is an AI-powered technology news, preprints, open-source projects, and strategic intelligence platform built with **FastAPI**, **SQLAlchemy**, **Ollama AI (qwen2.5:3b)**, and **Next.js 15 (App Router)**.

---

## Key Features

- **Live Aggregation Pipeline**: Automatically fetches technology news, arXiv preprints, GitHub trending projects, and blog RSS feeds.
- **AI Intelligence & Summarization**: Integrates Ollama `qwen2.5:3b` for 5-bullet executive article summaries and technology strategic impact analysis, with an automatic built-in fallback engine when Ollama is offline.
- **JWT Authentication & Authorization**: User registration, login, profile management, and role-based authorization (`USER`, `ADMIN`).
- **User Bookmarks & Saved Intelligence**: Authenticated users can bookmark articles and manage saved intelligence feeds.
- **Global Search**: Search across technologies, news, research papers, and GitHub repositories.
- **Resilient Database Configuration**: Configured with automatic SQLite fallback (`sqlite:///./techlens.db`) if local MySQL is unreachable.
- **Background Tasks**: Celery and Redis task architecture for periodic background ingestion.

---

## Project Structure

```
pastel-ai-dashboard/
├── app/                        # Next.js App Router Pages
│   ├── page.tsx                # Dashboard Home
│   ├── login/page.tsx          # Auth Login & Registration
│   ├── ai-insights/page.tsx    # AI Summarizer & Strategic Insights
│   ├── research/page.tsx       # arXiv Research Papers Viewer
│   ├── projects/page.tsx       # GitHub Trending Repositories
│   ├── bookmarks/page.tsx      # User Bookmarked Articles
│   ├── analytics/page.tsx      # Trend Metrics & Analytics
│   ├── settings/page.tsx       # Profile & AI Configuration
│   └── technologies/[id]/      # Technology Detail View
├── components/                 # Reusable React & Glassmorphism UI Components
├── lib/                        # API client functions & JWT token handling
├── backend/                    # FastAPI Backend Application
│   ├── app/
│   │   ├── main.py             # FastAPI App Root & Router Registration
│   │   ├── ai/                 # Ollama Service Integration & Fallback Engine
│   │   ├── api/                # Auth, AI, and Dependency Injection Endpoints
│   │   ├── db/                 # Database Session, Seeding, and E2E Tests
│   │   ├── features/           # Feature Modules (news, research, projects, bookmarks, search)
│   │   ├── models/             # SQLAlchemy Models (User, Technology, Article, Paper, Repo, Bookmark)
│   │   ├── schemas/            # Pydantic Request/Response Schemas
│   │   ├── tasks/              # Celery & Redis Background Tasks
│   │   └── utils/              # Security Utilities (Direct Bcrypt Hashing & JWT)
│   ├── run.py                  # Backend Development Runner
│   └── requirements.txt        # Python Dependencies
```

---

## Quick Start Guide

### 1. Start Backend API Server
```bash
cd pastel-ai-dashboard/backend
python run.py
```
- API Base URL: `http://127.0.0.1:8000`
- Interactive Swagger Docs: `http://127.0.0.1:8000/docs`

### 2. Start Frontend Next.js Application
```bash
cd pastel-ai-dashboard
npm run dev
```
- Web Application URL: `http://localhost:3000`

---

## Testing & Verification

Run the automated backend test suite:
```bash
cd pastel-ai-dashboard/backend
python -m unittest app/db/test_e2e.py
```

Run TypeScript and Next.js production build check:
```bash
cd pastel-ai-dashboard
npx tsc --noEmit
npm run build
```
