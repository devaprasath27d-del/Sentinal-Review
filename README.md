# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
# Review & Sentiment Analysis Dashboard

A full-stack web application that analyzes product reviews or social media text to classify overall sentiment and extract high-impact keywords in real time.

## Features
- **Batch Sentiment Classification:** Evaluates multi-line text inputs using NLTK's VADER lexicon to categorize each review as Positive, Neutral, or Negative alongside its compound polarity score (`-1.0` to `+1.0`).
- **Automated Keyword Extraction:** Ranks the most significant terms across submitted reviews using `scikit-learn`'s TF-IDF vectorizer and NumPy.
- **Interactive UI:** Built with React and `styled-components` for instant review submission, summary breakdowns, and individual score inspection.

## Tech Stack
- **Frontend:** React, styled-components, Fetch API
- **Backend:** Python, Flask, Flask-CORS
- **NLP & Data Processing:** NLTK (VADER), scikit-learn (TF-IDF), NumPy

## Getting Started

### 1. Backend Setup (Flask)
```bash
cd backend
pip install flask flask-cors nltk scikit-learn numpy
python app.py
```
*The API runs on `http://localhost:5000` and exposes `POST /api/analyze`.*

### 2. Frontend Setup (React)
```bash
cd frontend
npm install
npm install styled-components
npm run dev
```

## API Usage Example
**Request (`POST /api/analyze`):**
```json
{
  "reviews": [
    "The battery life is incredible!",
    "Shipping took way too long."
  ]
}
```

**Response:**
```json
{
  "summary": { "Positive": 1, "Neutral": 0, "Negative": 1 },
  "keywords": [
    { "word": "battery", "score": 0.25 },
    { "word": "shipping", "score": 0.25 }
  ],
  "results": [
    { "text": "The battery life is incredible!", "label": "Positive", "compound": 0.624 }
  ]
}
```

