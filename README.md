# An Express Server Template
# Q&A API System
REST API สำหรับระบบถาม-ตอบ (Question & Answer System) ที่พัฒนาด้วย Node.js, Express และ PostgreSQL โดยระบบนี้ช่วยให้ผู้ใช้งานสามารถสร้างคำถาม ตอบคำถาม ค้นหาข้อมูล และโหวตคำถามหรือคำตอบได้

---
#Project Description
โปรเจคนี้ถูกพัฒนาเพื่อสร้างระบบ Backend สำหรับจัดการคำถามและคำตอบ โดยออกแบบตามหลัก RESTful API เพื่อให้สามารถใช้งานและต่อยอดกับ Frontend ได้ง่าย ผู้ใช้งานสามารถสร้างคำถามพร้อมหัวข้อ คำอธิบาย และหมวดหมู่ รวมถึงสามารถเพิ่มคำตอบให้กับคำถามแต่ละรายการได้

ระบบใช้ PostgreSQL เป็นฐานข้อมูล และออกแบบโครงสร้างข้อมูลแบบ One-to-Many ซึ่งหมายถึงคำถามหนึ่งรายการสามารถมีคำตอบได้หลายรายการ และเมื่อคำถามถูกลบ คำตอบที่เกี่ยวข้องจะถูกลบโดยอัตโนมัติผ่าน Cascade Delete

ภายในระบบมีการตรวจสอบข้อมูลก่อนบันทึก เช่น การกำหนดให้คำตอบต้องมีความยาวไม่เกิน 300 ตัวอักษร รวมถึงมีการใช้ HTTP Status Code เพื่อให้แสดงผลลัพธ์ของ API อย่างถูกต้อง นอกจากนี้โครงสร้างโปรเจคยังถูกแยกเป็นส่วนต่าง ๆ อย่างชัดเจน เช่น Route และ Database Connection เพื่อให้โค้ดอ่านง่ายและสามารถพัฒนาต่อได้ในอนาคต

---
#Features
✅ สร้างคำถาม
✅ ดูคำถามทั้งหมด
✅ ดูคำถามตาม ID
✅ แก้ไขคำถาม
✅ ลบคำถาม (ลบคำตอบอัตโนมัติ)
✅ ค้นหาคำถาม
✅ สร้างคำตอบ
✅ ดูคำตอบของคำถาม
✅ ลบคำตอบของคำถาม
✅ โหวตคำถาม
✅ โหวตคำตอบ

---

## 🛠 Tech Stack
- Node.js
- Express.js
- PostgreSQL
- pg (PostgreSQL client)
---

## 🚀 Installation

1. Clone repository
2. Install dependencies
npm install express nodemon
3.สร้าง Tables
4.ตั้งค่า Database Connection
5.Start server
npm run start

---

## 📡 API Endpoints

### Questions

POST /questions
สร้างคำถาม

GET /questions
ดูคำถามทั้งหมด

GET /questions/:id
ดูคำถามตาม ID

PUT /questions/:id
แก้ไขคำถาม

DELETE /questions/:id
ลบคำถาม

GET /questions/search/query
ค้นหาคำถาม

POST/questions/:id/vote
โหวตคำถาม

---

### Answers

POST/questions/:id/answers	
สร้างคำตอบ

GET	/questions/:id/answers	
ดูคำตอบของคำถาม

DELETE/questions/:id/answers	
ลบคำตอบทั้งหมด

POST/answers/:id/vote	
โหวตคำตอบ

---

## 🗄 Database Schema

Two tables are used:

### questions
- id
- title
- description
- category
- created_at
- updated_at
- vote_score

### answers
- id
- question_id
- content
- created_at
- vote_score

ตาราง answers ใช้ question_id เป็น Foreign Key เชื่อมกับ questions.id
เมื่อมีการลบคำถาม คำตอบทั้งหมดของคำถามนั้นจะถูกลบอัตโนมัติ (Cascade Delete)

---
# 🧪 Testing
สามารถทดสอบ API ได้ด้วย
- Postman
- Thunder Client
- curl

---

## ✨ Future Improvements

- ระบบ Authentication
- Pagination
- Sorting และ Filtering
- Update Answer
- ระบบผู้ใช้งาน
