# 🐶 Dogs Website

เว็บไซต์แบบ Static สำหรับแสดงข้อมูลเกี่ยวกับสุนัข พร้อมการจัดการระบบ Deployment แบบแยกสภาพแวดล้อม (Development และ Production) ผ่าน Git Branch Workflow และ Vercel

---

## 🌐 Live Environments

โปรเจกต์นี้เชื่อมต่อกับ **Vercel** เพื่อทำการ Deploy อัตโนมัติเมื่อมีการอัปเดตโค้ดในแต่ละ Branch:

| Environment | Git Branch | URL | คำอธิบาย |
| :--- | :--- | :--- | :--- |
| **Production** | `main` | https://dogs-nutt-dev.vercel.app/ | หน้าเว็บไซต์หลักสำหรับผู้ใช้งานจริง |
| **Development (Preview)** | `dev` | https://dogs-git-dev-nutt-dev.vercel.app สภาพแวดล้อมสำหรับทดสอบฟีเจอร์และตรวจงานก่อนขึ้นเว็บจริง |

---

## 🛠️ Tech Stack

* **Frontend:** HTML5, CSS3, JavaScript (Vanilla JS)
* **Version Control:** Git & GitHub
* **Hosting & CI/CD:** Vercel

---

## 📂 Project Structure

```text
dogs/
├── assets/
│   ├── css/
│   │   └── style.css   # ไฟล์จัดการสไตล์และการออกแบบหน้าเว็บ
│   └── js/
│       └── app.js      # ไฟล์จัดการ Logic และการทำงานฝั่งหน้าบ้าน
├── index.html          # ไฟล์โครงสร้างหน้าเว็บหลัก
└── README.md           # เอกสารอธิบายโปรเจกต์
```

---

## 💻 Local Development

หากต้องการรันโปรเจกต์เพื่อพัฒนาและทดสอบบนเครื่องของคุณ:

1. **Clone โปรเจกต์ลงเครื่อง:**
   ```bash
   git clone https://github.com/Nutt-Dev/dogs.git
   cd dogs
   ```

2. **สลับไปยัง Branch `dev`:**
   ```bash
   git checkout dev
   ```

3. **เปิดใช้งานผ่าน Local Server:**
   * **VS Code:** เปิดไฟล์ `index.html` แล้วกดปุ่ม **Go Live** (ผ่าน Extension: Live Server)
---

## 🔄 Deployment Workflow

ขั้นตอนการอัปเดตโค้ดตั้งแต่การพัฒนาจนถึงการปล่อยขึ้นหน้าเว็บจริง:

1. **พัฒนาและส่งโค้ดขึ้นกิ่ง `dev` (Preview):**
   ```bash
   git add .
   git commit -m "feat: อธิบายสิ่งที่แก้ไขหรือเพิ่มเข้ามา"
   git push origin dev
   ```
   *(ระบบจะอัปเดตลิงก์ Development อัตโนมัติภายใน 10–20 วินาที)*

2. **นำโค้ดขึ้นกิ่ง `main` (Production):**
   เมื่อทดสอบบนลิงก์ Dev เรียบร้อยแล้ว ให้รวมโค้ดเข้าสู่หน้าเว็บหลัก:
   ```bash
   git checkout main
   git merge dev
   git push origin main
   git checkout dev
   ```
