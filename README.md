# ⚡ VentureSpark — AI Startup Idea Validator

> **Forge your startup idea into reality.** Get instant AI-powered analysis with market research, competitor insights, revenue model, MVP roadmap, and a validation score — in ~30 seconds.

![VentureSpark](https://img.shields.io/badge/Powered%20by-Groq%20AI-10B981?style=flat-square)
![Stack](https://img.shields.io/badge/Stack-Spring%20Boot%20%2B%20HTML%2FJS%20%2B%20PostgreSQL-14B8A6?style=flat-square)
![Docker](https://img.shields.io/badge/Docker-One%20Click%20Start-0F172A?style=flat-square&logo=docker)

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🎯 Problem Statement | Core problem the idea solves |
| 👥 Target Audience | Detailed customer personas |
| 📈 Market Opportunity | TAM/SAM/SOM analysis |
| ⚔️ Competitor Analysis | Real competitor landscape |
| ⚠️ Risk Assessment | Key risks with mitigations |
| 💰 Revenue Model | Monetization strategies |
| 🗺️ MVP Roadmap | Phased build plan |
| 🏆 Validation Score | 0–100 across 5 dimensions |
| 📚 History | All past validations, searchable |
| 🌙 Dark Mode | Light/dark theme with persistence |

---

## 🚀 Quick Start (One Command)

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running
- A free [Groq API key](https://console.groq.com)

### Steps

**1. Clone the repository**
```bash
git clone <your-repo-url>
cd ai-startup
```

**2. Set up environment variables**
```bash
cp .env.example .env
```
Open `.env` and replace `your_groq_api_key_here` with your actual Groq API key.

**3. Start everything**
```bash
docker-compose up --build
```

**4. Open the app**

Navigate to **[http://localhost:3000](http://localhost:3000)** 🎉

---

## 🏗️ Architecture

```
┌────────────────────────────────────────────────────┐
│                  Docker Compose                    │
│  ┌───────────┐   ┌──────────────┐   ┌──────────┐  │
│  │  Nginx    │   │ Spring Boot  │   │ Postgres │  │
│  │ (HTML/JS) │──▶│    :8080     │──▶│  :5432   │  │
│  │  :3000    │   └──────┬───────┘   └──────────┘  │
│  └───────────┘          │                          │
│                    Groq Cloud API                   │
└────────────────────────────────────────────────────┘
```

## 📁 Project Structure

```
ai-startup/
├── backend/                    # Spring Boot API
│   ├── src/main/java/com/venturespark/
│   │   ├── controller/         # REST endpoints
│   │   ├── service/            # Business logic + Groq integration
│   │   ├── model/              # JPA entities
│   │   ├── repository/         # Data access
│   │   └── dto/                # Request/Response objects
│   ├── Dockerfile
│   └── pom.xml
├── frontend/                   # Plain HTML + CSS + JS
│   ├── index.html
│   ├── css/
│   │   ├── style.css           # All styles + CSS variables
│   │   └── animations.css      # Keyframe animations
│   ├── js/
│   │   ├── app.js              # Main entrypoint + routing
│   │   ├── api.js              # API fetch wrappers
│   │   ├── validate.js         # Input card logic
│   │   ├── results.js          # Score ring + analysis cards
│   │   ├── history.js          # History view + search
│   │   └── theme.js            # Dark/light mode toggle
│   ├── nginx.conf
│   └── Dockerfile
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## 🔌 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/validate` | Submit idea for AI analysis |
| `GET` | `/api/history` | Get paginated history |
| `GET` | `/api/history/{id}` | Get single validation |
| `DELETE` | `/api/history/{id}` | Delete a validation |

**POST `/api/validate` body:**
```json
{ "idea": "Your startup idea here (min 20 chars)" }
```

---

## 🛠️ Development

### Backend only
```bash
cd backend
# Set env vars
export GROQ_API_KEY=your_key
# Run with a local PostgreSQL instance
mvn spring-boot:run
```

### Frontend only
Just open `frontend/index.html` in a browser (update `API_BASE` in `api.js` to `http://localhost:8080/api`).

---

## 🌍 Stopping the App

```bash
docker-compose down          # Stop containers
docker-compose down -v       # Stop + delete database volume
```

---

## 📄 License

MIT — build freely, validate boldly.

## Render preview

The Render Blueprint deploys a password-protected Spring Boot demo and a new,
private PostgreSQL instance on Render Free. Render Free Postgres expires after
30 days. Do not use the preview to store anything important.

On the web service's **Environment** page in Render, reveal
`VENTURESPARK_PREVIEW_PASSWORD` and sign in to the demo as `venturespark`.
Add a free-tier `GROQ_API_KEY` as a secret on that page and select a save
option that redeploys the service to enable live AI analysis. Never commit keys.
