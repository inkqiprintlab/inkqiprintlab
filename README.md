# INKQI PRINTLAB – เว็บไซต์ + หลังบ้าน (Astro + Decap CMS)

เว็บ static (Astro) เนื้อหาเก็บเป็นไฟล์ใน repo แก้ผ่านหน้า `/admin/` (Decap CMS) บันทึกแล้ว Netlify build ใหม่อัตโนมัติ

## ขั้นตอน deploy (ทำครั้งเดียว)

### 1) ขึ้น GitHub
1. สร้าง repo ใหม่บน GitHub (private ก็ได้) เช่น `inkqi-printlab`
2. แตกไฟล์ zip นี้ แล้ว push ทั้งโฟลเดอร์ขึ้น repo (branch `main`)
3. (ตั้งค่า `repo: inkqiprintlab/inkqiprintlab` ใน `public/admin/config.yml` ไว้ให้แล้ว)

### 2) เชื่อม Netlify
1. Netlify → Add new site → Import from GitHub → เลือก repo
2. ค่า build อ่านจาก `netlify.toml` อัตโนมัติ (`npm run build`, publish `dist`)
3. Site configuration → Domain management → Add `inkqiprintlab.com` แล้วตั้ง DNS ตามที่ Netlify บอก (A/ALIAS หรือเปลี่ยน nameserver เหมือนที่เคยทำ)

### 3) ตั้งล็อกอินหลังบ้าน (GitHub OAuth)
1. GitHub → Settings → Developer settings → OAuth Apps → New OAuth App
   - Homepage URL: `https://inkqiprintlab.com`
   - Authorization callback URL: `https://api.netlify.com/auth/done`
2. กด Generate client secret แล้วคัดลอกเก็บไว้ (GitHub แสดงครั้งเดียว)
3. Netlify → Project configuration → Access & security (Security) → OAuth → Install provider → GitHub → ใส่ Client ID และ Secret
4. เปิด `https://inkqiprintlab.com/admin/` → Login with GitHub

### 4) เพิ่มแอดมิน (1–2 คน ฟรี)
แอดมินทุกคนต้องมีบัญชี GitHub: ไปที่ repo → Settings → Collaborators → Add people (สิทธิ์ Write)
ถ้า repo เป็น private ต้องให้ทุกคนที่แก้ได้เป็น collaborator เท่านั้น

> หมายเหตุ: ไม่ใช้ Netlify Identity / Git Gateway เพราะ Git Gateway ถูกประกาศเลิกใช้แล้ว

## วิธีแก้เนื้อหา
- **หน้าหลัก และตั้งค่าเว็บ** → แบนเนอร์, About, ผู้ร่วมสร้าง, รูปการ์ดบริการ, ตัวละคร, ลิงก์ Discord/LINE/โซเชียล, หน้าติดต่อ, ข้อความกล่องคำนวณ
- **บริการของเรา** → รายการบริการทั้งหมด กด `+ บริการ` เพื่อสร้างใหม่ มีช่อง "แสดงบนเว็บ" ปิด/เปิดได้
- บริการแต่ละอันกำหนด **หมวดหมู่** (กระดาษ / สติกเกอร์ / อะคริลิก / วัสดุอื่นๆ) และ **ประเภทงาน** (หัวข้อกลุ่มในหน้ารวม) บริการที่ใส่ประเภทงานตรงกันจะอยู่กลุ่มเดียวกัน
- **ตัวเลือกวัสดุ / ตัวเลือกเสริม** ใส่ชื่อ ราคาที่บวกเพิ่ม (เช่น พวงกุญแจ U = 4) และรูปได้ ลูกค้ากดเลือกแล้วราคาในเครื่องคำนวณขยับตาม
- หลัง Publish รอ 1–2 นาทีให้ Netlify build เสร็จ

## เครื่องคำนวณราคา (ไม่เก็บข้อมูลใดๆ)
ลูกค้ากรอกเอง: ขนาด, จำนวนชิ้น, ราคาตามตาราง
- ราคาต่อชิ้น = ราคาตามตาราง + ราคาของตัวเลือกที่เลือก
- ราคารวม = ราคาต่อชิ้น × จำนวนชิ้น
โค้ดสูตรอยู่ที่ `src/lib/calc.ts`

## รันในเครื่อง
```
npm install
npm run dev          # เว็บที่ http://localhost:4321
npm run cms          # (อีกหน้าต่าง) ทดสอบหลังบ้านโดยไม่ต้องล็อกอิน แล้วเปิด /admin/
```

## โครงสร้าง
- `src/content/site.json`, `home.json`, `services/*.md` : เนื้อหาที่ CMS แก้
- `src/pages` : หน้าเว็บ  `src/components` : ส่วนประกอบ  `src/styles/global.css` : สไตล์/สีจาก Figma
- `public/admin` : หลังบ้าน (`config.yml` กำหนดฟอร์ม, `admin.css` ธีมม่วง)
- `public/icons` : ไอคอนที่คุณเตรียมไว้ (ใช้เป็น mask จึงเปลี่ยนสีได้ด้วย CSS)

## โหมด Coming Soon (ปิดเว็บชั่วคราว)

- ค่าอยู่ที่ `comingSoon` ใน `src/content/site.json` (หลังบ้าน: ตั้งค่าเว็บ → "ปิดเว็บชั่วคราว")
- `true` = ทุก URL แสดง `coming-soon.html` (ยกเว้น `/admin/`), ใส่ noindex ให้ Google ไม่เก็บ
- `false` = เปิดเว็บเต็มตามปกติ
- ข้อความและไอคอนโซเชียลในหน้า Coming Soon มาจาก `site.json` (ข้อความ, socials, discordUrl, lineUrl)
- ทำงานผ่าน `scripts/post-build.mjs` ซึ่งรันต่อจาก `astro build`
