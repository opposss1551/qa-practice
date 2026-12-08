# BUG-04: ใน checkout ใส่ last name ไม่ได้

**Severity:** Critical 
**Environment:** saucedemo.com, chrome 158.0.8127.108 , win 11
**วันที่เจอ:** 2026 12 09

## ขั้นตอนทำซ้ำ (Steps to reproduce)
1.เข้าเว็บ https://www.saucedemo.com
2.log in ด้วย user: problem_user และ pass: secret_sauce
3.กด add to cart สินค้าไหนก็ได้ (sauce labs backpack)
4.กดปุ่มเขียว checkout
5.กรอกฟอร์ม ทั้งหมด

## ผลที่คาดหวัง (Expected)
กรอกฟอร์มได้ปกติ

## ผลที่เกิดจริง (Actual)
ไม่สามารถกรอก last name ได้ พอพิมพ์อะไรลงไปข้อความจะไปแทนที่ first name

## หลักฐาน
![screenshot](images/BUG-04form.png)

## หมายเหตุ (ถ้ามี)
เกิดทุกครั้ง

---
Severity: Critical = ระบบใช้ไม่ได้/ข้อมูลหาย
