# BUG-02: บางส่วนของโค้ดปรากฏในชื่อและรายละเอียด

**Severity:**  Low
**Environment:** saucedemo.com, chrome 158.0.8127.108 , win 11
**วันที่เจอ:** YYYY-MM-DD

## ขั้นตอนทำซ้ำ (Steps to reproduce)
1.เข้าเว็บ 158.0.8127.108
2.log in ด้วย user: problem_user และ pass: secret_sauce
3.อ่านข้อความ

## ผลที่คาดหวัง (Expected)
ข้อความอ่านได้โดยไม่มีข้อผิดพลาด

## ผลที่เกิดจริง (Actual)
มีส่วนของโค้ดหลุดออกมา carry.allTheThings() และ Test.allTheThings() T-Shirt (Red)

## หลักฐาน
![screenshot](images/BUG-02.png)

## หมายเหตุ (ถ้ามี)
เกิดทุกครั้ง

---
Severity: Low = เรื่องหน้าตา
