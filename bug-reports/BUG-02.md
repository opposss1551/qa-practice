# BUG-02: รูปสินค้าไม่ตรง

**Severity:**  Low
**Environment:** saucedemo.com, chrome 158.0.8127.108 , win 11
**วันที่เจอ:** 2026 12 09

## ขั้นตอนทำซ้ำ (Steps to reproduce)
1.เข้าเว็บ https://www.saucedemo.com
2.log in ด้วย user: problem_user และ pass: secret_sauce
3.ดูที่รูปสินค้าทุกชิ้น

## ผลที่คาดหวัง (Expected)
รูปสินค้าตรงกับสินค้า 

## ผลที่เกิดจริง (Actual)
รูปสินค้าเป็นรูปหมาแทนที่จะเป็นรูปสินค้า

## หลักฐาน
![screenshot](images/BUG-02wrongimage.png)
![screenshot](images/BUG-02rightimage.png)

## หมายเหตุ (ถ้ามี)
เกิดทุกครั้ง

---
Severity: Low = เรื่องหน้าตา