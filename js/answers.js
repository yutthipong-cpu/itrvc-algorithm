/* =========================================================
   เฉลยใบงาน หน่วยที่ 1–10
   - แต่ละใบงานเก็บเป็น HTML ใน DSA.answers['เลขใบงาน']
   - DSA.initAnswers() แนบท้ายใบงานที่เลขตรงกัน และล็อกไว้จนกว่าผู้เรียนจะเขียนคำตอบของตัวเอง
   - โค้ดในเฉลย: <pre data-ans> = รันต่อท้ายโค้ดใบงานได้ · <pre data-ans="alone"> = โปรแกรมสมบูรณ์ในตัว
   - ใช้ String.raw: ห้ามมีเครื่องหมาย backtick และ ${ ในเนื้อหา และต้อง escape < > & ในโค้ด
   ========================================================= */
'use strict';

(() => {
  const A = DSA.answers;

  /* ================= หน่วยที่ 1 ================= */

  A['1.1'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">รันโปรแกรมด้วยคะแนน 5 คน</p>
<p>คะแนนในแอนิเมชัน 1.1-ก คือ 65, 82, 47, 90, 73 ให้พิมพ์ 5 ก่อน (จำนวนคน) แล้วพิมพ์ทีละคะแนน ผลที่ควรได้:</p>
<pre class="ans-out">คะแนนเฉลี่ย 71.4
คะแนนสูงสุด 90.0 ต่ำสุด 47.0
ผ่าน 4 คน ไม่ผ่าน 1 คน</pre>
<p>ตรวจด้วยมือ: 65 + 82 + 47 + 90 + 73 = 357 และ 357 ÷ 5 = 71.4 · คะแนนแสดงเป็น 90.0 เพราะโปรแกรมแปลงด้วย <code>float()</code></p></li>
<li><p class="ans-q">แสดงชื่อคนที่ได้คะแนนสูงสุด</p>
<p><b>แนวคิด:</b> เก็บชื่อไว้ในลิสต์ <code>names</code> คู่ขนานกับ <code>scores</code> (ตำแหน่งเดียวกัน = คนเดียวกัน) แล้วหา<b>ตำแหน่ง</b>ของคะแนนสูงสุดด้วย <code>scores.index(max(scores))</code> จากนั้นใช้ตำแหน่งนั้นไปดึงชื่อ</p>
<div class="codeblock"><pre data-ans="alone" data-stdin="5|สมชาย|65|มานี|82|ปิติ|47|ชูใจ|90|วีระ|73">names = []
scores = []
n = int(input("จำนวนนักเรียน: "))
for i in range(n):
    name = input(f"ชื่อคนที่ {i + 1}: ")
    s = float(input(f"คะแนนของ {name}: "))
    names.append(name)
    scores.append(s)

avg = sum(scores) / n
passed = sum(1 for s in scores if s &gt;= 50)
best = scores.index(max(scores))          # ตำแหน่งของคะแนนสูงสุด
print("คะแนนเฉลี่ย", round(avg, 2))
print("คะแนนสูงสุด", scores[best], "ได้แก่", names[best])
print("ผ่าน", passed, "คน ไม่ผ่าน", n - passed, "คน")</pre></div>
<pre class="ans-out">คะแนนเฉลี่ย 71.4
คะแนนสูงสุด 90.0 ได้แก่ ชูใจ
ผ่าน 4 คน ไม่ผ่าน 1 คน</pre>
<p class="ans-tip"><b>ถ้าคะแนนสูงสุดซ้ำกันหลายคน</b> <code>index()</code> จะคืนคนแรกเท่านั้น ถ้าต้องการทุกคนใช้ <code>[names[i] for i in range(n) if scores[i] == max(scores)]</code></p></li>
<li><p class="ans-q">บรรทัดใดเป็นข้อมูล บรรทัดใดเป็นสารสนเทศ</p>
<p><b>ข้อมูล (Data)</b> คือคะแนนดิบที่พิมพ์เข้าไปทีละคน (65, 82, ...) ดูทีละตัวยังตัดสินใจอะไรไม่ได้ · <b>สารสนเทศ (Information)</b> คือ 3 บรรทัดที่โปรแกรมพิมพ์ออกมา (ค่าเฉลี่ย สูงสุด/ต่ำสุด จำนวนผ่าน/ไม่ผ่าน) เพราะผ่านการ<b>ประมวลผล</b> (รวม หาร เปรียบเทียบ นับ) แล้ว และครูนำไปใช้ตัดสินใจได้ทันที เช่น ต้องสอนซ่อมเสริม 1 คน</p></li>
</ol>`;

  A['1.2'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">to_binary() ตรงกับ bin() หรือไม่</p>
<pre class="ans-out">5 101 0b101
13 1101 0b1101
45 101101 0b101101
255 11111111 0b11111111</pre>
<p>ตรงกันทุกค่า ต่างกันแค่ <code>bin()</code> ใส่ <code>0b</code> นำหน้าเพื่อบอกว่าเป็นเลขฐานสอง</p>
<p><b>ไล่ด้วยมือ 13:</b> 13 ÷ 2 = 6 เศษ <b>1</b> → 6 ÷ 2 = 3 เศษ <b>0</b> → 3 ÷ 2 = 1 เศษ <b>1</b> → 1 ÷ 2 = 0 เศษ <b>1</b> อ่านเศษจากล่างขึ้นบนได้ 1101 โค้ดทำแบบเดียวกันโดยต่อเศษไว้<b>ด้านหน้า</b>สตริง (<code>str(n % 2) + bits</code>) จึงได้ลำดับถูกโดยไม่ต้องกลับสตริง</p></li>
<li><p class="ans-q">ตารางขนาดข้อมูล</p>
<table class="t ans-t"><thead><tr><th>ชนิด</th><th>Python (Python 3.12, 64 บิต)</th><th>ภาษา C ทั่วไป</th></tr></thead><tbody>
<tr><td>int (17)</td><td>28 bytes</td><td>4 bytes</td></tr>
<tr><td>float (3.25)</td><td>24 bytes</td><td>8 bytes (double)</td></tr>
<tr><td>str ("A")</td><td>42 bytes</td><td>1 byte (char)</td></tr>
<tr><td>bool (True)</td><td>28 bytes</td><td>1 byte</td></tr>
<tr><td>list [1, 2, 3]</td><td>88 bytes (ยังไม่รวมตัวเลขข้างใน)</td><td>12 bytes (int[3])</td></tr>
</tbody></table>
<p class="ans-tip">ตัวเลขอาจต่างเล็กน้อยตามรุ่นของ Python ไม่ถือว่าผิด ให้บันทึกค่าที่เครื่องตัวเองแสดง</p></li>
<li><p class="ans-q">ทำไม Python ใหญ่กว่า C</p>
<p>ในภาษา C ตัวแปร int คือ "กล่องเปล่า" 4 ไบต์ที่เก็บแค่ตัวเลข แต่ใน Python <b>ทุกค่าเป็นอ็อบเจกต์</b> นอกจากตัวเลขแล้วยังต้องเก็บข้อมูลประกอบ ได้แก่ ตัวนับการอ้างอิง (reference count, 8 ไบต์) ตัวชี้ไปยังชนิดข้อมูล (8 ไบต์) และขนาดของตัวเลข (8 ไบต์) รวมกับตัวเลขอีก 4 ไบต์ = 28 ไบต์ ข้อมูลประกอบนี้ทำให้ Python ใช้ง่าย (ไม่ต้องประกาศชนิด ตัวเลขใหญ่ได้ไม่จำกัด จัดการหน่วยความจำให้อัตโนมัติ) แลกกับการใช้หน่วยความจำมากกว่า</p></li>
</ol>`;

  A['1.3'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">ทั้งสองคลาสให้ผลเหมือนกันหรือไม่</p>
<pre class="ans-out">ArrayStack pop: 25 peek: 7 size: 2
LinkedStack pop: 25 peek: 7 size: 2</pre>
<p>เหมือนกันทุกตัว push 12, 7, 25 แล้ว pop ได้ 25 (ใส่ทีหลังออกก่อน LIFO) เหลือ 12, 7 ตัวบนสุดจึงเป็น 7 และขนาด 2</p></li>
<li><p class="ans-q">pop() ตอนสแตกว่าง</p>
<div class="codeblock"><pre data-ans>for s in (ArrayStack(), LinkedStack()):
    try:
        s.pop()
    except IndexError as e:
        print(type(s).__name__, "ผิดพลาด:", e)</pre></div>
<pre class="ans-out">ArrayStack ผิดพลาด: Stack Underflow
LinkedStack ผิดพลาด: Stack Underflow</pre>
<p>ข้อความคือ <code>IndexError: Stack Underflow</code> หมายถึงพยายามดึงข้อมูลจากสแตกที่ว่าง ถ้าไม่ใช้ try/except โปรแกรมจะหยุดทำงานทันที</p>
<p class="ans-tip"><b>สังเกตเพิ่ม:</b> ถ้าเรียก <code>peek()</code> ตอนว่าง ArrayStack จะได้ <code>IndexError: list index out of range</code> ส่วน LinkedStack ได้ <code>AttributeError</code> ข้อความไม่เหมือนกันแม้เป็น ADT เดียวกัน ควรแก้ peek ให้ตรวจ <code>is_empty()</code> ก่อนเหมือน pop</p></li>
<li><p class="ans-q">เปลี่ยน ArrayStack เป็น LinkedStack ต้องแก้โค้ดที่เรียกใช้หรือไม่</p>
<p><b>ไม่ต้องแก้</b> (ยกเว้นบรรทัดที่สร้างอ็อบเจกต์) เพราะโค้ดที่เรียกใช้รู้จักแค่<b>การดำเนินการของ ADT</b> คือ push, pop, peek, is_empty, size ซึ่งทั้งสองคลาสมีชื่อ พารามิเตอร์ และความหมายเหมือนกัน ส่วนรายละเอียดภายใน (เก็บในลิสต์ หรือเก็บเป็นโหนดต่อกัน) ถูกซ่อนไว้ หลักการนี้เรียกว่า <b>Abstraction / Encapsulation</b> ทำให้เปลี่ยนวิธีเก็บข้อมูลเพื่อให้เร็วขึ้นได้โดยไม่กระทบส่วนอื่นของโปรแกรม</p></li>
</ol>`;

  A['1.4'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">ผังงานหาค่าต่ำสุด</p>
<p>เหมือนผังงานหาค่าสูงสุดในหัวข้อ 1.4 แต่กลับเครื่องหมายเปรียบเทียบ และเพิ่มตัวแปรตำแหน่ง:</p>
<ol class="ans-flow">
<li><b>วงรี</b> เริ่ม</li>
<li><b>สี่เหลี่ยมด้านขนาน</b> รับ A (n ตัว)</li>
<li><b>สี่เหลี่ยมผืนผ้า</b> min ← A[0], pos ← 0, i ← 1</li>
<li><b>ข้าวหลามตัด</b> i &lt; n ? · ไม่ใช่ → ไปข้อ 7</li>
<li><b>ข้าวหลามตัด</b> A[i] &lt; min ? · ใช่ → <b>สี่เหลี่ยม</b> min ← A[i], pos ← i</li>
<li><b>สี่เหลี่ยม</b> i ← i + 1 แล้วลูกศรวนกลับไปข้อ 4</li>
<li><b>สี่เหลี่ยมด้านขนาน</b> แสดง min, pos → <b>วงรี</b> จบ</li>
</ol></li>
<li><p class="ans-q">โปรแกรมหาค่าต่ำสุดพร้อมตำแหน่ง</p>
<div class="codeblock"><pre data-ans>def find_min(A):
    comparisons = 0
    min_val, pos = A[0], 0            # สมมติตัวแรกต่ำสุดก่อน
    for i in range(1, len(A)):
        comparisons += 1
        if A[i] &lt; min_val:            # เปลี่ยน &gt; เป็น &lt;
            min_val, pos = A[i], i    # จำทั้งค่าและตำแหน่ง
    return min_val, pos, comparisons

print(find_min([23, 41, 15, 58, 37, 62, 29]))   # (15, 2, 6)</pre></div>
<pre class="ans-out">(15, 2, 6)</pre>
<p>15 อยู่ที่ตำแหน่ง 2 (นับจาก 0) และเปรียบเทียบ 6 ครั้ง</p>
<p class="ans-tip"><b>จุดที่มักพลาด:</b> เริ่ม <code>min_val = 0</code> จะผิดเมื่อข้อมูลเป็นบวกทั้งหมด (ได้ 0 ซึ่งไม่มีในข้อมูล) ต้องเริ่มจากสมาชิกตัวแรกเสมอ</p></li>
<li><p class="ans-q">จำนวนการเปรียบเทียบเมื่อ n = 10, 100, 1000</p>
<div class="codeblock"><pre data-ans>import random
for n in [10, 100, 1000]:
    A = [random.randint(1, 10_000) for _ in range(n)]
    print(n, find_min(A)[2])</pre></div>
<pre class="ans-out">10 9
100 99
1000 999</pre>
<p>เปรียบเทียบ <b>n − 1 ครั้งเสมอ</b> ไม่ว่าข้อมูลจะเป็นอย่างไร เพราะต้องดูทุกตัวที่เหลือ 1 ครั้ง n เพิ่ม 10 เท่า การเปรียบเทียบก็เพิ่มประมาณ 10 เท่า จึงเป็นความสัมพันธ์แบบ<b>เชิงเส้น O(n)</b></p></li>
</ol>`;

  A['1.5'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">ตารางเวลา (ตัวอย่างจากเครื่องหนึ่ง)</p>
<table class="t ans-t"><thead><tr><th>n</th><th>linear (ms)</th><th>binary (ms)</th></tr></thead><tbody>
<tr><td>1,000</td><td>0.023</td><td>0.004</td></tr>
<tr><td>10,000</td><td>0.206</td><td>0.002</td></tr>
<tr><td>100,000</td><td>2.424</td><td>0.003</td></tr>
<tr><td>1,000,000</td><td>70.702</td><td>0.010</td></tr>
</tbody></table>
<p class="ans-tip">เวลาจริงขึ้นกับเครื่อง ตัวเลขของนักเรียนไม่จำเป็นต้องเท่านี้ แต่<b>แนวโน้ม</b>ต้องเหมือนกัน: linear โตขึ้นตาม n ส่วน binary แทบไม่เปลี่ยน</p></li>
<li><p class="ans-q">กราฟเส้น</p>
<p>แกนนอน = n แกนตั้ง = เวลา (ms) สร้าง 2 เส้น เส้น linear จะพุ่งขึ้นเกือบเป็นเส้นตรง ส่วนเส้น binary แทบติดแกนนอน แนะนำให้ตั้งแกนนอนเป็น<b>สเกลลอการิทึม</b> (Format axis → Logarithmic scale) เพราะ n ห่างกันทีละ 10 เท่า จุดจะเรียงห่างเท่ากันและอ่านง่าย</p></li>
<li><p class="ans-q">n เพิ่ม 10 เท่า เวลาเพิ่มกี่เท่า</p>
<p><b>Linear search</b> เพิ่มประมาณ <b>10 เท่า</b> (0.023 → 0.206 → 2.4) ตรงกับ O(n) ช่วง 1,000,000 อาจเพิ่มมากกว่า 10 เท่าเพราะข้อมูลใหญ่เกินหน่วยความจำแคชของ CPU · <b>Binary search</b> แทบไม่เปลี่ยน เพราะ O(log n): n เพิ่ม 10 เท่า จำนวนรอบเพิ่มเพียงประมาณ 3 รอบ (log₂ 10 ≈ 3.3) เวลาระดับไมโครวินาทีจึงถูกกลบด้วยความคลาดเคลื่อนของการจับเวลา</p>
<p>เพื่อให้เห็นชัดกว่าเวลา ลองนับ "จำนวนรอบ" แทน:</p>
<div class="codeblock"><pre data-ans>def count_steps(A, x):
    linear = A.index(x) + 1                  # linear ต้องดูถึงตัวที่ x
    lo, hi, binary = 0, len(A) - 1, 0
    while lo &lt;= hi:
        binary += 1
        mid = (lo + hi) // 2
        if A[mid] == x: break
        if A[mid] &lt; x: lo = mid + 1
        else: hi = mid - 1
    return linear, binary

for n in [1_000, 10_000, 100_000, 1_000_000]:
    print(f"n={n:&gt;9,}", count_steps(list(range(n)), n - 1))</pre></div>
<pre class="ans-out">n=    1,000 (1000, 10)
n=   10,000 (10000, 14)
n=  100,000 (100000, 17)
n=1,000,000 (1000000, 20)</pre>
<p>linear เพิ่มทีละ 10 เท่า ส่วน binary เพิ่มทีละ 3–4 รอบเท่านั้น สอดคล้องกับ Big-O</p></li>
</ol>`;

  /* ================= หน่วยที่ 2 ================= */

  A['2.1'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">ค่า moves หลังแต่ละคำสั่ง</p>
<pre class="ans-out">[10, 20, 30, 40, 50] moves = 0
[5, 10, 20, 30, 40, 50] moves = 5
ลบ 20 → [5, 10, 30, 40, 50] moves = 8
ค้นหา 40 อยู่ที่ตำแหน่ง 3</pre>
<ul>
<li>เพิ่มท้าย 5 ครั้ง: ไม่ต้องเลื่อนใคร moves = 0</li>
<li>แทรก 5 ที่ตำแหน่ง 0: ต้องเลื่อนทั้ง 5 ตัวไปทางขวาก่อน moves = 5</li>
<li>ลบตำแหน่ง 2 (ค่า 20): ตัวที่อยู่หลังมี 3 ตัว (30, 40, 50) ต้องเลื่อนมาทางซ้ายปิดช่อง moves = 5 + 3 = 8</li>
</ul></li>
<li><p class="ans-q">เมธอด get(i) และ set(i, x)</p>
<div class="codeblock"><pre data-ans>class ArrayList:
    # ... เมธอดเดิมทั้งหมดคงไว้ แล้วเพิ่มสองเมธอดนี้ ...

    def get(self, i):
        if not 0 &lt;= i &lt; self.n:          # ใช้ n (จำนวนที่ใช้จริง) ไม่ใช่ความจุ
            raise IndexError("ตำแหน่งไม่ถูกต้อง")
        return self.data[i]

    def set(self, i, x):
        if not 0 &lt;= i &lt; self.n:
            raise IndexError("ตำแหน่งไม่ถูกต้อง")
        self.data[i] = x                   # แทนที่ค่าเดิม ไม่ต้องเลื่อน O(1)


L = ArrayList(8)
for v in [10, 20, 30]:
    L.insert(L.n, v)
L.set(1, 99)
print(L.get(1), L)                         # 99 [10, 99, 30]
try:
    L.get(5)                               # ช่อง 5 มีอยู่ในอาร์เรย์ แต่ยังไม่ได้ใช้
except IndexError as e:
    print("ผิดพลาด:", e)</pre></div>
<pre class="ans-out">99 [10, 99, 30]
ผิดพลาด: ตำแหน่งไม่ถูกต้อง</pre>
<p class="ans-tip"><b>จุดที่มักพลาด:</b> ตรวจด้วย <code>i &lt; len(self.data)</code> (ความจุ 8) จะทำให้ get(5) คืน None แทนที่จะแจ้งข้อผิดพลาด ต้องตรวจกับ <code>self.n</code></p></li>
<li><p class="ans-q">แทรก 100 ค่าที่ตำแหน่ง 0 กับที่ท้าย</p>
<div class="codeblock"><pre data-ans>front, back = ArrayList(100), ArrayList(100)
for v in range(100):
    front.insert(0, v)              # ครั้งที่ k ต้องเลื่อน k ตัว
    back.insert(back.n, v)          # ไม่ต้องเลื่อนเลย
print(front.moves, back.moves)      # 4950 0</pre></div>
<pre class="ans-out">4950 0</pre>
<p>แทรกหน้าสุดครั้งที่ 1 เลื่อน 0 ตัว ครั้งที่ 2 เลื่อน 1 ตัว ... ครั้งที่ 100 เลื่อน 99 ตัว รวม 0 + 1 + ... + 99 = 99 × 100 / 2 = <b>4,950</b> ส่วนแทรกท้ายเลื่อน <b>0</b> ต่างกัน 4,950 ครั้ง แทรกหน้าสุดจึงเป็น O(n) ต่อครั้ง (รวม O(n²)) แต่แทรกท้ายเป็น O(1)</p></li>
</ol>`;

  A['2.2'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">ทุกบรรทัดแสดง True หรือไม่</p>
<p>แสดง True ครบ 6 บรรทัด และที่อยู่เพิ่มขึ้นทีละ <b>4</b> (ตัวเลขที่อยู่จริงแต่ละเครื่องไม่เหมือนกัน) เพราะ <code>c_int</code> ใช้ 4 ไบต์ จึงยืนยันว่าสูตร <code>base + i × w</code> ชี้ไปยังช่องของ A[i] จริง</p></li>
<li><p class="ans-q">เปลี่ยนเป็น c_double และ c_char</p>
<div class="codeblock"><pre data-ans>for ctype, values in [(ctypes.c_double, (1.5, 2.5, 3.5)), (ctypes.c_char, (b"A", b"B", b"C"))]:
    arr = (ctype * 3)(*values)
    base = ctypes.addressof(arr)
    w = ctypes.sizeof(ctype)
    gaps = [loc_1d(base, i, w) - base for i in range(3)]
    ok = all(ctype.from_address(loc_1d(base, i, w)).value == arr[i] for i in range(3))
    print(ctype.__name__, "w =", w, "ระยะจาก base =", gaps, ok)</pre></div>
<pre class="ans-out">c_double w = 8 ระยะจาก base = [0, 8, 16] True
c_char w = 1 ระยะจาก base = [0, 1, 2] True</pre>
<p>ค่า w เปลี่ยนตามขนาดชนิดข้อมูล (int 4, double 8, char 1) ที่อยู่ของช่องถัดไปจึงห่างกันเท่ากับ w เสมอ สูตรเดิมยังถูกต้อง เปลี่ยนแค่ค่า w</p></li>
<li><p class="ans-q">คำนวณด้วยมือ 3 ข้อ</p>
<ul>
<li><code>loc_1d(1000, 5, 2, low=1)</code> = 1000 + (5 − 1) × 2 = <b>1008</b> (อาร์เรย์เริ่มที่ดัชนี 1 จึงลบ low ก่อน)</li>
<li><code>loc_row_major(2000, 2, 1, 4, 4)</code> = 2000 + (2 × 4 + 1) × 4 = 2000 + 36 = <b>2036</b> (ข้ามมาแล้ว 2 แถว แถวละ 4 ช่อง แล้วเดินในแถวอีก 1 ช่อง)</li>
<li><code>loc_col_major(2000, 2, 1, 3, 4)</code> = 2000 + (1 × 3 + 2) × 4 = 2000 + 20 = <b>2020</b> (ข้ามมาแล้ว 1 คอลัมน์ คอลัมน์ละ 3 ช่อง แล้วลงไปอีก 2 ช่อง)</li>
</ul>
<p>ตรงกับผลของโปรแกรม: 1008, 2036, 2020</p></li>
</ol>`;

  A['2.3'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">บรรทัดสุดท้ายได้ 3 ค่าเท่ากันหรือไม่</p>
<pre class="ans-out">74 74 74</pre>
<p>เท่ากัน scores[2][1] = 74 (คนที่ 3 วิชาที่ 2) · แบบแถว: ตำแหน่ง 2 × 4 + 1 = 9 → row_major[9] = 74 · แบบคอลัมน์: ตำแหน่ง 1 × 3 + 2 = 5 → col_major[5] = 74 พิสูจน์ว่าสูตรแปลงตำแหน่ง 2 มิติเป็น 1 มิติถูกต้องทั้งสองแบบ</p></li>
<li><p class="ans-q">คนที่รวมสูงสุด และวิชาที่เฉลี่ยต่ำสุด</p>
<div class="codeblock"><pre data-ans>totals = [sum(row) for row in scores]
best = totals.index(max(totals))
print(f"รวมสูงสุด: คนที่ {best + 1} ได้ {totals[best]}")

avgs = [sum(scores[i][j] for i in range(rows)) / rows for j in range(cols)]
worst = avgs.index(min(avgs))
print(f"เฉลี่ยต่ำสุด: วิชาที่ {worst + 1} ได้ {avgs[worst]:.2f}")</pre></div>
<pre class="ans-out">รวมสูงสุด: คนที่ 1 ได้ 305
เฉลี่ยต่ำสุด: วิชาที่ 3 ได้ 72.33</pre>
<p>รวมรายคน = รวมตาม<b>แถว</b> · เฉลี่ยรายวิชา = รวมตาม<b>คอลัมน์</b> แล้วหารด้วยจำนวนแถว · บวก 1 ตอนแสดงผลเพราะดัชนีเริ่มที่ 0 แต่คนทั่วไปนับคนที่ 1</p></li>
<li><p class="ans-q">ฟังก์ชัน transpose</p>
<div class="codeblock"><pre data-ans>def transpose(M):
    R, C = len(M), len(M[0])
    T = [[0] * R for _ in range(C)]       # ผลลัพธ์มี C แถว R คอลัมน์
    for i in range(R):
        for j in range(C):
            T[j][i] = M[i][j]             # สลับดัชนีแถวกับคอลัมน์
    return T

for row in transpose(scores):
    print(" ".join(f"{v:4}" for v in row))</pre></div>
<pre class="ans-out">  78   55   88
  65   80   74
  90   68   59
  72   91   63</pre>
<p>ตารางเดิม 3 × 4 (คน × วิชา) กลายเป็น 4 × 3 (วิชา × คน) แถวใหม่แต่ละแถวคือคะแนนของ 1 วิชา</p>
<p class="ans-tip"><b>จุดที่มักพลาด:</b> สร้าง <code>[[0] * R] * C</code> จะได้ทุกแถวเป็นลิสต์ตัวเดียวกัน แก้แถวหนึ่งแล้วเปลี่ยนทุกแถว ต้องสร้างด้วย list comprehension · วิธีสั้นใน Python: <code>[list(c) for c in zip(*scores)]</code></p></li>
</ol>`;

  A['2.4'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">ผลการรัน</p>
<pre class="ans-out">Student(sid='66003', name='Chai', gpa=3.45)
GPA เฉลี่ย 3.35
66004  Dao   3.90
66003  Chai  3.45
66001  Ann   3.25
66002  Beam  2.80
Earn 3.1</pre>
<p>ค้นหาด้วยรหัสพบ Chai · เฉลี่ย (3.25 + 2.80 + 3.45 + 3.90) / 4 = 3.35 · เรียง GPA จากมากไปน้อยด้วย <code>key=lambda s: s.gpa, reverse=True</code></p></li>
<li><p class="ans-q">เพิ่มฟิลด์ dept และเฉลี่ยแยกแผนก</p>
<p><b>แนวคิด:</b> ใช้ dict เก็บรายการ GPA ของแต่ละแผนก (คีย์ = ชื่อแผนก) แล้วค่อยหาค่าเฉลี่ยของแต่ละรายการ</p>
<div class="codeblock"><pre data-ans="alone">from dataclasses import dataclass

@dataclass
class Student:
    sid: str
    name: str
    gpa: float
    dept: str                              # ฟิลด์ใหม่

students = [
    Student("66001", "Ann", 3.25, "IT"),
    Student("66002", "Beam", 2.80, "บัญชี"),
    Student("66003", "Chai", 3.45, "IT"),
    Student("66004", "Dao", 3.90, "IT"),
]

by_dept = {}
for s in students:
    by_dept.setdefault(s.dept, []).append(s.gpa)   # ยังไม่มีแผนกนี้ → สร้างลิสต์ว่างก่อน

for dept, gpas in by_dept.items():
    print(f"{dept:&lt;6} {len(gpas)} คน  GPA เฉลี่ย {sum(gpas) / len(gpas):.2f}")</pre></div>
<pre class="ans-out">IT     3 คน  GPA เฉลี่ย 3.53
บัญชี  1 คน  GPA เฉลี่ย 2.80</pre>
<p>IT: (3.25 + 3.45 + 3.90) / 3 = 3.53 · บัญชี: 2.80</p></li>
<li><p class="ans-q">dict กับ dataclass เมื่อพิมพ์ชื่อฟิลด์ผิด</p>
<div class="codeblock"><pre data-ans>s = students[0]
try:
    print(d["gap"])
except KeyError as e:
    print("dict อ่าน:", type(e).__name__, e)
d["gap"] = 4.00                     # เขียนผิด: ไม่มี error แต่ได้คีย์ใหม่เพิ่มมาเงียบ ๆ
print("dict หลังเขียน:", d)
try:
    print(s.gap)
except AttributeError as e:
    print("dataclass อ่าน:", type(e).__name__)
try:
    Student("66009", "Fah")          # ลืมใส่ gpa
except TypeError as e:
    print("dataclass สร้าง:", type(e).__name__)</pre></div>
<pre class="ans-out">dict อ่าน: KeyError 'gap'
dict หลังเขียน: {'sid': '66005', 'name': 'Earn', 'gpa': 3.1, 'gap': 4.0}
dataclass อ่าน: AttributeError
dataclass สร้าง: TypeError</pre>
<p>ทั้งสองแบบ<b>อ่าน</b>ฟิลด์ผิดแล้วเกิดข้อผิดพลาดตอนรัน (dict: KeyError · dataclass: AttributeError) แต่ต่างกันที่ (1) ถ้า<b>เขียน</b> <code>d["gap"] = 4.0</code> dict จะสร้างคีย์ใหม่เงียบ ๆ ค่า gpa จริงไม่ถูกแก้และไม่มีใครรู้ (2) dataclass ตรวจว่าใส่ฟิลด์ครบตั้งแต่ตอนสร้าง (3) โปรแกรมแก้โค้ดอย่าง VS Code เติมชื่อฟิลด์ของ dataclass ให้และขีดเส้นใต้ชื่อที่ผิดก่อนรันได้ dataclass จึงปลอดภัยกว่าเมื่อโครงสร้างข้อมูลแน่นอน</p></li>
</ol>`;

  /* ================= หน่วยที่ 3 ================= */

  A['3.1'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">ผลการรันเทียบกับแอนิเมชัน</p>
<pre class="ans-out">12 -> 7 -> 25 -> 3 -> None
1 -> 12 -> 7 -> 40 -> 25 -> 3 -> None
1 -> 12 -> 7 -> 40 -> 3 -> None size = 5
3 -1</pre>
<p>insert_after(7, 40) แทรก 40 ต่อจาก 7 · insert_first(1) ใส่หน้าสุด · delete(25) ให้ 40 ชี้ข้าม 25 ไปที่ 3 · search(40) ได้ตำแหน่ง 3 (นับจาก 0) ส่วน 99 ไม่พบจึงได้ −1</p></li>
<li><p class="ans-q">เมธอด get(k) และ reverse()</p>
<p><b>get(k):</b> เดินจาก head ไปทีละโหนด k ครั้ง (ลิงค์ลิสต์กระโดดไปตำแหน่ง k ตรง ๆ แบบอาร์เรย์ไม่ได้ จึงเป็น O(n))</p>
<p><b>reverse():</b> ใช้ตัวชี้ 3 ตัว <code>prev</code>, <code>cur</code>, <code>nxt</code> แล้วกลับลูกศรของทุกโหนดให้ชี้ย้อนกลับ ต้อง<b>จำโหนดถัดไปไว้ก่อน</b>กลับลูกศร ไม่อย่างนั้นจะหาส่วนที่เหลือของลิสต์ไม่เจอ</p>
<div class="codeblock"><pre data-ans>class SinglyLinkedList:
    # ... เมธอดเดิมทั้งหมดคงไว้ แล้วเพิ่มสองเมธอดนี้ ...

    def get(self, k):
        if not 0 &lt;= k &lt; self.size:
            raise IndexError("ตำแหน่งไม่ถูกต้อง")
        p = self.head
        for _ in range(k):                # เดินไป k ก้าว
            p = p.next
        return p.data

    def reverse(self):
        prev, cur = None, self.head
        while cur is not None:
            nxt = cur.next                # 1) จำโหนดถัดไปไว้ก่อน
            cur.next = prev               # 2) กลับลูกศรให้ชี้ย้อน
            prev, cur = cur, nxt          # 3) ขยับไปทีละโหนด
        self.head = prev                  # โหนดสุดท้ายเดิมกลายเป็นหัว


L = SinglyLinkedList()
for v in [12, 7, 25, 3]:
    L.append(v)
print(L.get(0), L.get(2))                 # 12 25
L.reverse()
print(L)                                  # 3 -> 25 -> 7 -> 12 -> None</pre></div>
<pre class="ans-out">12 25
3 -> 25 -> 7 -> 12 -> None</pre>
<p>reverse ใช้เวลา O(n) และหน่วยความจำเพิ่ม O(1) เพราะไม่สร้างโหนดใหม่ แค่เปลี่ยนตัวชี้</p></li>
<li><p class="ans-q">ทำไม append เป็น O(n) แก้อย่างไร</p>
<p>ลิสต์รู้จักแค่ <code>head</code> ทุกครั้งที่ append ต้องเดินจากหัวไปจนถึงโหนดสุดท้าย (n ก้าว) จึงเป็น O(n) วิธีแก้คือ<b>เก็บตัวชี้ tail</b> ไว้ที่โหนดสุดท้ายตลอดเวลา แล้วต่อโหนดใหม่ได้ทันที O(1) แต่ต้องดูแล tail ทุกเมธอดที่อาจเปลี่ยนโหนดสุดท้าย (เพิ่มตัวแรก, append, ลบตัวสุดท้าย)</p>
<div class="codeblock"><pre data-ans="alone">class Node:
    def __init__(self, data, next=None):
        self.data, self.next = data, next

class TailList:
    def __init__(self):
        self.head = self.tail = None

    def insert_first(self, x):
        self.head = Node(x, self.head)
        if self.tail is None:             # ลิสต์เคยว่าง: โหนดเดียวเป็นทั้งหัวและหาง
            self.tail = self.head

    def append(self, x):                  # O(1) ไม่ต้องเดิน
        new = Node(x)
        if self.tail is None:
            self.head = self.tail = new
        else:
            self.tail.next = new
            self.tail = new

L = TailList()
for v in [12, 7, 25]:
    L.append(v)
L.insert_first(1)
print(L.head.data, L.tail.data)           # 1 25</pre></div>
<pre class="ans-out">1 25</pre></li>
</ol>`;

  A['3.2'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">ผลการรัน</p>
<pre class="ans-out">B C B
ลบ B
['A', 'C', 'D'] ['D', 'C', 'A']</pre>
<p>เริ่มที่ A → next ได้ B → next ได้ C → prev ถอยกลับเป็น B · ลบ B แล้วเพลงปัจจุบันกลายเป็น C · เดินหน้าได้ A C D และถอยหลังได้ D C A แสดงว่าตัวชี้ <code>next</code> และ <code>prev</code> ถูกต่อใหม่ครบทั้งสองทิศ</p></li>
<li><p class="ans-q">insert_after_current(title)</p>
<p><b>แนวคิด:</b> ให้ c = โหนดปัจจุบัน และ n = โหนดถัดไป ต้องแก้ตัวชี้ 4 ตัว: new.prev = c, new.next = n, c.next = new และ n.prev = new (ถ้าไม่มี n แปลว่า c เป็นตัวสุดท้าย ต้องเลื่อน tail มาที่ new แทน)</p>
<div class="codeblock"><pre data-ans>class Playlist:
    # ... เมธอดเดิมทั้งหมดคงไว้ ...

    def insert_after_current(self, title):
        if self.current is None:          # ยังไม่มีเพลงเลย
            self.add(title)
            return
        c = self.current
        node = DNode(title)
        node.prev, node.next = c, c.next  # 1–2) โหนดใหม่ชี้ไปหาเพื่อนบ้านทั้งสอง
        if c.next:
            c.next.prev = node            # 3) เพลงถัดไปชี้ย้อนมาที่โหนดใหม่
        else:
            self.tail = node              # แทรกท้ายสุด: tail เปลี่ยน
        c.next = node                     # 4) เพลงปัจจุบันชี้ไปที่โหนดใหม่


pl = Playlist()
for t in ["A", "C", "D"]:
    pl.add(t)
pl.next_song()                            # ตอนนี้เล่น C
pl.insert_after_current("X")
print(pl.forward(), pl.backward())        # ['A', 'C', 'X', 'D'] ['D', 'X', 'C', 'A']
pl.next_song(); pl.next_song()            # ไปที่ D (ตัวสุดท้าย)
pl.insert_after_current("Z")
print(pl.forward(), pl.tail.data)         # [..., 'D', 'Z'] Z</pre></div>
<pre class="ans-out">['A', 'C', 'X', 'D'] ['D', 'X', 'C', 'A']
['A', 'C', 'X', 'D', 'Z'] Z</pre>
<p class="ans-tip"><b>จุดที่มักพลาด:</b> ทำ <code>c.next = node</code> ก่อน แล้วจะหาเพลงถัดไปเดิมไม่เจอ ให้ตั้งตัวชี้ของโหนดใหม่ก่อนเสมอ และต้องทดสอบทั้งด้าน forward และ backward ถ้าลืมแก้ prev ด้าน backward จะข้ามเพลงใหม่</p></li>
<li><p class="ans-q">ถ้าเป็นลิงค์ลิสต์ทางเดียว prev_song() ทำอย่างไร</p>
<p>โหนดไม่มีตัวชี้ <code>prev</code> จึงต้อง<b>เดินจาก head ใหม่ทุกครั้ง</b> จนเจอโหนดที่ <code>p.next is current</code> แล้วเลื่อน current มาที่ p ถ้าเพลงปัจจุบันอยู่ท้ายรายการต้องเดินเกือบ n ก้าว จึงเป็น <b>O(n)</b> ส่วนลิงค์ลิสต์สองทางทำได้ <b>O(1)</b> แลกกับหน่วยความจำเพิ่มโหนดละ 1 ตัวชี้</p></li>
</ol>`;

  A['3.3'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">n = 7, k = 3</p>
<pre class="ans-out">ลำดับที่ออก [3, 6, 2, 7, 5, 1]
ผู้รอด 4</pre>
<p>นับ 1, 2, <b>3</b> ออก → 4, 5, <b>6</b> ออก → 7, 1, <b>2</b> ออก → 4, 5, <b>7</b> ออก → 1, 4, <b>5</b> ออก → 1, 4, <b>1</b> ออก เหลือ 4 (ตรงกับเกม 3.4)</p></li>
<li><p class="ans-q">n = 10, k = 2</p>
<div class="codeblock"><pre data-ans>order, survivor = josephus(10, 2)
print("ลำดับที่ออก", order)
print("ผู้รอด", survivor)</pre></div>
<pre class="ans-out">ลำดับที่ออก [2, 4, 6, 8, 10, 3, 7, 1, 9]
ผู้รอด 5</pre>
<p>รอบแรกคนเลขคู่ออกหมด (2, 4, 6, 8, 10) แล้ววนต่อ 3, 7, 1, 9 เหลือ <b>5</b></p>
<p class="ans-tip"><b>ตรวจด้วยสูตร (k = 2):</b> เขียน n = 2ᵐ + L โดย 2ᵐ เป็นกำลังสองที่มากที่สุดที่ไม่เกิน n ผู้รอดคือ 2L + 1 · n = 10 = 8 + 2 → 2 × 2 + 1 = 5 ✓</p></li>
<li><p class="ans-q">ทำไม prev เริ่มที่ tail</p>
<p>การลบโหนด cur ในลิงค์ลิสต์ทางเดียวต้องแก้ <code>prev.next = cur.next</code> จึงต้องรู้โหนด<b>ก่อนหน้า</b> cur เสมอ ในวงกลม โหนดก่อนหน้า head ก็คือ tail ถ้าเริ่ม prev = None แล้ว k = 1 (ต้องลบ head ทันทีโดยไม่เดินเลย) โปรแกรมจะทำ <code>None.next</code> แล้วพังด้วย AttributeError การเริ่มที่ tail ทำให้ทุกโหนดรวมถึง head มี "โหนดก่อนหน้า" จริงเสมอ โค้ดจึงไม่ต้องมีกรณีพิเศษ</p></li>
</ol>`;

  A['3.4'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">ตารางเวลาแทรกหน้าสุด (ตัวอย่าง)</p>
<table class="t ans-t"><thead><tr><th>n</th><th>list.insert(0) (s)</th><th>deque.appendleft (s)</th></tr></thead><tbody>
<tr><td>10,000</td><td>0.010</td><td>0.0004</td></tr>
<tr><td>20,000</td><td>0.039</td><td>0.0008</td></tr>
<tr><td>40,000</td><td>0.151</td><td>0.0017</td></tr>
<tr><td>80,000</td><td>0.579</td><td>0.0035</td></tr>
</tbody></table>
<p>กราฟ: เส้น list โค้งขึ้นเร็ว (พาราโบลา) ส่วนเส้น deque เกือบเป็นเส้นตรงแนบแกน</p></li>
<li><p class="ans-q">เปลี่ยนเป็นแทรกท้ายทั้งสองแบบ</p>
<div class="codeblock"><pre data-ans="alone">import time
from collections import deque

for n in [100_000, 200_000, 400_000, 800_000]:
    t0 = time.perf_counter()
    a = []
    for i in range(n):
        a.append(i)               # ท้ายอาร์เรย์: ไม่ต้องเลื่อนใคร O(1) เฉลี่ย
    t1 = time.perf_counter()
    d = deque()
    for i in range(n):
        d.append(i)               # ท้ายลิงค์ลิสต์: O(1)
    t2 = time.perf_counter()
    print(f"n={n:&gt;7}  list.append={t1 - t0:.4f}s  deque.append={t2 - t1:.4f}s")</pre></div>
<p>ผลที่ได้: <b>ทั้งสองแบบเร็วพอ ๆ กัน</b> และเวลาเพิ่มประมาณ 2 เท่าเมื่อ n เพิ่ม 2 เท่า เพราะการเพิ่มท้ายอาร์เรย์ไม่ต้องเลื่อนสมาชิกตัวอื่น (ขยายพื้นที่บ้างเป็นครั้งคราวตามหลัก dynamic array หน่วยที่ 2) ความต่างจึงเกิดเฉพาะการแทรก<b>หน้าสุด</b>เท่านั้น</p></li>
<li><p class="ans-q">n เพิ่ม 2 เท่า เวลาเพิ่มกี่เท่า</p>
<p><b>list.insert(0)</b> เพิ่มประมาณ <b>4 เท่า</b> (0.010 → 0.039 → 0.151 → 0.579) เพราะแทรกแต่ละครั้งต้องเลื่อนทุกตัว O(n) ทำ n ครั้งจึงรวมเป็น O(n²): (2n)² = 4n² · <b>deque.appendleft</b> เพิ่มประมาณ <b>2 เท่า</b> เพราะแต่ละครั้งแค่เปลี่ยนตัวชี้ O(1) ทำ n ครั้งรวมเป็น O(n)</p></li>
</ol>`;

  /* ================= หน่วยที่ 4 ================= */

  A['4.1'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">ผลการรัน</p>
<pre class="ans-out">{ a[i] * (b + c) }   True
( a + [ b ) ]        False
(( x + y )           False
f(x)) + 1            False</pre>
<p>ข้อ 2 ผิดเพราะเจอ <code>)</code> ขณะที่บนสุดของสแตกเป็น <code>[</code> (ปิดผิดชนิด) · ข้อ 3 อ่านจบแล้วสแตกยังเหลือ <code>(</code> (เปิดเกิน) · ข้อ 4 เจอ <code>)</code> ตัวที่สองตอนสแตกว่าง (ปิดเกิน)</p></li>
<li><p class="ans-q">คืนตำแหน่งที่ผิดด้วย</p>
<p><b>แนวคิด:</b> push เป็นคู่ <code>(วงเล็บ, ตำแหน่ง)</code> แทนการ push วงเล็บอย่างเดียว เมื่อผิดจะได้รู้ทั้งตำแหน่งวงเล็บปิดที่ผิด หรือตำแหน่งวงเล็บเปิดที่ไม่มีคู่ ใช้ <code>enumerate</code> เพื่อได้ตำแหน่งของแต่ละตัวอักษร</p>
<div class="codeblock"><pre data-ans>def is_balanced(text):
    s = Stack()
    for i, ch in enumerate(text):
        if ch in "([{":
            s.push((ch, i))                    # จำตำแหน่งไว้ด้วย
        elif ch in ")]}":
            if s.is_empty():
                return False, i                # ปิดเกิน: ไม่มีตัวเปิดให้จับคู่
            opener, _ = s.pop()
            if opener != PAIRS[ch]:
                return False, i                # ปิดผิดชนิด
    if not s.is_empty():
        return False, s.peek()[1]              # เปิดค้าง: ตำแหน่งของวงเล็บเปิดที่ไม่ได้ปิด
    return True, -1


for t in ["{ a[i] * (b + c) }", "( a + [ b ) ]", "(( x + y )", "f(x)) + 1"]:
    ok, pos = is_balanced(t)
    print(t)
    print(" " * pos + "^ ผิดตรงนี้ ตำแหน่ง " + str(pos) if not ok else "ถูกต้อง")</pre></div>
<pre class="ans-out">{ a[i] * (b + c) }
ถูกต้อง
( a + [ b ) ]
          ^ ผิดตรงนี้ ตำแหน่ง 10
(( x + y )
^ ผิดตรงนี้ ตำแหน่ง 0
f(x)) + 1
    ^ ผิดตรงนี้ ตำแหน่ง 4</pre></li>
<li><p class="ans-q">ทำไมต้องตรวจสแตกว่างก่อน pop</p>
<p>ถ้าเจอวงเล็บปิดตอนสแตกว่าง แปลว่า<b>ไม่มีวงเล็บเปิดให้จับคู่</b> (ปิดเกิน เช่น <code>f(x)) + 1</code>) ซึ่งเป็นคำตอบว่า "ไม่สมดุล" ทันที ถ้าไม่ตรวจก่อน <code>pop()</code> จะเกิด Stack Underflow แล้วโปรแกรมหยุดทำงาน แทนที่จะตอบ False อย่างสุภาพ ในโค้ดเดิมใช้ <code>s.is_empty() or s.pop() != ...</code> ซึ่ง Python ประเมินแบบลัดวงจร ถ้าส่วนซ้ายเป็นจริงจะไม่เรียก pop เลย</p></li>
</ol>`;

  A['4.2'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">ผลการรัน 3 ตัวอย่าง</p>
<pre class="ans-out">3 + 4 * (2 - 1) ^ 2 → 3 4 2 1 - 2 ^ * + = 7.0
(5 + 3) * 2 - 8 / 4 → 5 3 + 2 * 8 4 / - = 14.0
2 ^ 3 ^ 2 → 2 3 2 ^ ^ = 512.0</pre>
<p>ข้อ 1: วงเล็บก่อน (2 − 1 = 1) → ยกกำลัง (1² = 1) → คูณ (4 × 1 = 4) → บวก (3 + 4 = 7) · ข้อ 3: ^ จัดกลุ่มจากขวา 2 ^ (3 ^ 2) = 2⁹ = 512 ไม่ใช่ (2³)² = 64</p></li>
<li><p class="ans-q">เพิ่มตัวดำเนินการ %</p>
<p>แก้ 3 จุด: (1) ใส่ % ในตาราง PREC ระดับ 2 เท่ากับ * / (2) ให้ tokenize รู้จัก % (3) ให้ eval_postfix คำนวณ a % b</p>
<div class="codeblock"><pre data-ans>PREC["%"] = 2                                   # 1) ลำดับความสำคัญเท่ากับ * /

def tokenize(expr):                             # 2) เพิ่ม % ในกลุ่มตัวดำเนินการ
    return re.findall(r"\d+|[A-Za-z]|[-+*/^%()]", expr)

def eval_postfix(tokens):
    s = []
    for t in tokens:
        if t.isdigit():
            s.append(float(t))
        else:
            b = s.pop()
            a = s.pop()
            s.append({"+": a + b, "-": a - b, "*": a * b, "/": a / b,
                      "^": a ** b, "%": a % b}[t])     # 3) คำนวณ %
    return s.pop()


for e in ["17 % 5 * 2", "(10 + 7) % 4", "20 - 9 % 4"]:
    p = to_postfix(e)
    print(e, "→", " ".join(p), "=", eval_postfix(p))</pre></div>
<pre class="ans-out">17 % 5 * 2 → 17 5 % 2 * = 4.0
(10 + 7) % 4 → 10 7 + 4 % = 1.0
20 - 9 % 4 → 20 9 4 % - = 19.0</pre>
<p>% กับ * อยู่ระดับเดียวกันจึงทำจากซ้ายไปขวา: (17 % 5) × 2 = 2 × 2 = 4 · ส่วน 20 − 9 % 4 ทำ % ก่อนเพราะสำคัญกว่า −: 20 − 1 = 19</p></li>
<li><p class="ans-q">ทำไม pop ได้ b ก่อน a</p>
<p>สแตกเป็น LIFO ตัวที่ push <b>ทีหลัง</b>จะออก<b>ก่อน</b> ใน Postfix <code>8 2 -</code> เลข 8 ถูก push ก่อน แล้วจึงเป็น 2 ตอน pop จึงได้ 2 (ตัวขวา b) ก่อน แล้วค่อยได้ 8 (ตัวซ้าย a) ต้องคำนวณ a − b = 8 − 2 = 6 ถ้าสลับจะได้ 2 − 8 = −6 ซึ่งผิด ลำดับนี้สำคัญกับ − / ^ % ที่สลับข้างแล้วได้คำตอบต่างกัน (ส่วน + กับ * สลับได้ผลเท่าเดิม)</p></li>
</ol>`;

  A['4.3'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">จำนวนการเรียก fib(n)</p>
<table class="t ans-t"><thead><tr><th>n</th><th>fib(n)</th><th>fib ธรรมดา เรียก</th><th>fib_memo เรียก</th></tr></thead><tbody>
<tr><td>10</td><td>55</td><td>177</td><td>19</td></tr>
<tr><td>20</td><td>6,765</td><td>21,891</td><td>39</td></tr>
<tr><td>25</td><td>75,025</td><td>242,785</td><td>49</td></tr>
</tbody></table>
<p>n เพิ่มแค่ 5 การเรียกแบบธรรมดาเพิ่มขึ้นประมาณ 11 เท่า (เติบโตแบบเลขชี้กำลัง) ส่วนแบบ memo เพิ่มทีละ 10 เท่านั้น (2n − 1)</p></li>
<li><p class="ans-q">power(a, n) และ sum_digits(n)</p>
<p>ฟังก์ชันเรียกซ้ำทุกตัวต้องมี 2 ส่วน: <b>กรณีฐาน</b> (คำตอบที่รู้ทันทีและหยุดเรียกซ้ำ) และ<b>กรณีเรียกซ้ำ</b> (ปัญหาเดิมที่เล็กลง จนถึงกรณีฐานได้แน่นอน)</p>
<div class="codeblock"><pre data-ans>def power(a, n):
    if n == 0:                      # กรณีฐาน: a⁰ = 1
        return 1
    return a * power(a, n - 1)      # กรณีเรียกซ้ำ: aⁿ = a × aⁿ⁻¹

def sum_digits(n):
    if n &lt; 10:                      # กรณีฐาน: เลขหลักเดียว ผลรวมคือตัวมันเอง
        return n
    return n % 10 + sum_digits(n // 10)   # หลักสุดท้าย + ผลรวมของหลักที่เหลือ

print(power(2, 10), power(5, 3), power(7, 0))   # 1024 125 1
print(sum_digits(2567), sum_digits(9))          # 20 9</pre></div>
<pre class="ans-out">1024 125 1
20 9</pre>
<p>ไล่ sum_digits(2567): 7 + sum_digits(256) = 7 + 6 + sum_digits(25) = 7 + 6 + 5 + sum_digits(2) = 7 + 6 + 5 + 2 = 20</p>
<p class="ans-tip"><b>เสริม:</b> power เรียกซ้ำ n ครั้ง (O(n)) ถ้าใช้ aⁿ = (aⁿᐟ²)² เมื่อ n เป็นคู่ จะเหลือ O(log n)</p></li>
<li><p class="ans-q">ทำไม fib_memo(25) เรียกน้อยกว่ามาก</p>
<p>fib แบบธรรมดา<b>คำนวณค่าเดิมซ้ำ</b>จำนวนมาก เช่น fib(25) เรียก fib(23) ทั้งจาก fib(24) และจาก fib(25) โดยตรง และซ้ำซ้อนลงไปทุกชั้นเหมือนต้นไม้ที่แตกกิ่งเป็น 2 เท่า จำนวนการเรียกจึงโตแบบเลขชี้กำลัง (ประมาณ 1.6ⁿ) ส่วน fib_memo <b>จดคำตอบไว้ใน dict</b> ครั้งต่อไปที่ต้องการค่าเดิมก็หยิบจาก memo ได้ทันที แต่ละ n จึงคำนวณจริงเพียงครั้งเดียว เรียกรวม 2n − 1 = 49 ครั้ง เป็น O(n)</p></li>
</ol>`;

  A['4.4'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">ผลการรัน</p>
<pre class="ans-out">10 20
[70, 80, 30, 40, 50, 60] front = 2 rear = 2
Queue Overflow</pre>
<p>dequeue 10, 20 ทำให้ front เลื่อนไปที่ 2 · enqueue 50, 60 ใส่ช่อง 4, 5 แล้ว rear วนกลับเป็น (5 + 1) mod 6 = 0 · 70 ใส่ช่อง 0 และ 80 ใส่ช่อง 1 · ตอนนี้ count = 6 คิวเต็ม front = rear = 2 enqueue(90) จึงเกิด Overflow</p></li>
<li><p class="ans-q">peek() และ __len__()</p>
<div class="codeblock"><pre data-ans>class CircularQueue:
    # ... เมธอดเดิมทั้งหมดคงไว้ ...

    def peek(self):
        if self.count == 0:
            raise IndexError("Queue is empty")
        return self.data[self.front]       # ดูตัวหน้าสุด ไม่เอาออก

    def __len__(self):
        return self.count                  # ใช้ len(q) ได้


q = CircularQueue(3)
q.enqueue("A"); q.enqueue("B")
print(q.peek(), len(q))                    # A 2  (peek ไม่ทำให้ขนาดลด)
q.dequeue()
print(q.peek(), len(q))                    # B 1</pre></div>
<pre class="ans-out">A 2
B 1</pre>
<p>ทั้งสองเมธอดเป็น O(1) <code>__len__</code> เป็นเมธอดพิเศษของ Python ที่ทำให้เรียก <code>len(q)</code> ได้เหมือน list</p></li>
<li><p class="ans-q">ถ้าไม่ใช้ count จะแยกคิวเต็มกับว่างอย่างไร</p>
<p>ปัญหาคือทั้งคิวว่างและคิวเต็มมี <code>front == rear</code> เหมือนกัน วิธีที่นิยมคือ<b>เว้นช่องว่างไว้ 1 ช่องเสมอ</b>: ว่างเมื่อ <code>front == rear</code> และเต็มเมื่อ <code>(rear + 1) % capacity == front</code> แลกกับการใช้ได้แค่ capacity − 1 ช่อง (อีกวิธีคือใช้ตัวแปรธง is_full)</p>
<div class="codeblock"><pre data-ans="alone">class Queue1Gap:
    def __init__(self, capacity):
        self.data = [None] * capacity
        self.front = self.rear = 0

    def is_empty(self):
        return self.front == self.rear
    def is_full(self):
        return (self.rear + 1) % len(self.data) == self.front

    def enqueue(self, x):
        if self.is_full():
            raise OverflowError("Queue Overflow")
        self.data[self.rear] = x
        self.rear = (self.rear + 1) % len(self.data)

q = Queue1Gap(4)
for v in [1, 2, 3]:
    q.enqueue(v)
print(q.is_full(), q.is_empty())     # True False (4 ช่อง ใช้ได้ 3)</pre></div>
<pre class="ans-out">True False</pre></li>
</ol>`;

  A['4.5'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">ลำดับการรักษา</p>
<pre class="ans-out">รักษา บีม ระดับ 1
รักษา แนน ระดับ 1
รักษา ฝน ระดับ 2
รักษา ต้น ระดับ 3
รักษา ปอ ระดับ 3</pre>
<p>ระดับ 1 (วิกฤต) ได้ก่อน บีมกับแนนระดับเท่ากันจึงดู <code>order</code> (ใครมาก่อน) บีมมาลำดับที่ 2 แนนมาลำดับที่ 4 บีมจึงได้ก่อน ทูเพิล <code>(level, order, name)</code> เปรียบเทียบทีละช่องจากซ้ายไปขวา</p></li>
<li><p class="ans-q">ตารางเวลารอเฉลี่ย</p>
<table class="t ans-t"><thead><tr><th>เคาน์เตอร์</th><th>รอเฉลี่ย (นาที)</th><th>ลดลงจากเดิม</th></tr></thead><tbody>
<tr><td>1</td><td>18.17</td><td>—</td></tr>
<tr><td>2</td><td>4.11</td><td>14.06</td></tr>
<tr><td>3</td><td>1.00</td><td>3.11</td></tr>
<tr><td>4</td><td>0.33</td><td>0.67</td></tr>
</tbody></table>
<p>ลูกค้าชุดเดียวกันทั้ง 18 คนทุกการทดลอง (seed = 7) จึงเปรียบเทียบได้ยุติธรรม</p></li>
<li><p class="ans-q">กี่เคาน์เตอร์คุ้มที่สุด</p>
<p>ดูที่ "ลดลงจากเดิม": เพิ่มเป็น 2 ช่องลดเวลารอได้มากถึง 14 นาที (คุ้มมาก) · เพิ่มเป็น 3 ช่องลดได้อีก 3 นาที เหลือรอประมาณ 1 นาที · เพิ่มเป็น 4 ช่องลดได้อีกเพียง 0.67 นาที แต่ต้องจ้างพนักงานเพิ่มอีก 1 คน จึง<b>ไม่คุ้ม</b> สรุปว่า <b>3 เคาน์เตอร์</b>คุ้มที่สุดถ้าต้องการให้ลูกค้ารอไม่เกินประมาณ 1 นาที หรือ 2 เคาน์เตอร์ถ้างบประมาณจำกัด แนวคิดนี้เรียกว่า<b>ผลตอบแทนส่วนเพิ่มลดลง</b> (diminishing returns)</p></li>
</ol>`;

  /* ================= หน่วยที่ 5 ================= */

  A['5.1'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">ผลการท่องทรี</p>
<pre class="ans-out">pre A B D E G H C F I
in D B G E H A C I F
post D G H E B I F C A
level A B C D E F G H I</pre>
<p>จำง่าย ๆ จากตำแหน่งของ V (พ่อ): Pre = <b>V</b>LR (พ่อก่อน) · In = L<b>V</b>R (พ่ออยู่กลาง) · Post = LR<b>V</b> (พ่อท้าย) · Level = ทีละชั้นจากบนลงล่าง ซ้ายไปขวา (ใช้คิว) · สังเกตว่า Preorder ขึ้นต้นด้วยราก A เสมอ และ Postorder ลงท้ายด้วย A เสมอ</p></li>
<li><p class="ans-q">count_leaves(node) และ height(node)</p>
<p>ทั้งสองใช้หลักเดียวกัน: <b>คำตอบของทรี = รวมคำตอบของทรีย่อยซ้ายและขวา</b> (เรียกซ้ำ) โดยกรณีฐานคือ node เป็น None</p>
<div class="codeblock"><pre data-ans>def count_leaves(node):
    if node is None:
        return 0
    if node.left is None and node.right is None:    # ไม่มีลูกเลย = ใบ
        return 1
    return count_leaves(node.left) + count_leaves(node.right)

def height(node):                    # นับจำนวนเส้นเชื่อมจากรากถึงใบที่ลึกที่สุด
    if node is None:
        return -1                    # ทรีว่างสูง −1 ทำให้โหนดเดียวสูง 0
    return 1 + max(height(node.left), height(node.right))

print("ใบ =", count_leaves(root), " สูง =", height(root))   # ใบ = 4  สูง = 3</pre></div>
<pre class="ans-out">ใบ = 4  สูง = 3</pre>
<p>ใบคือ D, G, H, I · เส้นทางยาวที่สุดคือ A → B → E → G (หรือ H) มี 3 เส้นเชื่อม (A → C → F → I ก็ยาว 3 เช่นกัน)</p>
<p class="ans-tip">บางตำรานับความสูงเป็น<b>จำนวนโหนด</b> (จะได้ 4) ให้ใช้ return 0 แทน −1 ที่กรณีฐาน ทั้งสองแบบถูกถ้าบอกนิยามชัดเจน</p></li>
<li><p class="ans-q">เรียกฟังก์ชันกี่ครั้ง</p>
<p>ทุกการท่องแบบเรียกซ้ำเรียก<b>ครั้งละ 1 ครั้งต่อโหนด</b> (n ครั้ง) และอีก<b>1 ครั้งต่อลิงก์ที่เป็น None</b> ทรีไบนารี n โหนดมีช่องลูก 2n ช่อง ใช้ไปแล้ว n − 1 ช่อง (ทุกโหนดยกเว้นรากมีพ่อ 1 ตัว) จึงมี None 2n − (n − 1) = n + 1 ช่อง รวม <b>n + (n + 1) = 2n + 1</b> ครั้ง ทรีตัวอย่าง n = 9 จึงเรียก 19 ครั้ง เป็น O(n)</p>
<div class="codeblock"><pre data-ans>calls = 0
def inorder_count(n, out):
    global calls
    calls += 1
    if n is None: return
    inorder_count(n.left, out); out.append(n.data); inorder_count(n.right, out)

inorder_count(root, [])
print("เรียก", calls, "ครั้ง")      # 2 × 9 + 1 = 19</pre></div>
<pre class="ans-out">เรียก 19 ครั้ง</pre></li>
</ol>`;

  A['5.2'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">ผลการรัน</p>
<pre class="ans-out">[20, 30, 35, 40, 50, 60, 65, 70, 80] height = 3
(True, 4) (False, 3)
[20, 35, 40, 50, 60, 65, 70, 80]
เรียง: 499  สุ่ม: 17</pre>
<p>Inorder ของ BST ได้ข้อมูลเรียงเสมอ · ค้นหา 65: 50 → 70 → 60 → 65 (4 ขั้น) · ค้นหา 45: 50 → 30 → 40 → None ไม่พบ (3 ขั้น) · ลบ 30 ที่มีลูก 2 ตัว: นำ successor (ค่าน้อยสุดในทรีย่อยขวา) คือ 35 มาแทน</p></li>
<li><p class="ans-q">min(), max(), count_range(a, b)</p>
<p><b>min/max:</b> ค่าน้อยสุดอยู่ "ซ้ายสุด" ค่ามากสุดอยู่ "ขวาสุด" เดินไปทางเดียวจนสุด ใช้เวลา O(h) · <b>count_range:</b> ถ้าค่าของโหนด &lt; a ทรีย่อยซ้ายทั้งหมดก็ &lt; a ด้วย ไม่ต้องลงไปดู (ตัดทิ้งทั้งกิ่ง) ทำแบบเดียวกันเมื่อ &gt; b</p>
<div class="codeblock"><pre data-ans>class BST:
    # ... เมธอดเดิมทั้งหมดคงไว้ ...

    def min(self):
        n = self.root
        while n.left:                 # ซ้ายสุด
            n = n.left
        return n.data

    def max(self):
        n = self.root
        while n.right:                # ขวาสุด
            n = n.right
        return n.data

    def count_range(self, a, b):
        def _c(n):
            if n is None:
                return 0
            if n.data &lt; a:            # โหนดนี้และกิ่งซ้ายน้อยเกิน: ดูขวาอย่างเดียว
                return _c(n.right)
            if n.data &gt; b:            # มากเกิน: ดูซ้ายอย่างเดียว
                return _c(n.left)
            return 1 + _c(n.left) + _c(n.right)   # อยู่ในช่วง: นับ แล้วดูทั้งสองข้าง
        return _c(self.root)


t = BST()
for v in [50, 30, 70, 20, 40, 60, 80, 35, 65]:
    t.insert(v)
print(t.min(), t.max(), t.count_range(35, 65))   # 20 80 5 (35, 40, 50, 60, 65)</pre></div>
<pre class="ans-out">20 80 5</pre></li>
<li><p class="ans-q">ข้อมูล 1–1000 แบบเรียงกับแบบสุ่ม</p>
<div class="codeblock"><pre data-ans>import sys
sys.setrecursionlimit(5000)          # insert แบบเรียกซ้ำลึกเกิน 1000 ชั้นเมื่อข้อมูลเรียง

skew, rand = BST(), BST()
data = list(range(1, 1001))
for v in data: skew.insert(v)
random.seed(1); random.shuffle(data)
for v in data: rand.insert(v)
print("เรียง:", skew.height(), " สุ่ม:", rand.height())</pre></div>
<pre class="ans-out">เรียง: 999  สุ่ม: 19</pre>
<p>ใส่ข้อมูลที่เรียงแล้ว ทุกค่าใหม่มากกว่าทุกค่าเดิมจึงไปต่อทางขวาเสมอ ทรีกลายเป็นเส้นตรงเหมือนลิงค์ลิสต์ สูง n − 1 = 999 ค้นหาจึงเป็น <b>O(n)</b> · ข้อมูลสุ่มได้ทรีค่อนข้างสมดุล สูงประมาณ 2–3 เท่าของ log₂ 1000 ≈ 10 ค้นหาเป็น <b>O(log n)</b> โดยเฉลี่ย</p>
<p class="ans-tip"><b>ถ้าลืม setrecursionlimit</b> จะเกิด RecursionError เพราะ Python จำกัดความลึกการเรียกซ้ำที่ 1000 ชั้น (ใบงานจึงใช้ 500 ค่า) ในงานจริงแก้ด้วยทรีที่ปรับสมดุลตัวเอง เช่น AVL หรือ Red-Black Tree</p></li>
</ol>`;

  A['5.3'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">ผลการรัน</p>
<pre class="ans-out">/ * - 8 2 + 3 1 4
(((8 - 2) * (3 + 1)) / 4)
6.0</pre>
<p>(8 − 2) × (3 + 1) / 4 = 6 × 4 / 4 = 6 · Prefix ได้จากการท่องแบบ Preorder (พ่อก่อน) ส่วน Infix ได้จาก Inorder</p></li>
<li><p class="ans-q">to_infix ใส่วงเล็บเฉพาะเมื่อจำเป็น</p>
<p><b>กฎ:</b> ลูกต้องมีวงเล็บเมื่อ (1) ลูกมีลำดับความสำคัญ<b>ต่ำกว่า</b>พ่อ เช่น + ใต้ * หรือ (2) สำคัญ<b>เท่ากัน</b>แต่สลับกลุ่มไม่ได้: ลูก<b>ขวา</b>ของ − หรือ / (8 − (3 − 1) ≠ 8 − 3 − 1) และลูก<b>ซ้าย</b>ของ ^ เพราะ ^ จัดกลุ่มจากขวา</p>
<div class="codeblock"><pre data-ans>PREC = {"+": 1, "-": 1, "*": 2, "/": 2, "^": 3}

def to_infix(n):
    if n.left is None:
        return n.data
    def side(child, is_right):
        s = to_infix(child)
        if child.left is None:                       # ตัวเลข ไม่ต้องใส่วงเล็บ
            return s
        pc, pp = PREC[child.data], PREC[n.data]
        need = pc &lt; pp or (pc == pp and (
            (is_right and n.data in "-/") or (not is_right and n.data == "^")))
        return f"({s})" if need else s
    return f"{side(n.left, False)} {n.data} {side(n.right, True)}"

for pf in ["8 2 - 3 1 + * 4 /", "8 3 1 - -", "8 3 - 1 -", "2 3 ^ 2 ^", "2 3 2 ^ ^"]:
    t = build(pf)
    s = to_infix(t)
    same = eval(s.replace("^", "**")) == evaluate(t)    # ตรวจว่าค่าไม่เปลี่ยน
    print(f"{pf:20} → {s:20} ค่าเท่าเดิม: {same}")</pre></div>
<pre class="ans-out">8 2 - 3 1 + * 4 /    → (8 - 2) * (3 + 1) / 4 ค่าเท่าเดิม: True
8 3 1 - -            → 8 - (3 - 1)          ค่าเท่าเดิม: True
8 3 - 1 -            → 8 - 3 - 1            ค่าเท่าเดิม: True
2 3 ^ 2 ^            → (2 ^ 3) ^ 2          ค่าเท่าเดิม: True
2 3 2 ^ ^            → 2 ^ 3 ^ 2            ค่าเท่าเดิม: True</pre></li>
<li><p class="ans-q">ทำไมต้องใช้ Postorder</p>
<p>ตัวดำเนินการที่โหนดพ่อจะคำนวณได้ก็ต่อเมื่อ<b>รู้ค่าของลูกทั้งสองข้างก่อน</b> เช่น โหนด * ต้องรู้ค่าของ (8 − 2) และ (3 + 1) ก่อนจึงจะคูณได้ Postorder (ซ้าย → ขวา → พ่อ) ไปคำนวณลูกจนเสร็จแล้วจึงกลับมาทำที่พ่อ ซึ่งตรงกับลำดับนี้พอดี และเป็นเหตุผลเดียวกับที่นิพจน์ Postfix คำนวณด้วยสแตกได้ทันที</p></li>
</ol>`;

  A['5.4'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">อาร์เรย์ตรงกับแอนิเมชันหรือไม่</p>
<pre class="ans-out">[5, 25, 10, 40, 30, 60] [5, 25, 10, 40, 30, 60]
5 10 [25, 30, 60, 40]</pre>
<p>MinHeap ที่เขียนเองได้อาร์เรย์เหมือน <code>heapq</code> ทุกช่อง · pop ได้ 5 แล้ว 10 (น้อยที่สุดก่อนเสมอ) · ตรวจคุณสมบัติฮีปของผลลัพธ์: พ่อที่ช่อง 0 (25) ≤ ลูกช่อง 1, 2 (30, 60) และพ่อช่อง 1 (30) ≤ ลูกช่อง 3 (40) ✓</p></li>
<li><p class="ans-q">Heap Sort</p>
<div class="codeblock"><pre data-ans>def heap_sort(data):
    h = MinHeap()
    for x in data:            # push ทุกค่า: n ครั้ง × O(log n)
        h.push(x)
    return [h.pop() for _ in range(len(data))]    # pop ทีละตัวได้ค่าน้อยสุดก่อน

data = [40, 25, 60, 10, 30, 5, 55, 15]
print(heap_sort(data))
print(heap_sort(data) == sorted(data))</pre></div>
<pre class="ans-out">[5, 10, 15, 25, 30, 40, 55, 60]
True</pre>
<p>push n ครั้งและ pop n ครั้ง ครั้งละ O(log n) รวมเป็น <b>O(n log n)</b> เร็วเท่ากับ Merge Sort แม้กรณีแย่ที่สุด</p></li>
<li><p class="ans-q">ทำไม push และ pop เป็น O(log n)</p>
<p>ฮีปเป็นไบนารีทรีที่<b>สมบูรณ์</b>เสมอ (เติมทีละชั้นจากซ้ายไปขวา) ทรี n โหนดจึงสูงเพียง ⌊log₂ n⌋ ชั้น · push: ใส่ท้ายแล้ว sift up สลับกับพ่อได้อย่างมาก 1 ครั้งต่อชั้น · pop: ย้ายตัวท้ายขึ้นมาที่รากแล้ว sift down สลับกับลูกได้อย่างมาก 1 ครั้งต่อชั้น · ทั้งสองจึงทำงานไม่เกินความสูง = O(log n) เช่น n = 1,000,000 ใช้ไม่เกิน 20 ครั้ง</p></li>
</ol>`;

  /* ================= หน่วยที่ 6 ================= */

  A['6.1'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">เมทริกซ์และลิสต์ประชิด</p>
<pre class="ans-out">[0, 1, 1, 0, 0]
[1, 0, 1, 1, 0]
[1, 1, 0, 0, 0]
[0, 1, 0, 0, 1]
[0, 0, 0, 1, 0]
0 → [1, 2]  degree = 2
1 → [0, 2, 3]  degree = 3
...
ผลรวมดีกรี = 10 = 2 × 5 เส้นเชื่อม</pre>
<p>เมทริกซ์<b>สมมาตร</b> (matrix[u][v] = matrix[v][u]) เพราะเป็นกราฟไม่มีทิศทาง · ดีกรีของจุด u = จำนวนเลข 1 ในแถว u = ความยาวของ adj[u] · ผลรวมดีกรีเท่ากับ 2 เท่าของจำนวนเส้นเชื่อมเสมอ เพราะเส้นเชื่อม 1 เส้นนับให้ปลายทั้งสองข้าง</p></li>
<li><p class="ans-q">has_edge(u, v) และ remove_edge(u, v)</p>
<div class="codeblock"><pre data-ans>class Graph:
    # ... เมธอดเดิมทั้งหมดคงไว้ ...

    def has_edge(self, u, v):
        return self.matrix[u][v] == 1          # เมทริกซ์ตอบได้ทันที O(1)

    def remove_edge(self, u, v):
        if not self.has_edge(u, v):
            return False
        self.matrix[u][v] = 0
        self.adj[u].remove(v)                  # ลิสต์ต้องค้นหาก่อนลบ O(degree)
        if not self.directed:                  # ไม่มีทิศทาง: ลบอีกฝั่งด้วย
            self.matrix[v][u] = 0
            self.adj[v].remove(u)
        return True


g = Graph(5)
for u, v in [(0, 1), (0, 2), (1, 2), (1, 3), (3, 4)]:
    g.add_edge(u, v)
print(g.has_edge(1, 3), g.has_edge(3, 1), g.has_edge(0, 4))   # True True False
g.remove_edge(1, 3)
print(g.has_edge(3, 1), g.adj[1], g.adj[3])                   # False [0, 2] [4]</pre></div>
<pre class="ans-out">True True False
False [0, 2] [4]</pre>
<p class="ans-tip"><b>จุดที่มักพลาด:</b> ลบแค่ฝั่ง u → v ในกราฟไม่มีทิศทาง ทำให้ has_edge(3, 1) ยังเป็น True และเมทริกซ์ไม่สมมาตร ต้องลบทั้งสองฝั่งและทั้งสองโครงสร้าง (เมทริกซ์และลิสต์)</p></li>
<li><p class="ans-q">กราฟมีทิศทาง: in_degree และ out_degree</p>
<p><b>out-degree</b> = จำนวนลูกศรที่<b>ออก</b>จาก v = ความยาวของ adj[v] · <b>in-degree</b> = จำนวนลูกศรที่<b>เข้า</b> v = ผลรวมของคอลัมน์ v ในเมทริกซ์ (ทุกแถว u ที่ matrix[u][v] = 1)</p>
<div class="codeblock"><pre data-ans>def out_degree(g, v):
    return len(g.adj[v])

def in_degree(g, v):
    return sum(g.matrix[u][v] for u in range(g.n))   # รวมคอลัมน์ v

d = Graph(4, directed=True)
for u, v in [(0, 1), (0, 2), (1, 2), (2, 0), (3, 2)]:
    d.add_edge(u, v)
for v in range(d.n):
    print(v, "in =", in_degree(d, v), " out =", out_degree(d, v))
print("รวม in =", sum(in_degree(d, v) for v in range(4)), " รวม out =", sum(out_degree(d, v) for v in range(4)))</pre></div>
<pre class="ans-out">0 in = 1  out = 2
1 in = 1  out = 1
2 in = 3  out = 1
3 in = 0  out = 1
รวม in = 5  รวม out = 5</pre>
<p>ผลรวม in-degree = ผลรวม out-degree = จำนวนลูกศร (5) เสมอ เพราะลูกศร 1 เส้นออกจากจุดหนึ่งและเข้าอีกจุดหนึ่ง</p></li>
</ol>`;

  A['6.2'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">เส้นทางที่ BFS หาได้</p>
<pre class="ans-out">S.#.....
*##.###.
****#***
.##***#*
...##.#G
เดิน 13 ก้าว</pre>
<p>BFS ลงไปทางซ้ายแล้วเลี้ยวขวา อ้อมกำแพง # ขึ้นไปทางขวาแล้วลงมาที่ G รวม 13 ก้าว และ<b>ไม่มีทางไหนสั้นกว่านี้</b></p></li>
<li><p class="ans-q">เขาวงกตไม่มีทางออก</p>
<p>G อยู่มุมขวาล่าง ช่องติดกันมีแค่ด้านบน (แถว 3 คอลัมน์ 7) และด้านซ้าย (เป็น # อยู่แล้ว) ปิดด้านบนด้วย # ก็ไม่มีทางไปถึง G · <code>solve()</code> คืน <code>None</code> อยู่แล้ว แต่โค้ดส่วนแสดงผลเดิมจะพังเพราะ <code>path[1:-1]</code> ใช้กับ None ไม่ได้ ต้องตรวจก่อน:</p>
<div class="codeblock"><pre data-ans>BLOCKED = [
    "S.#.....",
    ".##.###.",
    "....#...",
    ".##...##",          # เปลี่ยนช่องเหนือ G เป็นกำแพง
    "...##.#G",
]

def show(maze):
    path = solve(maze)
    if path is None:                     # ตรวจก่อนใช้ path เสมอ
        print("ไม่มีทางออก")
        return
    print("เดิน", len(path) - 1, "ก้าว")

show(MAZE)       # เดิน 13 ก้าว
show(BLOCKED)    # ไม่มีทางออก</pre></div>
<pre class="ans-out">เดิน 13 ก้าว
ไม่มีทางออก</pre>
<p>BFS รู้ว่าไม่มีทางเมื่อคิว<b>ว่าง</b>ก่อนจะเจอ G แปลว่าสำรวจทุกช่องที่ไปถึงได้ครบแล้ว</p></li>
<li><p class="ans-q">ทำไม BFS ได้ทางสั้นสุด แต่ DFS ไม่รับประกัน</p>
<p>BFS ใช้<b>คิว</b> จึงสำรวจเป็นชั้น ๆ: ช่องที่ห่าง 1 ก้าวทั้งหมดก่อน แล้วจึงช่องที่ห่าง 2 ก้าว 3 ก้าว ... ครั้งแรกที่ไปถึงช่องใดจึงเป็นระยะที่น้อยที่สุดแน่นอน (และ prev จำทางนั้นไว้) · DFS ใช้<b>สแตก</b> (หรือการเรียกซ้ำ) จะดิ่งไปทางเดียวจนสุดก่อน ถ้าทางแรกที่เลือกเป็นทางอ้อมแต่ไปถึง G ได้ DFS ก็จะพบ G ผ่านทางอ้อมนั้นก่อน · ข้อนี้ใช้ได้กับกราฟที่<b>ไม่มีน้ำหนัก</b> (ทุกก้าวเท่ากัน) ถ้าเส้นเชื่อมมีน้ำหนักต้องใช้ Dijkstra</p></li>
</ol>`;

  A['6.3'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">ลำดับ DFS</p>
<pre class="ans-out">DFS: A B C D E G F
จำนวนเกาะ = 5 ขนาด [4, 3, 1, 2, 4]</pre>
<p>A → B (เพื่อนบ้านตัวแรกของ A) → จาก B ไป A ไม่ได้ (เคยไปแล้ว) จึงไป C → จาก C ไป D → จาก D ไป E → จาก E ไป G → จาก G เหลือ F · ตรงกับแอนิเมชัน 6.4</p></li>
<li><p class="ans-q">DFS แบบไม่เรียกซ้ำ</p>
<p><b>แนวคิด:</b> ใช้ list เป็นสแตกแทน call stack ของการเรียกซ้ำ ต้องระวัง 2 เรื่องเพื่อให้ลำดับเหมือนแบบเรียกซ้ำ: (1) ทำเครื่องหมาย visited ตอน <b>pop</b> (ไม่ใช่ตอน push) และ (2) push เพื่อนบ้าน<b>กลับลำดับ</b> เพราะสแตกเอาตัวที่ใส่ทีหลังออกก่อน</p>
<div class="codeblock"><pre data-ans>def dfs_iter(graph, start):
    visited, order, stack = set(), [], [start]
    while stack:
        u = stack.pop()
        if u in visited:                    # อาจถูก push ซ้ำจากหลายทาง
            continue
        visited.add(u)
        order.append(u)
        for v in reversed(graph[u]):        # กลับลำดับ ให้เพื่อนบ้านตัวแรกออกก่อน
            if v not in visited:
                stack.append(v)
    return order

print("DFS (stack):", " ".join(dfs_iter(CAMPUS, "A")))</pre></div>
<pre class="ans-out">DFS (stack): A B C D E G F</pre>
<p class="ans-tip">ถ้าไม่ใช้ <code>reversed</code> จะได้ A C F G E D B ซึ่งก็เป็น DFS ที่ถูกต้อง (ดิ่งลึกเหมือนกัน) แค่เลือกเพื่อนบ้านจากท้ายรายการก่อน ทั้งสองแบบจึงถูก ถ้าอธิบายได้ว่าทำไมลำดับต่างกัน</p></li>
<li><p class="ans-q">นับเกาะแบบ 8 ทิศ</p>
<div class="codeblock"><pre data-ans>def count_islands8(grid):
    rows, cols = len(grid), len(grid[0])
    seen = set()
    def sink(r, c):
        if not (0 &lt;= r &lt; rows and 0 &lt;= c &lt; cols): return 0
        if grid[r][c] != "1" or (r, c) in seen: return 0
        seen.add((r, c))
        total = 1
        for dr in (-1, 0, 1):               # ทุกทิศรอบตัว 8 ทิศ
            for dc in (-1, 0, 1):
                if dr or dc:                # ข้าม (0, 0) ซึ่งคือช่องตัวเอง
                    total += sink(r + dr, c + dc)
        return total
    return [sink(r, c) for r in range(rows) for c in range(cols)
            if grid[r][c] == "1" and (r, c) not in seen]

sizes8 = count_islands8(GRID)
print("8 ทิศ: จำนวนเกาะ =", len(sizes8), "ขนาด", sizes8)</pre></div>
<pre class="ans-out">8 ทิศ: จำนวนเกาะ = 3 ขนาด [7, 3, 4]</pre>
<p>จาก 5 เกาะเหลือ <b>3 เกาะ</b> เพราะเกาะซ้ายบน (4 ช่อง) เกาะเดี่ยวตรงกลาง (1 ช่อง) และเกาะ 2 ช่องแถว 4 แตะกันตามแนว<b>ทแยง</b> จึงรวมเป็นเกาะเดียวขนาด 4 + 1 + 2 = 7</p>
<p class="ans-tip">ตรวจ <code>(r, c) not in seen</code> ใน list comprehension ได้ถูกต้อง เพราะ Python ประเมินเงื่อนไขทีละช่องหลังจาก sink ของช่องก่อนหน้าทำเครื่องหมายเกาะไปแล้ว</p></li>
</ol>`;

  A['6.4'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">dist และ MST</p>
<pre class="ans-out">{'A': 0, 'B': 3, 'C': 2, 'D': 10, 'E': 8, 'F': 12, 'G': 13}
A → G: A → C → D → G ใช้ 13 นาที
MST: [('A', 'C', 2), ('C', 'B', 1), ('B', 'E', 5), ('E', 'D', 3), ('D', 'G', 3), ('G', 'F', 2)] รวม 16</pre>
<p>สังเกต B = 3 (A → C → B = 2 + 1) ถูกกว่าเดินตรง A → B = 4 · MST เลือกเส้นที่ถูกที่สุดที่ต่อจุดใหม่เข้าทรีทีละเส้น ได้ 6 เส้น (7 จุด − 1) รวม 16</p></li>
<li><p class="ans-q">อัลกอริทึมของ Kruskal</p>
<p><b>แนวคิด:</b> เรียงเส้นเชื่อมทุกเส้นจากน้อยไปมาก แล้วหยิบทีละเส้น ถ้าเส้นนั้นต่อ 2 จุดที่<b>อยู่คนละกลุ่ม</b>ก็รับไว้ (ถ้าอยู่กลุ่มเดียวกันแล้วจะเกิดวงวน ให้ทิ้ง) ตรวจกลุ่มด้วยโครงสร้าง <b>Union-Find</b>: แต่ละจุดชี้ไปหา "หัวหน้ากลุ่ม"</p>
<div class="codeblock"><pre data-ans>def kruskal(edges):
    parent = {}
    def find(x):                             # หาหัวหน้ากลุ่ม
        parent.setdefault(x, x)
        while parent[x] != x:
            x = parent[x]
        return x
    tree, total = [], 0
    for u, v, w in sorted(edges, key=lambda e: e[2]):   # ถูกที่สุดก่อน
        ru, rv = find(u), find(v)
        if ru == rv:
            continue                         # อยู่กลุ่มเดียวกันแล้ว → เกิดวงวน ทิ้ง
        parent[ru] = rv                      # รวมสองกลุ่ม
        tree.append((u, v, w))
        total += w
    return tree, total

ktree, ktotal = kruskal(EDGES)
print("Kruskal:", ktree, "รวม", ktotal)
print("เท่ากับ Prim:", ktotal == total)</pre></div>
<pre class="ans-out">Kruskal: [('B', 'C', 1), ('A', 'C', 2), ('F', 'G', 2), ('D', 'E', 3), ('D', 'G', 3), ('B', 'E', 5)] รวม 16
เท่ากับ Prim: True</pre>
<p>ได้เส้นชุดเดียวกับ Prim (ลำดับที่เลือกต่างกัน) น้ำหนักรวม 16 เท่ากัน · Kruskal ข้าม A–B (4) เพราะตอนนั้น A, B อยู่กลุ่มเดียวกันผ่าน C แล้ว</p></li>
<li><p class="ans-q">น้ำหนักติดลบทำให้ Dijkstra ผิดอย่างไร</p>
<p>Dijkstra สมมติว่า <b>"จุดที่ดึงออกจากคิวแล้ว ระยะทางเป็นค่าที่สั้นที่สุดแน่นอน"</b> เพราะเดินต่อไปมีแต่ต้องบวกระยะเพิ่ม ข้อนี้จะไม่จริงเมื่อมีเส้นติดลบ ตัวอย่างกราฟมีทิศทาง 3 จุด: A → B = 2, A → C = 3, C → B = −2 ทางสั้นสุดไป B คือ A → C → B = 1 แต่ Dijkstra ดึง B ออกมาตอนระยะ 2 (น้อยกว่า C = 3) และถือว่าเสร็จแล้ว</p>
<div class="codeblock"><pre data-ans="alone">import heapq

def dijkstra_classic(graph, s):              # แบบตำรา: จุดที่ดึงออกแล้วถือว่าจบ
    dist, done, pq = {s: 0}, set(), [(0, s)]
    while pq:
        d, u = heapq.heappop(pq)
        if u in done:
            continue
        done.add(u)
        for v, w in graph.get(u, []):
            if v not in done and d + w &lt; dist.get(v, float("inf")):
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist

G = {"A": [("B", 2), ("C", 3)], "C": [("B", -2)]}
print(dijkstra_classic(G, "A"))     # B = 2 แต่คำตอบจริงคือ 1 (A → C → B)</pre></div>
<pre class="ans-out">{'A': 0, 'B': 2, 'C': 3}</pre>
<p class="ans-tip"><b>ข้อสังเกต:</b> โค้ดในใบงานเป็นแบบ "lazy" ที่ยอมใส่จุดเดิมลงคิวซ้ำ จึงอาจแก้กรณีเล็ก ๆ แบบนี้ได้ แต่เสียการรับประกันความเร็ว และถ้าใส่น้ำหนักติดลบในกราฟ<b>ไม่มีทิศทาง</b> (เช่นในใบงาน) จะเกิดวงวนติดลบ เดินไปกลับได้ระยะลดลงเรื่อย ๆ ไม่จบ กราฟที่มีน้ำหนักติดลบต้องใช้ <b>Bellman-Ford</b> แทน</p></li>
</ol>`;

  /* ================= หน่วยที่ 7 ================= */

  A['7.1'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">อาร์เรย์หลังแต่ละรอบของ Bubble Sort</p>
<pre class="ans-out">เริ่ม   [29, 10, 14, 37, 13, 5, 22, 18]
รอบ 1  [10, 14, 29, 13, 5, 22, 18, 37]
รอบ 2  [10, 14, 13, 5, 22, 18, 29, 37]
รอบ 3  [10, 13, 5, 14, 18, 22, 29, 37]
รอบ 4  [10, 5, 13, 14, 18, 22, 29, 37]
รอบ 5  [5, 10, 13, 14, 18, 22, 29, 37]
รอบ 6  [5, 10, 13, 14, 18, 22, 29, 37]  ไม่สลับเลย → หยุด</pre>
<p>ทุกรอบค่ามากที่สุดที่เหลือ "ลอย" ไปอยู่ท้าย (37, 29, 22, ...) เหมือนฟองอากาศ · เปรียบเทียบ 7 + 6 + 5 + 4 + 3 + 2 = <b>27</b> ครั้ง ตรงกับโปรแกรม รอบที่ 7 ไม่ต้องทำเพราะรอบ 6 ไม่มีการสลับ · ค่าเล็ก ๆ อย่าง 5 เดินมาทางซ้ายได้ทีละช่องต่อรอบ จึงต้องใช้หลายรอบ</p></li>
<li><p class="ans-q">ข้อมูลที่เรียงแล้ว</p>
<div class="codeblock"><pre data-ans>sorted_data = sorted(data)
for f in (bubble_sort, selection_sort):
    res, c, s = f(sorted_data)
    print(f"{f.__name__:15} เปรียบเทียบ {c} สลับ {s}")</pre></div>
<pre class="ans-out">bubble_sort     เปรียบเทียบ 7 สลับ 0
selection_sort  เปรียบเทียบ 28 สลับ 0</pre>
<p><b>Bubble</b> ใช้แค่ n − 1 = 7 ครั้ง เพราะรอบแรกไม่มีการสลับเลย ตัวแปร <code>swapped</code> จึงสั่งหยุดทันที (กรณีดีที่สุด O(n)) · <b>Selection</b> ใช้ 28 ครั้งเท่าเดิม (n(n − 1)/2) เพราะทุกรอบต้องตรวจทุกตัวที่เหลือเพื่อยืนยันว่าตัวไหนน้อยที่สุด ไม่มีทางรู้ว่าเรียงแล้ว จึงเป็น O(n²) ทุกกรณี</p></li>
<li><p class="ans-q">ทำไม Selection Sort ไม่เสถียร</p>
<p>จากผลลัพธ์: ข้อมูลเดิม <b>ต้น (80) มาก่อน บีม (80)</b> แต่หลัง Selection Sort กลายเป็น บีม ก่อน ต้น (Bubble ยังรักษาลำดับเดิมไว้) ไล่ทีละรอบ:</p>
<ul>
<li>รอบ 1: ค่าน้อยสุดคือ ฝน (75) สลับกับตำแหน่ง 0 → [ฝน, <b>ต้น</b>, บีม, ปอ, เก่ง]</li>
<li>รอบ 2: ค่าน้อยสุดที่เหลือคือ ปอ (75) ที่ตำแหน่ง 3 สลับกับตำแหน่ง 1 คือ ต้น → [ฝน, ปอ, บีม, <b>ต้น</b>, เก่ง]</li>
</ul>
<p>การสลับ<b>ระยะไกล</b>ในรอบ 2 พา ต้น กระโดดข้าม บีม ไปอยู่ข้างหลัง ทั้งที่คะแนนเท่ากัน ลำดับเดิมของข้อมูลที่เท่ากันจึงเสีย ส่วน Bubble สลับเฉพาะคู่ติดกันที่ &gt; กันจริง ๆ ค่าที่เท่ากันจึงไม่เคยข้ามกัน</p></li>
</ol>`;

  A['7.2'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">ตารางผล (n = 1000)</p>
<pre class="ans-out">เรียงแล้ว    เลื่อน       0 ครั้ง
เกือบเรียง   เลื่อน      10 ครั้ง
สุ่ม         เลื่อน 241,514 ครั้ง
เรียงกลับด้าน เลื่อน 499,500 ครั้ง</pre></li>
<li><p class="ans-q">สูตร n(n − 1)/2</p>
<p>1000 × 999 / 2 = <b>499,500</b> ตรงกับผลพอดี เพราะข้อมูลเรียงกลับด้าน ตัวที่ i ต้องเลื่อนผ่าน<b>ทุกตัว</b>ที่อยู่ก่อนหน้า (i ตัว) รวม 0 + 1 + 2 + ... + 999 · ข้อมูลสุ่มเลื่อนประมาณครึ่งหนึ่ง (n(n − 1)/4 ≈ 249,750) เพราะโดยเฉลี่ยต้องเลื่อนผ่านครึ่งหนึ่งของตัวที่อยู่ก่อนหน้า ได้ 241,514 ซึ่งใกล้เคียง</p></li>
<li><p class="ans-q">ทำไมเกือบเรียงจึงเร็วมาก</p>
<p>Insertion Sort เลื่อนเท่ากับจำนวน<b>คู่ที่อยู่ผิดลำดับ</b> (inversion) พอดี ข้อมูลเกือบเรียงในใบงานสลับคู่ติดกัน 10 คู่ เกิดคู่ผิดลำดับเพียง 10 คู่ จึงเลื่อนแค่ 10 ครั้ง แต่ละตัวแค่ตรวจตัวก่อนหน้า 1 ครั้งแล้วพบว่าอยู่ถูกที่ งานรวมจึงเกือบเป็น O(n) เทียบกับข้อมูลสุ่มที่มีคู่ผิดลำดับราว 250,000 คู่ เหตุผลนี้ทำให้ Insertion Sort เหมาะกับข้อมูลที่เพิ่มทีละน้อยลงในรายการที่เรียงอยู่แล้ว และถูกใช้ข้างใน Timsort ของ Python ด้วย</p></li>
</ol>`;

  A['7.3'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">ทดสอบ 200 ชุด</p>
<pre class="ans-out">[1, 2, 5, 6, 8, 9]
2 [2, 4, 5, 7, 9]
ผ่านการทดสอบ 200 ชุด</pre>
<p>ชุดทดสอบสุ่มทั้งขนาด 0–40 และค่าซ้ำ (0–50) จึงครอบคลุมกรณีขอบเขต เช่น ลิสต์ว่าง ตัวเดียว และค่าซ้ำ · partition ของ [7, 2, 9, 4, 5] ใช้ pivot = 5 ได้ตัวน้อยกว่าไว้ซ้าย และ 5 ไปอยู่ตำแหน่ง 2 ซึ่งเป็นตำแหน่งสุดท้ายของมันแล้ว</p></li>
<li><p class="ans-q">นับการเปรียบเทียบใน merge</p>
<div class="codeblock"><pre data-ans>import math
cmp = 0

def merge(L, R):                     # เขียนทับ merge เดิม เพิ่มตัวนับ
    global cmp
    out, i, j = [], 0, 0
    while i &lt; len(L) and j &lt; len(R):
        cmp += 1
        if L[i] &lt;= R[j]:
            out.append(L[i]); i += 1
        else:
            out.append(R[j]); j += 1
    return out + L[i:] + R[j:]

random.seed(3)
for n in [1000, 10_000, 100_000]:
    cmp = 0
    merge_sort([random.random() for _ in range(n)])
    print(f"n={n:&gt;7,}  เปรียบเทียบ {cmp:&gt;9,}  n log2 n = {n * math.log2(n):&gt;11,.0f}  อัตราส่วน {cmp / (n * math.log2(n)):.2f}")</pre></div>
<pre class="ans-out">n=  1,000  เปรียบเทียบ     8,713  n log2 n =       9,966  อัตราส่วน 0.87
n= 10,000  เปรียบเทียบ   120,574  n log2 n =     132,877  อัตราส่วน 0.91
n=100,000  เปรียบเทียบ 1,536,278  n log2 n =   1,660,964  อัตราส่วน 0.92</pre>
<p>จำนวนการเปรียบเทียบจริง<b>น้อยกว่า n log₂ n เล็กน้อย</b> (ประมาณ 0.9 เท่า) และอัตราส่วนคงที่เมื่อ n เปลี่ยน ยืนยันว่าเป็น O(n log n) ที่น้อยกว่าเพราะเมื่อฝั่งหนึ่งหมดแล้ว ส่วนที่เหลือของอีกฝั่งต่อท้ายได้เลยโดยไม่ต้องเปรียบเทียบ</p></li>
<li><p class="ans-q">Quick Sort แบบสุ่ม pivot</p>
<p><b>ปัญหา:</b> Lomuto ใช้ตัวสุดท้ายเป็น pivot ถ้าข้อมูลเรียงอยู่แล้ว pivot จะเป็นค่ามากที่สุดทุกครั้ง แบ่งได้ข้างหนึ่ง n − 1 ตัว อีกข้าง 0 ตัว กลายเป็น O(n²) และเรียกซ้ำลึก n ชั้น · <b>วิธีแก้:</b> สุ่มตำแหน่ง pivot แล้วสลับไปไว้ท้ายก่อน partition โอกาสแบ่งแย่ทุกครั้งจึงต่ำมาก</p>
<div class="codeblock"><pre data-ans>def quick_sort_random(a, lo=0, hi=None):
    if hi is None:
        hi = len(a) - 1
    if lo &lt; hi:
        r = random.randint(lo, hi)            # สุ่มตำแหน่ง pivot
        a[r], a[hi] = a[hi], a[r]             # สลับไปไว้ท้าย แล้วใช้ partition เดิมได้เลย
        p = partition(a, lo, hi)
        quick_sort_random(a, lo, p - 1)
        quick_sort_random(a, p + 1, hi)

data = list(range(3000))                      # ข้อมูลเรียงแล้ว = กรณีแย่ที่สุดของ pivot ตัวท้าย
try:
    quick_sort(data[:])
    print("pivot ตัวท้าย: สำเร็จ")
except RecursionError:
    print("pivot ตัวท้าย: RecursionError (เรียกซ้ำลึกเกิน)")
b = data[:]
quick_sort_random(b)
print("pivot สุ่ม:", b == sorted(data))</pre></div>
<pre class="ans-out">pivot ตัวท้าย: RecursionError (เรียกซ้ำลึกเกิน)
pivot สุ่ม: True</pre></li>
</ol>`;

  A['7.4'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">รันโปรแกรม</p>
<p>ใบงานนี้รวมฟังก์ชันที่ต้องใช้ไว้ให้แล้ว (insertion_sort, merge_sort) จึงรันได้ทันที ถ้านำฟังก์ชันจากใบงาน 7.1 มาเพิ่ม (เช่น bubble_sort) ให้ระวังว่าฟังก์ชันนั้นคืน 3 ค่า (a, cmp, swp) แต่ timeit ใช้แค่เวลา จึงใช้ได้เหมือนกัน</p></li>
<li><p class="ans-q">ตารางเวลาและอัตราส่วน (ตัวอย่าง)</p>
<table class="t ans-t"><thead><tr><th>n</th><th>insertion</th><th>merge</th><th>sorted</th></tr></thead><tbody>
<tr><td>500</td><td>2.5</td><td>0.4</td><td>0.03</td></tr>
<tr><td>1000</td><td>10.3 (×4.1)</td><td>1.0 (×2.5)</td><td>0.07 (×2.3)</td></tr>
<tr><td>2000</td><td>43.9 (×4.3)</td><td>2.6 (×2.6)</td><td>0.15 (×2.1)</td></tr>
</tbody></table>
<p>อัตราส่วน = เวลาที่ n ใหม่ ÷ เวลาที่ n เดิม · insertion ≈ 4 เท่า → <b>O(n²)</b> · merge และ sorted ≈ 2 เท่ากว่าเล็กน้อย → <b>O(n log n)</b> (2n log 2n ÷ n log n = 2 × (log n + 1) / log n จึงมากกว่า 2 เล็กน้อย)</p></li>
<li><p class="ans-q">ทำไม sorted() เร็วกว่ามาก</p>
<p>(1) <code>sorted()</code> เขียนด้วย<b>ภาษา C</b> และคอมไพล์เป็นภาษาเครื่องแล้ว ส่วนฟังก์ชันของเราทุกบรรทัดต้องผ่านตัวแปลภาษา Python ทีละคำสั่ง (เช่น <code>i += 1</code> ต้องสร้างอ็อบเจกต์ตัวเลขใหม่) ช้ากว่าหลายสิบเท่า (2) ใช้อัลกอริทึม <b>Timsort</b> ซึ่งรวม Merge Sort กับ Insertion Sort และใช้ประโยชน์จากช่วงที่เรียงอยู่แล้วในข้อมูลจริง · Big-O เท่ากับ Merge Sort ของเรา (2.6 ÷ 0.15 ≈ 17 เท่า เป็นค่าคงที่) แต่เทียบกับ Insertion Sort ที่ n = 2000 เร็วกว่าเกือบ 300 เท่า และห่างขึ้นเรื่อย ๆ เมื่อ n โต เพราะ Big-O ต่างกัน</p></li>
</ol>`;

  /* ================= หน่วยที่ 8 ================= */

  A['8.1'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">ตารางจำนวนการเปรียบเทียบ</p>
<table class="t ans-t"><thead><tr><th>x</th><th>ลำดับ</th><th>ทวิภาค</th><th>อธิบาย</th></tr></thead><tbody>
<tr><td>0</td><td>1</td><td>19</td><td>อยู่ตัวแรก: แบบลำดับเจอทันที (กรณีดีที่สุด)</td></tr>
<tr><td>1,000,000</td><td>500,001</td><td>19</td><td>อยู่กลางรายการ (ตำแหน่ง 500,000)</td></tr>
<tr><td>1,999,998</td><td>1,000,000</td><td>20</td><td>อยู่ตัวสุดท้าย</td></tr>
<tr><td>7</td><td>1,000,000</td><td>20</td><td>ไม่มีในรายการ (เป็นเลขคี่) ต้องดูครบทุกตัว</td></tr>
</tbody></table>
<p>แบบลำดับขึ้นกับว่า x อยู่ตรงไหน (1 ถึง 1,000,000 ครั้ง) แต่แบบทวิภาคใช้ 19–20 ครั้งเสมอ ยกเว้นกรณีที่โชคดีเจอตั้งแต่ mid แรก ๆ</p></li>
<li><p class="ans-q">⌊log₂ n⌋ + 1 เมื่อ n = 1,000,000</p>
<p>2¹⁹ = 524,288 ≤ 1,000,000 &lt; 2²⁰ = 1,048,576 ดังนั้น ⌊log₂ 1,000,000⌋ = 19 และ ⌊log₂ n⌋ + 1 = <b>20</b> ตรงกับค่ามากที่สุดในตาราง (20) ทุกการเปรียบเทียบตัดข้อมูลทิ้งครึ่งหนึ่ง: 1,000,000 → 500,000 → 250,000 → ... → 1 ใช้ประมาณ 20 ครั้งก็เหลือตัวเดียว</p></li>
<li><p class="ans-q">ข้อมูลไม่เรียง ค้นหาครั้งเดียว</p>
<p>ใช้<b>แบบลำดับ</b> เพราะแบบทวิภาคต้องเรียงข้อมูลก่อน ซึ่งใช้เวลา O(n log n) (ประมาณ 20,000,000 ขั้นสำหรับ 1 ล้านตัว) มากกว่าการไล่ดูทีละตัว O(n) ไม่เกิน 1,000,000 ขั้น การเรียงก่อนจะคุ้มก็ต่อเมื่อต้อง<b>ค้นหาหลายครั้ง</b>กับข้อมูลชุดเดิม (เรียงครั้งเดียว แล้วค้นหาครั้งละ O(log n))</p></li>
</ol>`;

  A['8.2'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">คอมพิวเตอร์ทายไม่เกิน 7 ครั้งทุกค่า</p>
<pre class="ans-out">ทายเลข 1–100 แย่สุดใช้ 7 ครั้ง</pre>
<p>โปรแกรมทดลองครบทั้ง 100 ค่าแล้วหาค่ามากที่สุดได้ 7 ตรงกับ ⌊log₂ 100⌋ + 1 = 6 + 1 = 7 (2⁶ = 64 ≤ 100 &lt; 128 = 2⁷) เพราะทายตรงกลางช่วงทุกครั้ง ช่วงจึงเหลือครึ่งหนึ่งเสมอ: 100 → 50 → 25 → 12 → 6 → 3 → 1</p></li>
<li><p class="ans-q">first_index(a, x)</p>
<p><b>แนวคิด:</b> Binary Search ปกติหยุดทันทีที่เจอ x แต่อาจเจอตัวที่ 2 หรือ 3 ของค่าที่ซ้ำ ให้<b>จำตำแหน่งที่เจอไว้</b>แล้ว<b>ค้นต่อทางซ้าย</b> (high = mid − 1) เผื่อมีตัวที่อยู่ก่อนหน้า จนช่วงค้นหาว่าง</p>
<div class="codeblock"><pre data-ans>def first_index(a, x):
    low, high, ans = 0, len(a) - 1, -1
    while low &lt;= high:
        mid = (low + high) // 2
        if a[mid] == x:
            ans = mid                 # เจอแล้ว จำไว้ก่อน
            high = mid - 1            # แต่ยังค้นต่อครึ่งซ้าย
        elif a[mid] &lt; x:
            low = mid + 1
        else:
            high = mid - 1
    return ans

a = [1, 2, 2, 2, 3, 5, 5, 8]
for x in [2, 5, 8, 4]:
    expect = a.index(x) if x in a else -1          # ตรวจกับวิธีไล่ทีละตัว
    print(x, first_index(a, x), first_index(a, x) == expect)</pre></div>
<pre class="ans-out">2 1 True
5 5 True
8 7 True
4 -1 True</pre>
<p>ยังเป็น O(log n) เพราะทุกรอบยังตัดช่วงทิ้งครึ่งหนึ่ง แม้จะเจอ x แล้วก็ตาม</p></li>
<li><p class="ans-q">นับคะแนน 60–79 ด้วย bisect</p>
<pre class="ans-out">คะแนน 60–79 มี 6 คน</pre>
<p>คะแนนเรียงแล้วคือ [45, 55, <b>60, 62, 66, 70, 78, 79</b>, 83, 91] · <code>bisect_left(scores, 60)</code> = 2 คือตำแหน่งแรกที่ ≥ 60 · <code>bisect_right(scores, 79)</code> = 8 คือตำแหน่งแรกที่ &gt; 79 · จำนวน = 8 − 2 = <b>6</b> คน · ใช้ <b>right</b> กับขอบบนเพื่อให้นับ 79 ด้วย (ถ้าใช้ bisect_left(79) จะได้ 7 และนับแค่ 5 คน) ทำงาน O(log n) ไม่ต้องไล่ดูทุกคน</p></li>
</ol>`;

  A['8.3'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">ตารางขยายเมื่อใด แต่ละช่องมีคีย์ใด</p>
<pre class="ans-out">put 29 → ช่อง  1  α = 0.71
  ขยายตารางเป็น m = 15
put  4 → ช่อง  4  α = 0.40
...
0 [[15, 'ต้น']]
4 [[4, 'แนน']]
7 [[22, 'ฝน'], [37, 'ปอ']]
8 [[8, 'บีม']]
14 [[29, 'เก่ง']]</pre>
<p>ตอน m = 7 คีย์ 15, 22, 8, 29 ได้ช่อง 1 เหมือนกันหมด (ชนกันหนัก ลิสต์ช่อง 1 ยาว 4) · ใส่คีย์ที่ 6 (เลข 4) α = 6/7 = 0.86 เกิน 0.75 ตารางจึงขยายเป็น 2 × 7 + 1 = 15 แล้ว<b>แฮชใหม่ทุกคีย์</b> (rehash) ด้วย mod 15 คีย์กระจายออกไป ช่องที่ยาวที่สุดเหลือ 2 ตัว · สังเกตว่าข้อความ "ขยายตาราง" ขึ้นก่อนบรรทัด put 4 เพราะการขยายเกิดระหว่าง put</p></li>
<li><p class="ans-q">__contains__</p>
<div class="codeblock"><pre data-ans>class HashTable:
    # ... เมธอดเดิมทั้งหมดคงไว้ ...

    def __contains__(self, key):              # ทำให้ใช้ key in table ได้
        for k, _ in self.buckets[self._h(key)]:   # ดูแค่ช่องเดียว เฉลี่ย O(1)
            if k == key:
                return True
        return False


t = HashTable()
for sid, name in [(15, "ต้น"), (22, "ฝน"), (8, "บีม"), (37, "ปอ"), (29, "เก่ง"), (4, "แนน")]:
    t.put(sid, name)
t.put(99, None)                               # คีย์ที่ค่าเป็น None ก็ต้องตอบว่ามี
print(29 in t, 30 in t, 99 in t)               # True False True</pre></div>
<pre class="ans-out">  ขยายตารางเป็น m = 15
True False True</pre>
<p class="ans-tip"><b>จุดที่มักพลาด:</b> เขียน <code>return self.get(key) is not None</code> จะตอบผิดเมื่อค่าที่เก็บคือ None (เช่นคีย์ 99) ต้องตรวจที่<b>คีย์</b> ไม่ใช่ค่า</p></li>
<li><p class="ans-q">Linear Probing เทียบจำนวนครั้งที่ตรวจ</p>
<p>ทดลองด้วยคีย์ชุดเดิม ขนาด m = 7 เท่ากัน (ไม่ขยาย) แล้วนับว่าการค้นหาคีย์แต่ละตัวต้องตรวจกี่ช่อง/กี่โหนด</p>
<div class="codeblock"><pre data-ans="alone">class ProbingTable:
    def __init__(self, m=7):
        self.m = m
        self.keys = [None] * m
        self.vals = [None] * m

    def put(self, key, value):
        i = key % self.m
        for _ in range(self.m):
            if self.keys[i] is None or self.keys[i] == key:
                self.keys[i], self.vals[i] = key, value
                return
            i = (i + 1) % self.m                  # ช่องไม่ว่าง → ลองช่องถัดไป
        raise OverflowError("ตารางเต็ม")

    def probes(self, key):                        # ค้นหา คืนจำนวนช่องที่ตรวจ
        i, n = key % self.m, 0
        while True:
            n += 1
            if self.keys[i] is None or self.keys[i] == key:
                return n
            i = (i + 1) % self.m

def chain_probes(keys, m, key):                   # Chaining: ตรวจโหนดในช่อง h(key)
    bucket = [k for k in keys if k % m == key % m]
    return bucket.index(key) + 1

keys = [15, 22, 8, 37, 29, 4]
p = ProbingTable(7)
for k in keys:
    p.put(k, str(k))
print("ช่องของ Linear Probing:", p.keys)
print("คีย์       ", keys)
print("Chaining   ", [chain_probes(keys, 7, k) for k in keys], "รวม", sum(chain_probes(keys, 7, k) for k in keys))
print("Probing    ", [p.probes(k) for k in keys], "รวม", sum(p.probes(k) for k in keys))</pre></div>
<pre class="ans-out">ช่องของ Linear Probing: [None, 15, 22, 8, 37, 29, 4]
คีย์        [15, 22, 8, 37, 29, 4]
Chaining    [1, 2, 3, 1, 4, 1] รวม 12
Probing     [1, 2, 3, 3, 5, 3] รวม 17</pre>
<p>Linear Probing ตรวจมากกว่า (17 กับ 12) เพราะคีย์ที่ชนกันไป "ยึด" ช่องของคีย์อื่น เช่น 37 มีบ้านที่ช่อง 2 แต่ 22 ยึดไปแล้ว 37 จึงต้องเลื่อนไปช่อง 4 และ 4 ก็ถูกไล่ไปช่อง 6 เกิดเป็นกลุ่มก้อนติดกัน (<b>clustering</b>) ยิ่ง α ใกล้ 1 ยิ่งแย่ (ตอนนี้ α = 6/7) ส่วน Chaining คีย์ที่ชนกันอยู่แค่ในลิสต์ของช่องตัวเอง ไม่ไปรบกวนช่องอื่น</p></li>
</ol>`;

  A['8.4'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">set เร็วกว่า list กี่เท่า (ตัวอย่าง)</p>
<pre class="ans-out">list       พบ   65 ค่า  ใช้  1224.62 ms
bisect     พบ   65 ค่า  ใช้     0.31 ms
set        พบ   65 ค่า  ใช้     0.08 ms</pre>
<p>1224.62 ÷ 0.08 ≈ <b>15,000 เท่า</b> (ตัวเลขแต่ละเครื่องต่างกัน แต่ต้องต่างกันหลักพันเท่าขึ้นไป) · ทั้งสามวิธีพบจำนวนเท่ากัน (ผลถูกเหมือนกัน) ต่างกันแค่ความเร็ว: list ไล่ดูทีละตัว O(n) = 100,000 ครั้งต่อการค้นหา · bisect O(log n) ≈ 17 ครั้ง · set คำนวณช่องจากแฮชแล้วไปที่ช่องนั้นเลย O(1) เฉลี่ย</p></li>
<li><p class="ans-q">เวลาสร้าง set และการเรียง</p>
<div class="codeblock"><pre data-ans>def timed_ms(f):
    t = time.perf_counter(); f(); return (time.perf_counter() - t) * 1000

build_set = timed_ms(lambda: set(data))
build_sorted = timed_ms(lambda: sorted(data))
one_list = timed_ms(lambda: queries[0] in as_list)
print(f"สร้าง set {build_set:.2f} ms · เรียงลิสต์ {build_sorted:.2f} ms · ค้นหาใน list 1 ครั้ง {one_list:.2f} ms")</pre></div>
<p>ตัวอย่างผลที่ได้: สร้าง set ราว 8 ms เรียงลิสต์ราว 20 ms แต่ค้นหาใน list 1 ครั้งใช้ราว 1 ms เท่านั้น (ตัวเลขขึ้นกับเครื่อง)</p>
<p><b>สรุป:</b> ถ้าค้นหา<b>ครั้งเดียว</b> ไม่คุ้มที่จะสร้าง set หรือเรียงก่อน เพราะการสร้างเองก็ต้องดูข้อมูลทุกตัว (O(n) หรือ O(n log n)) ซึ่งช้ากว่าการค้นหาแบบลำดับ 1 ครั้ง แต่ถ้าค้นหา<b>หลายครั้ง</b> (ในใบงาน 500 ครั้ง) จ่ายค่าสร้างครั้งเดียวแล้วค้นหาครั้งละแทบเป็นศูนย์ คุ้มมาก จุดคุ้มทุนประมาณ "เวลาสร้าง ÷ เวลาค้นหา list 1 ครั้ง" ≈ ไม่กี่ครั้ง</p></li>
<li><p class="ans-q">นับความถี่ของคำด้วย dict</p>
<div class="codeblock"><pre data-ans>from collections import Counter

text = """โครงสร้างข้อมูล ช่วย จัดเก็บ ข้อมูล ให้ ค้นหา เร็ว
ตารางแฮช ช่วย ค้นหา ข้อมูล เร็ว มาก ข้อมูล ยิ่ง มาก ยิ่ง เห็น ผล"""

freq = {}
for w in text.split():
    freq[w] = freq.get(w, 0) + 1          # ไม่มีคีย์ → ได้ 0 แล้วบวก 1
top = sorted(freq.items(), key=lambda p: (-p[1], p[0]))[:4]
print(top)
print(Counter(text.split()).most_common(1))    # วิธีสำเร็จรูปของ Python</pre></div>
<pre class="ans-out">[('ข้อมูล', 3), ('ค้นหา', 2), ('ช่วย', 2), ('มาก', 2)]
[('ข้อมูล', 3)]</pre>
<p>แต่ละคำค้นหาและแก้ค่าใน dict ได้ O(1) เฉลี่ย ทั้งข้อความจึงเป็น O(จำนวนคำ) ถ้าใช้ list ของคู่ (คำ, จำนวน) ต้องไล่หาคำทุกครั้ง กลายเป็น O(n²) · เรียงด้วย <code>(-จำนวน, คำ)</code> ทำให้คำที่บ่อยเท่ากันเรียงตามตัวอักษร ผลจึงแน่นอนทุกครั้ง</p></li>
</ol>`;

  /* ================= หน่วยที่ 9 ================= */

  A['9.1'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">ผลตรงกับตารางทุกกฎ</p>
<pre class="ans-out">C1 C2 C3 | ค่าส่ง
Y  Y  Y  | 0
Y  Y  N  | 0
Y  N  Y  | 30
...
N  N  N  | 50
ผ่านครบ 8 กฎ</pre>
<p><code>product([True, False], repeat=3)</code> สร้างครบทั้ง 2³ = 8 กรณี และ <code>assert</code> ตรวจทุกกรณีกับตาราง ถ้าข้อใดไม่ตรงโปรแกรมจะหยุดและบอกว่ากฎไหนผิด</p></li>
<li><p class="ans-q">เพิ่ม C4 ใช้คูปอง</p>
<p>เงื่อนไข 4 ข้อ → ตารางเต็ม <b>2⁴ = 16 กฎ</b> · ลดรูปได้ <b>11 กฎ</b>:</p>
<table class="t ans-t"><thead><tr><th>C1 สมาชิก</th><th>C2 ≥ 500</th><th>C3 ต่างจังหวัด</th><th>C4 คูปอง</th><th>ค่าส่ง</th><th>จำนวนกฎ</th></tr></thead><tbody>
<tr><td>Y</td><td>Y</td><td>–</td><td>–</td><td>0 (ส่งฟรีอยู่แล้ว ลดต่อไม่ได้)</td><td>1</td></tr>
<tr><td>Y</td><td>N</td><td>–</td><td>Y / N</td><td>10 / 30</td><td>2</td></tr>
<tr><td>N</td><td>Y</td><td>Y / N</td><td>Y / N</td><td>30, 50 / 10, 30</td><td>4</td></tr>
<tr><td>N</td><td>N</td><td>Y / N</td><td>Y / N</td><td>60, 80 / 30, 50</td><td>4</td></tr>
</tbody></table>
<div class="codeblock"><pre data-ans>def shipping2(member, total_500, upcountry, coupon):
    cost = shipping(member, total_500, upcountry)   # ใช้กฎเดิม 3 ข้อก่อน
    if coupon:
        cost = max(0, cost - 20)                    # ลด 20 แต่ไม่ต่ำกว่า 0
    return cost

rules = list(product([True, False], repeat=4))
for r in rules:
    expect = max(0, EXPECTED[r[:3]] - 20) if r[3] else EXPECTED[r[:3]]
    assert shipping2(*r) == expect, r
print("ทดสอบครบ", len(rules), "กฎ")
print(shipping2(True, True, True, True), shipping2(False, False, True, True))   # 0 60</pre></div>
<pre class="ans-out">ทดสอบครบ 16 กฎ
0 60</pre>
<p class="ans-tip">การเขียน shipping2 ให้<b>เรียกใช้ฟังก์ชันเดิม</b>แทนการเขียน if ใหม่ทั้ง 16 กรณี ทำให้ลดโอกาสพิมพ์ผิดและแก้กฎเดิมได้ที่จุดเดียว</p></li>
<li><p class="ans-q">ทำไมต้องทดสอบครบทุกกฎ</p>
<p>บั๊กของโปรแกรมทางธุรกิจมักซ่อนอยู่ในกรณีที่<b>เกิดไม่บ่อย</b> เช่น ลูกค้าทั่วไปต่างจังหวัดที่ซื้อไม่ถึง 500 แล้วใช้คูปอง ถ้าทดสอบเฉพาะกรณีที่นึกออก กรณีนี้อาจคิดเงินผิดโดยไม่มีใครรู้จนลูกค้าร้องเรียน ร้านเสียเงินหรือเสียชื่อเสียง ตารางการตัดสินใจรับประกันว่าคิดครบทุกกรณีแล้ว และใช้เป็นชุดทดสอบได้ทันที (1 กฎ = 1 กรณีทดสอบ) เมื่อแก้โค้ดภายหลังก็รันทดสอบซ้ำเพื่อยืนยันว่าไม่ทำกรณีอื่นพัง</p></li>
</ol>`;

  A['9.2'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">คำนวณ Entropy(S) ด้วยมือ</p>
<p>p(เล่น) = 9/14 = 0.643 · p(ไม่เล่น) = 5/14 = 0.357</p>
<ul>
<li>log₂ 0.643 = −0.637 → −0.643 × (−0.637) = 0.410</li>
<li>log₂ 0.357 = −1.485 → −0.357 × (−1.485) = 0.530</li>
<li>H(S) = 0.410 + 0.530 = <b>0.940</b> ตรงกับโปรแกรม</li>
</ul>
<p class="ans-tip">เครื่องคิดเลขไม่มีปุ่ม log₂ ให้ใช้ log₂ x = log x ÷ log 2 (log ฐาน 10 ก็ได้) เช่น log 0.643 ÷ log 2 = −0.192 ÷ 0.301 = −0.637</p></li>
<li><p class="ans-q">Gain ของแต่ละคุณลักษณะ</p>
<pre class="ans-out">Entropy(S) = 0.940
Gain(S, sky     ) = 0.247
Gain(S, temp    ) = 0.029
Gain(S, humidity) = 0.152
Gain(S, wind    ) = 0.048</pre>
<p>ตรงกับแอนิเมชัน 9.3-ข · ตัวอย่าง sky: แดดจัด 5 วัน (เล่น 2 ไม่เล่น 3, H = 0.971) · มีเมฆ 4 วัน (เล่นทั้งหมด, H = 0) · ฝนตก 5 วัน (เล่น 3 ไม่เล่น 2, H = 0.971) · เฉลี่ยหลังแบ่ง = 5/14 × 0.971 + 4/14 × 0 + 5/14 × 0.971 = 0.694 · Gain = 0.940 − 0.694 = <b>0.247</b> สูงสุด จึงเป็นราก</p></li>
<li><p class="ans-q">คุณลักษณะ "วันที่" ที่ไม่ซ้ำกันเลย</p>
<div class="codeblock"><pre data-ans>for i, r in enumerate(DATA):
    r["day"] = f"D{i + 1}"            # วันที่ 1–14 ไม่ซ้ำกันเลย
print(f"Gain(S, day) = {gain(DATA, 'day'):.3f}")</pre></div>
<pre class="ans-out">Gain(S, day) = 0.940</pre>
<p>แบ่งด้วยวันที่ได้ 14 กลุ่ม กลุ่มละ 1 วัน ทุกกลุ่มบริสุทธิ์ (H = 0) Entropy หลังแบ่งจึงเป็น 0 และ Gain = 0.940 เต็มที่ <b>สูงกว่าทุกคุณลักษณะ</b> ID3 จะเลือกเป็นราก แต่ต้นไม้นี้<b>ใช้ทำนายไม่ได้เลย</b> เพราะวันใหม่ไม่มีวันที่ตรงกับ 14 วันเดิม เป็นการ "ท่องจำ" ข้อมูลฝึก (<b>Overfitting</b>) · วิธีแก้: ตัดคุณลักษณะที่เป็นรหัสไม่ซ้ำออก หรือใช้ <b>Gain Ratio</b> (อัลกอริทึม C4.5) ที่หารด้วยจำนวนกิ่งเพื่อลงโทษคุณลักษณะที่มีค่ามากเกินไป</p></li>
</ol>`;

  A['9.3'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">ผลการรัน</p>
<pre class="ans-out">sky = ฝนตก
    wind = อ่อน
        → เล่น
    wind = แรง
        → ไม่เล่น
sky = มีเมฆ
    → เล่น
sky = แดดจัด
    humidity = ปกติ
        → เล่น
    humidity = สูง
        → ไม่เล่น
ไม่เล่น
เล่น</pre>
<p>ใบงานนี้รวม DATA, entropy, gain ไว้ในตัวแล้ว จึงรันได้เลยโดยไม่ต้องต่อจาก 9.2 · วันแดดจัด ความชื้นสูง → ไม่เล่น · วันฝนตก ลมอ่อน → เล่น</p></li>
<li><p class="ans-q">เปรียบเทียบกับแอนิเมชัน</p>
<p><b>เหมือนกันทุกประการ</b>: ราก = ท้องฟ้า · แดดจัด → ถามความชื้น · มีเมฆ → เล่นทันที · ฝนตก → ถามลม · 5 ใบ = 5 กฎ และไม่ใช้อุณหภูมิเลย ต่างกันแค่<b>ลำดับกิ่ง</b>ที่พิมพ์ (โปรแกรมเรียงค่าตามตัวอักษรด้วย <code>sorted()</code> ฝนตกจึงขึ้นก่อน) ซึ่งไม่มีผลต่อการตัดสินใจ</p></li>
<li><p class="ans-q">เพิ่ม max_depth</p>
<p><b>แนวคิด:</b> ส่งความลึกปัจจุบัน (depth) ลงไปทุกครั้งที่เรียกซ้ำ ถ้าถึง max_depth แล้วให้หยุดแตกกิ่งและสร้างใบด้วย<b>คลาสที่พบมากที่สุด</b>ในกลุ่ม (majority vote) เหมือนกรณีหมดคุณลักษณะ</p>
<div class="codeblock"><pre data-ans>def id3(rows, attrs, depth=0, max_depth=None):
    labels = Counter(r["play"] for r in rows)
    if len(labels) == 1 or not attrs or (max_depth is not None and depth &gt;= max_depth):
        return labels.most_common(1)[0][0]          # ตอบคลาสที่มากที่สุด
    best = max(attrs, key=lambda a: gain(rows, a))
    rest = [a for a in attrs if a != best]
    return {"ถาม": best, "กิ่ง": {
        v: id3([r for r in rows if r[best] == v], rest, depth + 1, max_depth)
        for v in sorted(set(r[best] for r in rows))}}

ATTRS = ["sky", "temp", "humidity", "wind"]
for d in [1, 2, None]:
    t = id3(DATA, ATTRS, max_depth=d)
    correct = sum(classify(t, r) == r["play"] for r in DATA)
    print(f"max_depth = {d}: ถูก {correct}/14")
show(id3(DATA, ATTRS, max_depth=1))</pre></div>
<pre class="ans-out">max_depth = 1: ถูก 10/14
max_depth = 2: ถูก 14/14
max_depth = None: ถูก 14/14
sky = ฝนตก
    → เล่น
sky = มีเมฆ
    → เล่น
sky = แดดจัด
    → ไม่เล่น</pre>
<p>ลึก 1 ชั้นถามแค่ท้องฟ้า: ฝนตก (เล่น 3 ไม่เล่น 2) ตอบ "เล่น" ตามเสียงข้างมาก ผิด 2 วัน · แดดจัด (เล่น 2 ไม่เล่น 3) ตอบ "ไม่เล่น" ผิด 2 วัน รวมถูก 10/14 · ลึก 2 ชั้นก็ถูกครบแล้ว การจำกัดความลึกช่วยกัน Overfitting ในข้อมูลจริงที่มีสัญญาณรบกวน</p></li>
</ol>`;

  A['9.4'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">ติดตั้งและรัน</p>
<p>ติดตั้งด้วยคำสั่ง <code>pip install scikit-learn</code> (Windows อาจต้องใช้ <code>py -m pip install scikit-learn</code>) ผลที่ได้:</p>
<pre class="ans-out">|--- มีเมฆ &lt;= 0.50
|   |--- ความชื้นสูง &lt;= 0.50
|   |   |--- ลมแรง &lt;= 0.50
|   |   |   |--- class: 1
|   |   |--- ลมแรง &gt;  0.50
|   |   |   |--- ฝนตก &lt;= 0.50
|   |   |   |   |--- class: 1
|   |   |   |--- ฝนตก &gt;  0.50
|   |   |   |   |--- class: 0
|   |--- ความชื้นสูง &gt;  0.50
|   |   |--- แดดจัด &lt;= 0.50
|   |   |   |--- ลมแรง &lt;= 0.50
|   |   |   |   |--- class: 1
|   |   |   |--- ลมแรง &gt;  0.50
|   |   |   |   |--- class: 0
|   |   |--- แดดจัด &gt;  0.50
|   |   |   |--- class: 0
|--- มีเมฆ &gt;  0.50
|   |--- class: 1

ความแม่นยำบนข้อมูลฝึก = 1.0
แดดจัด ความชื้นปกติ ลมแรง → เล่น</pre>
<p>อ่านต้นไม้: <code>มีเมฆ &lt;= 0.50</code> แปลว่า "ไม่ใช่วันมีเมฆ" · class 1 = เล่น, 0 = ไม่เล่น · รากถามว่ามีเมฆหรือไม่ (มีเมฆ → เล่น เหมือน ID3) ถ้าไม่มีเมฆจึงถามความชื้น แล้วจึงถามลม/แดดจัด/ฝนตก ต้นไม้<b>ลึก 4 ชั้น</b> ต่างจาก ID3 ที่ลึก 2 ชั้น แต่เมื่อไล่ทุกกรณี (ท้องฟ้า × ความชื้น × ลม) จะ<b>ตัดสินใจเหมือนกันทุกกรณี</b> และถูกครบ 14 วัน (ความแม่นยำ 1.0) เช่น แดดจัด ความชื้นปกติ ลมแรง → เล่น ตรงกับ ID3</p></li>
<li><p class="ans-q">max_depth = 1</p>
<div class="codeblock"><pre data-ans="alone">DATA = [
    ("แดดจัด", "สูง", "อ่อน", 0), ("แดดจัด", "สูง", "แรง", 0), ("มีเมฆ", "สูง", "อ่อน", 1),
    ("ฝนตก", "สูง", "อ่อน", 1), ("ฝนตก", "ปกติ", "อ่อน", 1), ("ฝนตก", "ปกติ", "แรง", 0),
    ("มีเมฆ", "ปกติ", "แรง", 1), ("แดดจัด", "สูง", "อ่อน", 0), ("แดดจัด", "ปกติ", "อ่อน", 1),
    ("ฝนตก", "ปกติ", "อ่อน", 1), ("แดดจัด", "ปกติ", "แรง", 1), ("มีเมฆ", "สูง", "แรง", 1),
    ("มีเมฆ", "ปกติ", "อ่อน", 1), ("ฝนตก", "สูง", "แรง", 0),
]
FEATURES = ["แดดจัด", "มีเมฆ", "ฝนตก", "ความชื้นสูง", "ลมแรง"]
def encode(sky, hum, wind):
    return [int(sky == "แดดจัด"), int(sky == "มีเมฆ"), int(sky == "ฝนตก"),
            int(hum == "สูง"), int(wind == "แรง")]
X = [encode(*r[:3]) for r in DATA]
y = [r[3] for r in DATA]
try:
    from sklearn.tree import DecisionTreeClassifier, export_text
    for d in [1, None]:
        clf = DecisionTreeClassifier(criterion="entropy", max_depth=d, random_state=0).fit(X, y)
        print(f"max_depth={d}: ความแม่นยำ = {clf.score(X, y):.3f}")
    print(export_text(DecisionTreeClassifier(criterion="entropy", max_depth=1, random_state=0).fit(X, y), feature_names=FEATURES))
except ImportError:
    print("ยังไม่ได้ติดตั้ง scikit-learn: pip install scikit-learn")</pre></div>
<pre class="ans-out">max_depth=1: ความแม่นยำ = 0.643
max_depth=None: ความแม่นยำ = 1.000
|--- มีเมฆ &lt;= 0.50
|   |--- class: 0
|--- มีเมฆ &gt;  0.50
|   |--- class: 1</pre>
<p>ความแม่นยำลดจาก 1.000 เหลือ 0.643 (ถูก 9 จาก 14 วัน) ต้นไม้ลึก 1 ชั้นถามแค่ "วันมีเมฆหรือไม่": มีเมฆ 4 วันเล่นทั้งหมด ทายถูก 4 · ไม่มีเมฆ 10 วัน (เล่น 5 ไม่เล่น 5 เสมอกัน) ทาย "ไม่เล่น" ทั้งหมด ถูก 5 · <b>สังเกต:</b> ID3 ลึก 1 ชั้นในใบงาน 9.3 ได้ 10/14 เพราะแตก 3 กิ่งตามท้องฟ้าได้ในคำถามเดียว ส่วน CART ถามได้แค่ใช่/ไม่ใช่ของคอลัมน์เดียว จึงต้องใช้หลายชั้นกว่าเพื่อแยกข้อมูลเท่ากัน</p></li>
<li><p class="ans-q">ทำไมถามแบบ ≤ 0.5 (แบ่ง 2 กิ่งเสมอ)</p>
<p>scikit-learn ใช้อัลกอริทึม <b>CART</b> ซึ่งรับข้อมูลเป็น<b>ตัวเลข</b>เท่านั้น และทุกโหนดแบ่งเป็น 2 กิ่งด้วยเกณฑ์ "≤ ค่าหนึ่ง" ข้อความอย่าง "แดดจัด" จึงต้องแปลงเป็นคอลัมน์ 0/1 ก่อน (One-hot encoding) เมื่อค่ามีแค่ 0 กับ 1 จุดแบ่งที่ดีที่สุดก็คือ 0.5 ("≤ 0.5" = เป็น 0 = ไม่ใช่) · ส่วน ID3 รับข้อความได้ตรง ๆ และแตกกิ่งตาม<b>ทุกค่า</b>ที่เป็นไปได้ (ท้องฟ้ามี 3 ค่า = 3 กิ่ง) · ข้อดีของ CART คือใช้กับตัวเลขต่อเนื่องได้ (เช่น อุณหภูมิ ≤ 27.5) และควบคุมขนาดต้นไม้ได้ง่ายกว่า</p></li>
</ol>`;

  /* ================= หน่วยที่ 10 ================= */

  A['10.1'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">แต่ละเมธอดใช้โครงสร้างใด และ Big-O</p>
<table class="t ans-t"><thead><tr><th>เมธอด</th><th>โครงสร้างข้อมูล</th><th>Big-O</th><th>เหตุผล</th></tr></thead><tbody>
<tr><td>add</td><td>dict</td><td>O(1)</td><td>ใส่คีย์ในตารางแฮช</td></tr>
<tr><td>change_qty</td><td>dict + stack</td><td>O(1)</td><td>หาสินค้าด้วยรหัส แล้ว push ประวัติ</td></tr>
<tr><td>undo</td><td>stack</td><td>O(1)</td><td>pop การแก้ไขล่าสุด (LIFO)</td></tr>
<tr><td>order</td><td>queue (deque)</td><td>O(1)</td><td>ต่อท้ายคิว</td></tr>
<tr><td>process_orders</td><td>queue</td><td>O(k)</td><td>popleft ทีละคำสั่ง k คำสั่ง ครั้งละ O(1)</td></tr>
<tr><td>low_stock</td><td>heap (heapq)</td><td>O(n log k)</td><td>คัดกรอง n รายการ แล้วเลือก k ตัวน้อยสุดด้วยฮีปขนาด k</td></tr>
<tr><td>price_range</td><td>ลิสต์เรียง + bisect</td><td>O(n log n)</td><td>เรียงทุกครั้งที่เรียก แล้วหาขอบช่วง O(log n)</td></tr>
</tbody></table>
<p class="ans-tip"><b>ปรับปรุงได้:</b> ถ้าเรียก price_range บ่อยแต่สินค้าเปลี่ยนน้อย ควรเก็บลิสต์ที่เรียงแล้วไว้ แล้วเรียงใหม่เฉพาะเมื่อมีการเพิ่มสินค้า</p></li>
<li><p class="ans-q">top_value(k)</p>
<p><b>แนวคิด:</b> คำนวณมูลค่าคงคลัง = ราคา × จำนวน ของทุกสินค้า แล้วใช้ <code>heapq.nlargest</code> เลือก k ตัวที่มากที่สุด O(n log k) ไม่ต้องเรียงทั้งหมด</p>
<div class="codeblock"><pre data-ans>class Inventory:
    # ... เมธอดเดิมทั้งหมดคงไว้ ...

    def top_value(self, k=3):
        values = [(p * q, n) for n, p, q in self.items.values()]
        return [(n, v) for v, n in heapq.nlargest(k, values)]


inv2 = Inventory()
for row in [("P01", "ปากกา", 10, 40), ("P02", "สมุด", 25, 2), ("P03", "ยางลบ", 5, 3),
            ("P04", "ไม้บรรทัด", 15, 4), ("P05", "แฟ้ม", 35, 8)]:
    inv2.add(*row)
print(inv2.top_value(3))</pre></div>
<pre class="ans-out">[('ปากกา', 400), ('แฟ้ม', 280), ('ไม้บรรทัด', 60)]</pre>
<p>ปากกา 10 × 40 = 400 · แฟ้ม 35 × 8 = 280 · ไม้บรรทัด 15 × 4 = 60 · สมุด 25 × 2 = 50 · ยางลบ 5 × 3 = 15</p></li>
<li><p class="ans-q">กรณีทดสอบของ top_value</p>
<div class="codeblock"><pre data-ans>assert inv2.top_value(1) == [("ปากกา", 400)]              # ปกติ
assert inv2.top_value(0) == []                            # ขอบเขต: k = 0
assert len(inv2.top_value(10)) == 5                       # ขอบเขต: k มากกว่าจำนวนสินค้า
inv2.change_qty("P05", 10)                                # แฟ้มเพิ่มเป็น 18 → 630
assert inv2.top_value(1) == [("แฟ้ม", 630)]               # ลำดับเปลี่ยนตามจำนวนจริง
assert Inventory().top_value(3) == []                     # ผิดพลาด/ขอบเขต: คลังว่าง
print("ผ่านการทดสอบ top_value ทั้งหมด")</pre></div>
<pre class="ans-out">ผ่านการทดสอบ top_value ทั้งหมด</pre>
<p>ครอบคลุมกรณีปกติ ค่าขอบเขต (k = 0, k เกินจำนวน) คลังว่าง และกรณีที่ข้อมูลเปลี่ยนหลังจากเรียกครั้งแรก ซึ่งยืนยันว่าเมธอดคำนวณจากข้อมูลล่าสุดทุกครั้ง</p></li>
</ol>`;

  A['10.2'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">ทุกการทดสอบขึ้น ok</p>
<pre class="ans-out">test_missing_and_empty (__main__.TestBinarySearch...) ... ok
test_every_position (__main__.TestBinarySearch...) ... ok
test_boundary (__main__.TestGrade...) ... ok
test_error (__main__.TestGrade...) ... ok
test_normal (__main__.TestGrade...) ... ok
Ran 5 tests
OK
ทดสอบ 5 ชุด · ล้มเหลว 0</pre>
<p>unittest รันทุกเมธอดที่ขึ้นต้นด้วย <code>test_</code> โดยอัตโนมัติ (5 เมธอด) แต่ละเมธอดตรวจได้หลาย assert</p></li>
<li><p class="ans-q">แก้ score &gt;= 70 เป็น score &gt; 70</p>
<div class="codeblock"><pre data-ans>def grade(score):                    # เวอร์ชันที่มีบั๊ก
    if not 0 &lt;= score &lt;= 100:
        raise ValueError("คะแนนต้องอยู่ระหว่าง 0–100")
    if score &gt;= 80: return "A"
    if score &gt; 70: return "B"         # บั๊ก: 70 พอดีหลุดไปได้ C
    if score &gt;= 60: return "C"
    if score &gt;= 50: return "D"
    return "F"

r = unittest.main(argv=["lab", "TestGrade"], exit=False).result
for test, msg in r.failures:
    line = next(l for l in msg.splitlines() if l.startswith("AssertionError"))
    print("FAIL:", test.id().split(".")[-1], "→", line)</pre></div>
<pre class="ans-out">FAIL: test_boundary → AssertionError: 'C' != 'B'</pre>
<p>มีแค่ <b>test_boundary</b> ที่จับได้ (คาดหวัง grade(70) = "B" แต่ได้ "C") ส่วน test_normal ที่ใช้ 85 และ 65 ยังผ่าน แสดงว่าถ้าทดสอบแค่กรณีปกติจะไม่เจอบั๊กนี้เลย <b>บั๊กที่รอยต่อต้องจับด้วยค่าขอบเขต</b> (69, 70, 79, 80 ...) และข้อความ <code>f"grade({s})"</code> ใน assert ช่วยบอกว่าค่าไหนที่ผิด</p></li>
<li><p class="ans-q">คลาสทดสอบของโครงงาน (ตัวอย่างโครงร่าง)</p>
<p>ทุกกลุ่มจะได้คำตอบต่างกันตามโครงงาน ตัวอย่างด้านล่างทดสอบฟังก์ชัน <code>top_k</code> ครบ 6 กรณี ให้ใช้เป็นแบบ: <b>1 เมธอดทดสอบ = 1 สถานการณ์</b> ตั้งชื่อให้อ่านแล้วรู้ว่าทดสอบอะไร และมีทั้งปกติ ขอบเขต ผิดพลาด</p>
<div class="codeblock"><pre data-ans="alone">import unittest, heapq

def top_k(scores, k):
    """คืนคะแนนสูงสุด k ค่า เรียงจากมากไปน้อย"""
    if k &lt; 0:
        raise ValueError("k ต้องไม่ติดลบ")
    return heapq.nlargest(k, scores)

class TestTopK(unittest.TestCase):
    def test_normal(self):
        self.assertEqual(top_k([50, 90, 70, 80], 2), [90, 80])
    def test_k_zero(self):                       # ขอบเขต
        self.assertEqual(top_k([50, 90], 0), [])
    def test_k_larger_than_data(self):           # ขอบเขต
        self.assertEqual(top_k([50, 90], 5), [90, 50])
    def test_duplicates(self):                   # ขอบเขต: ค่าซ้ำ
        self.assertEqual(top_k([70, 90, 90, 60], 2), [90, 90])
    def test_empty(self):                        # ผิดพลาด: ไม่มีข้อมูล
        self.assertEqual(top_k([], 3), [])
    def test_negative_k(self):                   # ผิดพลาด: ค่าไม่ถูกต้อง
        with self.assertRaises(ValueError):
            top_k([1, 2], -1)

r = unittest.main(argv=["x"], exit=False).result
print("ทดสอบ", r.testsRun, "กรณี · ล้มเหลว", len(r.failures) + len(r.errors))</pre></div>
<pre class="ans-out">ทดสอบ 6 กรณี · ล้มเหลว 0</pre></li>
</ol>`;

  A['10.3'] = String.raw`
<ol class="ans-list">
<li><p class="ans-q">อัตราส่วน "เพิ่มขึ้น" (ตัวอย่าง)</p>
<table class="t ans-t"><thead><tr><th>ฟังก์ชัน</th><th>อัตราส่วนเมื่อ n × 2</th></tr></thead><tbody>
<tr><td>insertion sort</td><td>×4.5, ×3.8, ×4.1</td></tr>
<tr><td>sorted (Timsort)</td><td>×2.2, ×2.1, ×2.3</td></tr>
<tr><td>dedupe ด้วย list</td><td>×3.8, ×4.0, ×4.0</td></tr>
<tr><td>dedupe ด้วย set</td><td>×1.7, ×2.4, ×2.5</td></tr>
</tbody></table>
<p class="ans-tip">ตัวเลขแต่ละเครื่องแกว่งได้ ±0.5 เพราะโปรแกรมอื่นในเครื่องและแคชของ CPU ให้ดูค่าเฉลี่ยของทั้งแถว ไม่ใช่ค่าใดค่าหนึ่ง</p></li>
<li><p class="ans-q">สรุป Big-O</p>
<ul>
<li><b>insertion sort ≈ ×4 → O(n²)</b> วงวนซ้อน: แต่ละตัวต้องเลื่อนผ่านตัวก่อนหน้า (2n)² = 4n²</li>
<li><b>sorted ≈ ×2 (มากกว่าเล็กน้อย) → O(n log n)</b></li>
<li><b>dedupe ด้วย list ≈ ×4 → O(n²)</b> ทุกตัวต้องตรวจ <code>x not in out</code> ซึ่งไล่ลิสต์ O(n) ทำ n ครั้ง</li>
<li><b>dedupe ด้วย set ≈ ×2 → O(n)</b> ตรวจ <code>x not in seen</code> ได้ O(1) ทำ n ครั้ง</li>
</ul>
<p>สองฟังก์ชัน dedupe ให้ผลเหมือนกันทุกอย่าง แต่แค่เปลี่ยน list เป็น set ความซับซ้อนลดจาก O(n²) เหลือ O(n) นี่คือเหตุผลที่การเลือกโครงสร้างข้อมูลสำคัญ</p></li>
<li><p class="ans-q">วัดงานหลักของโครงงาน (ตัวอย่าง)</p>
<p>ฟังก์ชัน <code>measure</code> รับฟังก์ชันที่มีพารามิเตอร์ 1 ตัว (ข้อมูลขนาด n) ถ้างานของกลุ่มต้องใช้หลายพารามิเตอร์ให้ห่อด้วย <code>lambda</code> ตัวอย่างวัดการหาสินค้าใกล้หมด 3 รายการแบบ low_stock:</p>
<div class="codeblock"><pre data-ans>import heapq
SIZES = [20_000, 40_000, 80_000, 160_000]
measure("หา 3 ค่าน้อยสุด (heapq)", lambda a: heapq.nsmallest(3, a), SIZES)
measure("หา 3 ค่าน้อยสุด (เรียงทั้งหมด)", lambda a: sorted(a)[:3], SIZES)</pre></div>
<p>ทั้งสองโตประมาณ 2 เท่า แต่ heapq.nsmallest เร็วกว่าหลายเท่าในทุกขนาด เพราะ O(n log k) โดย k = 3 คงที่ (เกือบ O(n)) ขณะที่การเรียงทั้งหมดเป็น O(n log n) แล้วทิ้งเกือบทุกค่า นำผลลักษณะนี้ไปใส่ในสไลด์นำเสนอส่วน "ผลการทดสอบและวัดเวลา" ได้ทันที</p></li>
</ol>`;
})();
