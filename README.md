
---

# ResumeAI

AI-driven resume analysis system focused on ATS optimization, semantic evaluation, and structured scoring.

ResumeAI parses multi-format resumes, performs structured normalization, applies LLM-based semantic analysis, and generates quantitative evaluation with category-level breakdown.

---

## Overview

ResumeAI is engineered to:

- Evaluate ATS compatibility
- Detect keyword and skill gaps
- Assess section completeness
- Analyze impact strength and quantification
- Provide structured, actionable feedback

The system follows a modular pipeline separating parsing, inference, scoring, and visualization layers.

---

## System Architecture

Resume Upload ↓ Document Parsing Layer ↓ Text Normalization ↓ AI Semantic Analysis (LLM) ↓ Heuristic + Rule-Based Scoring Engine ↓ Analytics Visualization

### Architectural Characteristics

- Stateless analysis model
- Modular component structure
- API abstraction layer
- Environment-based configuration
- Frontend-driven inference flow

---

## Core Components

### 1. Document Processing
- PDF extraction via `pdfjs-dist`
- DOCX extraction via `mammoth`
- Section segmentation
- Text normalization and cleanup

### 2. AI Semantic Analysis
- Integrated with Google Gemini (`@google/genai`)
- Context-aware resume critique
- Skill extraction and keyword analysis
- Quantification detection
- Content clarity and relevance scoring

### 3. Scoring Engine
Hybrid evaluation model including:

- Keyword density scoring
- Section completeness analysis
- Formatting heuristics
- Action verb strength detection
- Skill weighting logic

### 4. Analytics Dashboard
- Category-wise score distribution
- Interactive charts
- Weakness highlighting
- Structured feedback panels

---

## Tech Stack

### Frontend
- React (v19)
- Vite
- Tailwind CSS v4

### UI & Visualization
- Framer Motion
- Recharts
- Lucide React

### Document Parsing
- pdfjs-dist
- mammoth

### AI Integration
- Google Gemini API

---

## Installation

### Prerequisites

- Node.js v18+
- npm or yarn
- Google Gemini API Key

### Setup

Clone repository:

```bash
git clone https://github.com/AliHCode/ResumeAnalyzer.git
cd ResumeAnalyzer

Install dependencies:

npm install

Create environment file:

cp .env.example .env

Add your API key inside .env:

VITE_GEMINI_API_KEY=your_api_key

Run development server:

npm run dev

Application runs at:

http://localhost:3000


---

Security Considerations

API keys managed via environment variables

No persistent resume storage

Stateless processing architecture

Client-side preprocessing before AI submission



---

Roadmap

Local embedding layer (SBERT / BERT)

Resume-to-job-description similarity scoring

Multi-model benchmarking

Server-side AI proxy architecture

Exportable ATS evaluation report (PDF)



---

License

Licensed under Apache 2.0.

---

If you want, I can now:

- Optimize this README specifically to impress FAANG-level recruiters  
- Make it more research-oriented (for ML/AI roles)  
- Or restructure it to position ResumeAI as a SaaS product instead of a project  

Tell me your target audience.