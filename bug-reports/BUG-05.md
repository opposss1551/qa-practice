# BUG-05: ข้อมูลสินค้าไม่ตรง

**Severity:** High
**Environment:** saucedemo.com, chrome 158.0.8127.108 , win 11
**วันที่เจอ:** 2026 12 09

## ขั้นตอนทำซ้ำ (Steps to reproduce)
1.เข้าเว็บ https://www.saucedemo.com
2.log in ด้วย user: problem_user และ pass: secret_sauce
3.กดสินค้าที่สนใจ (sauce labs backpack)
4.ดูรายละเอียดด้านใน (ขึ้นเป็น Sauce Labs Fleece Jacket)

## ผลที่คาดหวัง (Expected)
ขึ้นรายละเอียดของ sauce labs backpack

## ผลที่เกิดจริง (Actual)
ขึ้นเป็น Sauce Labs Fleece Jacket

## หลักฐาน
![screenshot](images/BUG-05in.png)
![screenshot](images/BUG-05out.png)

## หมายเหตุ (ถ้ามี)
เกิดทุกครั้ง

---
Severity: High = ฟีเจอร์หลักพัง ไม่มีทางเลี่ยง
