เพิ่ม ลบ แก้ไข active completed  clear completed ย้ายไปมา item left mark ทุกรายการให้ complete in 1 go

| ID | หัวข้อ | ขั้นตอน | ผลที่คาดหวัง | Priority |
|----|-------|--------|-------------|----------|
| TC01 | เพิ่ม to-do ใหม่ | 1. พิมพ์ "ซื้อนม" 2. กด Enter | "ซื้อนม" ขึ้นในรายการ, ตัวนับเป็น "1 item left" | High |

Priority: High = ถ้าพังแอปใช้ไม่ได้, Medium = พังแล้วรำคาญ, Low = เรื่องเล็ก

| TC02 | ลบ todo อันเก่า(clear) | 1.หา todo ที่จะลบ 2.หากากบาทสีแดงท้าย todo ที่ต้องการลบ 3.กด left click | todo ที่จะลบ หายไปจากรายการ, item left ลดไป 1 อัน | High |

| TC03 | วิธีแก้ไข | 1.หา todo ที่ต้องการแก้ไข 2.double click 3.พิมพ์สิ่งที่ต้องการแก้ไข 4.กด enter หรือ click ด้านนอก | todo ที่ต้องการแก้ไข ถูกแก้ไข ตามที่แก้ไข | Medium |

| TC04 | complete todo | 1. หา todo ที่ต้องการ เปลี่ยนเป็น complete (todoที่ทำเสร็จแล้ว) 2.กด left click ในช่องวงกลมข้างหน้าของ todo นั้น | todo นั้น มี tick เขียวขึ้นทับวงกลม แล้วตัวอักษรมีเส้นขีดฆ่า สีจางลง ไปอยู่ในช่อง completed ไม่อยู่ในช่อง active แล้ว item left ลดลง 1 | High |

|TC05 | change complete todo to active todo | 1.หา todo ที่ complete แล้ว(อันที่ complete แล้ว จะมีสีจางกว่า มีขีดฆ่าที่ตัวอักษร มีgreen tick ใน circle ข้างหน้ารายการ) แต่ต้องการ active 2. left click | สีกลับมาเข้มขึ้น ขีดหายไป green tick ด้านหน้าหายไป จากรายการ completed กลับมาอยู่ในรายการ active itemleft เพิ่ม 1 | High |

| TC06 | clear completed | 1.หาปุ่ม clear completed อยู่ข้างขวาสุดถัดจาก completed 2. left click | todo ที่อยู่ใน completed และ all(ที่เป็น completed) จะหายไปทั้งหมด | low ถ้ากดลบทีละอันได้ไม่น่าเป็นไรมาก |

| TC07 | mark all completed | 1.หาปุ่มลูกศรชี้ลงข้างข้อความที่พิมพ์ 2. left click | จะ mark every รายการ เป็น completed แล้ว item left = 0 ใน active ไม่มี ใน complete มีหมด แล้วก็มีปุ่ม clear completed ขึ้นมา | low ไม่น่าได้ใช่บ่อย |

| TC08 | ใส่ข้อความยากมากแล้วลบยาก | 1.พิมพ์ข้อความอะไรก็ได้ยาวมากๆ ใน todo 2. กด enter | ข้อความยากมากจนไม่สามารถลบหรือแก้ไขอะไรได้จากด้านบน ต้องเลื่อนไปล่างสุด | High แต่ถ้าไม่มีใครีพิเรนท์ก็น่าจะแค่ med |

| TC09 | ใส่ spacebar เกิน 2 ตัวไม่ได้ | 1.พิมพ์ข้อความ แล้วเว้นวรรคด้วย spacebar เกิด 2 ที | ข้อความที่ปรากฏเหลือวรรคแค่ 1 ที | med

| TC10 | คิดไม่ออก