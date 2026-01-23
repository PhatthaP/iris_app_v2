# Iris App v2 (Full-stack ML Web App)
FastAPI (backend) + Next.js (frontend) สำหรับทำนาย Iris species จาก 4 features

## Technology Stack

### Frontend
- **Next.js (App Router)** – React framework สำหรับสร้าง Web UI
- **React** – สร้าง Interactive UI
- **TypeScript** – เพิ่มความปลอดภัยของโค้ดฝั่ง Frontend
- **Fetch API** – เรียก Backend API
- **Vercel** – Platform สำหรับ Deploy Frontend

### Backend
- **FastAPI (Python)** – สร้าง REST API สำหรับ ML Prediction
- **Uvicorn** – ASGI server สำหรับรัน FastAPI
- **Pydantic** – Validation และ Schema ของข้อมูล Input
- **CORS Middleware** – รองรับการเรียก API จาก Frontend (Vercel)

### Machine Learning
- **scikit-learn** – Train และ Predict Iris classification model
- **NumPy** – จัดการข้อมูลเชิงตัวเลข
- **joblib** – Save / Load trained ML model
- **Iris Dataset** – Dataset มาตรฐานสำหรับ Classification

### DevOps & Tools
- **Git & GitHub** – Version control และ Source code management
- **Render** – Deploy Backend (FastAPI)
- **Vercel** – Deploy Frontend (Next.js)
- **CI/CD (Git-based)** – Push code → Auto deploy
- **Python venv** – แยก environment สำหรับ Backend
- **Node.js & npm** – Dependency management ฝั่ง Frontend




## Live URLs
- Frontend (Vercel): https://irisappv2versel.vercel.app
- Backend (Render): https://iris-backend-v2.onrender.com
- Health check: https://iris-backend-v2.onrender.com/health

---

## Project Structure
iris_app_v2/
backend/
app/
main.py
model_loader.py
requirements.txt
frontend/
src/app/page.tsx
...
artifacts/
iris_model.joblib
ml/
train.py
predict.py


---

## Requirements
- Python 3.10+ (แนะนำ)
- Node.js 18+ (แนะนำ) / npm
- Git

---

## 1) Run Local (Backend)
### 1.1 สร้าง/เปิด venv
```bash
cd iris_app_v2
python -m venv .venv
# Windows:
.\.venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate
1.2 ติดตั้ง dependencies
pip install -r backend/requirements.txt
1.3 รัน API
uvicorn backend.app.main:app --reload --host 127.0.0.1 --port 8000
1.4 ทดสอบ
Health: http://127.0.0.1:8000/health

Docs (Swagger): http://127.0.0.1:8000/docs

ตัวอย่าง POST /predict

curl -X POST "http://127.0.0.1:8000/predict" ^
  -H "Content-Type: application/json" ^
  -d "{\"sepal_length\":5.1,\"sepal_width\":3.5,\"petal_length\":1.4,\"petal_width\":0.2}"
2) Run Local (Frontend)
2.1 ติดตั้ง dependencies
cd frontend
npm install
2.2 ตั้งค่า env (Local)
สร้างไฟล์ frontend/.env.local

NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000
2.3 รันเว็บ
npm run dev
เปิด: http://localhost:3000

3) Deploy Backend (Render)
3.1 สร้าง Render Web Service
Language: Python 3

Branch: main

Root Directory: .

Build Command:

pip install -r backend/requirements.txt
Start Command:

uvicorn backend.app.main:app --host 0.0.0.0 --port $PORT
3.2 ตรวจสอบหลัง Deploy
https://<your-render-service>.onrender.com/health ต้องได้

{"status":"ok"}
4) Deploy Frontend (Vercel)
4.1 Import Git Repo
Import repo: PhatthaP/iris_app_v2

4.2 ตั้งค่า Root Directory
Vercel → Project → Settings → Build and Deployment

Root Directory: frontend

4.3 ตั้งค่า Environment Variables
Vercel → Project → Settings → Environment Variables
เพิ่มตัวแปร:

Name: NEXT_PUBLIC_API_BASE_URL

Value: https://iris-backend-v2.onrender.com

เลือก Environment: Production + Preview + Development

จากนั้น Redeploy (หรือ push commit ใหม่)

5) CORS (Backend)
ใน backend/app/main.py เปิดให้ Vercel ได้ เช่น:

allow_origins: http://localhost:3000

allow_origin_regex: ^https:\/\/.*\.vercel\.app$

ถ้าใช้โดเมน custom เพิ่มโดเมนใน allow_origins ได้

6) Update Workflow (แก้โค้ดแล้ว Deploy อัตโนมัติ)
git add .
git commit -m "your message"
git push
Render/Vercel จะ deploy ให้เอง (ถ้าเชื่อม repo แล้ว)

Troubleshooting
A) Vercel เปิดเว็บแล้ว 404 NOT_FOUND
สาเหตุยอดฮิต: Root Directory ชี้ผิด

ไปที่ Settings → Build and Deployment → Root Directory = frontend
แล้ว Redeploy

B) Frontend เรียก API ไม่ได้ / CORS error
ตรวจ NEXT_PUBLIC_API_BASE_URL บน Vercel

ตรวจ CORS ใน backend ให้รองรับ *.vercel.app

Redeploy ทั้งสองฝั่งหลังแก้

C) Predict ช้าใน Render Free
Free instance อาจ sleep เมื่อไม่ใช้งาน ทำให้ request แรกช้า (เป็นปกติ)