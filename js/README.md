# M4 — JavaScript 1 (ตัวแปร, if, loop, function)

ทำทีละข้อ ไฟล์ละข้อ: `js/01-hello.js`, `js/02-....js` ...
รันด้วย: `node js/01-hello.js` (ต้องมี Node.js — เช็กด้วย `node -v`)

ก่อน commit ทุกครั้ง: **Ctrl+S** → `git status` → commit message บอกว่าทำอะไร เช่น `M4: ข้อ 01 hello`

| ข้อ | ชื่อไฟล์ | โจทย์ | เรื่อง |
|---|---|---|---|
| 01 | 01-hello.js | สร้างตัวแปร `name` กับ `age` แล้วพิมพ์ `สวัสดี ฉันชื่อ ... อายุ ... ปี` | ตัวแปร, console.log |
| 02 | 02-age-next-year.js | จาก `age` พิมพ์ว่าอีก 5 ปีจะอายุเท่าไร และใช้ `const` กับ `let` อย่างละ 1 ตัว | let / const, คำนวณ |
| 03 | 03-even-odd.js | ตัวแปร `n` → พิมพ์ `คู่` หรือ `คี่` | if / else, `%` |
| 04 | 04-grade.js | คะแนน 0–100 → เกรด A(80+) B(70+) C(60+) D(50+) F และถ้าน้อยกว่า 0 หรือเกิน 100 พิมพ์ `คะแนนไม่ถูกต้อง` | else if, boundary |
| 05 | 05-count.js | พิมพ์เลข 1 ถึง 10 แล้วพิมพ์ผลรวมทั้งหมด | for loop |
| 06 | 06-fizzbuzz.js | 1–20: หาร 3 ลงตัวพิมพ์ `Fizz`, หาร 5 ลงตัว `Buzz`, ทั้งคู่ `FizzBuzz`, นอกนั้นพิมพ์เลข | loop + if |
| 07 | 07-function-add.js | เขียน function `add(a, b)` คืนค่าผลบวก แล้วเรียกใช้ 3 ครั้งกับเลขต่างกัน | function, return |
| 08 | 08-is-valid-password.js | function `isValidPassword(pw)` คืน `true` ถ้ายาวอย่างน้อย 8 ตัว และไม่มีช่องว่าง ไม่งั้น `false` ทดสอบ 5 ค่า | function + if (คิดแบบ QA) |
| 09 | 09-max.js | function `findMax(a, b, c)` คืนค่าที่มากที่สุด ห้ามใช้ `Math.max` ทดสอบกรณีเลขเท่ากันด้วย | if ซ้อน, edge case |
| 10 | 10-mini-test.js | เขียน function `check(actual, expected, label)` พิมพ์ `PASS label` หรือ `FAIL label` แล้วใช้มันเทสต์ `add` และ `isValidPassword` อย่างน้อย 6 เคส | รวมทุกเรื่อง = เทสต์แรกของเรา |

เสร็จแต่ละข้อ → push → พิมพ์ "push" ให้ Claude รีวิว

---

# M5 — JavaScript 2 (array, object, async/await)

ไฟล์อยู่ใน `js/` เหมือนเดิม ต่อเลขจาก M4: `js/11-....js` ... `js/20-....js`
สร้างไฟล์จาก PowerShell ที่ `D:\qa-practice`: `ni js/11-array.js` (ระวังอย่าให้เกิด `js/js/`)
commit message: `M5: ข้อ 11 array`

| ข้อ | ชื่อไฟล์ | โจทย์ | เรื่อง |
|---|---|---|---|
| 11 | 11-array.js | สร้าง array `fruits` 4 ตัว พิมพ์: จำนวน, ตัวแรก, ตัวสุดท้าย (ห้ามพิมพ์เลข index ตรง ๆ ให้ใช้ `length`) แล้ว `push` เพิ่ม 1 ตัวและพิมพ์ทั้ง array | array, index, length, push |
| 12 | 12-scores.js | `scores = [45, 80, 67, 90, 52]` ใช้ `for...of` หาผลรวมและค่าเฉลี่ย | loop กับ array |
| 13 | 13-filter-map.js | จาก `scores` ข้อ 12: ใช้ `filter` เอาเฉพาะคนผ่าน (>= 50) และใช้ `map` บวกคะแนนพิเศษคนละ 5 | filter, map |
| 14 | 14-object.js | object `student` มี `name`, `age`, `skills` (array) พิมพ์ชื่อ, skill ตัวแรก, แล้วเพิ่ม property `university` | object, dot |
| 15 | 15-products.js | array ของ object สินค้า 4 ชิ้น (`name`, `price`) แบบ saucedemo: พิมพ์ทุกชิ้น และหาราคารวม | array of objects |
| 16 | 16-find.js | function `findProduct(products, name)` คืน object สินค้า หรือ `undefined` ถ้าไม่เจอ ทดสอบทั้งเจอและไม่เจอ | find, edge case |
| 17 | 17-check-array.js | ลอง `check([1,2], [1,2], ...)` ด้วย check เดิมแล้วอธิบายว่าทำไม FAIL จากนั้นเขียน `checkEqual` ที่เทียบ array/object ได้ | `===` กับ array/object (กับดักของ QA) |
| 18 | 18-settimeout.js | เดาลำดับผลลัพธ์ของโค้ดที่มี `setTimeout` ก่อนรัน แล้วอธิบายว่าทำไม | async คืออะไร |
| 19 | 19-async-await.js | function `fakeLogin(user, pw)` คืน Promise ที่รอ 1 วิ แล้วตอบ `"ok"` หรือ `"wrong password"` เรียกใช้ด้วย `await` | Promise, async/await |
| 20 | 20-async-test.js | เทสต์ `fakeLogin` ด้วย `check` อย่างน้อย 4 เคส (รวมเคสผิด) แบบ async + เขียนคอมเมนต์อธิบาย async ด้วยคำตัวเอง 3–5 บรรทัด | รวมทุกเรื่อง = ปูทาง Playwright |

เสร็จเมื่อ: ทุกข้อรันผ่าน และอธิบาย async ด้วยคำตัวเองได้ (ข้อ 20)
