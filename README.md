# Chaos Engineering for AI Systems

> A framework for stress-testing LLM-based applications to measure robustness, recovery behavior, and failure resilience — inspired by Netflix Chaos Monkey, applied to AI infrastructure.

![Status](https://img.shields.io/badge/status-in%20development-yellow)
![License](https://img.shields.io/badge/license-MIT-blue)

## Overview

Most teams test whether their AI features work. This project tests **what happens when they break**.

The framework injects controlled failures into LLM-based systems and measures how well they handle:

- LLM API unavailability
- Slow or degraded response times
- Corrupted or missing vector database context
- Prompt injection attacks
- Irrelevant retrieval results
- Hallucination under available data
- Rate limit and token limit exhaustion

## Architecture

```
┌─────────────────────────────────────────────────────┐
│                   Web Dashboard                     │
│              (React + Vite)                         │
└──────────────────────┬──────────────────────────────┘
                       │ REST
┌──────────────────────▼──────────────────────────────┐
│               Chaos Orchestrator                    │
│                 (FastAPI)                           │
│                                                     │
│  ┌─────────────┐   ┌──────────────┐   ┌──────────┐ │
│  │  Scenario   │   │   Metrics    │   │  Report  │ │
│  │   Engine    │   │  Collector   │   │Generator │ │
│  └──────┬──────┘   └──────────────┘   └──────────┘ │
└─────────┼───────────────────────────────────────────┘
          │
    ┌─────▼──────────────────────────┐
    │        Target AI System        │
    │  LLM API  │  Vector DB  │ RAG  │
    └────────────────────────────────┘
```

## Chaos Scenarios (MVP)

| Scenario | Description | Metric |
|---|---|---|
| `api_timeout` | Simulates LLM API timeouts | Recovery time, fallback success rate |
| `context_corruption` | Injects irrelevant chunks into retrieval | Hallucination rate, answer quality delta |
| `rate_limit` | Enforces artificial token/request caps | Degradation behavior, retry logic |

## Metrics

- **Robustness Score** — composite score across all scenarios
- **Recovery Time** — time from failure detection to recovery
- **Failure Rate** — % of requests that fail under stress
- **Hallucination Rate** — detected answer quality degradation

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Python, FastAPI |
| LLM APIs | OpenAI, Anthropic Claude |
| Vector DB | ChromaDB |
| Database | PostgreSQL |
| Deployment | Docker, Docker Compose |

## Getting Started

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/chaos-engineering-ai.git
cd chaos-engineering-ai

# Start all services
docker compose up --build

# Pull a model into Ollama (first time only)
docker exec -it chaos-engineering-ai-ollama-1 ollama pull llama3

# Open playground
open http://localhost:3000
```

> The playground auto-logs every conversation to SQLite. Switch to the **Logs** tab to inspect full prompt/response history including response times.

## Project Structure

```
chaos-engineering-ai/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI app + CORS + startup
│   │   ├── database.py          # SQLite async engine
│   │   ├── models.py            # ConversationLog table
│   │   ├── schemas.py           # Pydantic request/response schemas
│   │   ├── routers/
│   │   │   ├── chat.py          # POST /api/chat, GET /api/models
│   │   │   └── logs.py          # GET /api/logs, DELETE /api/logs
│   │   └── services/
│   │       └── ollama_client.py # Ollama API integration
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── App.jsx              # Root layout + state
│   │   └── components/
│   │       ├── SettingsBar.jsx  # Model selector + system prompt editor
│   │       ├── ChatPanel.jsx    # Chat interface
│   │       └── LogPanel.jsx     # Conversation log history
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

## Roadmap

- [x] Project setup and architecture design
- [x] Local LLM playground (chat + logging via Ollama)
- [ ] MVP: three chaos scenarios + dashboard
- [ ] Robustness Score algorithm
- [ ] Multi-model comparison
- [ ] PDF/Markdown report export
- [ ] CI/CD integration for automated AI testing

## Related Work

This project supports research into AI system reliability and is developed as part of a Bachelor's thesis on failure behavior in production LLM systems.

## License

MIT
