LP360 FAST V3 - บางรัก
ปรับต่อจากต้นฉบับ bangrak-bkk-main.zip โดยใช้ FAST V3 ของคลองหลวงเป็นต้นแบบ
วันที่ 14 ธันวาคม 2569

หน้าแรกทั้งหมด 7 หน้า (คงโครงสร้างเดิม)
  index.html                     เขตบางรัก
  bangrak/index.html             แขวงบางรัก
  mahaphruettharam/index.html    แขวงมหาพฤฒาราม
  silom/index.html               แขวงสีลม
  siphraya/index.html            แขวงสี่พระยา
  suriyawong/index.html          แขวงสุริยวงศ์
  library/index.html             เว็บไซต์ห้องสมุด
ยังคงหน้ารอง, user/, ระบบเข้าสู่ระบบ, เมนู, รูปภาพและข้อมูลของบางรัก
คง sites-config.js, CNAME, URL /exec, ชื่อสถานศึกษา, cache namespace และฐานข้อมูลเดิม
ไม่เปลี่ยนโค้ด Apps Script ตัวอย่างใน AppsScript/

จุดที่ปรับเหมือน FAST V3 ของคลองหลวง
- Public Snapshot สำหรับชื่อสถานศึกษา, โลโก้, Header, ข่าว, เมนู, ข้อมูลผู้อำนวยการ, Template และธีมสี
- เริ่มแสดงข้อมูลสาธารณะจาก HTML ที่ GitHub สร้างไว้ แล้วโหลดข้อมูลสดตามเดิม
- Cache-first, รวมคำขอ homefast, preload ภาพ, ปรับขนาด Google Drive/lh3 ตามจอ, lazy load ส่วนด้านล่าง
- แสดง Template/Palette โดยไม่ซ่อนทั้งหน้าเพื่อรอ Apps Script
- รูปแบบข่าวพื้นหลังเบลอเหมือนคลองหลวง โหลดภาพเฉพาะสไลด์ที่แสดง
- หน้า Library เลื่อนถึงส่วนหนังสือจึงเริ่มโหลดหนังสือ
- คงบริการนักศึกษา TOP 3 และรายการ User ของเขตตามเดิม
- TOP 3 แบบทดสอบ: แสดง avgScore เหมือนคลองหลวงเมื่อ Apps Script ส่งค่ามา
  ถ้า Apps Script รุ่นเดิมส่ง percent ให้แสดงเปอร์เซ็นต์เดิม ไม่สร้างคะแนนขึ้นเอง
- ไม่เพิ่มระบบ Popup ใหม่ของคลองหลวงที่ไม่มีหลักฐานว่า API ของบางรักรองรับ
- รองรับ publichomesnapshot (ถ้ามี) และ fallback ไป homefast/uicritical/templatecolorsetting ของ Apps Script รุ่นเดิม
- สำเนาข้อมูลจำกัดเฉพาะฟิลด์สาธารณะ ไม่รวมรายการนักศึกษา, รายการ User, TOP 3, login, token, รหัสผ่าน
- ไม่ใช้ snapshot เมื่อ login ผู้ดูแลหรือ snapshot อายุเกิน 6 ชั่วโมง / คนละไซต์ / คนละ URL

วิธีติดตั้ง
1. สำรอง GitHub repository ปัจจุบัน
2. แตก ZIP นำไฟล์และโฟลเดอร์ภายใน bangrak-bkk-main ไปวางที่ราก repository
   หากใช้ชุด Changed Only ให้วางทับเฉพาะไฟล์ในโฟลเดอร์นี้
   อย่าสร้างโฟลเดอร์ bangrak-bkk-main ซ้อนอีกชั้น
   ต้องมี .github/workflows/lp360-fast-v3-pages.yml และ tools/ อยู่ครบ
   ไม่ต้องวางทับ sites-config.js ถ้าเคยแก้ URL หลังส่งต้นฉบับมา
3. GitHub > Settings > Pages > Build and deployment > Source > GitHub Actions
   ตรวจสอบ custom domain เดิม bangrak-dole.ac.th ใน Settings > Pages
   หากมี workflow อื่นที่ deploy Pages อยู่ ให้ปิดเฉพาะ workflow deploy ที่ซ้ำกัน
   คง update-line-seo.yml เดิมไว้ (ใช้เขียน SEO)
4. GitHub > Actions > LP360 FAST V3 - Publish Pages > Run workflow > main
   รอ Build และ Deploy ผ่าน
5. ระบบตั้ง refresh ทุก 30 นาที (นาที 17,47 UTC) แต่อาจล่าช้าตาม GitHub Actions
   ผู้ดูแลยังแก้ข้อมูลจาก Module1Admin ได้ตามเดิม
   หน้าเว็บตรวจสอบข้อมูลสดตามปกติ ส่วน Snapshot จะอัปเดตเมื่อ Actions ทำงาน
   กด Run workflow เองได้หลังแก้ข้อมูล ไม่ต้องตั้ง GitHub PAT หรือ Secret
   ไม่มี webhook ตอนกดบันทึก Dashboard; อาจมีระยะรอ cache ของ Apps Script เดิม

หมายเหตุ
- ZIP นี้แก้เฉพาะเว็บไซต์ GitHub ไม่ได้แก้หรือ Deploy Apps Script ที่ใช้งานจริง
- API สาธารณะ homefast และ uicritical ต้องทำงานได้สำหรับแต่ละ /exec
  ระบบ snapshot ใช้ API publichomesnapshot ถ้ามี; หากไม่มีจะใช้ API รุ่นเดิม
- ถ้า API ไม่ตอบ จะคงหน้าแบบ live fallback โดยไม่ใช้ข้อมูลสมมติ
- โฟลเดอร์ AppsScript/ ใน ZIP เก็บไว้ตามต้นฉบับ แต่จะไม่คัดลอกไป Pages artifact
  เพราะเป็นตัวอย่างโค้ดฝั่ง backend ไม่ใช่ทรัพยากรหน้าเว็บไซต์
- Snapshot เป็นข้อมูลที่ทุกคนเข้าถึงได้: ห้ามใส่ข้อมูลส่วนตัวที่ไม่ควรเผยแพร่ในช่องสาธารณะ
- ตรวจสอบโครงสร้าง 7 หน้า / sites-config.js / CNAME ผ่าน, ตรวจ JS syntax ผ่าน,
  ทดสอบ mock API ใหม่ + API เก่า + API ไม่ตอบ และป้องกันฟิลด์นอก allowlist ผ่าน
- ยังไม่ได้ Deploy จริงและยังไม่ได้วัดเวลาเปิดเว็บไซต์จริง
