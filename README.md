# AI-Powered Smart Medical Record & Disease Prediction System

Full-stack healthcare demo with patient medical record uploads, symptom-based disease prediction, temporary QR access for doctors, prescription notes, and recovery trend dashboards.

## Tech Stack

- Frontend: React, Vite, React Router, Recharts, React QR Code, webcam QR scanner
- Backend: Node.js, Express, MongoDB, Mongoose, JWT, bcrypt, Multer, Helmet, CORS
- ML API: Flask, scikit-learn Random Forest, KNN similarity, Kaggle disease prediction CSVs

## Project Structure

```text
backend/
  config/ controllers/ middleware/ models/ routes/ uploads/ utils/ server.js
frontend/
  src/api src/components src/context src/pages src/styles
ml/
  data/ models/ src/ api.py train_pipeline.py requirements.txt
```

## Setup

1. Install Node dependencies:

```bash
npm install
npm --prefix frontend install
```

2. Install Python dependencies:

```bash
pip install -r ml/requirements.txt
```

3. Create environment files:

```bash
copy backend\.env.example backend\.env
copy frontend\.env.example frontend\.env
copy ml\.env.example ml\.env
```

4. Update `backend/.env` with MongoDB Atlas and a strong JWT secret.

5. Train ML models:

```bash
npm run train:ml
```

## Run

Start each service in a separate terminal:

```bash
npm run ml
npm run backend
npm run frontend
```

Default URLs:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000/api`
- ML API: `http://localhost:5001`

## Main API Routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/patient/upload`
- `GET /api/patient/history`
- `POST /api/patient/predict`
- `GET /api/patient/recovery-trend`
- `POST /api/patient/generate-qr`
- `POST /api/doctor/scan-qr`
- `GET /api/doctor/patient/:id`
- `POST /api/doctor/add-prescription`

## Demo Flow

1. Register a patient and a doctor.
2. Login as patient, upload reports, enter symptoms, and run prediction.
3. Generate a QR code for 15, 30, or 60 minutes.
4. Login as doctor and scan the QR code.
5. View patient history and save prescriptions while temporary access is valid.

## Notes

This is project-ready architecture for a college demo, portfolio, or hackathon. For production healthcare use, add formal clinical validation, audit logging, encrypted file storage, stricter consent workflows, rate limiting, and compliance controls.
