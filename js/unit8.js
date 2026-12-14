/* =========================================================
   หน่วยที่ 8 อัลกอริทึมการค้นหาข้อมูล — เนื้อหา แอนิเมชัน เกม และแบบทดสอบ
   ========================================================= */
'use strict';

(() => {
  const { el, Stepper, codeView, varPanel, py } = DSA;

  const HTML = `
  <section class="wrap unit-hero">
    <p class="crumbs"><a href="#home">ภาพรวมรายวิชา</a> / หน่วยที่ 8</p>
    <p class="eyebrow">หน่วยที่ 8 · สัปดาห์ที่ 8</p>
    <h1>อัลกอริทึมการค้นหาข้อมูล</h1>
    <p class="lead">ทุกครั้งที่ล็อกอิน ค้นหาสินค้า หรือเปิดแฟ้มประวัตินักเรียน ระบบต้อง<b>ค้นหา</b>ข้อมูลจากรายการนับล้าน หน่วยนี้เปรียบเทียบ 3 วิธี ไล่ทีละตัว (O(n)) แบ่งครึ่ง (O(log n)) และตารางแฮชที่คำนวณตำแหน่งได้ทันที (เฉลี่ย O(1)) ซึ่งเป็นหัวใจของ <code>dict</code> และ <code>set</code> ใน Python</p>
    <div class="unit-meta">
      <span>5 ชั่วโมง</span><span>ทฤษฎี 1 · ปฏิบัติ 4</span><span>5 หัวข้อ · 3 แอนิเมชัน · 1 เกม</span><span>ใบงาน 4 · แบบทดสอบ 12 ข้อ</span>
    </div>
    <div class="grid-2" style="margin-top: 12px;">
      <div class="panel">
        <h3>สมรรถนะประจำหน่วย</h3>
        <p class="muted">เขียนโปรแกรมค้นหาข้อมูลแบบลำดับ แบบทวิภาค และด้วยตารางแฮช และเลือกวิธีค้นหาให้เหมาะกับลักษณะข้อมูลได้ (สอดคล้องกับสมรรถนะรายวิชาข้อ 2 และ 3)</p>
      </div>
      <div class="panel">
        <h3>จุดประสงค์เชิงพฤติกรรม</h3>
        <ol class="numlist small">
          <li><span>เขียนการค้นหาแบบลำดับและนับจำนวนการเปรียบเทียบได้</span></li>
          <li><span>ไล่การค้นหาแบบทวิภาคด้วยตัวแปร low, mid, high ได้</span></li>
          <li><span>คำนวณตำแหน่งด้วยฟังก์ชันแฮชและอธิบายการชนกันได้</span></li>
          <li><span>แก้การชนกันด้วย Chaining และ Linear Probing ได้</span></li>
          <li><span>เลือกวิธีค้นหาที่เหมาะสมกับลักษณะข้อมูลได้</span></li>
        </ol>
      </div>
    </div>
  </section>

  <nav class="lessonnav" aria-label="หัวข้อในหน่วยที่ 8">
    <div class="wrap lessonnav-in">
      <a href="#u8-1"><b>8.1</b>ค้นหาแบบลำดับ</a>
      <a href="#u8-2"><b>8.2</b>ค้นหาแบบทวิภาค</a>
      <a href="#u8-3"><b>8.3</b>ตารางแฮช</a>
      <a href="#u8-4"><b>8.4</b>การชนกัน</a>
      <a href="#u8-5"><b>8.5</b>เปรียบเทียบ</a>
      <a href="#u8-lab"><b>✎</b>ใบงาน</a>
      <a href="#u8-quiz"><b>?</b>แบบทดสอบ</a>
    </div>
  </nav>

  <div class="wrap">

    <section class="lesson" id="u8-1">
      <div class="lesson-h"><span class="lesson-no">8.1</span><h2>การค้นหาแบบลำดับ<span class="en">Sequential (Linear) Search</span></h2></div>
      <div class="prose">
        <p>ตรวจทีละตัวตั้งแต่ตัวแรกจนกว่าจะเจอหรือหมดรายการ ใช้ได้กับข้อมูล<b>ทุกแบบ</b> ไม่ต้องเรียงก่อน และใช้กับลิงค์ลิสต์ได้ แต่ช้าเมื่อข้อมูลมาก: กรณีดีสุดเทียบ 1 ครั้ง กรณีแย่สุด (อยู่ท้ายสุดหรือไม่มี) เทียบ n ครั้ง เฉลี่ยประมาณ n/2 ครั้ง ถ้าข้อมูลเรียงไว้แล้วสามารถหยุดได้ทันทีเมื่อเจอค่าที่มากกว่าเป้าหมาย</p>
      </div>
      <figure class="bench" id="demo-seq8">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 8.1</span><b>ค้นหาแบบลำดับ: ตรวจทีละช่องจากซ้ายไปขวา</b></figcaption>
        <div class="bench-tools">
          <label for="s8-x">ค้นหา x =</label>
          <input type="number" id="s8-x" value="42" min="1" max="99">
          <label for="s8-mode">ข้อมูล</label>
          <select id="s8-mode" style="width: 12em;"><option value="raw" selected>ไม่เรียง</option><option value="sorted">เรียงแล้ว (หยุดก่อนได้)</option></select>
          <button class="btn btn-sm" type="button" id="s8-new">สุ่มข้อมูลใหม่</button>
        </div>
        <div class="legend"><span><i class="lg-cur"></i>กำลังเปรียบเทียบ</span><span><i class="lg-dim"></i>ตรวจแล้ว ไม่ใช่</span><span><i class="lg-ok"></i>พบแล้ว</span></div>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 8.1</h4><ul>
        <li>ไม่ต้องเรียงข้อมูล · ดีสุด O(1) · เฉลี่ยและแย่สุด O(n)</li>
        <li>เหมาะกับข้อมูลน้อย ข้อมูลที่ไม่เรียง หรือค้นหาเพียงครั้งเดียว</li>
      </ul></div>
    </section>

    <section class="lesson" id="u8-2">
      <div class="lesson-h"><span class="lesson-no">8.2</span><h2>การค้นหาแบบทวิภาค<span class="en">Binary Search</span></h2></div>
      <div class="prose">
        <p>ใช้ได้กับ<b>ข้อมูลที่เรียงแล้ว</b>เท่านั้น ดูตัวกลาง (mid) ถ้าเท่ากับเป้าหมายก็จบ ถ้าเป้าหมายมากกว่าให้ทิ้งครึ่งซ้ายทั้งหมด ถ้าน้อยกว่าให้ทิ้งครึ่งขวา ทุกการเปรียบเทียบตัดข้อมูลทิ้งครึ่งหนึ่ง ข้อมูล 1,000,000 ตัวจึงใช้ไม่เกิน 20 ครั้ง (เพราะ 2²⁰ ≈ 1,000,000)</p>
      </div>
      <figure class="bench" id="demo-bin8">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 8.2</span><b>ค้นหาแบบทวิภาค: low, mid, high และการตัดทิ้งทีละครึ่ง</b></figcaption>
        <div class="bench-tools">
          <label for="b8-x">ค้นหา x =</label>
          <input type="number" id="b8-x" value="61" min="1" max="99">
          <label for="b8-n">n =</label>
          <select id="b8-n"><option>8</option><option selected>16</option><option>24</option></select>
          <button class="btn btn-sm" type="button" id="b8-new">สุ่มข้อมูลใหม่</button>
        </div>
        <div class="legend"><span><i class="lg-cur"></i>mid</span><span><i class="lg-acc"></i>ช่วงที่ยังค้นหา</span><span><i class="lg-dim"></i>ตัดทิ้งแล้ว</span><span><i class="lg-ok"></i>พบแล้ว</span></div>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <figure class="bench" id="game-guess">
        <figcaption class="bench-h"><span class="eyebrow">เกม 8.2</span><b>ทายเลข 1–100: ทายให้ถูกภายใน 7 ครั้ง (เท่ากับที่ Binary Search รับประกัน) 3 รอบ</b></figcaption>
        <div class="stage"><div class="gamebox" data-game></div></div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 8.2</h4><ul>
        <li>ต้องเรียงข้อมูลก่อน · เปรียบเทียบไม่เกิน ⌊log₂ n⌋ + 1 ครั้ง → O(log n)</li>
        <li>mid = (low + high) // 2 · x &gt; a[mid] → low = mid + 1 · x &lt; a[mid] → high = mid − 1 · หยุดเมื่อ low &gt; high</li>
        <li>Python มีโมดูล <code>bisect</code> สำหรับค้นหาและแทรกในลิสต์ที่เรียงแล้ว</li>
      </ul></div>
    </section>

    <section class="lesson" id="u8-3">
      <div class="lesson-h"><span class="lesson-no">8.3</span><h2>ตารางแฮชและฟังก์ชันแฮช<span class="en">Hash Table &amp; Hash Function</span></h2></div>
      <div class="prose">
        <p>แทนที่จะค้นหา ทำไมไม่<b>คำนวณ</b>ตำแหน่งเลย? <b>ฟังก์ชันแฮช (Hash function)</b> แปลงคีย์เป็นดัชนีของอาร์เรย์ขนาด m เช่น <code>h(k) = k mod m</code> เมื่อต้องการค้นหาก็คำนวณ h(k) แล้วไปที่ช่องนั้นได้ทันที เฉลี่ยจึงเป็น <b>O(1)</b> ไม่ขึ้นกับจำนวนข้อมูล</p>
        <p>คีย์ที่เป็นข้อความต้องแปลงเป็นตัวเลขก่อน เช่น รวมรหัสตัวอักษร: h("CAT") = (67 + 65 + 84) mod 7 = 216 mod 7 = 6 ฟังก์ชันแฮชที่ดีต้องคำนวณเร็ว และกระจายคีย์ไปทุกช่องอย่างสม่ำเสมอ (นิยมใช้ m เป็นจำนวนเฉพาะ)</p>
      </div>
      <dl class="cols">
        <div class="term"><dt>การชนกัน <small>Collision</small></dt><dd>คีย์ต่างกันแต่ได้ดัชนีเดียวกัน เช่น h(15) = h(22) = 1 เมื่อ m = 7 หลีกเลี่ยงไม่ได้ จึงต้องมีวิธีแก้</dd></div>
        <div class="term"><dt>ตัวประกอบภาระ <small>Load factor α</small></dt><dd>α = n / m (จำนวนข้อมูลต่อจำนวนช่อง) ยิ่ง α สูงยิ่งชนบ่อย จึงขยายตารางเมื่อ α เกินเกณฑ์ เช่น 0.75</dd></div>
        <div class="term"><dt>ใน Python <small>dict / set</small></dt><dd><code>dict</code> และ <code>set</code> คือตารางแฮช การค้นหา <code>x in s</code> จึงเร็วกว่า <code>x in list</code> มาก</dd></div>
      </dl>
    </section>

    <section class="lesson" id="u8-4">
      <div class="lesson-h"><span class="lesson-no">8.4</span><h2>การแก้การชนกัน<span class="en">Chaining &amp; Open Addressing</span></h2></div>
      <dl class="cols">
        <div class="term"><dt>Separate Chaining</dt><dd>แต่ละช่องเก็บลิสต์ (ลิงค์ลิสต์) ของคีย์ทุกตัวที่แฮชได้ช่องนั้น ชนเมื่อใดก็ต่อท้ายลิสต์ ตารางไม่มีวันเต็ม</dd></div>
        <div class="term"><dt>Open Addressing: Linear Probing</dt><dd>ทุกคีย์อยู่ในอาร์เรย์โดยตรง ถ้าช่อง h(k) ไม่ว่าง ให้ลองช่องถัดไป (h(k) + 1) mod m, (h(k) + 2) mod m, ... จนเจอช่องว่าง ค้นหาก็ไล่แบบเดียวกันจนเจอคีย์หรือช่องว่าง ข้อเสียคือข้อมูลจับกลุ่มกัน (Clustering)</dd></div>
      </dl>
      <figure class="bench" id="demo-hash8">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 8.4</span><b>ตารางแฮช h(k) = k mod m: เพิ่มและค้นหา ดูการชนกันและวิธีแก้</b></figcaption>
        <div class="bench-tools">
          <label for="h8-mode">วิธีแก้การชน</label>
          <select id="h8-mode" style="width: 11em;"><option value="chain" selected>Chaining</option><option value="probe">Linear Probing</option></select>
          <label for="h8-m">m =</label>
          <select id="h8-m"><option>7</option><option selected>11</option><option>13</option></select>
          <input type="text" id="h8-cmd" value="15, 22, 8, 37, 29, 4, 33, 26, ?29, ?40" style="width: min(100%, 22em);">
          <button class="btn btn-sm btn-primary" type="button" id="h8-run">สั่งงาน</button>
        </div>
        <p class="small muted" style="padding: 8px 20px 0;">ใส่ตัวเลขคั่นด้วยจุลภาคเพื่อเพิ่ม และ <code>?k</code> เพื่อค้นหา ลองเปลี่ยน m เป็น 7 แล้วดูว่าชนบ่อยขึ้นแค่ไหน</p>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 8.3–8.4</h4><ul>
        <li>ตารางแฮช: เพิ่ม ค้นหา ลบ เฉลี่ย O(1) · แย่สุด O(n) เมื่อทุกคีย์ชนกันหมด</li>
        <li>Chaining: ช่องเก็บลิสต์ · Linear Probing: หาช่องว่างถัดไป</li>
        <li>รักษา α ให้ต่ำด้วยการขยายตาราง (rehash) เมื่อข้อมูลมากขึ้น</li>
      </ul></div>
    </section>

    <section class="lesson" id="u8-5">
      <div class="lesson-h"><span class="lesson-no">8.5</span><h2>เปรียบเทียบวิธีค้นหา</h2></div>
      <div class="tbl-wrap">
        <table class="t">
          <thead><tr><th>วิธี</th><th>เงื่อนไข</th><th>ค้นหา</th><th>เพิ่มข้อมูล</th><th>n = 1,000,000 (แย่สุด)</th><th>ใน Python</th></tr></thead>
          <tbody>
            <tr><td>แบบลำดับ</td><td>ไม่มี</td><td><span class="o-badge cplx-3">O(n)</span></td><td>O(1) ต่อท้าย</td><td>1,000,000 ครั้ง</td><td class="mono">x in list</td></tr>
            <tr><td>แบบทวิภาค</td><td>ต้องเรียงแล้ว</td><td><span class="o-badge cplx-2">O(log n)</span></td><td>O(n) ต้องรักษาการเรียง</td><td>20 ครั้ง</td><td class="mono">bisect</td></tr>
            <tr><td>ตารางแฮช</td><td>คีย์แฮชได้</td><td><span class="o-badge cplx-1">O(1) เฉลี่ย</span></td><td>O(1) เฉลี่ย</td><td>ราว 1–2 ครั้ง</td><td class="mono">x in set / dict</td></tr>
            <tr><td>BST สมดุล</td><td>เปรียบเทียบได้</td><td><span class="o-badge cplx-2">O(log n)</span></td><td>O(log n)</td><td>ราว 20 ครั้ง</td><td>—</td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout" style="margin-top: 14px;"><span class="callout-k">เลือกอย่างไร</span><p>ค้นหาครั้งเดียว → แบบลำดับ (ไม่คุ้มที่จะเรียงก่อน) · ค้นหาบ่อยและต้องการช่วงข้อมูลหรือข้อมูลเรียง → เรียงแล้วใช้ทวิภาค / BST · ค้นหาบ่อยด้วยคีย์ตรงตัว (รหัสนักเรียน ชื่อผู้ใช้) → ตารางแฮช</p></div>
      <div class="recap"><h4>สรุปหัวข้อ 8.5</h4><ul>
        <li>ไม่มีวิธีที่ดีที่สุดเสมอ ขึ้นกับว่าข้อมูลเรียงหรือไม่ ค้นหาบ่อยแค่ไหน และต้องการค้นหาแบบใด</li>
        <li>ตารางแฮชเร็วที่สุดสำหรับค้นหาคีย์ตรงตัว แต่ไม่เก็บลำดับ จึงหาค่าที่อยู่ระหว่างช่วงได้ไม่ดี</li>
      </ul></div>
    </section>

    <section class="lesson" id="u8-lab">
      <div class="lesson-h"><span class="lesson-no">LAB</span><h2>ใบงานปฏิบัติ หน่วยที่ 8<span class="en">ภาษา Python · ปฏิบัติ 4 ชั่วโมง</span></h2></div>
      <div class="prose" style="margin-bottom: 18px;">
        <p>ทำใบงานเป็นกลุ่ม 2–3 คน บันทึกจำนวนการเปรียบเทียบและเวลาลงตาราง แล้วสรุปด้วย Big-O</p>
      </div>
      <div class="labs">
        <details class="lab" open>
          <summary><span class="lab-no">8.1</span><span class="lab-t">ค้นหาแบบลำดับ vs ทวิภาค<small>นับจำนวนการเปรียบเทียบกับข้อมูล 1 ล้านตัว</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม บันทึกจำนวนการเปรียบเทียบของทั้งสองวิธีลงตาราง</li><li>คำนวณ ⌊log₂ n⌋ + 1 เมื่อ n = 1,000,000 แล้วเทียบกับผลที่ได้</li><li>คำถาม: ถ้าข้อมูลยังไม่เรียงและต้องค้นหาเพียงครั้งเดียว ควรใช้วิธีใด เพราะเหตุใด</li></ol>
            <div class="codeblock"><pre>import math

def sequential_search(a, x):
    for i in range(len(a)):
        if a[i] == x:
            return i, i + 1               # (ตำแหน่ง, จำนวนการเปรียบเทียบ)
    return -1, len(a)

def binary_search(a, x):
    low, high, cmp = 0, len(a) - 1, 0
    while low &lt;= high:
        mid = (low + high) // 2
        cmp += 1
        if a[mid] == x:
            return mid, cmp
        elif a[mid] &lt; x:
            low = mid + 1
        else:
            high = mid - 1
    return -1, cmp

n = 1_000_000
a = list(range(0, 2 * n, 2))             # เลขคู่ 0, 2, 4, ... เรียงแล้ว
print(f"{'x':&gt;9} {'ลำดับ':&gt;10} {'ทวิภาค':&gt;7}")
for x in [0, 1_000_000, 1_999_998, 7]:
    print(f"{x:9,} {sequential_search(a, x)[1]:10,} {binary_search(a, x)[1]:7}")
print("log2(n) + 1 =", math.floor(math.log2(n)) + 1)   # 20</pre></div>
          </div>
        </details>
        <details class="lab">
          <summary><span class="lab-no">8.2</span><span class="lab-t">ประยุกต์ Binary Search<small>ใช้ bisect ค้นหาและแทรก และให้คอมพิวเตอร์ทายเลขด้วยการแบ่งครึ่ง</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม ตรวจว่าคอมพิวเตอร์ทายเลขไม่เกิน 7 ครั้งทุกค่า</li><li>เขียนฟังก์ชัน <code>first_index(a, x)</code> หาตำแหน่งแรกของ x เมื่อ x ซ้ำได้ (ห้ามใช้ bisect)</li><li>ใช้ <code>bisect</code> นับจำนวนนักเรียนที่ได้คะแนนในช่วง 60–79</li></ol>
            <div class="codeblock"><pre>import bisect

def computer_guess(secret, lo=1, hi=100):
    tries = 0
    while True:
        tries += 1
        g = (lo + hi) // 2
        if g == secret:
            return tries
        if g &lt; secret:
            lo = g + 1                       # "มากกว่านี้"
        else:
            hi = g - 1                       # "น้อยกว่านี้"

worst = max(computer_guess(s) for s in range(1, 101))
print("ทายเลข 1–100 แย่สุดใช้", worst, "ครั้ง")          # 7

names = ["บีม", "ปอ", "ฝน", "ต้น"]
names.sort()
bisect.insort(names, "เก่ง")               # แทรกโดยยังเรียงอยู่
print(names)
i = bisect.bisect_left(names, "ฝน")
print("ฝน อยู่ที่", i, names[i] == "ฝน")

scores = sorted([45, 78, 62, 91, 55, 70, 83, 66, 79, 60])
in_range = bisect.bisect_right(scores, 79) - bisect.bisect_left(scores, 60)
print("คะแนน 60–79 มี", in_range, "คน")                 # 6 (60, 62, 66, 70, 78, 79)</pre></div>
          </div>
        </details>
        <details class="lab">
          <summary><span class="lab-no">8.3</span><span class="lab-t">สร้างตารางแฮชแบบ Chaining<small>put / get / remove และขยายตารางเมื่อ α เกิน 0.75</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม ดูว่าตารางขยายเมื่อใด และแต่ละช่องมีคีย์ใดบ้าง</li><li>เพิ่มเมธอด <code>__contains__</code> เพื่อให้ใช้ <code>"x" in table</code> ได้</li><li>เปลี่ยนเป็น Linear Probing (ไม่ต้องรองรับการลบ) แล้วเทียบจำนวนครั้งที่ต้องตรวจ</li></ol>
            <div class="codeblock"><pre>class HashTable:
    def __init__(self, m=7):
        self.m = m
        self.n = 0
        self.buckets = [[] for _ in range(m)]

    def _h(self, key):
        if isinstance(key, str):
            return sum(ord(c) for c in key) % self.m
        return key % self.m

    def put(self, key, value):
        b = self.buckets[self._h(key)]
        for pair in b:
            if pair[0] == key:
                pair[1] = value              # มีอยู่แล้ว → แก้ค่า
                return
        b.append([key, value])
        self.n += 1
        if self.n / self.m &gt; 0.75:          # α เกิน → ขยายตาราง
            self._resize(2 * self.m + 1)

    def get(self, key, default=None):
        for k, v in self.buckets[self._h(key)]:
            if k == key:
                return v
        return default

    def remove(self, key):
        b = self.buckets[self._h(key)]
        for i, (k, _) in enumerate(b):
            if k == key:
                b.pop(i)
                self.n -= 1
                return True
        return False

    def _resize(self, new_m):
        old = [p for b in self.buckets for p in b]
        self.m, self.n = new_m, 0
        self.buckets = [[] for _ in range(new_m)]
        for k, v in old:
            self.put(k, v)
        print(f"  ขยายตารางเป็น m = {new_m}")


t = HashTable()
for sid, name in [(15, "ต้น"), (22, "ฝน"), (8, "บีม"), (37, "ปอ"), (29, "เก่ง"), (4, "แนน")]:
    t.put(sid, name)
    print(f"put {sid:2} → ช่อง {t._h(sid):2}  α = {t.n / t.m:.2f}")
print(t.get(29), t.get(99, "ไม่พบ"))     # เก่ง ไม่พบ
for i, b in enumerate(t.buckets):
    if b:
        print(i, b)</pre></div>
          </div>
        </details>
        <details class="lab">
          <summary><span class="lab-no">8.4</span><span class="lab-t">list vs set vs bisect: จับเวลาจริง<small>ค้นหา 500 ครั้งในข้อมูล 100,000 ตัว</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม บันทึกเวลา แล้วคำนวณว่า set เร็วกว่า list กี่เท่า</li><li>เพิ่มการวัดเวลาสร้าง set และการเรียงลิสต์ แล้วพิจารณาว่าคุ้มหรือไม่ถ้าค้นหาเพียง 1 ครั้ง</li><li>ประยุกต์: นับความถี่ของคำในข้อความด้วย dict</li></ol>
            <div class="codeblock"><pre>import random, time, bisect

n = 100_000
data = random.sample(range(10 * n), n)
queries = [random.randrange(10 * n) for _ in range(500)]
as_list, as_set, as_sorted = data, set(data), sorted(data)

def bin_contains(a, x):
    i = bisect.bisect_left(a, x)
    return i &lt; len(a) and a[i] == x

def bench(name, f):
    t = time.perf_counter()
    found = sum(1 for x in queries if f(x))
    print(f"{name:10} พบ {found:4} ค่า  ใช้ {(time.perf_counter() - t) * 1000:8.2f} ms")

bench("list", lambda x: x in as_list)
bench("bisect", lambda x: bin_contains(as_sorted, x))
bench("set", lambda x: x in as_set)
# ทั้งสามวิธีต้องพบจำนวนเท่ากัน แต่เวลาต่างกันหลายร้อยเท่า

text = "ข้อมูล โครงสร้าง ข้อมูล อัลกอริทึม ข้อมูล ค้นหา โครงสร้าง"
freq = {}
for w in text.split():
    freq[w] = freq.get(w, 0) + 1         # ค้นหาและแก้ค่าใน dict เฉลี่ย O(1)
print(sorted(freq.items(), key=lambda p: -p[1]))</pre></div>
          </div>
        </details>
      </div>
      <h3 style="margin: 26px 0 12px;">เกณฑ์การประเมินใบงาน</h3>
      <div class="tbl-wrap">
        <table class="t">
          <thead><tr><th>ประเด็น</th><th class="num">คะแนน</th><th>สิ่งที่ดู</th></tr></thead>
          <tbody>
            <tr><td>ความถูกต้องของโปรแกรม</td><td class="num">40</td><td>รันได้ ผลตรงตามคอมเมนต์ ฟังก์ชันที่เขียนเพิ่มทำงานถูกต้อง</td></tr>
            <tr><td>การไล่อัลกอริทึมด้วยมือ</td><td class="num">20</td><td>ตาราง low/mid/high และตารางแฮชหลังเพิ่มข้อมูลแต่ละตัว</td></tr>
            <tr><td>การทดลองและวิเคราะห์ผล</td><td class="num">20</td><td>ตารางจำนวนการเปรียบเทียบและเวลา สรุปด้วย Big-O</td></tr>
            <tr><td>กิจนิสัย</td><td class="num">20</td><td>ความรับผิดชอบ ส่งตรงเวลา การทำงานเป็นทีม การสื่อสาร</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson" id="u8-quiz">
      <div class="lesson-h"><span class="lesson-no">QUIZ</span><h2>แบบทดสอบท้ายหน่วยที่ 8<span class="en">12 ข้อ · ตอบแล้วเห็นเฉลยทันที · เกณฑ์ผ่าน 70%</span></h2></div>
      <div id="quiz-u8"></div>
      <div class="next-unit">
        <div><p class="eyebrow">หน่วยถัดไป</p><h3>หน่วยที่ 9 ต้นไม้ตัดสินใจ</h3><p class="small muted">สัปดาห์ที่ 9 · ตารางการตัดสินใจ Entropy และ Information Gain</p></div>
        <a class="btn btn-primary" href="#unit-9">เริ่มเรียนหน่วยที่ 9</a>
      </div>
    </section>
  </div>
  <footer class="wrap foot">
    <a href="#unit-7">← หน่วยที่ 7</a>
    <span>หน่วยที่ 8 · 31900-0005 โครงสร้างข้อมูลและอัลกอริทึม</span>
    <a href="#home">กลับหน้าภาพรวมรายวิชา</a>
  </footer>`;

  const root = DSA.mount('unit-8', HTML);
  if (!root) return;
  const $ = (s, r = root) => r.querySelector(s);
  const stageOf = (host) => host.querySelector('[data-stage]');
  const sample = (n, lo = 3, hi = 98) => DSA.shuffle(Array.from({ length: hi - lo + 1 }, (_, i) => i + lo)).slice(0, n);
  const cellRow = (vals, clsOf, ptrOf) => vals.map((v, i) => el('div', { class: 'cellbox' },
    el('div', { class: 'cell ' + (clsOf(i) || '') }, v),
    el('span', { class: 'idx' }, `[${i}]`),
    el('span', { class: 'ptr' + (ptrOf && ptrOf(i) ? ' hl' : '') }, (ptrOf && ptrOf(i)) || '')));

  /* ---------------------------------------------------------
     8.1 ค้นหาแบบลำดับ
     --------------------------------------------------------- */
  function demoSeq() {
    const host = $('#demo-seq8'); if (!host) return;
    const inX = $('#s8-x', host), selM = $('#s8-mode', host);
    const N = 12;
    let base = sample(N);
    if (!base.includes(42)) base[8] = 42;
    const row = el('div', { class: 'cells' });
    const vars = varPanel([['i', 'i'], ['cmp', 'เปรียบเทียบ'], ['res', 'ผลลัพธ์']]);
    const CODE = {
      raw: py('def sequential_search(a, x):\n    for i in range(len(a)):\n        if a[i] == x:\n            return i\n    return -1'),
      sorted: py('def sorted_search(a, x):\n    for i in range(len(a)):\n        if a[i] == x:\n            return i\n        if a[i] > x:\n            return -1     # เกิน x แล้ว ไม่มีทางเจอ\n    return -1'),
    };
    const code = codeView(CODE.raw, 'โค้ด Python');
    stageOf(host).append(el('div', { class: 'split' }, el('div', { class: 'stack-v' }, row, vars.el), code.el));
    let A, mode;
    const build = () => {
      mode = selM.value;
      A = mode === 'sorted' ? base.slice().sort((a, b) => a - b) : base.slice();
      const x = Math.floor(+inX.value || 0);
      const f = [];
      const at = A.indexOf(x);
      const opts = ['พบ เปรียบเทียบไม่เกิน 3 ครั้ง', `พบ ต้องเปรียบเทียบมากกว่า 3 ครั้ง`, 'ไม่พบ'];
      const ans = at < 0 ? 2 : at < 3 ? 0 : 1;
      f.push({ i: -1, cmp: 0, line: 1, ask: null, caption: `ค้นหา x = ${x} ในข้อมูล${mode === 'sorted' ? 'ที่เรียงแล้ว' : 'ที่ไม่เรียง'} ${N} ตัว` });
      let cmp = 0;
      for (let i = 0; i < A.length; i++) {
        cmp++;
        const eq = A[i] === x;
        f.push({ i, cmp, line: 3, caption: `เทียบ a[${i}] = ${A[i]} กับ ${x} → ${eq ? '<b>เท่ากัน พบแล้ว!</b>' : 'ไม่ใช่'}`, found: eq ? i : null, res: eq ? i : null, end: eq });
        if (eq) { f.push({ ...f[f.length - 1], line: 4, caption: `return ${i} · เปรียบเทียบ <b>${cmp}</b> ครั้ง (ตำแหน่ง + 1)` }); return withAsk(f, opts, ans, x, at); }
        if (mode === 'sorted' && A[i] > x) {
          f.push({ i, cmp, line: 5, stop: true, res: -1, end: true, caption: `a[${i}] = ${A[i]} &gt; ${x} ข้อมูลเรียงแล้ว ตัวที่เหลือมีแต่มากกว่า → <b>หยุดก่อน</b> ไม่พบ ใช้ ${cmp} ครั้ง แทนที่จะเป็น ${N}` });
          return withAsk(f, opts, ans, x, at);
        }
      }
      f.push({ i: A.length, cmp, line: mode === 'sorted' ? 7 : 5, res: -1, end: true, caption: `ตรวจครบ ${N} ตัวแล้ว ไม่พบ ${x} → return −1 (กรณีแย่สุด n ครั้ง)` });
      return withAsk(f, opts, ans, x, at);
    };
    function withAsk(f, opts, ans, x, at) {
      if (f.length > 1) f[1].ask = { q: `ทายก่อน: การค้นหา ${x} ครั้งนี้จะเป็นแบบใด`, options: opts, answer: ans, explain: at < 0 ? `${x} ไม่อยู่ในรายการ` : `${x} อยู่ที่ตำแหน่ง ${at} ต้องเปรียบเทียบ ${at + 1} ครั้ง` };
      return f;
    }
    const render = (fr) => {
      row.replaceChildren(...cellRow(A, (k) => (fr.found === k ? 'is-found' : k === fr.i ? (fr.stop ? 'is-cmp' : 'is-cur') : k < fr.i ? 'is-dim' : fr.stop && k > fr.i ? 'is-dim' : ''), (k) => (k === fr.i && fr.i < A.length ? 'i' : '')));
      vars.set({ i: fr.i < 0 || fr.i >= A.length ? '—' : fr.i, cmp: fr.cmp, res: fr.res == null ? '—' : fr.res }, ['cmp']);
      code.set(fr.line, CODE[mode]);
    };
    const st = new Stepper(host, { build, render, interval: 700 });
    [inX, selM].forEach((c) => c.addEventListener('change', () => st.rebuild()));
    $('#s8-new', host).addEventListener('click', () => { base = sample(N); st.rebuild(); });
  }

  /* ---------------------------------------------------------
     8.2 ค้นหาแบบทวิภาค
     --------------------------------------------------------- */
  function demoBin() {
    const host = $('#demo-bin8'); if (!host) return;
    const inX = $('#b8-x', host), selN = $('#b8-n', host);
    const row = el('div', { class: 'cells bin8' });
    const vars = varPanel([['low', 'low'], ['high', 'high'], ['mid', 'mid'], ['cmp', 'เปรียบเทียบ'], ['left', 'เหลือให้ค้น']]);
    const log = el('ol', { class: 'jo-out bin-log' });
    const code = codeView(py('def binary_search(a, x):\n    low, high = 0, len(a) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if a[mid] == x:\n            return mid\n        elif a[mid] < x:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1'), 'โค้ด Python');
    stageOf(host).append(el('div', { class: 'stack-v' }, el('div', { class: 'scroll-x' }, row), el('div', { class: 'split' }, el('div', { class: 'stack-v' }, vars.el, el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'บันทึกการตัดสินใจ')), log)), code.el)));
    let A = sample(16, 2, 99).sort((a, b) => a - b);
    const ensure = () => { const n = +selN.value; if (A.length !== n) A = sample(n, 2, 99).sort((a, b) => a - b); };
    const build = () => {
      ensure();
      const x = Math.floor(+inX.value || 0);
      const n = A.length;
      const f = [];
      const notes = [];
      let low = 0, high = n - 1, cmp = 0, asked = 0;
      const snap = (o) => f.push({ low, high, cmp, notes: notes.slice(), ...o });
      snap({ line: 2, caption: `ค้นหา x = ${x} ในข้อมูลที่เรียงแล้ว ${n} ตัว · รับประกันไม่เกิน ⌊log₂ ${n}⌋ + 1 = ${Math.floor(Math.log2(n)) + 1} ครั้ง` });
      while (low <= high) {
        const mid = (low + high) >> 1;
        let ask = null;
        if (asked === 0) { asked++; const opts = [...new Set([mid, Math.max(0, mid - 1), Math.min(n - 1, mid + 1)])].map(String); ask = { q: `low = ${low}, high = ${high} ค่า mid เท่ากับเท่าใด`, options: DSA.shuffle(opts), answer: -1, explain: `(${low} + ${high}) // 2 = ${mid}` }; ask.answer = ask.options.indexOf(String(mid)); }
        snap({ mid, line: 4, ask, caption: `mid = (${low} + ${high}) // 2 = <b>${mid}</b> → a[${mid}] = ${A[mid]}` });
        cmp++;
        if (A[mid] === x) { notes.push(`a[${mid}] = ${A[mid]} = ${x} พบ`); snap({ mid, found: mid, line: 6, end: true, caption: `a[${mid}] = ${x} <b>พบแล้ว</b> ที่ตำแหน่ง ${mid} ใช้ ${cmp} ครั้ง (แบบลำดับต้องใช้ ${mid + 1} ครั้ง)` }); return f; }
        const go = A[mid] < x ? 'R' : 'L';
        let ask2 = null;
        if (asked === 1) { asked++; ask2 = { q: `a[mid] = ${A[mid]} และ x = ${x} ต้องค้นต่อครึ่งใด`, options: ['ครึ่งซ้าย', 'ครึ่งขวา'], answer: go === 'R' ? 1 : 0, explain: go === 'R' ? `${A[mid]} < ${x} ค่าที่ต้องการต้องอยู่ทางขวา` : `${A[mid]} > ${x} ค่าที่ต้องการต้องอยู่ทางซ้าย` }; }
        const cut = go === 'R' ? mid - low + 1 : high - mid + 1;
        if (go === 'R') low = mid + 1; else high = mid - 1;
        notes.push(`a[${mid}] = ${A[mid]} ${go === 'R' ? '<' : '>'} ${x} → ${go === 'R' ? `low = ${low}` : `high = ${high}`} (ตัดทิ้ง ${cut} ตัว)`);
        snap({ mid, line: go === 'R' ? 8 : 10, ask: ask2, caption: `${A[mid]} ${go === 'R' ? '&lt;' : '&gt;'} ${x} → ทิ้ง${go === 'R' ? 'ครึ่งซ้าย' : 'ครึ่งขวา'} ${cut} ตัว: ${go === 'R' ? `low = mid + 1 = ${low}` : `high = mid − 1 = ${high}`}` });
      }
      notes.push(`low (${low}) > high (${high}) → ไม่พบ`);
      snap({ line: 11, end: true, caption: `low = ${low} มากกว่า high = ${high} ช่วงค้นหาว่างแล้ว → <b>ไม่พบ</b> ${x} ใช้ ${cmp} ครั้ง` });
      return f;
    };
    const render = (fr) => {
      const n = A.length;
      row.replaceChildren(...cellRow(A, (k) => (fr.found === k ? 'is-found' : k === fr.mid ? 'is-cur' : k >= fr.low && k <= fr.high ? 'is-acc' : 'is-dim'),
        (k) => [k === fr.low && fr.low <= fr.high ? 'L' : '', k === fr.mid ? 'M' : '', k === fr.high && fr.low <= fr.high ? 'H' : ''].filter(Boolean).join(' ')));
      vars.set({ low: fr.low, high: fr.high, mid: fr.mid ?? '—', cmp: fr.cmp, left: Math.max(0, fr.high - fr.low + 1) + ' / ' + n }, ['low', 'high', 'mid'].filter((k) => fr.line && ((k === 'mid' && fr.line === 4) || (k === 'low' && fr.line === 8) || (k === 'high' && fr.line === 10))));
      log.replaceChildren(...(fr.notes.length ? fr.notes.map((t) => el('li', {}, t)) : [el('li', { class: 'muted' }, 'ยังไม่มี')]));
      code.set(fr.line);
    };
    const st = new Stepper(host, { build, render, interval: 1100 });
    [inX, selN].forEach((c) => c.addEventListener('change', () => st.rebuild()));
    $('#b8-new', host).addEventListener('click', () => { A = sample(+selN.value, 2, 99).sort((a, b) => a - b); inX.value = A[DSA.rand(0, A.length - 1)]; st.rebuild(); });
  }

  /* ---------------------------------------------------------
     เกม 8.2 ทายเลข 1–100
     --------------------------------------------------------- */
  function gameGuess() {
    const host = $('#game-guess'); if (!host) return;
    const box = $('[data-game]', host);
    const ROUNDS = 3, LIMIT = 7;
    const sc = el('span', { class: 'pill' });
    const tries = el('span', { class: 'pill hl' });
    const inp = el('input', { type: 'number', min: 1, max: 100, 'aria-label': 'เลขที่ทาย', class: 'guess-in' });
    const btn = el('button', { class: 'btn btn-sm btn-primary', type: 'button' }, 'ทาย');
    const btnNext = el('button', { class: 'btn btn-sm', type: 'button' }, 'รอบใหม่');
    const strip = el('div', { class: 'gstrip' });
    const hist = el('div', { class: 'chstrip' });
    const msg = el('div', { class: 'gamemsg' });
    box.append(el('div', { class: 'gamebar' }, el('div', { class: 'scoreline' }, sc, tries), el('div', { class: 'scoreline' }, inp, btn, btnNext)), strip, hist, msg);
    let round = 0, wins = 0, secret, lo, hi, guesses, done;
    const binSteps = (s) => { let a = 1, b = 100, k = 0; const seq = []; for (;;) { k++; const g = (a + b) >> 1; seq.push(g); if (g === s) return seq; if (g < s) a = g + 1; else b = g - 1; } };
    function newRound(focus = true) {
      round++;
      secret = DSA.rand(1, 100); lo = 1; hi = 100; guesses = []; done = false;
      msg.className = 'gamemsg';
      btnNext.textContent = 'ข้ามรอบนี้';
      msg.innerHTML = `รอบ ${round}/${ROUNDS}: คอมพิวเตอร์คิดเลข 1–100 ไว้แล้ว พิมพ์เลขแล้วกด "ทาย" ระบบจะบอกว่ามากกว่าหรือน้อยกว่า`;
      inp.value = ''; inp.disabled = false; btn.disabled = false;
      draw();
      if (focus) inp.focus({ preventScroll: true });
    }
    function draw() {
      strip.replaceChildren(...Array.from({ length: 100 }, (_, k) => {
        const v = k + 1;
        const g = guesses.includes(v);
        return el('i', { class: (v < lo || v > hi ? 'out' : 'in') + (g ? ' g' : '') + (done && v === secret ? ' s' : ''), title: String(v) });
      }));
      hist.replaceChildren(...(guesses.length ? guesses.map((g) => el('span', { class: 'ch tok ' + (g === secret ? 'is-ok' : '') }, g + (g === secret ? ' ✓' : g < secret ? ' ↑' : ' ↓'))) : [el('span', { class: 'muted small' }, 'ยังไม่ได้ทาย')]));
      sc.textContent = `รอบ ${Math.max(1, round)}/${ROUNDS} · ชนะ ${wins}`;
      tries.textContent = `ทายไปแล้ว ${guesses.length} ครั้ง · เหลือช่วง ${lo}–${hi} (${Math.max(0, hi - lo + 1)} ค่า)`;
    }
    function guess() {
      if (done) return;
      const g = Math.floor(+inp.value);
      if (!(g >= 1 && g <= 100)) { msg.className = 'gamemsg bad'; msg.textContent = 'ใส่เลข 1–100'; return; }
      guesses.push(g);
      if (g === secret) {
        done = true; inp.disabled = true; btn.disabled = true;
        const win = guesses.length <= LIMIT;
        if (win) wins++;
        const seq = binSteps(secret);
        msg.className = 'gamemsg ' + (win ? 'ok' : 'bad');
        msg.innerHTML = `${win ? '<b>ชนะ!</b>' : '<b>ถูกแล้ว</b> แต่เกิน 7 ครั้ง'} ใช้ ${guesses.length} ครั้ง · Binary Search จะทาย ${seq.join(' → ')} (${seq.length} ครั้ง) ทุกครั้งตัดช่วงได้ครึ่งหนึ่งเสมอ`;
        if (round >= ROUNDS) {
          DSA.progress.star('u8', 'game-guess', wins, ROUNDS);
          msg.innerHTML += `<br><b>จบเกม:</b> ชนะ ${wins}/${ROUNDS} รอบ ได้ ★ ${wins}`;
          btnNext.textContent = 'เล่นใหม่';
          if (wins === ROUNDS) DSA.celebrate(box);
        } else btnNext.textContent = 'รอบถัดไป →';
      } else {
        const wasted = g < lo || g > hi;
        if (g < secret) lo = Math.max(lo, g + 1); else hi = Math.min(hi, g - 1);
        const mid = (lo + hi) >> 1;
        msg.className = 'gamemsg';
        msg.innerHTML = `${g} ${g < secret ? '<b>น้อยไป</b> ต้องมากกว่านี้ ↑' : '<b>มากไป</b> ต้องน้อยกว่านี้ ↓'}${wasted ? ' (เลขนี้อยู่นอกช่วงที่เป็นไปได้ เสียไป 1 ครั้งฟรี ๆ)' : ''} · เคล็ดลับ: ทายตรงกลางช่วง ≈ ${mid}`;
      }
      inp.value = '';
      draw();
    }
    btn.addEventListener('click', guess);
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); guess(); } });
    btnNext.addEventListener('click', () => { if (round >= ROUNDS && done) { round = 0; wins = 0; } newRound(); });
    newRound(false);
  }

  /* ---------------------------------------------------------
     8.4 ตารางแฮช
     --------------------------------------------------------- */
  function demoHash() {
    const host = $('#demo-hash8'); if (!host) return;
    const selMode = $('#h8-mode', host), selM = $('#h8-m', host), inp = $('#h8-cmd', host);
    const tbl = el('div', { class: 'htab' });
    const vars = varPanel([['n', 'จำนวนคีย์ n'], ['a', 'α = n / m'], ['probe', 'ตรวจช่อง/โหนด'], ['col', 'ชนกันสะสม']]);
    const fx = el('div', { class: 'formula' });
    stageOf(host).append(el('div', { class: 'split' }, tbl, el('div', { class: 'stack-v' }, fx, vars.el)));
    const parse = (s) => s.split(/[,;\s]+/).map((t) => t.trim()).filter(Boolean).map((t) => {
      const m = t.match(/^(\?)?(\d{1,3})$/);
      return m ? { op: m[1] ? 'find' : 'put', k: +m[2] } : { bad: t };
    }).slice(0, 14);
    let mode, m;
    const build = () => {
      mode = selMode.value; m = +selM.value;
      const T = mode === 'chain' ? Array.from({ length: m }, () => []) : Array(m).fill(null);
      let n = 0, col = 0, asked = 0;
      const f = [];
      const snap = (o) => f.push({ T: mode === 'chain' ? T.map((b) => b.slice()) : T.slice(), n, col, probe: 0, ...o });
      snap({ caption: `ตารางว่าง m = ${m} ช่อง · h(k) = k mod ${m} · ${mode === 'chain' ? 'ชนกันให้ต่อท้ายลิสต์ในช่องเดิม' : 'ชนกันให้ลองช่องถัดไปจนเจอช่องว่าง'}` });
      parse(inp.value).forEach((c) => {
        if (c.bad) { snap({ caption: `ไม่เข้าใจ "${c.bad}" ใช้ตัวเลข หรือ ?ตัวเลข` }); return; }
        const k = c.k, h = k % m;
        const fl = [`h(${k}) = ${k} mod ${m} = ${h}`];
        let ask = null;
        if (asked < 2 && c.op === 'put' && (f.length === 1 || (mode === 'probe' && (T[h] != null)))) {
          const opts = DSA.shuffle([...new Set([h, (h + 1) % m, (k % (m - 2 || 1)) % m, Math.floor(k / m) % m])].slice(0, 3)).map(String);
          if (opts.includes(String(h))) { ask = { q: `h(${k}) = ${k} mod ${m} เท่ากับเท่าใด`, options: opts, answer: opts.indexOf(String(h)), explain: `${k} = ${m} × ${Math.floor(k / m)} + ${h} เศษคือ ${h}` }; asked++; }
        }
        if (c.op === 'put') {
          if (mode === 'chain') {
            const b = T[h];
            if (b.includes(k)) { snap({ hl: h, fl, probe: b.length, ask, caption: `${k} มีอยู่แล้วในช่อง ${h} ไม่เพิ่มซ้ำ` }); return; }
            const collide = b.length > 0;
            if (collide) col++;
            b.push(k); n++;
            snap({ hl: h, hk: k, fl, probe: b.length, ask, caption: `เพิ่ม ${k}: h(${k}) = ${h}${collide ? ` → <b>ชนกัน</b> กับ ${b.slice(0, -1).join(', ')} ต่อท้ายลิสต์ช่อง ${h}` : ` ช่อง ${h} ว่าง ใส่ได้เลย`}` });
          } else {
            if (n === m) { snap({ fl, caption: `เพิ่ม ${k} ไม่ได้: ตารางเต็มแล้ว (α = 1) ต้องขยายตาราง` }); return; }
            let idx = h, p = 1;
            if (T[idx] === k) { snap({ hl: idx, fl, probe: p, ask, caption: `${k} มีอยู่แล้ว ไม่เพิ่มซ้ำ` }); return; }
            let first = true;
            while (T[idx] != null) {
              if (T[idx] === k) { snap({ hl: idx, fl, probe: p, caption: `${k} มีอยู่แล้ว ไม่เพิ่มซ้ำ` }); return; }
              col++;
              const nx = (idx + 1) % m;
              fl.push(`ช่อง ${idx} มี ${T[idx]} แล้ว → (${idx} + 1) mod ${m} = ${nx}`);
              snap({ hl: idx, bad: true, fl: fl.slice(), probe: p, ask: first ? ask : null, caption: `เพิ่ม ${k}: ช่อง ${idx} มี ${T[idx]} อยู่แล้ว → <b>ชนกัน</b> ลองช่องถัดไป ${nx}` });
              first = false;
              idx = nx; p++;
            }
            T[idx] = k; n++;
            snap({ hl: idx, hk: k, fl, probe: p, ask: first ? ask : null, caption: `เพิ่ม ${k} ที่ช่อง ${idx}${idx !== h ? ` (ห่างจากช่องบ้าน ${h} ไป ${(idx - h + m) % m} ช่อง)` : ''} ตรวจ ${p} ช่อง` });
          }
        } else {
          if (mode === 'chain') {
            const b = T[h];
            let p = 0, found = false;
            snap({ hl: h, fl, caption: `ค้นหา ${k}: ไปที่ช่อง h(${k}) = ${h} ทันที แล้วไล่ลิสต์ในช่องนั้น` });
            for (const v of b) {
              p++;
              const eq = v === k;
              snap({ hl: h, hk: v, fl, probe: p, found: eq, caption: `เทียบ ${v} กับ ${k} → ${eq ? '<b>พบแล้ว</b>' : 'ไม่ใช่'}` });
              if (eq) { found = true; break; }
            }
            if (!found) snap({ hl: h, fl, probe: p, miss: true, caption: `ไล่ลิสต์ช่อง ${h} ครบ (${p} โหนด) → <b>ไม่พบ</b> ${k} ไม่ต้องดูช่องอื่นเลย` });
          } else {
            let idx = h, p = 0, found = false;
            snap({ hl: h, fl, caption: `ค้นหา ${k}: เริ่มที่ช่อง h(${k}) = ${h}` });
            while (p < m) {
              p++;
              if (T[idx] == null) { snap({ hl: idx, fl, probe: p, miss: true, caption: `ช่อง ${idx} ว่าง → ถ้า ${k} เคยถูกเพิ่มจะต้องอยู่ก่อนถึงช่องว่างนี้ → <b>ไม่พบ</b> (ตรวจ ${p} ช่อง)` }); return; }
              const eq = T[idx] === k;
              snap({ hl: idx, hk: T[idx], fl, probe: p, found: eq, bad: !eq, caption: `ช่อง ${idx} มี ${T[idx]} → ${eq ? `<b>พบแล้ว</b> (ตรวจ ${p} ช่อง)` : `ไม่ใช่ ลองช่อง ${(idx + 1) % m}`}` });
              if (eq) { found = true; break; }
              idx = (idx + 1) % m;
            }
            if (!found && p >= m) snap({ fl, probe: p, miss: true, caption: `ตรวจครบทุกช่อง → ไม่พบ ${k}` });
          }
        }
      });
      f[f.length - 1].end = true;
      f.push({ ...f[f.length - 1], hl: null, hk: null, found: false, miss: false, bad: false, ask: null, end: true, caption: `สรุป: ${n} คีย์ใน ${m} ช่อง α = ${(n / m).toFixed(2)} ชนกันรวม ${col} ครั้ง · ${mode === 'chain' ? 'ลิสต์ยาวสุด ' + Math.max(...f[f.length - 1].T.map((b) => b.length)) + ' โหนด' : 'สังเกตการจับกลุ่มของช่องที่ติดกัน (clustering)'}` });
      return f;
    };
    const render = (fr) => {
      tbl.replaceChildren(...fr.T.map((b, i) => {
        const on = fr.hl === i;
        const items = mode === 'chain'
          ? (b.length ? b.map((v, k) => [k ? el('span', { class: 'harr' }, '→') : null, el('span', { class: 'hnode' + (on && v === fr.hk ? (fr.found ? ' is-ok' : ' is-cur') : '') }, v)]).flat().filter(Boolean) : [el('span', { class: 'hnull' }, 'ว่าง')])
          : [b == null ? el('span', { class: 'hnull' }, 'ว่าง') : el('span', { class: 'hnode' + (on ? (fr.found ? ' is-ok' : fr.bad ? ' is-bad' : ' is-cur') : '') + (b === fr.hk && on && !fr.bad && !fr.found ? ' is-new' : '') }, b), b != null && (b % m) !== i ? el('small', { class: 'hhome' }, `บ้าน ${b % m}`) : null].filter(Boolean);
        return el('div', { class: 'hrow' + (on ? (fr.miss ? ' is-miss' : ' on') : '') }, el('span', { class: 'hidx' }, `[${i}]`), el('div', { class: 'hitems' }, items));
      }));
      fx.replaceChildren(...(fr.fl || [`h(k) = k mod ${m}`]).map((t, k, a) => el('div', { class: 'fl' + (k === a.length - 1 ? ' on' : '') }, t)));
      vars.set({ n: fr.n, a: (fr.n / m).toFixed(2), probe: fr.probe, col: fr.col }, ['probe']);
    };
    const st = new Stepper(host, { build, render, interval: 1000 });
    $('#h8-run', host).addEventListener('click', () => { st.rebuild(); st.play(); });
    [selMode, selM, inp].forEach((c) => c.addEventListener('change', () => st.rebuild()));
  }

  /* ---------------------------------------------------------
     แบบทดสอบท้ายหน่วยที่ 8
     --------------------------------------------------------- */
  const QUIZ = [
    { q: 'ค้นหาแบบลำดับในข้อมูล 500 ตัว กรณีแย่สุดเปรียบเทียบกี่ครั้ง', options: ['1', '9', '250', '500'], answer: 3,
      explain: 'ค่าอยู่ท้ายสุดหรือไม่มีอยู่ ต้องตรวจครบทั้ง 500 ตัว' },
    { q: 'เงื่อนไขสำคัญของการค้นหาแบบทวิภาคคือข้อใด', options: ['ข้อมูลต้องไม่ซ้ำ', 'ข้อมูลต้องเรียงลำดับแล้ว', 'ข้อมูลต้องเป็นลิงค์ลิสต์', 'ข้อมูลต้องมีจำนวนเป็นเลขคู่'], answer: 1,
      explain: 'ต้องเรียงจึงรู้ว่าค่าที่ต้องการอยู่ครึ่งไหน' },
    { q: 'a = [3, 8, 15, 21, 30, 42, 57] ค้นหา 42 ด้วย Binary Search ค่า mid รอบแรกและรอบที่สองคือ', options: ['3 และ 5', '3 และ 4', '4 และ 5', '3 และ 6'], answer: 0,
      explain: 'รอบแรก (0 + 6) // 2 = 3 (a[3] = 21 < 42) → low = 4 · รอบสอง (4 + 6) // 2 = 5 (a[5] = 42 พบ)' },
    { q: 'ข้อมูลเรียงแล้ว 1,000,000 ตัว Binary Search เปรียบเทียบอย่างมากกี่ครั้ง', options: ['10', '20', '1,000', '500,000'], answer: 1,
      explain: '⌊log₂ 1,000,000⌋ + 1 = 19 + 1 = 20' },
    { q: 'ถ้าข้อมูลเพิ่มขึ้นเป็น 2 เท่า Binary Search จะใช้การเปรียบเทียบแย่สุดเพิ่มขึ้นเท่าใด', options: ['เพิ่มขึ้นประมาณ 1 ครั้ง', 'เพิ่มเป็น 2 เท่า', 'เพิ่มเป็น 4 เท่า', 'เท่าเดิม'], answer: 0,
      explain: 'log₂(2n) = log₂ n + 1' },
    { q: 'h(k) = k mod 11 แล้ว h(37) เท่ากับเท่าใด', options: ['3', '4', '11', '37'], answer: 1,
      explain: '37 = 11 × 3 + 4 เศษ 4' },
    { q: 'การชนกัน (collision) ในตารางแฮชคือ', options: ['ตารางเต็ม', 'คีย์ต่างกันแต่ได้ดัชนีเดียวกัน', 'คีย์ซ้ำกัน', 'ฟังก์ชันแฮชทำงานผิดพลาด'], answer: 1,
      explain: 'เช่น m = 7: h(15) = h(22) = 1' },
    { q: 'Linear Probing m = 7 ใส่ 10, 17, 24 ตามลำดับ ค่า 24 จะอยู่ช่องใด', options: ['3', '4', '5', '6'], answer: 2,
      explain: 'ทั้งสามได้ h = 3: 10 → ช่อง 3, 17 → ช่อง 4, 24 → ช่อง 5' },
    { q: 'Separate Chaining แก้การชนกันอย่างไร', options: ['หาช่องว่างถัดไป', 'เก็บคีย์ที่ชนกันในลิสต์ของช่องเดียวกัน', 'ขยายตารางทุกครั้งที่ชน', 'ทิ้งคีย์ที่ชน'], answer: 1,
      explain: 'แต่ละช่องเป็นลิสต์ ใส่คีย์ที่แฮชได้ช่องนั้นต่อกันไป' },
    { q: 'ตารางแฮช m = 8 มีข้อมูล 6 ตัว load factor (α) เท่ากับเท่าใด', options: ['0.75', '1.33', '2', '48'], answer: 0,
      explain: 'α = n / m = 6 / 8 = 0.75' },
    { q: 'ต้องตรวจว่ารหัสนักเรียนอยู่ในรายชื่อหรือไม่ วันละหลายหมื่นครั้ง ควรเก็บรายชื่อแบบใดใน Python', options: ['list แล้วใช้ in', 'set', 'string ยาวต่อกัน', 'tuple'], answer: 1,
      explain: 'set เป็นตารางแฮช ค้นหาเฉลี่ย O(1) ส่วน list เป็น O(n)' },
    { q: 'ข้อใดเป็นข้อเสียของตารางแฮชเมื่อเทียบกับข้อมูลที่เรียงแล้ว', options: ['ค้นหาคีย์ตรงตัวช้า', 'หาข้อมูลเป็นช่วง เช่น คะแนน 60–79 หรือค่าน้อยสุด ได้ไม่ดี', 'เพิ่มข้อมูลไม่ได้', 'ใช้ได้กับตัวเลขเท่านั้น'], answer: 1,
      explain: 'ตารางแฮชกระจายคีย์โดยไม่เก็บลำดับ การค้นหาเป็นช่วงต้องไล่ทุกช่อง' },
  ];

  demoSeq();
  demoBin();
  gameGuess();
  demoHash();
  DSA.quiz('#quiz-u8', QUIZ);
  DSA.initLessonNav(root.querySelector('.lessonnav-in'));
})();
