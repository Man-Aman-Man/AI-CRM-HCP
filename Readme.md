# 🤖 AI-First CRM HCP Module

An AI-powered Customer Relationship Management (CRM) system for Healthcare Professionals (HCPs) that enables pharmaceutical field representatives to log doctor interactions through natural language conversations instead of manually filling forms.

The application uses an AI agent built with **LangGraph** and **Groq LLMs** to extract information, update CRM fields, generate summaries, and recommend next actions.

---

# ✨ Features

## Core Features

- 💬 Conversational interaction logging
- 📝 Automatic form filling using AI
- ✏️ Edit existing interactions using natural language
- 🧹 Clear specific fields via chat commands
- 📄 AI-generated interaction summaries
- 🎯 AI-generated next best action recommendations
- 📋 Auto-generated outcomes and follow-up actions
- 📊 Form completion indicator
- 🔄 Undo Last Change functionality
- 🤖 AI Insights Dashboard

---

# 🚀 Problem Statement

Traditional CRM systems require pharmaceutical representatives to manually fill long forms after meeting healthcare professionals.

This project transforms the process into an **AI-native experience**, where representatives can simply describe interactions in natural language and the AI assistant automatically structures and records the information.

---

# 🏗️ System Architecture

```text
User Chat
      ↓
React + Redux Frontend
      ↓
FastAPI Backend
      ↓
LangGraph Agent
      ↓
Groq LLM
      ↓
Tool Execution
      ↓
Structured JSON Response
      ↓
Redux State Update
      ↓
CRM Form Update
```

---

# 🧠 LangGraph Workflow

```text
START
  ↓
Tool Router Node
  ↓
Tool Executor Node
  ↓
Response Formatter Node
  ↓
END
```

The Tool Router uses the LLM to determine which tool should be executed based on the user's message.

---

# 🛠️ Tech Stack

## Frontend

- React
- Vite
- TypeScript
- Redux Toolkit
- Tailwind CSS
- Axios

## Backend

- Python
- FastAPI
- LangGraph
- LangChain
- Pydantic
- Uvicorn

## LLM

- Groq API
- llama-3.3-70b-versatile

## Database

- PostgreSQL / MySQL Ready Architecture
- In-memory state used for assignment demo

---

# 🧰 LangGraph Tools

## 1. Log Interaction Tool

Extracts structured CRM information from natural language.

### Example Input

```text
Today I met Dr. Smith and discussed Product X efficacy.
The sentiment was positive and I shared brochures.
```

### Extracted Fields

- HCP Name
- Date
- Time
- Topics Discussed
- Sentiment
- Materials Shared
- Outcomes
- Follow-up Actions

---

## 2. Edit Interaction Tool

Allows users to modify previously entered information.

### Example

```text
Actually the doctor was Dr. John.
```

Only the specified fields are updated while preserving all existing information.

---

## 3. Clear Field Tool

Clears selected fields using conversational commands.

### Example

```text
Remove brochures
Clear sentiment
Remove samples
```

---

## 4. Generate Summary Tool

Generates an AI-powered summary of the current interaction.

### Example

```text
Summarize this interaction
```

---

## 5. Suggest Next Action Tool

Provides intelligent recommendations and follow-up actions.

### Example

```text
What should I do next?
```

---

# ⭐ Bonus Features

## Undo Last Change

Maintains Redux state history and allows users to revert accidental modifications.

### Example

```text
Undo last change
```

---

## AI-Generated Outcomes

Automatically generates business outcomes such as:

```text
Doctor showed interest in Product X efficacy.
```

---

## AI-Generated Follow-up Actions

Automatically recommends follow-up activities.

---

## Completion Indicator

Displays the percentage of completed CRM fields.

---

## AI Insights Dashboard

Shows:

- AI Summary
- Next Best Action

---

# 📂 Project Structure

```text
ai-crm-hcp/
│
├── frontend/
│   ├── src/
│   ├── components/
│   ├── redux/
│   ├── services/
│   └── types/
│
├── backend/
│   ├── agents/
│   ├── api/
│   ├── schemas/
│   ├── services/
│   ├── main.py
│   └── requirements.txt
│
├── README.md
└── .gitignore
```

---

# 🔧 Environment Variables

Create:

```text
backend/.env
```

Add:

```env
GROQ_API_KEY=your_groq_api_key
MODEL_NAME=llama-3.3-70b-versatile
```

---

# 📝 Note About Model Selection

The assignment specified:

```text
gemma2-9b-it
```

However, this model has been officially decommissioned by Groq.

Therefore:

```text
llama-3.3-70b-versatile
```

was used as a compatible replacement while preserving the same architecture and functionality.

---

# ⚙️ Installation

# Backend Setup

```bash
cd backend

python -m venv venv
```

### Windows

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run backend:

```bash
uvicorn main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

Swagger Docs:

```text
http://127.0.0.1:8000/docs
```

---

# Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

# 🧪 Sample Commands

## Log Interaction

```text
Today I met Dr. Smith and discussed Product X efficacy.
The sentiment was positive and I shared brochures.
```

---

## Edit Interaction

```text
Actually the doctor was Dr. John.
```

---

## Clear Field

```text
Remove brochures.
```

---

## Generate Summary

```text
Summarize this interaction.
```

---

## Generate Next Action

```text
What should I do next?
```

---

## Undo

```text
Undo last change.
```

---

# 🎥 Demo Flow

1. Project Overview
2. Log Interaction
3. Automatic Form Population
4. Edit Interaction
5. Clear Fields
6. Generate Summary
7. Generate Next Best Action
8. Undo Last Change
9. Explain LangGraph Workflow
10. Explain Architecture and Code Structure

---

# 🔮 Future Improvements

- Persistent database integration
- Authentication and role management
- HCP interaction history
- Doctor memory system
- Analytics dashboard
- Multi-user support
- Export reports and timelines
- Email and calendar integrations

---

# 📸 Screenshots

Create a `screenshots/` folder and add:

- Dashboard.png
- Summary.png
- NextAction.png
- Undo.png

Then add:

```markdown
![Dashboard](screenshots/Dashboard.png)
```

---

# 🎯 Conclusion

This project demonstrates how Large Language Models and AI agents can transform traditional CRM systems into intelligent, AI-native applications.

By combining **React**, **FastAPI**, **LangGraph**, and **Groq**, the system enables:

- Conversational interaction logging
- Intelligent automation
- Structured data extraction
- AI-assisted decision support

for pharmaceutical field representatives and healthcare professional relationship management.

---

## Developed for

**AI-First CRM HCP Module – Technical Challenge**

Built using:

❤️ React + FastAPI + LangGraph + Groq