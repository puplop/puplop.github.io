# puplop

หน้าเว็บหลักแบบ static เปิด index.html ได้โดยตรง หรืออัปโหลดไฟล์ทั้งหมดไปยังโฮสติ้งเว็บ

## เพิ่มเนื้อหา
วาง ZIP ในโฟลเดอร์ downloads แล้วเพิ่มรายการใน resources ของ app.js โดยใช้ title, description, category และ url เช่น category ใช้ Writing, Design, Productivity หรือ Coding และ url ชี้ไปยังไฟล์ downloads/example.zip

## SEO
หน้าเว็บมี title, description, Open Graph, WebSite structured data และ robots.txt แล้ว เมื่อทราบโดเมนจริง ให้เพิ่ม canonical URL และ og:url ใน index.html สร้าง sitemap.xml ด้วย URL จริง และส่ง sitemap ผ่าน Google Search Console การจัดอันดับและการจัดทำดัชนีขึ้นอยู่กับเครื่องมือค้นหา
