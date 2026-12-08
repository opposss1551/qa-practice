# BUG-03: กด add to cart ได้ แต่ กด remove ไม่ได้ ในปุ่มเดียวกัน

**Severity:**  Low
**Environment:** saucedemo.com, chrome 158.0.8127.108 , win 11
**วันที่เจอ:** 2026 12 09

## ขั้นตอนทำซ้ำ (Steps to reproduce)
1.เข้าเว็บ https://www.saucedemo.com
2.log in ด้วย user: problem_user และ pass: secret_sauce
3.กด add to cart สินค้าไหนก็ได้ (sauce labs backpack)
4.กดปุ่มเดิมที่ขึ้นว่า remove

## ผลที่คาดหวัง (Expected)
ปุ่มจะเปลี่ยนกลับมาเป็น add to cart แล้วสินค้าในตะกร้าก็ถูกเอาออก

## ผลที่เกิดจริง (Actual)
ไม่มีอะไรเกิดขึ้น

## หลักฐาน
![screenshot](images/BUG-03add.png)
![screenshot](images/BUG-03remove.png)

## หมายเหตุ (ถ้ามี)
เกิดทุกครั้ง

---
Severity: low เลี่ยงได้โดยการกดเข้า cart ขวาบนแล้วกด remove