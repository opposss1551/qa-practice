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
