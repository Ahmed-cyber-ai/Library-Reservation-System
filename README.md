# Library & Book Reservation System (Spring Boot + Angular 14)

## 1. تشغيل الباك إند (Spring Boot)
1. تأكد أن MySQL شغال على بورت `3306` (اليوزر `root` بدون باسورد، أو عدله في `backend/src/main/resources/application.properties`).
2. ادخل على مجلد `backend` وشغّل المشروع:
   ```bash
   cd backend
   mvn spring-boot:run
   ```
   السيرفر هيشتغل على: `http://localhost:8080`

## 2. تشغيل الفرونت إند (Angular 14)
1. ادخل على مجلد `frontend` وثبّت المكتبات وشغّل السيرفر:
   ```bash
   cd frontend
   npm install
   npm start
   ```
   الموقع هيفتح على: `http://localhost:4200`

## 3. حسابات الدخول التجريبية (Demo Accounts)
- **طالب (Student):** `student` / `student123`
- **أمين مكتبة (Admin):** `admin` / `admin123`
