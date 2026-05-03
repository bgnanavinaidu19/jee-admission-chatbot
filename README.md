# 🎯 2026 JEE College Predictor & Chatbot

A premium, AI-powered admission predictor for **IITs, NITs, IIITs, and GFTIs** calibrated for the 2026 academic year.

## 🚀 Features
- **Dual Exam Support**: Separate logic for JEE Main (NIT/IIIT) and JEE Advanced (IIT).
- **2026 Calibrated Trends**: Adjusted for increased competition with a 10% rank inflation factor.
- **Precision Mapping**: Calibrated using real-world data points (99.32% -> 10.8k CRL).
- **College Insights**: View **Placements**, **Average Packages**, and **Semester Fees** for each college.
- **AI Admission Assistant**: Context-aware chatbot to help with seat preferences and admission queries.
- **Glassmorphism UI**: High-end, responsive dark theme design.

## 🛠️ Tech Stack
- **Frontend**: React.js, Vite, Vanilla CSS (Glassmorphism)
- **Backend**: FastAPI, Pandas, Python
- **AI**: Calibrated Heuristics & Chatbot logic

## 📦 Installation

### Backend
1. `cd backend`
2. `pip install fastapi uvicorn pandas`
3. `uvicorn main:app --reload`

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm run dev`

## 📊 Data Source
Historical JoSAA & CSAB dataset (2018-2025) used for 2026 trend projections.
