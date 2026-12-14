/* =========================================================
   หน่วยที่ 7 อัลกอริทึมการจัดเรียงข้อมูล — เนื้อหา แอนิเมชัน เกม และแบบทดสอบ
   ========================================================= */
'use strict';

(() => {
  const { el, Stepper, codeView, varPanel, py, barsView } = DSA;

  const dataTools = (p) => `
          <label for="${p}-data">ข้อมูล</label>
          <select id="${p}-data" style="width: 9em;"><option value="rand" selected>สุ่ม</option><option value="near">เกือบเรียงแล้ว</option><option value="rev">เรียงกลับด้าน</option></select>
          <label for="${p}-n">n =</label>
          <select id="${p}-n"><option>6</option><option selected>8</option><option>10</option><option>12</option></select>
          <button class="btn btn-sm" type="button" id="${p}-new">สุ่มข้อมูลใหม่</button>`;
  const legend = `<div class="legend"><span><i class="lg-cur"></i>กำลังเปรียบเทียบ</span><span><i class="lg-cmp"></i>สลับ/ย้าย</span><span><i class="lg-ok"></i>อยู่ตำแหน่งสุดท้ายแล้ว</span></div>`;

  const HTML = `
  <section class="wrap unit-hero">
    <p class="crumbs"><a href="#home">ภาพรวมรายวิชา</a> / หน่วยที่ 7</p>
    <p class="eyebrow">หน่วยที่ 7 · สัปดาห์ที่ 7</p>
    <h1>อัลกอริทึมการจัดเรียงข้อมูล</h1>
    <p class="lead">การจัดเรียง (Sorting) คืองานพื้นฐานที่คอมพิวเตอร์ทำบ่อยที่สุดงานหนึ่ง เรียงราคาสินค้า เรียงคะแนน เรียงไฟล์ตามวันที่ และข้อมูลที่เรียงแล้วยังค้นหาได้เร็วด้วย Binary Search หน่วยนี้จะดู 5 อัลกอริทึมคลาสสิกทำงานทีละขั้น นับจำนวนการเปรียบเทียบจริง และจัดการแข่งขันเพื่อดูว่า O(n²) กับ O(n log n) ต่างกันแค่ไหน</p>
    <div class="unit-meta">
      <span>5 ชั่วโมง</span><span>ทฤษฎี 1 · ปฏิบัติ 4</span><span>6 หัวข้อ · 6 แอนิเมชัน · 1 เกม</span><span>ใบงาน 4 · แบบทดสอบ 12 ข้อ</span>
    </div>
    <div class="grid-2" style="margin-top: 12px;">
      <div class="panel">
        <h3>สมรรถนะประจำหน่วย</h3>
        <p class="muted">เขียนโปรแกรมจัดเรียงข้อมูลด้วยอัลกอริทึมต่าง ๆ วิเคราะห์ประสิทธิภาพ และเลือกวิธีที่เหมาะกับลักษณะข้อมูลได้ (สอดคล้องกับสมรรถนะรายวิชาข้อ 2 และ 3)</p>
      </div>
      <div class="panel">
        <h3>จุดประสงค์เชิงพฤติกรรม</h3>
        <ol class="numlist small">
          <li><span>อธิบายความหมายของ stable และ in-place ได้</span></li>
          <li><span>ไล่การทำงานของ Bubble, Selection และ Insertion Sort ทีละรอบได้</span></li>
          <li><span>อธิบายแนวคิดแบ่งแยกแล้วเอาชนะของ Merge Sort และ Quick Sort ได้</span></li>
          <li><span>เปรียบเทียบประสิทธิภาพด้วย Big-O และการทดลองจับเวลาได้</span></li>
          <li><span>เลือกอัลกอริทึมให้เหมาะกับลักษณะข้อมูลได้</span></li>
        </ol>
      </div>
    </div>
  </section>

  <nav class="lessonnav" aria-label="หัวข้อในหน่วยที่ 7">
    <div class="wrap lessonnav-in">
      <a href="#u7-1"><b>7.1</b>แนวคิด</a>
      <a href="#u7-2"><b>7.2</b>Bubble / Selection</a>
      <a href="#u7-3"><b>7.3</b>Insertion</a>
      <a href="#u7-4"><b>7.4</b>Merge</a>
      <a href="#u7-5"><b>7.5</b>Quick</a>
      <a href="#u7-6"><b>7.6</b>แข่งขัน</a>
      <a href="#u7-lab"><b>✎</b>ใบงาน</a>
      <a href="#u7-quiz"><b>?</b>แบบทดสอบ</a>
    </div>
  </nav>

  <div class="wrap">

    <section class="lesson" id="u7-1">
      <div class="lesson-h"><span class="lesson-no">7.1</span><h2>แนวคิดการจัดเรียง<span class="en">Stable · In-place · Comparison Sort</span></h2></div>
      <dl class="cols">
        <div class="term"><dt>การจัดเรียงแบบเปรียบเทียบ <small>Comparison sort</small></dt><dd>ตัดสินลำดับด้วยการเปรียบเทียบทีละคู่ (&lt;, &gt;) ทุกอัลกอริทึมในหน่วยนี้เป็นแบบนี้ และพิสูจน์ได้ว่ากรณีแย่สุดต้องเปรียบเทียบอย่างน้อยราว n log₂ n ครั้ง</dd></div>
        <div class="term"><dt>เสถียร <small>Stable</small></dt><dd>ข้อมูลที่มีค่าเท่ากันยังคงลำดับเดิม สำคัญเมื่อเรียงหลายคีย์ เช่น เรียงตามชื่อก่อน แล้วเรียงตามคะแนน คนคะแนนเท่ากันจะยังเรียงตามชื่อ</dd></div>
        <div class="term"><dt>ในที่ <small>In-place</small></dt><dd>ใช้หน่วยความจำเพิ่มเพียง O(1) (หรือ O(log n) สำหรับการเรียกซ้ำ) สลับข้อมูลในอาร์เรย์เดิม ไม่ต้องสร้างอาร์เรย์ใหม่</dd></div>
      </dl>
      <figure class="bench" id="demo-stable">
        <figcaption class="bench-h"><span class="eyebrow">กิจกรรม 7.1</span><b>เรียงนักเรียนตามคะแนน: แบบเสถียร vs ไม่เสถียร</b></figcaption>
        <div class="stage"><div class="stable" data-body></div></div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 7.1</h4><ul>
        <li>Stable: ค่าเท่ากันคงลำดับเดิม · In-place: ไม่ใช้อาร์เรย์เพิ่ม</li>
        <li>วัดประสิทธิภาพด้วยจำนวนการเปรียบเทียบและการสลับ/ย้ายข้อมูล</li>
      </ul></div>
    </section>

    <section class="lesson" id="u7-2">
      <div class="lesson-h"><span class="lesson-no">7.2</span><h2>Bubble Sort และ Selection Sort</h2></div>
      <dl class="cols">
        <div class="term"><dt>Bubble Sort</dt><dd>เปรียบเทียบคู่ที่ติดกันจากซ้ายไปขวา ถ้าผิดลำดับให้สลับ ทุกรอบค่าที่มากที่สุดจะลอยไปท้าย ถ้ารอบใดไม่มีการสลับเลยแปลว่าเรียงแล้ว หยุดได้ทันที</dd></div>
        <div class="term"><dt>Selection Sort</dt><dd>รอบที่ i หาค่าน้อยที่สุดในส่วนที่ยังไม่เรียง แล้วสลับมาไว้ตำแหน่ง i สลับไม่เกิน n − 1 ครั้ง (เหมาะเมื่อการเขียนข้อมูลมีต้นทุนสูง) แต่เปรียบเทียบ n(n − 1)/2 ครั้งเสมอ</dd></div>
      </dl>
      <figure class="bench" id="demo-bubble">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 7.2-ก</span><b>Bubble Sort: ค่ามากลอยไปท้ายทีละรอบ</b></figcaption>
        <div class="bench-tools">${dataTools('bub')}</div>${legend}
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <figure class="bench" id="demo-select">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 7.2-ข</span><b>Selection Sort: เลือกค่าน้อยสุดมาไว้ข้างหน้า</b></figcaption>
        <div class="bench-tools">${dataTools('sel')}</div>
        <div class="legend"><span><i class="lg-cur"></i>กำลังเปรียบเทียบ</span><span><i class="lg-min"></i>ค่าน้อยสุดที่พบ (m)</span><span><i class="lg-cmp"></i>สลับ</span><span><i class="lg-ok"></i>เรียงแล้ว</span></div>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 7.2</h4><ul>
        <li>Bubble: O(n²) · กรณีดีสุด (เรียงแล้ว + early exit) O(n) · stable · in-place</li>
        <li>Selection: O(n²) ทุกกรณี · สลับ ≤ n − 1 ครั้ง · ไม่ stable · in-place</li>
      </ul></div>
    </section>

    <section class="lesson" id="u7-3">
      <div class="lesson-h"><span class="lesson-no">7.3</span><h2>Insertion Sort</h2></div>
      <div class="prose">
        <p>เหมือนการจัดไพ่ในมือ หยิบไพ่ใบใหม่ (key) ทีละใบ แล้วเลื่อนไพ่ที่มากกว่าไปทางขวาจนเจอที่ว่างที่เหมาะสม แล้วจึงแทรก ส่วนซ้ายของอาร์เรย์จึงเรียงอยู่เสมอ ถ้าข้อมูล<b>เกือบเรียงแล้ว</b> แต่ละ key แทบไม่ต้องเลื่อน จึงเร็วมาก (เกือบ O(n)) Python ใช้ Insertion Sort กับช่วงข้อมูลสั้น ๆ ภายใน Timsort</p>
      </div>
      <figure class="bench" id="demo-insert">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 7.3</span><b>Insertion Sort: หยิบ key แล้วแทรกในส่วนที่เรียงแล้ว</b></figcaption>
        <div class="bench-tools">${dataTools('ins')}</div>
        <div class="legend"><span><i class="lg-key"></i>key ที่กำลังแทรก</span><span><i class="lg-cur"></i>กำลังเปรียบเทียบ</span><span><i class="lg-left"></i>ส่วนที่เรียงแล้ว (ชั่วคราว)</span></div>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 7.3</h4><ul>
        <li>Insertion: O(n²) กรณีแย่สุด (เรียงกลับด้าน) · O(n) กรณีดีสุด (เรียงแล้ว) · stable · in-place</li>
        <li>ดีที่สุดในกลุ่ม O(n²) สำหรับข้อมูลน้อยหรือเกือบเรียง</li>
      </ul></div>
    </section>

    <section class="lesson" id="u7-4">
      <div class="lesson-h"><span class="lesson-no">7.4</span><h2>Merge Sort<span class="en">Divide and Conquer</span></h2></div>
      <div class="prose">
        <p>ใช้แนวคิด<b>แบ่งแยกแล้วเอาชนะ (Divide and Conquer)</b>: แบ่งครึ่งอาร์เรย์ไปเรื่อย ๆ จนเหลือ 1 ตัว (ซึ่งถือว่าเรียงแล้ว) แล้ว<b>รวม (merge)</b> ลิสต์ที่เรียงแล้ว 2 ลิสต์เป็นลิสต์เดียวโดยเทียบหัวของทั้งสองทีละคู่ แบ่งได้ log₂ n ชั้น และแต่ละชั้นรวมรวม n ตัว จึงเป็น O(n log n) <b>ทุกกรณี</b> แต่ต้องใช้อาร์เรย์ช่วยขนาด n</p>
      </div>
      <figure class="bench" id="demo-merge">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 7.4</span><b>Merge Sort: แบ่งครึ่ง แล้วรวมกลับอย่างเป็นระเบียบ</b></figcaption>
        <div class="bench-tools">${dataTools('mer')}</div>
        <div class="legend"><span><i class="lg-left"></i>ครึ่งซ้าย</span><span><i class="lg-right"></i>ครึ่งขวา</span><span><i class="lg-cur"></i>หัวที่กำลังเทียบ</span><span><i class="lg-min"></i>รวมแล้ว</span></div>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 7.4</h4><ul>
        <li>Merge Sort: O(n log n) ทุกกรณี · stable · ไม่ใช่ in-place (ใช้ที่เพิ่ม O(n))</li>
        <li>รวมลิสต์ยาว p และ q ใช้การเปรียบเทียบไม่เกิน p + q − 1 ครั้ง</li>
      </ul></div>
    </section>

    <section class="lesson" id="u7-5">
      <div class="lesson-h"><span class="lesson-no">7.5</span><h2>Quick Sort</h2></div>
      <div class="prose">
        <p>เลือกตัวหนึ่งเป็น<b>ตัวหลัก (pivot)</b> แล้ว<b>แบ่งส่วน (partition)</b> ให้ค่าที่น้อยกว่า pivot อยู่ซ้าย ค่าที่มากกว่าหรือเท่ากันอยู่ขวา pivot จะอยู่ในตำแหน่งสุดท้ายทันที แล้วเรียงสองฝั่งซ้ำแบบเดียวกัน บทเรียนนี้ใช้วิธีแบ่งส่วนของ Lomuto (pivot = ตัวสุดท้ายของช่วง)</p>
        <p>เฉลี่ยเร็วที่สุดในทางปฏิบัติ O(n log n) แต่ถ้าเลือก pivot แย่ทุกครั้ง (เช่น ข้อมูลเรียงแล้วและเลือกตัวสุดท้าย) จะแบ่งได้ไม่สมดุลและช้าเป็น <b>O(n²)</b> จึงนิยมสุ่ม pivot หรือใช้ค่ากลางของ 3 ตัว</p>
      </div>
      <figure class="bench" id="demo-quick">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 7.5</span><b>Quick Sort: แบ่งส่วนรอบ pivot แล้วเรียงซ้ำสองฝั่ง</b></figcaption>
        <div class="bench-tools">${dataTools('qck')}</div>
        <div class="legend"><span><i class="lg-pivot"></i>pivot</span><span><i class="lg-left"></i>&lt; pivot</span><span><i class="lg-right"></i>≥ pivot</span><span><i class="lg-cur"></i>กำลังตรวจ</span><span><i class="lg-ok"></i>ตำแหน่งถาวร</span></div>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 7.5</h4><ul>
        <li>Quick Sort: เฉลี่ย O(n log n) · แย่สุด O(n²) · ไม่ stable · in-place</li>
        <li>หลัง partition หนึ่งครั้ง pivot อยู่ตำแหน่งถาวรเสมอ</li>
      </ul></div>
    </section>

    <section class="lesson" id="u7-6">
      <div class="lesson-h"><span class="lesson-no">7.6</span><h2>เปรียบเทียบประสิทธิภาพ<span class="en">Sorting Race</span></h2></div>
      <figure class="bench" id="demo-srace">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 7.6</span><b>สนามแข่ง: 5 อัลกอริทึมเรียงข้อมูลชุดเดียวกัน (1 จังหวะ = 1 การเปรียบเทียบหรือการย้าย)</b></figcaption>
        <div class="bench-tools">
          <label for="srace-data">ข้อมูล</label>
          <select id="srace-data" style="width: 9em;"><option value="rand" selected>สุ่ม</option><option value="near">เกือบเรียงแล้ว</option><option value="rev">เรียงกลับด้าน</option></select>
          <label for="srace-n">n =</label>
          <select id="srace-n"><option>12</option><option selected>16</option><option>24</option></select>
          <button class="btn btn-sm" type="button" id="srace-new">สุ่มข้อมูลใหม่</button>
        </div>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <div class="tbl-wrap" style="margin-top: 18px;">
        <table class="t">
          <thead><tr><th>อัลกอริทึม</th><th>ดีสุด</th><th>เฉลี่ย</th><th>แย่สุด</th><th>หน่วยความจำเพิ่ม</th><th>Stable</th></tr></thead>
          <tbody>
            <tr><td>Bubble</td><td>O(n)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>✓</td></tr>
            <tr><td>Selection</td><td>O(n²)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>✕</td></tr>
            <tr><td>Insertion</td><td>O(n)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>✓</td></tr>
            <tr><td>Merge</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n)</td><td>✓</td></tr>
            <tr><td>Quick</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n²)</td><td>O(log n)</td><td>✕</td></tr>
            <tr><td>Timsort (sorted ของ Python)</td><td>O(n)</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n)</td><td>✓</td></tr>
          </tbody>
        </table>
      </div>
      <figure class="bench" id="game-swap" style="margin-top: 26px;">
        <figcaption class="bench-h"><span class="eyebrow">เกม 7.6</span><b>สลับให้น้อยที่สุด: คลิกการ์ด 2 ใบเพื่อสลับ เรียงจากน้อยไปมากด้วยจำนวนครั้งที่น้อยที่สุด (3 รอบ)</b></figcaption>
        <div class="stage"><div class="gamebox" data-game></div></div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 7.6</h4><ul>
        <li>ข้อมูลน้อยหรือเกือบเรียง → Insertion · ข้อมูลมาก → Merge / Quick · ต้องการ stable → Merge / Insertion</li>
        <li>งานจริงใช้ <code>sorted()</code> หรือ <code>list.sort()</code> (Timsort) ซึ่ง stable และเร็วกว่าที่เขียนเองมาก</li>
      </ul></div>
    </section>

    <section class="lesson" id="u7-lab">
      <div class="lesson-h"><span class="lesson-no">LAB</span><h2>ใบงานปฏิบัติ หน่วยที่ 7<span class="en">ภาษา Python · ปฏิบัติ 4 ชั่วโมง</span></h2></div>
      <div class="prose" style="margin-bottom: 18px;">
        <p>ทำใบงานเป็นกลุ่ม 2–3 คน ไล่ผลทีละรอบด้วยมือก่อนรันทุกครั้ง แล้วเทียบกับแอนิเมชัน</p>
      </div>
      <div class="labs">
        <details class="lab" open>
          <summary><span class="lab-no">7.1</span><span class="lab-t">Bubble และ Selection Sort พร้อมตัวนับ<small>นับการเปรียบเทียบและการสลับ แล้วทดสอบความเสถียร</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม เขียนอาร์เรย์หลังแต่ละรอบของ Bubble Sort ด้วยมือ</li><li>ลองข้อมูลที่เรียงแล้ว บันทึกจำนวนการเปรียบเทียบของทั้งสองวิธี อธิบายความต่าง</li><li>คำถาม: ทำไม Selection Sort จึงไม่เสถียร ยกตัวอย่างจากผลลัพธ์</li></ol>
            <div class="codeblock"><pre>def bubble_sort(a, key=lambda x: x):
    a = a[:]
    cmp = swp = 0
    n = len(a)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):
            cmp += 1
            if key(a[j]) &gt; key(a[j + 1]):
                a[j], a[j + 1] = a[j + 1], a[j]
                swp += 1
                swapped = True
        if not swapped:                  # รอบนี้ไม่สลับเลย = เรียงแล้ว
            break
    return a, cmp, swp

def selection_sort(a, key=lambda x: x):
    a = a[:]
    cmp = swp = 0
    n = len(a)
    for i in range(n - 1):
        m = i
        for j in range(i + 1, n):
            cmp += 1
            if key(a[j]) &lt; key(a[m]):
                m = j
        if m != i:
            a[i], a[m] = a[m], a[i]
            swp += 1
    return a, cmp, swp

data = [29, 10, 14, 37, 13, 5, 22, 18]
for f in (bubble_sort, selection_sort):
    res, c, s = f(data)
    print(f"{f.__name__:15} {res}  เปรียบเทียบ {c} สลับ {s}")

students = [("ต้น", 80), ("ฝน", 75), ("บีม", 80), ("ปอ", 75), ("เก่ง", 90)]
score = lambda s: s[1]
print("bubble   :", [s[0] for s in bubble_sort(students, score)[0]])     # ฝน ปอ ต้น บีม เก่ง
print("selection:", [s[0] for s in selection_sort(students, score)[0]])  # ฝน ปอ บีม ต้น เก่ง</pre></div>
          </div>
        </details>
        <details class="lab">
          <summary><span class="lab-no">7.2</span><span class="lab-t">Insertion Sort กับลักษณะข้อมูล<small>นับจำนวนการเลื่อนเมื่อข้อมูลเรียงแล้ว สุ่ม และเรียงกลับด้าน</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม บันทึกผลลงตาราง</li><li>คำนวณจำนวนการเลื่อนกรณีเรียงกลับด้านด้วยสูตร n(n − 1)/2 แล้วเทียบกับผลที่ได้</li><li>คำถาม: ทำไมกรณีเกือบเรียงจึงเร็วกว่ากรณีสุ่มมาก</li></ol>
            <div class="codeblock"><pre>import random

def insertion_sort(a):
    a = a[:]
    shifts = 0
    for i in range(1, len(a)):
        key = a[i]
        j = i - 1
        while j &gt;= 0 and a[j] &gt; key:
            a[j + 1] = a[j]              # เลื่อนตัวที่มากกว่าไปทางขวา
            shifts += 1
            j -= 1
        a[j + 1] = key
    return a, shifts

n = 1000
random.seed(7)
cases = {
    "เรียงแล้ว": list(range(n)),
    "เกือบเรียง": list(range(n)),
    "สุ่ม": random.sample(range(n), n),
    "เรียงกลับด้าน": list(range(n, 0, -1)),
}
for _ in range(10):                      # สลับคู่ติดกัน 10 คู่
    k = random.randrange(n - 1)
    cases["เกือบเรียง"][k], cases["เกือบเรียง"][k + 1] = cases["เกือบเรียง"][k + 1], cases["เกือบเรียง"][k]

for name, data in cases.items():
    res, s = insertion_sort(data)
    assert res == sorted(data)
    print(f"{name:12} เลื่อน {s:7,} ครั้ง")
# เรียงกลับด้าน = 1000 × 999 / 2 = 499,500 ครั้ง</pre></div>
          </div>
        </details>
        <details class="lab">
          <summary><span class="lab-no">7.3</span><span class="lab-t">Merge Sort และ Quick Sort<small>เขียนแบบเรียกซ้ำ แล้วทดสอบกับข้อมูลสุ่มหลายชุดเทียบกับ sorted()</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม ตรวจว่าทดสอบผ่านทั้ง 200 ชุด</li><li>เพิ่มตัวนับการเปรียบเทียบใน <code>merge</code> แล้วเทียบกับค่าประมาณ n log₂ n</li><li>แก้ Quick Sort ให้สุ่ม pivot (<code>random.randint(lo, hi)</code> แล้วสลับไปไว้ท้ายก่อน partition)</li></ol>
            <div class="codeblock"><pre>import random

def merge(L, R):
    out, i, j = [], 0, 0
    while i &lt; len(L) and j &lt; len(R):
        if L[i] &lt;= R[j]:                 # ใช้ &lt;= เพื่อให้ stable
            out.append(L[i]); i += 1
        else:
            out.append(R[j]); j += 1
    return out + L[i:] + R[j:]

def merge_sort(a):
    if len(a) &lt;= 1:
        return a
    mid = len(a) // 2
    return merge(merge_sort(a[:mid]), merge_sort(a[mid:]))

def partition(a, lo, hi):                # Lomuto: pivot = ตัวสุดท้าย
    pivot = a[hi]
    i = lo
    for j in range(lo, hi):
        if a[j] &lt; pivot:
            a[i], a[j] = a[j], a[i]
            i += 1
    a[i], a[hi] = a[hi], a[i]
    return i

def quick_sort(a, lo=0, hi=None):
    if hi is None:
        hi = len(a) - 1
    if lo &lt; hi:
        p = partition(a, lo, hi)
        quick_sort(a, lo, p - 1)
        quick_sort(a, p + 1, hi)

print(merge([2, 5, 8], [1, 6, 9]))      # [1, 2, 5, 6, 8, 9]
a = [7, 2, 9, 4, 5]
print(partition(a, 0, 4), a)             # 2 [2, 4, 5, 7, 9]

random.seed(1)
for _ in range(200):
    data = [random.randint(0, 50) for _ in range(random.randint(0, 40))]
    q = data[:]
    quick_sort(q)
    assert merge_sort(data) == sorted(data) == q
print("ผ่านการทดสอบ 200 ชุด")</pre></div>
          </div>
        </details>
        <details class="lab">
          <summary><span class="lab-no">7.4</span><span class="lab-t">จับเวลาเปรียบเทียบ<small>วัดเวลาจริงเมื่อ n เพิ่มเป็น 2 เท่า แล้ววิเคราะห์ด้วย Big-O</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>วางฟังก์ชันจากใบงาน 7.1–7.3 ไว้ไฟล์เดียวกัน แล้วรันส่วนนี้</li><li>บันทึกเวลาลงตาราง และคำนวณอัตราส่วนเวลาเมื่อ n เพิ่มเป็น 2 เท่า (O(n²) ≈ 4 เท่า, O(n log n) ≈ 2 เท่ากว่าเล็กน้อย)</li><li>คำถาม: ทำไม <code>sorted()</code> จึงเร็วกว่าฟังก์ชันที่เราเขียนเองหลายร้อยเท่า</li></ol>
            <div class="codeblock"><pre>import random, time

def insertion_sort(a):
    a = a[:]
    for i in range(1, len(a)):
        key, j = a[i], i - 1
        while j &gt;= 0 and a[j] &gt; key:
            a[j + 1] = a[j]; j -= 1
        a[j + 1] = key
    return a

def merge_sort(a):
    if len(a) &lt;= 1:
        return a
    mid = len(a) // 2
    L, R = merge_sort(a[:mid]), merge_sort(a[mid:])
    out, i, j = [], 0, 0
    while i &lt; len(L) and j &lt; len(R):
        if L[i] &lt;= R[j]: out.append(L[i]); i += 1
        else: out.append(R[j]); j += 1
    return out + L[i:] + R[j:]

def timeit(f, data):
    t = time.perf_counter()
    f(data)
    return (time.perf_counter() - t) * 1000

random.seed(0)
print(f"{'n':&gt;6} {'insertion':&gt;11} {'merge':&gt;9} {'sorted':&gt;8}   (มิลลิวินาที)")
for n in [500, 1000, 2000]:
    data = [random.random() for _ in range(n)]
    print(f"{n:6} {timeit(insertion_sort, data):11.1f} {timeit(merge_sort, data):9.1f} {timeit(sorted, data):8.2f}")
# ตัวเลขขึ้นกับเครื่อง แต่ insertion โตราว 4 เท่า ขณะที่ merge โตราว 2 เท่า</pre></div>
          </div>
        </details>
      </div>
      <h3 style="margin: 26px 0 12px;">เกณฑ์การประเมินใบงาน</h3>
      <div class="tbl-wrap">
        <table class="t">
          <thead><tr><th>ประเด็น</th><th class="num">คะแนน</th><th>สิ่งที่ดู</th></tr></thead>
          <tbody>
            <tr><td>ความถูกต้องของโปรแกรม</td><td class="num">40</td><td>รันได้ ผลตรงตามคอมเมนต์ ทดสอบผ่าน ส่วนที่แก้เพิ่มทำงานถูกต้อง</td></tr>
            <tr><td>การไล่อัลกอริทึมด้วยมือ</td><td class="num">20</td><td>เขียนอาร์เรย์หลังแต่ละรอบได้ถูกต้อง</td></tr>
            <tr><td>การทดลองและวิเคราะห์ผล</td><td class="num">20</td><td>ตารางเวลา อัตราส่วนเมื่อ n เพิ่ม 2 เท่า สรุปด้วย Big-O</td></tr>
            <tr><td>กิจนิสัย</td><td class="num">20</td><td>ความรับผิดชอบ ส่งตรงเวลา การทำงานเป็นทีม การสื่อสาร</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson" id="u7-quiz">
      <div class="lesson-h"><span class="lesson-no">QUIZ</span><h2>แบบทดสอบท้ายหน่วยที่ 7<span class="en">12 ข้อ · ตอบแล้วเห็นเฉลยทันที · เกณฑ์ผ่าน 70%</span></h2></div>
      <div id="quiz-u7"></div>
      <div class="next-unit">
        <div><p class="eyebrow">หน่วยถัดไป</p><h3>หน่วยที่ 8 อัลกอริทึมการค้นหาข้อมูล</h3><p class="small muted">สัปดาห์ที่ 8 · Sequential, Binary Search และตารางแฮช</p></div>
        <a class="btn btn-primary" href="#unit-8">เริ่มเรียนหน่วยที่ 8</a>
      </div>
    </section>
  </div>
  <footer class="wrap foot">
    <a href="#unit-6">← หน่วยที่ 6</a>
    <span>หน่วยที่ 7 · 31900-0005 โครงสร้างข้อมูลและอัลกอริทึม</span>
    <a href="#home">กลับหน้าภาพรวมรายวิชา</a>
  </footer>`;

  const root = DSA.mount('unit-7', HTML);
  if (!root) return;
  const $ = (s, r = root) => r.querySelector(s);
  const stageOf = (host) => host.querySelector('[data-stage]');

  /* ---------- ข้อมูล ---------- */
  const VMAX = 40;
  function makeData(kind, n) {
    const vals = DSA.shuffle(Array.from({ length: VMAX - 2 }, (_, i) => i + 3)).slice(0, n);
    if (kind === 'near') {
      vals.sort((a, b) => a - b);
      for (let k = 0; k < Math.max(1, Math.floor(n / 5)); k++) { const i = DSA.rand(0, n - 2); [vals[i], vals[i + 1]] = [vals[i + 1], vals[i]]; }
    } else if (kind === 'rev') vals.sort((a, b) => b - a);
    return vals;
  }

  /* ---------- ตัวสร้างเฟรมของแต่ละอัลกอริทึม ----------
     ทำงานกับอาร์เรย์ของ id (0..n-1) ค่าจริงอยู่ใน V[id]
     เฟรม: { order, cls, line, cmp, mv, caption, ask } */
  function recorder(V) {
    const a = V.map((_, i) => i);
    const f = [];
    const st = { cmp: 0, mv: 0, sorted: new Set() };
    const snap = (o) => {
      const cls = {};
      st.sorted.forEach((id) => { cls[id] = 'is-ok'; });
      Object.assign(cls, o.hl || {});
      f.push({ order: a.slice(), cls, cmp: st.cmp, mv: st.mv, line: o.line || 0, caption: o.caption, ask: o.ask || null, end: o.end });
    };
    return { a, f, st, snap, v: (id) => V[id] };
  }
  const markRange = (a, lo, hi, cls, into = {}) => { for (let k = lo; k <= hi; k++) into[a[k]] = cls; return into; };

  function genBubble(V, asks = true) {
    const { a, f, st, snap, v } = recorder(V);
    const n = a.length;
    snap({ line: 2, caption: 'Bubble Sort: เปรียบเทียบคู่ที่ติดกัน ถ้าตัวซ้ายมากกว่าให้สลับ ทุกรอบค่ามากที่สุดของส่วนที่เหลือจะลอยไปท้าย' });
    let asked = 0, early = false;
    for (let i = 0; i < n - 1; i++) {
      let swapped = false;
      for (let j = 0; j < n - 1 - i; j++) {
        st.cmp++;
        const x = a[j], y = a[j + 1];
        const need = v(x) > v(y);
        const ask = asks && asked < 2 && i === 0 && (j === 1 || j === 3) ? (asked++, { q: `${v(x)} กับ ${v(y)} ต้องสลับหรือไม่`, options: ['สลับ', 'ไม่สลับ'], answer: need ? 0 : 1, explain: need ? `${v(x)} > ${v(y)} ผิดลำดับ` : `${v(x)} ≤ ${v(y)} ถูกลำดับแล้ว` }) : null;
        snap({ line: 6, hl: { [x]: 'is-cmp', [y]: 'is-cmp' }, ask, caption: `รอบ ${i + 1}: เทียบ a[${j}] = ${v(x)} กับ a[${j + 1}] = ${v(y)} → ${need ? 'ซ้ายมากกว่า ต้องสลับ' : 'ไม่ต้องสลับ'}` });
        if (need) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]]; st.mv++; swapped = true;
          snap({ line: 7, hl: { [x]: 'is-swap', [y]: 'is-swap' }, caption: `สลับ ${v(x)} กับ ${v(y)}` });
        }
      }
      st.sorted.add(a[n - 1 - i]);
      if (!swapped) { a.forEach((id) => st.sorted.add(id)); snap({ line: 10, caption: `รอบ ${i + 1} ไม่มีการสลับเลย แสดงว่าเรียงแล้ว → <b>หยุดก่อน</b> (early exit) ประหยัดไป ${n - 2 - i} รอบ` }); early = true; break; }
      snap({ line: 9, caption: `จบรอบ ${i + 1}: ${v(a[n - 1 - i])} ลอยไปอยู่ตำแหน่งที่ถูกต้องแล้ว` });
    }
    if (!early) st.sorted.add(a[0]);
    snap({ line: 0, end: true, caption: `เรียงเสร็จ เปรียบเทียบ <b>${st.cmp}</b> ครั้ง สลับ <b>${st.mv}</b> ครั้ง (สูงสุด n(n − 1)/2 = ${n * (n - 1) / 2})` });
    return f;
  }

  function genSelection(V, asks = true) {
    const { a, f, st, snap, v } = recorder(V);
    const n = a.length;
    snap({ line: 2, caption: 'Selection Sort: รอบที่ i หาค่าน้อยที่สุดในส่วนที่ยังไม่เรียง แล้วสลับมาไว้ที่ตำแหน่ง i' });
    let asked = 0;
    for (let i = 0; i < n - 1; i++) {
      let m = i;
      snap({ line: 4, hl: { [a[i]]: 'is-min' }, caption: `รอบ ${i + 1}: สมมติให้ a[${i}] = ${v(a[i])} น้อยที่สุดก่อน (m = ${i})` });
      for (let j = i + 1; j < n; j++) {
        st.cmp++;
        const less = v(a[j]) < v(a[m]);
        const old = m;
        if (less) m = j;
        snap({ line: less ? 7 : 6, hl: { [a[old]]: less ? '' : 'is-min', [a[j]]: less ? 'is-min' : 'is-cmp' }, caption: `เทียบ a[${j}] = ${v(a[j])} กับค่าน้อยสุดตอนนี้ ${v(a[old])} → ${less ? `น้อยกว่า จำ m = ${j}` : 'ไม่น้อยกว่า'}` });
      }
      let ask = null;
      if (asks && asked < 2 && (i === 0 || i === 2)) {
        const rest = a.slice(i).map(v);
        const mn = v(a[m]);
        const opts = DSA.shuffle([...new Set([mn, rest[0], ...DSA.shuffle(rest)])].slice(0, 3)).map(String);
        if (opts.length >= 2) { ask = { q: `รอบ ${i + 1}: ค่าใดจะถูกสลับมาไว้ที่ตำแหน่ง ${i}`, options: opts, answer: opts.indexOf(String(mn)), explain: `${mn} เป็นค่าน้อยที่สุดในส่วนที่ยังไม่เรียง` }; asked++; }
      }
      const x = a[i], y = a[m];
      if (m !== i) { [a[i], a[m]] = [a[m], a[i]]; st.mv++; }
      st.sorted.add(a[i]);
      snap({ line: 8, hl: m !== i ? { [x]: 'is-swap', [y]: 'is-swap' } : {}, ask, caption: m !== i ? `สลับ a[${i}] = ${v(x)} กับ a[${m}] = ${v(y)} → ${v(y)} อยู่ตำแหน่งถาวร` : `a[${i}] = ${v(x)} น้อยสุดอยู่แล้ว ไม่ต้องสลับ` });
    }
    st.sorted.add(a[n - 1]);
    snap({ line: 0, end: true, caption: `เรียงเสร็จ เปรียบเทียบ <b>${st.cmp}</b> ครั้ง (= n(n − 1)/2 เสมอ) แต่สลับเพียง <b>${st.mv}</b> ครั้ง` });
    return f;
  }

  function genInsertion(V, asks = true) {
    const { a, f, st, snap, v } = recorder(V);
    const n = a.length;
    const pre = (i) => markRange(a, 0, i, 'is-left');
    snap({ line: 1, hl: pre(0), caption: 'Insertion Sort: ส่วนซ้ายเรียงแล้วเสมอ (เริ่มจาก 1 ตัว) หยิบตัวถัดไปมาแทรกในส่วนนี้' });
    let asked = 0;
    for (let i = 1; i < n; i++) {
      const key = a[i];
      const kv = v(key);
      let ask = null;
      if (asks && asked < 2 && (i === 2 || i === 4) && i < n) {
        const p = a.slice(0, i).filter((id) => v(id) <= kv).length;
        const opts = DSA.shuffle([...new Set([p, Math.max(0, p - 1), Math.min(i, p + 1), i])].slice(0, 3)).map(String);
        if (opts.length >= 2) { ask = { q: `key = ${kv} จะถูกแทรกที่ดัชนีใด`, options: opts, answer: opts.indexOf(String(p)), explain: `มี ${p} ค่าในส่วนที่เรียงแล้วที่ ≤ ${kv} จึงแทรกที่ดัชนี ${p}` }; asked++; }
      }
      snap({ line: 3, hl: { ...pre(i - 1), [key]: 'is-key' }, caption: `หยิบ key = a[${i}] = <b>${kv}</b> ขึ้นมา` });
      let j = i - 1;
      let first = true;
      while (j >= 0) {
        st.cmp++;
        const big = v(a[j]) > kv;
        snap({ line: 5, hl: { ...pre(i), [a[j]]: 'is-cmp', [key]: 'is-key' }, ask: first ? ask : null, caption: `เทียบ a[${j}] = ${v(a[j])} กับ key ${kv} → ${big ? 'มากกว่า ต้องเลื่อนไปขวา' : 'ไม่มากกว่า หยุด'}` });
        first = false;
        if (!big) break;
        [a[j], a[j + 1]] = [a[j + 1], a[j]]; st.mv++;
        snap({ line: 6, hl: { ...pre(i), [a[j + 1]]: 'is-swap', [key]: 'is-key' }, caption: `เลื่อน ${v(a[j + 1])} ไปที่ a[${j + 1}]` });
        j--;
      }
      if (first) snap({ line: 5, hl: { ...pre(i), [key]: 'is-key' }, ask, caption: 'j < 0 แล้ว' });
      snap({ line: 8, hl: { ...pre(i), [key]: 'is-swap' }, caption: `วาง key ${kv} ที่ a[${j + 1}] ส่วนซ้าย ${i + 1} ตัวเรียงแล้ว` });
    }
    a.forEach((id) => st.sorted.add(id));
    snap({ line: 0, end: true, caption: `เรียงเสร็จ เปรียบเทียบ <b>${st.cmp}</b> ครั้ง เลื่อน <b>${st.mv}</b> ครั้ง (ข้อมูลยิ่งเกือบเรียง ยิ่งเลื่อนน้อย)` });
    return f;
  }

  function genMerge(V, asks = true) {
    const { a, f, st, snap, v } = recorder(V);
    const n = a.length;
    let asked = 0;
    const dimOut = (lo, hi) => { const c = {}; a.forEach((id, k) => { if (k < lo || k >= hi) c[id] = 'is-dim'; }); return c; };
    snap({ line: 1, caption: `Merge Sort: แบ่งครึ่งไปเรื่อย ๆ จนเหลือ 1 ตัว แล้วรวมกลับทีละคู่ (แบ่งได้ ${Math.ceil(Math.log2(n))} ชั้น)` });
    const ms = (lo, hi, depth) => {
      if (hi - lo <= 1) return;
      const mid = (lo + hi) >> 1;
      snap({ line: 3, hl: markRange(a, mid, hi - 1, 'is-right', markRange(a, lo, mid - 1, 'is-left', dimOut(lo, hi))), caption: `${'· '.repeat(depth)}แบ่ง [${a.slice(lo, hi).map(v).join(', ')}] เป็นซ้าย ${mid - lo} ตัว และขวา ${hi - mid} ตัว` });
      ms(lo, mid, depth + 1);
      ms(mid, hi, depth + 1);
      const L = a.slice(lo, mid), R = a.slice(mid, hi);
      const out = [];
      let i = 0, j = 0;
      const paint = (extra = {}) => {
        const c = dimOut(lo, hi);
        out.forEach((id) => { c[id] = 'is-min'; });
        L.slice(i).forEach((id) => { c[id] = 'is-left'; });
        R.slice(j).forEach((id) => { c[id] = 'is-right'; });
        return Object.assign(c, extra);
      };
      snap({ line: 9, hl: paint(), caption: `รวม [${L.map(v).join(', ')}] กับ [${R.map(v).join(', ')}] (ทั้งสองเรียงแล้ว)` });
      while (i < L.length && j < R.length) {
        st.cmp++;
        const x = L[i], y = R[j];
        const takeL = v(x) <= v(y);
        let ask = null;
        if (asks && asked < 2 && L.length + R.length >= 4 && out.length === 1) {
          ask = { q: `เทียบหัวของสองฝั่ง ${v(x)} กับ ${v(y)} ตัวใดลงผลลัพธ์ก่อน`, options: [String(v(x)), String(v(y))], answer: takeL ? 0 : 1, explain: `ตัวที่น้อยกว่า (${Math.min(v(x), v(y))}) ลงก่อน${v(x) === v(y) ? ' เท่ากันให้ฝั่งซ้ายก่อนเพื่อความเสถียร' : ''}` };
          if (v(x) === v(y)) ask = null; else asked++;
        }
        out.push(takeL ? L[i++] : R[j++]);
        a.splice(lo, hi - lo, ...out, ...L.slice(i), ...R.slice(j));
        st.mv++;
        snap({ line: takeL ? 11 : 12, hl: paint({ [out[out.length - 1]]: 'is-swap', [takeL ? y : x]: 'is-cmp' }), ask, caption: `เทียบ ${v(x)} กับ ${v(y)} → ${v(out[out.length - 1])} น้อยกว่า${takeL && v(x) === v(y) ? 'หรือเท่ากัน' : ''} ลงผลลัพธ์` });
      }
      const rest = [...L.slice(i), ...R.slice(j)];
      if (rest.length) {
        out.push(...rest); i = L.length; j = R.length; st.mv += rest.length;
        snap({ line: 13, hl: paint(), caption: `ฝั่งหนึ่งหมดแล้ว → นำที่เหลือ [${rest.map(v).join(', ')}] ต่อท้ายได้เลย ไม่ต้องเทียบ` });
      }
      if (lo === 0 && hi === n) a.forEach((id) => st.sorted.add(id));
    };
    ms(0, n, 0);
    snap({ line: 0, end: true, caption: `เรียงเสร็จ เปรียบเทียบ <b>${st.cmp}</b> ครั้ง เขียนลงอาร์เรย์ <b>${st.mv}</b> ครั้ง (ประมาณ n log₂ n = ${Math.round(n * Math.log2(n))})` });
    return f;
  }

  function genQuick(V, asks = true) {
    const { a, f, st, snap, v } = recorder(V);
    const n = a.length;
    let asked = 0, depthMax = 0;
    const base = (lo, hi) => { const c = {}; a.forEach((id, k) => { if ((k < lo || k > hi) && !st.sorted.has(id)) c[id] = 'is-dim'; }); return c; };
    snap({ line: 1, caption: 'Quick Sort: เลือก pivot (ตัวสุดท้ายของช่วง) แบ่งส่วนให้ค่าที่น้อยกว่าอยู่ซ้าย แล้วเรียงสองฝั่งซ้ำ' });
    const qs = (lo, hi, depth) => {
      depthMax = Math.max(depthMax, depth);
      if (lo > hi) return;
      if (lo === hi) { st.sorted.add(a[lo]); snap({ line: 2, caption: `ช่วง [${lo}..${hi}] มีตัวเดียว (${v(a[lo])}) อยู่ตำแหน่งถาวรแล้ว` }); return; }
      const pv = a[hi];
      let ask = null;
      if (asks && asked < 2) {
        const p = lo + a.slice(lo, hi).filter((id) => v(id) < v(pv)).length;
        const opts = DSA.shuffle([...new Set([p, Math.max(lo, p - 1), Math.min(hi, p + 1), hi])].slice(0, 3)).map(String);
        if (opts.length >= 2) { ask = { q: `pivot = ${v(pv)} หลังแบ่งส่วนจะไปอยู่ที่ดัชนีใด`, options: opts, answer: opts.indexOf(String(p)), explain: `ในช่วงนี้มี ${p - lo} ค่าที่น้อยกว่า ${v(pv)} จึงไปอยู่ที่ ${lo} + ${p - lo} = ${p}` }; asked++; }
      }
      snap({ line: 8, hl: { ...base(lo, hi), [pv]: 'is-pivot' }, ask, caption: `แบ่งส่วนช่วง [${lo}..${hi}]: pivot = a[${hi}] = <b>${v(pv)}</b>` });
      let i = lo;
      for (let j = lo; j < hi; j++) {
        st.cmp++;
        const x = a[j];
        const less = v(x) < v(pv);
        if (less) { if (i !== j) { [a[i], a[j]] = [a[j], a[i]]; st.mv++; } i++; }
        const c = { ...base(lo, hi), [pv]: 'is-pivot' };
        markRange(a, lo, i - 1, 'is-left', c); markRange(a, i, j, 'is-right', c);
        c[x] = less ? 'is-swap' : 'is-cmp';
        snap({ line: less ? 12 : 11, hl: c, caption: `${v(x)} ${less ? `&lt; ${v(pv)} → ย้ายไปฝั่งซ้าย (i = ${i})` : `≥ ${v(pv)} → อยู่ฝั่งขวา`}` });
      }
      [a[i], a[hi]] = [a[hi], a[i]]; st.mv++;
      st.sorted.add(pv);
      const c = { ...base(lo, hi) };
      markRange(a, lo, i - 1, 'is-left', c); markRange(a, i + 1, hi, 'is-right', c);
      c[pv] = 'is-ok';
      snap({ line: 14, hl: c, caption: `สลับ pivot ไปที่ a[${i}] → ${v(pv)} อยู่ตำแหน่งถาวร ซ้าย ${i - lo} ตัว ขวา ${hi - i} ตัว` });
      qs(lo, i - 1, depth + 1);
      qs(i + 1, hi, depth + 1);
    };
    qs(0, n - 1, 1);
    snap({ line: 0, end: true, caption: `เรียงเสร็จ เปรียบเทียบ <b>${st.cmp}</b> ครั้ง สลับ <b>${st.mv}</b> ครั้ง ความลึกการเรียกซ้ำ ${depthMax} ชั้น${depthMax >= n - 1 ? ' (แบ่งไม่สมดุล = กรณีแย่สุด!)' : ''}` });
    return f;
  }

  const CODES = {
    bubble: py('def bubble_sort(a):\n    n = len(a)\n    for i in range(n - 1):\n        swapped = False\n        for j in range(n - 1 - i):\n            if a[j] > a[j + 1]:\n                a[j], a[j + 1] = a[j + 1], a[j]\n                swapped = True\n        if not swapped:\n            break'),
    selection: py('def selection_sort(a):\n    n = len(a)\n    for i in range(n - 1):\n        m = i\n        for j in range(i + 1, n):\n            if a[j] < a[m]:\n                m = j\n        a[i], a[m] = a[m], a[i]'),
    insertion: py('def insertion_sort(a):\n    for i in range(1, len(a)):\n        key = a[i]\n        j = i - 1\n        while j >= 0 and a[j] > key:\n            a[j + 1] = a[j]\n            j -= 1\n        a[j + 1] = key'),
    merge: py('def merge_sort(a):\n    if len(a) <= 1: return a\n    mid = len(a) // 2\n    left = merge_sort(a[:mid])\n    right = merge_sort(a[mid:])\n    return merge(left, right)\n\ndef merge(L, R):\n    out, i, j = [], 0, 0\n    while i < len(L) and j < len(R):\n        if L[i] <= R[j]: out.append(L[i]); i += 1\n        else: out.append(R[j]); j += 1\n    return out + L[i:] + R[j:]'),
    quick: py('def quick_sort(a, lo, hi):\n    if lo >= hi: return\n    p = partition(a, lo, hi)\n    quick_sort(a, lo, p - 1)\n    quick_sort(a, p + 1, hi)\n\ndef partition(a, lo, hi):\n    pivot = a[hi]\n    i = lo\n    for j in range(lo, hi):\n        if a[j] < pivot:\n            a[i], a[j] = a[j], a[i]\n            i += 1\n    a[i], a[hi] = a[hi], a[i]\n    return i'),
  };
  const GENS = { bubble: genBubble, selection: genSelection, insertion: genInsertion, merge: genMerge, quick: genQuick };
  const NAMES = { bubble: 'Bubble', selection: 'Selection', insertion: 'Insertion', merge: 'Merge', quick: 'Quick' };

  /* ---------- แอนิเมชันการจัดเรียง (ใช้ซ้ำทุกหัวข้อ) ---------- */
  function sortBench(hostId, prefix, algo) {
    const host = $('#' + hostId); if (!host) return;
    const selD = $(`#${prefix}-data`, host), selN = $(`#${prefix}-n`, host);
    const barsBox = el('div');
    const vars = varPanel([['cmp', 'เปรียบเทียบ'], ['mv', algo === 'merge' ? 'เขียน/ย้าย' : algo === 'insertion' ? 'เลื่อน' : 'สลับ']]);
    const code = codeView(CODES[algo], 'โค้ด Python');
    stageOf(host).append(el('div', { class: 'split' }, el('div', { class: 'stack-v' }, barsBox, vars.el), code.el));
    let V = makeData(selD.value, +selN.value), bars;
    const build = () => {
      bars = barsView(V.map((v, id) => ({ id, v })), { max: VMAX, height: 210 });
      barsBox.replaceChildren(bars.el);
      return GENS[algo](V, true);
    };
    const render = (fr) => {
      bars.set(fr.order, fr.cls);
      vars.set({ cmp: fr.cmp, mv: fr.mv }, ['cmp']);
      code.set(fr.line);
    };
    const st = new Stepper(host, { build, render, interval: 750 });
    const regen = () => { V = makeData(selD.value, +selN.value); st.rebuild(); };
    [selD, selN].forEach((c) => c.addEventListener('change', regen));
    $(`#${prefix}-new`, host).addEventListener('click', regen);
  }

  /* ---------------------------------------------------------
     7.1 ความเสถียร
     --------------------------------------------------------- */
  function demoStable() {
    const host = $('#demo-stable'); if (!host) return;
    const body = $('[data-body]', host);
    const S = [['ต้น', 80], ['ฝน', 75], ['บีม', 80], ['ปอ', 75], ['เก่ง', 90]].map(([name, sc], k) => ({ name, sc, k }));
    const ins = S.slice();
    for (let i = 1; i < ins.length; i++) { const key = ins[i]; let j = i - 1; while (j >= 0 && ins[j].sc > key.sc) { ins[j + 1] = ins[j]; j--; } ins[j + 1] = key; }
    const sel = S.slice();
    for (let i = 0; i < sel.length - 1; i++) { let m = i; for (let j = i + 1; j < sel.length; j++) if (sel[j].sc < sel[m].sc) m = j; [sel[i], sel[m]] = [sel[m], sel[i]]; }
    const card = (s) => el('div', { class: 'scard c' + s.k }, el('b', {}, s.name), el('span', {}, s.sc), el('small', {}, 'ลำดับเดิม ' + (s.k + 1)));
    const col = (title, arr, note, ok) => el('div', { class: 'stable-col' }, el('div', { class: 'memhead' }, el('span', {}, title), el('span', { class: 'pill ' + (ok ? 'ok' : 'bad') }, ok ? 'เสถียร' : 'ไม่เสถียร')), el('div', { class: 'scards' }, arr.map(card)), el('p', { class: 'small muted' }, note));
    body.append(
      col('ข้อมูลเดิม (เรียงตามเวลาส่งงาน)', S, 'ต้นส่งก่อนบีม และฝนส่งก่อนปอ', true),
      col('Insertion Sort ตามคะแนน', ins, 'คะแนน 75: ฝน → ปอ · คะแนน 80: ต้น → บีม ลำดับเดิมยังอยู่', true),
      col('Selection Sort ตามคะแนน', sel, 'คะแนน 80: บีมขึ้นมาก่อนต้น เพราะการสลับระยะไกลข้ามลำดับเดิม', false));
  }

  /* ---------------------------------------------------------
     7.6 สนามแข่ง
     --------------------------------------------------------- */
  function demoRace() {
    const host = $('#demo-srace'); if (!host) return;
    const selD = $('#srace-data', host), selN = $('#srace-n', host);
    const ALG = ['bubble', 'selection', 'insertion', 'merge', 'quick'];
    const lanes = el('div', { class: 'srace' });
    stageOf(host).append(lanes);
    let V = makeData(selD.value, +selN.value);
    let L;
    const build = () => {
      L = ALG.map((k) => {
        const fr = GENS[k](V, false);
        const total = fr[fr.length - 1].cmp + fr[fr.length - 1].mv;
        const bars = barsView(V.map((v, id) => ({ id, v })), { max: VMAX, height: 110 });
        const stat = el('div', { class: 'srace-stat' });
        const lane = el('div', { class: 'srace-lane' }, el('div', { class: 'srace-h' }, el('b', {}, NAMES[k]), stat), bars.el);
        return { k, fr, total, bars, stat, lane };
      });
      lanes.replaceChildren(...L.map((x) => x.lane));
      const T = Math.max(...L.map((x) => x.total));
      const step = Math.max(1, Math.ceil(T / 160));
      const rank = L.slice().sort((p, q) => p.total - q.total);
      const f = [];
      for (let t = 0; ; t += step) {
        const tt = Math.min(t, T);
        const states = L.map((x) => {
          let k = 0;
          while (k + 1 < x.fr.length && x.fr[k + 1].cmp + x.fr[k + 1].mv <= tt) k++;
          if (tt >= x.total) k = x.fr.length - 1;
          return k;
        });
        const done = L.filter((x) => tt >= x.total).map((x) => NAMES[x.k]);
        f.push({ t: tt, states, caption: `จังหวะที่ ${tt}${done.length ? ` · เสร็จแล้ว: ${done.join(', ')}` : ''}` });
        if (tt >= T) break;
      }
      const tie = rank[0].total === rank[1].total;
      const opts = ALG.map((k) => NAMES[k]);
      if (!tie && f.length > 1) f[1].ask = { q: `ทายก่อน: กับข้อมูลชุดนี้ (${selD.selectedOptions[0].text}) อัลกอริทึมใดจะเข้าเส้นชัยก่อน`, options: opts, answer: ALG.indexOf(rank[0].k), explain: `${NAMES[rank[0].k]} ใช้ ${rank[0].total} จังหวะ น้อยที่สุด` };
      const last = f[f.length - 1];
      last.end = true;
      last.caption = 'ผลการแข่ง: ' + rank.map((x, i) => `${['🥇', '🥈', '🥉', '4.', '5.'][i]} ${NAMES[x.k]} ${x.total} จังหวะ`).join(' · ');
      return f;
    };
    const render = (fr) => {
      L.forEach((x, i) => {
        const s = x.fr[fr.states[i]];
        x.bars.set(s.order, s.cls);
        const fin = fr.t >= x.total;
        x.lane.classList.toggle('is-fin', fin);
        x.stat.textContent = `เทียบ ${s.cmp} · ย้าย ${s.mv}${fin ? ' ✓' : ''}`;
      });
    };
    const st = new Stepper(host, { build, render, interval: 90 });
    const regen = () => { V = makeData(selD.value, +selN.value); st.rebuild(); };
    [selD, selN].forEach((c) => c.addEventListener('change', regen));
    $('#srace-new', host).addEventListener('click', regen);
  }

  /* ---------------------------------------------------------
     เกม 7.6 สลับให้น้อยที่สุด
     --------------------------------------------------------- */
  function gameSwap() {
    const host = $('#game-swap'); if (!host) return;
    const box = $('[data-game]', host);
    const ROUNDS = 3, N = 7;
    const sc = el('span', { class: 'pill' });
    const sw = el('span', { class: 'pill hl' });
    const row = el('div', { class: 'swap-row' });
    const msg = el('div', { class: 'gamemsg' });
    const btnHint = el('button', { class: 'btn btn-sm', type: 'button' }, 'คำใบ้');
    const btnNext = el('button', { class: 'btn btn-sm btn-primary', type: 'button' }, 'รอบใหม่');
    box.append(el('div', { class: 'gamebar' }, el('div', { class: 'scoreline' }, sc, sw), el('div', { class: 'scoreline' }, btnHint, btnNext)), row, msg);
    let round = 0, wins = 0, A, picked, swaps, minSw, done;
    const cycles = (arr) => {
      const target = arr.slice().sort((p, q) => p - q);
      const pos = new Map(target.map((v, i) => [v, i]));
      const seen = Array(arr.length).fill(false);
      let c = 0;
      for (let i = 0; i < arr.length; i++) { if (seen[i]) continue; c++; let j = i; while (!seen[j]) { seen[j] = true; j = pos.get(arr[j]); } }
      return c;
    };
    const sortedNow = () => A.every((v, i) => i === 0 || A[i - 1] <= v);
    function newRound() {
      round++;
      do { A = DSA.shuffle(Array.from({ length: 50 }, (_, i) => i + 1)).slice(0, N); } while (sortedNow() || N - cycles(A) < 3);
      minSw = N - cycles(A);
      picked = null; swaps = 0; done = false;
      msg.className = 'gamemsg';
      msg.innerHTML = `รอบ ${round}/${ROUNDS}: คลิกการ์ด 2 ใบเพื่อสลับกัน เรียงจากน้อยไปมาก · ทำได้ดีที่สุด <b>${minSw}</b> ครั้ง`;
      btnNext.textContent = 'เริ่มรอบใหม่';
      draw();
    }
    function draw(hint) {
      const tgt = A.slice().sort((p, q) => p - q);
      row.replaceChildren(...A.map((v, i) => {
        const b = el('button', { type: 'button', class: 'swap-card' + (picked === i ? ' is-pick' : '') + (v === tgt[i] ? ' is-place' : '') + (hint && hint.includes(i) ? ' is-hint' : '') }, el('b', {}, v), el('small', {}, `[${i}]`));
        b.addEventListener('click', () => onPick(i));
        return b;
      }));
      sc.textContent = `รอบ ${Math.max(1, round)}/${ROUNDS} · ทำได้ดีที่สุด ${wins} รอบ`;
      sw.textContent = `สลับไปแล้ว ${swaps} ครั้ง`;
    }
    function onPick(i) {
      if (done) return;
      if (picked == null) { picked = i; draw(); return; }
      if (picked === i) { picked = null; draw(); return; }
      [A[picked], A[i]] = [A[i], A[picked]];
      swaps++; picked = null;
      draw();
      if (sortedNow()) {
        done = true;
        const best = swaps === minSw;
        if (best) wins++;
        msg.className = 'gamemsg ' + (best ? 'ok' : 'bad');
        msg.innerHTML = best ? `<b>สุดยอด!</b> ใช้ ${swaps} ครั้ง เท่ากับจำนวนที่น้อยที่สุด ซึ่งเป็นสิ่งที่ Selection Sort ทำได้เสมอ` : `เรียงสำเร็จด้วย ${swaps} ครั้ง แต่ทำได้ดีที่สุด ${minSw} ครั้ง ลองให้ทุกการสลับวางการ์ดอย่างน้อย 1 ใบลงตำแหน่งที่ถูกต้อง`;
        draw();
        if (round >= ROUNDS) {
          DSA.progress.star('u7', 'game-swap', wins, ROUNDS);
          msg.innerHTML += `<br><b>จบเกม:</b> ทำได้ดีที่สุด ${wins}/${ROUNDS} รอบ ได้ ★ ${wins}`;
          btnNext.textContent = 'เล่นใหม่';
          if (wins === ROUNDS) DSA.celebrate(box);
        } else btnNext.textContent = 'รอบถัดไป →';
      }
    }
    btnHint.addEventListener('click', () => {
      if (done) return;
      const tgt = A.slice().sort((p, q) => p - q);
      const i = A.findIndex((v, k) => v !== tgt[k]);
      if (i < 0) return;
      const m = A.indexOf(tgt[i]);
      draw([i, m]);
      msg.className = 'gamemsg';
      msg.innerHTML = `คิดแบบ Selection Sort: ตำแหน่ง [${i}] ควรเป็นค่าน้อยที่สุดที่เหลือคือ ${tgt[i]} ลองสลับการ์ดที่กระพริบ`;
    });
    btnNext.addEventListener('click', () => {
      if (round >= ROUNDS && done) { round = 0; wins = 0; }
      newRound();
    });
    newRound();
  }

  /* ---------------------------------------------------------
     แบบทดสอบท้ายหน่วยที่ 7
     --------------------------------------------------------- */
  const QUIZ = [
    { q: 'การจัดเรียงแบบ<b>เสถียร (stable)</b> หมายถึงข้อใด', options: ['ใช้เวลาเท่ากันทุกกรณี', 'ข้อมูลที่มีค่าเท่ากันยังคงลำดับเดิม', 'ไม่ใช้หน่วยความจำเพิ่ม', 'ไม่มีวันผิดพลาด'], answer: 1,
      explain: 'เช่น คะแนนเท่ากัน คนที่อยู่ก่อนในข้อมูลเดิมยังอยู่ก่อน' },
    { q: 'อัลกอริทึมใดโดยทั่วไป<b>ไม่ใช่</b> in-place', options: ['Bubble Sort', 'Insertion Sort', 'Merge Sort', 'Selection Sort'], answer: 2,
      explain: 'Merge Sort ต้องใช้อาร์เรย์ช่วยขนาด O(n) ตอนรวม' },
    { q: 'Bubble Sort รอบแรกกับ [5, 1, 4, 2, 8] ได้ผลลัพธ์ใด', options: ['[1, 4, 2, 5, 8]', '[1, 2, 4, 5, 8]', '[1, 5, 4, 2, 8]', '[5, 1, 4, 2, 8]'], answer: 0,
      explain: '5 ลอยไปจนเจอ 8: สลับกับ 1, 4, 2 ได้ [1, 4, 2, 5, 8]' },
    { q: 'Selection Sort กับ [29, 10, 14, 37, 13] หลังผ่านไป 2 รอบได้ผลลัพธ์ใด', options: ['[10, 13, 14, 37, 29]', '[10, 14, 13, 29, 37]', '[10, 29, 14, 37, 13]', '[10, 13, 29, 37, 14]'], answer: 0,
      explain: 'รอบ 1 สลับ 10 มาหน้า · รอบ 2 สลับ 13 มาที่ดัชนี 1 แทน 29' },
    { q: 'Bubble Sort แบบไม่มี early exit กับข้อมูล 6 ตัว เปรียบเทียบทั้งหมดกี่ครั้ง', options: ['6', '15', '30', '36'], answer: 1,
      explain: 'n(n − 1)/2 = 6 × 5 / 2 = 15' },
    { q: 'Insertion Sort กับข้อมูลที่<b>เรียงแล้ว</b> มีความซับซ้อนเท่าใด', options: ['O(1)', 'O(n)', 'O(n log n)', 'O(n²)'], answer: 1,
      explain: 'แต่ละ key เทียบครั้งเดียวก็หยุด รวม n − 1 ครั้ง' },
    { q: 'ข้อมูลเกือบเรียงแล้ว 50 ตัว ควรใช้อัลกอริทึมใดในกลุ่มนี้', options: ['Selection Sort', 'Insertion Sort', 'Quick Sort (pivot ตัวสุดท้าย)', 'Bubble Sort ที่ไม่มี early exit'], answer: 1,
      explain: 'Insertion Sort แทบไม่ต้องเลื่อนเลย ส่วน Quick Sort กับข้อมูลเรียงแล้วกลับเป็นกรณีแย่สุด' },
    { q: 'รวม [2, 5, 8] กับ [1, 6, 9] ด้วย merge ต้องเปรียบเทียบกี่ครั้ง', options: ['3', '5', '6', '9'], answer: 1,
      explain: '1<2, 2<6, 5<6, 6<8, 8<9 รวม 5 ครั้ง แล้ว 9 ต่อท้ายได้เลย' },
    { q: 'Merge Sort มีความซับซ้อนกรณีแย่สุดเท่าใด', options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], answer: 1,
      explain: 'แบ่ง log n ชั้น แต่ละชั้นรวม n ตัว ไม่ขึ้นกับลักษณะข้อมูล' },
    { q: 'partition แบบ Lomuto กับ [7, 2, 9, 4, 5] (pivot = 5) pivot จะไปอยู่ดัชนีใด', options: ['0', '1', '2', '4'], answer: 2,
      explain: 'มี 2 ค่าที่น้อยกว่า 5 (2 และ 4) pivot จึงไปอยู่ดัชนี 2 ได้ [2, 4, 5, 7, 9]' },
    { q: 'Quick Sort ช้าเป็น O(n²) เมื่อใด', options: ['ข้อมูลสุ่ม', 'pivot แบ่งข้อมูลได้ครึ่งต่อครึ่งทุกครั้ง', 'pivot เป็นค่าน้อยสุดหรือมากสุดทุกครั้ง เช่น ข้อมูลเรียงแล้วและเลือกตัวสุดท้าย', 'ข้อมูลมีน้อยกว่า 10 ตัว'], answer: 2,
      explain: 'แต่ละครั้งแบ่งได้ 0 กับ n − 1 ตัว ต้องแบ่ง n ชั้น' },
    { q: 'ทำไมงานจริงในภาษา Python ควรใช้ <code>sorted()</code>', options: ['เพราะเป็น O(n) ทุกกรณี', 'เพราะใช้ Timsort ที่ stable, O(n log n) และเขียนด้วยภาษา C จึงเร็วมาก', 'เพราะใช้ Bubble Sort ที่ปรับแต่งแล้ว', 'เพราะไม่ต้องเปรียบเทียบข้อมูล'], answer: 1,
      explain: 'Timsort ผสม Merge กับ Insertion Sort และเร็วกับข้อมูลที่มีบางส่วนเรียงแล้ว' },
  ];

  demoStable();
  sortBench('demo-bubble', 'bub', 'bubble');
  sortBench('demo-select', 'sel', 'selection');
  sortBench('demo-insert', 'ins', 'insertion');
  sortBench('demo-merge', 'mer', 'merge');
  sortBench('demo-quick', 'qck', 'quick');
  demoRace();
  gameSwap();
  DSA.quiz('#quiz-u7', QUIZ);
  DSA.initLessonNav(root.querySelector('.lessonnav-in'));
})();
