# BUG-03: การ sort เปลี่ยนเอง

**Severity:**  Low
**Environment:** saucedemo.com, chrome 158.0.8127.108 , win 11
**วันที่เจอ:** 2026 12 09

## ขั้นตอนทำซ้ำ (Steps to reproduce)
1.เข้าเว็บ https://www.saucedemo.com
2.log in ด้วย user: problem_user และ pass: secret_sauce
3.มุมขวาบน ลองกด sort แบบไหนก็ได้ (ลอง low to high)
4.กด add to cart สินค้านึง (sauce labs onesie)
5.กดตะกร้ามุมขวาบน 
6.กด continue shopping

## ผลที่คาดหวัง (Expected)
การ sort จะยังเป็นแบบเดิม (low to high)

## ผลที่เกิดจริง (Actual)
การ sort กลับมาเป็นแบบ default คือ (A to Z)

## หลักฐาน
![screenshot](images/BUG-03right.png)
![screenshot](images/BUG-03wrong.png)

## หมายเหตุ (ถ้ามี)
เกิดทุกครั้ง

---
Severity: Low = เรื่องหน้าตา