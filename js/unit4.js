/* =========================================================
   หน่วยที่ 4 สแตกและคิว — เนื้อหา แอนิเมชัน เกม และแบบทดสอบ
   ========================================================= */
'use strict';

(() => {
  const { el, Stepper, codeView, varPanel, py } = DSA;

  const HTML = `
  <section class="wrap unit-hero">
    <p class="crumbs"><a href="#home">ภาพรวมรายวิชา</a> / หน่วยที่ 4</p>
    <p class="eyebrow">หน่วยที่ 4 · สัปดาห์ที่ 4</p>
    <h1>สแตกและคิว</h1>
    <p class="lead">สแตกและคิวคือลิสต์ที่<b>จำกัดทางเข้าออก</b> สแตกเข้าออกทางเดียว (ของที่ใส่ทีหลังออกก่อน) ส่วนคิวเข้าทางหนึ่งออกอีกทางหนึ่ง (มาก่อนได้ก่อน) ข้อจำกัดนี้ทำให้ทุกคำสั่งเป็น O(1) และนำไปแก้ปัญหาได้มากมาย ตั้งแต่ปุ่ม Undo การคำนวณนิพจน์ การเรียกฟังก์ชันซ้ำ ไปจนถึงคิวงานพิมพ์และคิวร้านค้า</p>
    <div class="unit-meta">
      <span>5 ชั่วโมง</span><span>ทฤษฎี 1 · ปฏิบัติ 4</span><span>6 หัวข้อ · 6 แอนิเมชัน · 1 เกม</span><span>ใบงาน 5 · แบบทดสอบ 12 ข้อ</span>
    </div>
    <div class="grid-2" style="margin-top: 12px;">
      <div class="panel">
        <h3>สมรรถนะประจำหน่วย</h3>
        <p class="muted">สร้างสแตกและคิวด้วยอาร์เรย์และลิงค์ลิสต์ และประยุกต์ใช้แก้ปัญหา เช่น ตรวจวงเล็บ คำนวณนิพจน์ และจำลองระบบคิวได้อย่างมีประสิทธิภาพ (สอดคล้องกับสมรรถนะรายวิชาข้อ 2 และ 3)</p>
      </div>
      <div class="panel">
        <h3>จุดประสงค์เชิงพฤติกรรม</h3>
        <ol class="numlist small">
          <li><span>อธิบายหลักการ LIFO และสร้างสแตกด้วยอาร์เรย์/ลิงค์ลิสต์ได้</span></li>
          <li><span>ใช้สแตกตรวจวงเล็บ แปลง Infix เป็น Postfix และคำนวณ Postfix ได้</span></li>
          <li><span>อธิบายการทำงานของการเรียกซ้ำผ่าน Call Stack ได้</span></li>
          <li><span>อธิบายหลักการ FIFO และสร้างคิววงกลมได้</span></li>
          <li><span>เลือกใช้คิวลำดับความสำคัญและคิวสองหัวได้เหมาะสม</span></li>
          <li><span>จำลองระบบคิวบริการและวิเคราะห์ผลได้</span></li>
        </ol>
      </div>
    </div>
  </section>

  <nav class="lessonnav" aria-label="หัวข้อในหน่วยที่ 4">
    <div class="wrap lessonnav-in">
      <a href="#u4-1"><b>4.1</b>สแตก</a>
      <a href="#u4-2"><b>4.2</b>ประยุกต์สแตก</a>
      <a href="#u4-3"><b>4.3</b>การเรียกซ้ำ</a>
      <a href="#u4-4"><b>4.4</b>คิวและคิววงกลม</a>
      <a href="#u4-5"><b>4.5</b>Priority Queue / Deque</a>
      <a href="#u4-6"><b>4.6</b>จำลองคิวบริการ</a>
      <a href="#u4-lab"><b>✎</b>ใบงาน</a>
      <a href="#u4-quiz"><b>?</b>แบบทดสอบ</a>
    </div>
  </nav>

  <div class="wrap">

    <section class="lesson" id="u4-1">
      <div class="lesson-h"><span class="lesson-no">4.1</span><h2>สแตก: เข้าทีหลัง ออกก่อน<span class="en">Stack ADT · LIFO (Last In, First Out)</span></h2></div>
      <div class="prose">
        <p><b>สแตก (Stack)</b> เหมือนจานที่วางซ้อนกัน วางจานใบใหม่ได้เฉพาะด้านบน และหยิบได้เฉพาะใบบนสุด จุดที่เข้าออกเรียกว่า <b>top</b> การดำเนินการหลักมี <code>push(x)</code> วางบนสุด <code>pop()</code> หยิบบนสุดออก และ <code>peek()</code> ดูบนสุดโดยไม่หยิบ</p>
        <p>สร้างด้วย<b>อาร์เรย์</b>: ใช้ตัวแปร top เก็บดัชนีบนสุด (สแตกว่าง top = −1) push ไม่ได้เมื่อเต็มเรียกว่า <b>Overflow</b> และ pop ไม่ได้เมื่อว่างเรียกว่า <b>Underflow</b> ส่วนการสร้างด้วย<b>ลิงค์ลิสต์</b>ให้ head เป็น top (push = insert_first, pop = ลบหน้าสุด) จะไม่มีวันเต็ม</p>
      </div>
      <figure class="bench" id="demo-stack">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 4.1</span><b>สแตกด้วยอาร์เรย์ขนาด 5 ช่อง: ติดตามค่า top</b></figcaption>
        <div class="bench-tools">
          <label for="stk-cmd">คำสั่ง</label>
          <input type="text" id="stk-cmd" value="push 5, push 8, push 3, pop, peek, push 9, push 1, push 7, push 4, pop" style="width: min(100%, 34em);">
          <button class="btn btn-sm btn-primary" type="button" id="stk-run">สั่งงาน</button>
          <button class="btn btn-sm" type="button" id="stk-rand">สุ่มคำสั่ง</button>
        </div>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 4.1</h4><ul>
        <li>LIFO: ใส่ทีหลัง ออกก่อน · push / pop / peek / isEmpty ทุกคำสั่งเป็น O(1)</li>
        <li>อาร์เรย์: top เริ่มที่ −1 · เต็มเมื่อ top = MAX − 1 (Overflow) · ว่างเมื่อ top = −1 (Underflow)</li>
        <li>ตัวอย่าง: Undo, ปุ่ม Back ของเบราว์เซอร์, การเรียกฟังก์ชัน</li>
      </ul></div>
    </section>

    <section class="lesson" id="u4-2">
      <div class="lesson-h"><span class="lesson-no">4.2</span><h2>การประยุกต์สแตก<span class="en">Bracket Matching · Infix → Postfix · Postfix Evaluation</span></h2></div>
      <div class="prose">
        <h3>ตรวจสอบวงเล็บ</h3>
        <p>อ่านทีละตัวอักษร เจอวงเล็บเปิด <code>( [ {</code> ให้ push เจอวงเล็บปิดให้ pop แล้วตรวจว่าเป็นคู่กันหรือไม่ จบแล้วสแตกต้องว่าง ถ้ามีจุดไหนผิดเงื่อนไขแปลว่าวงเล็บไม่สมดุล คอมไพเลอร์ใช้วิธีนี้ตรวจโค้ดของเรา</p>
      </div>
      <figure class="bench" id="demo-brackets">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 4.2-ก</span><b>ตรวจวงเล็บด้วยสแตก</b></figcaption>
        <div class="bench-tools">
          <label for="br-in">นิพจน์</label>
          <input type="text" id="br-in" value="{ a[i] * (b + c) }" style="width: 16em;">
          <button class="btn btn-sm" type="button" data-br="{ a[i] * (b + c) }">ถูกต้อง</button>
          <button class="btn btn-sm" type="button" data-br="( a + [ b ) ]">คู่ไม่ตรง</button>
          <button class="btn btn-sm" type="button" data-br="(( x + y )">เปิดค้าง</button>
          <button class="btn btn-sm" type="button" data-br="f(x)) + 1">ปิดเกิน</button>
        </div>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>

      <div class="prose" style="margin-top: 26px;">
        <h3>นิพจน์ Infix, Prefix และ Postfix</h3>
        <p>เราเขียนนิพจน์แบบ <b>Infix</b> (ตัวดำเนินการอยู่ระหว่างตัวถูกดำเนินการ) เช่น <code>3 + 4 * 2</code> ซึ่งต้องรู้ลำดับความสำคัญและวงเล็บจึงคำนวณได้ แต่แบบ <b>Postfix</b> (Reverse Polish Notation) วางตัวดำเนินการไว้หลัง เช่น <code>3 4 2 * +</code> คำนวณจากซ้ายไปขวาด้วยสแตกได้ทันทีโดยไม่ต้องใช้วงเล็บ คอมไพเลอร์และเครื่องคิดเลขจึงแปลงเป็น Postfix ก่อนคำนวณ</p>
      </div>
      <div class="tbl-wrap" style="margin-block: 14px;">
        <table class="t">
          <thead><tr><th>Infix</th><th>Prefix</th><th>Postfix</th></tr></thead>
          <tbody>
            <tr><td class="mono">A + B</td><td class="mono">+ A B</td><td class="mono">A B +</td></tr>
            <tr><td class="mono">A + B * C</td><td class="mono">+ A * B C</td><td class="mono">A B C * +</td></tr>
            <tr><td class="mono">(A + B) * C</td><td class="mono">* + A B C</td><td class="mono">A B + C *</td></tr>
            <tr><td class="mono">A * (B + C) / D</td><td class="mono">/ * A + B C D</td><td class="mono">A B C + * D /</td></tr>
          </tbody>
        </table>
      </div>
      <div class="cols">
        <div class="term"><dt>แปลง Infix → Postfix <small>Shunting-yard</small></dt><dd>ตัวถูกดำเนินการ → ส่งออกทันที · <code>(</code> → push · <code>)</code> → pop ออกจนเจอ <code>(</code> · ตัวดำเนินการ → pop ตัวที่สำคัญกว่าหรือเท่ากันออกก่อน แล้วจึง push · จบแล้ว pop ที่เหลือทั้งหมด</dd></div>
        <div class="term"><dt>ลำดับความสำคัญ <small>Precedence</small></dt><dd><code>^</code> สูงสุด (จัดกลุ่มจากขวา) · <code>* /</code> · <code>+ −</code> ต่ำสุด</dd></div>
        <div class="term"><dt>คำนวณ Postfix <small>Evaluation</small></dt><dd>เจอตัวเลข → push · เจอตัวดำเนินการ → pop ตัวขวา (b) แล้ว pop ตัวซ้าย (a) คำนวณ a ○ b แล้ว push ผลลัพธ์ · จบแล้วคำตอบอยู่บนสุด</dd></div>
      </div>
      <figure class="bench" id="demo-postfix">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 4.2-ข</span><b>แปลง Infix → Postfix แล้วคำนวณด้วยสแตก</b></figcaption>
        <div class="bench-tools">
          <label for="pf-in">Infix</label>
          <input type="text" id="pf-in" value="3 + 4 * (2 - 1) ^ 2" style="width: 15em;">
          <button class="btn btn-sm" type="button" data-pf="(5 + 3) * 2 - 8 / 4">ตัวอย่าง 1</button>
          <button class="btn btn-sm" type="button" data-pf="2 ^ 3 ^ 2">ตัวอย่าง 2 (^ จากขวา)</button>
          <button class="btn btn-sm" type="button" data-pf="A * (B + C) / D">ตัวแปร</button>
        </div>
        <p class="small muted" style="padding: 8px 20px 0;">ใช้ตัวเลขจำนวนเต็ม ตัวแปรตัวอักษรเดียว และ <code>+ - * / ^ ( )</code> ถ้ามีตัวแปรจะแสดงเฉพาะขั้นการแปลง</p>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 4.2</h4><ul>
        <li>ตรวจวงเล็บ: เปิด → push · ปิด → pop แล้วต้องเป็นคู่กัน · จบแล้วสแตกต้องว่าง</li>
        <li>Postfix ไม่ต้องใช้วงเล็บและคำนวณจากซ้ายไปขวาด้วยสแตกได้ทันที</li>
        <li>คำนวณ Postfix: pop ได้ b ก่อน แล้วจึง a เสมอ (สำคัญกับ − / ^)</li>
      </ul></div>
    </section>

    <section class="lesson" id="u4-3">
      <div class="lesson-h"><span class="lesson-no">4.3</span><h2>การเรียกซ้ำและ Call Stack<span class="en">Recursion</span></h2></div>
      <div class="prose">
        <p><b>การเรียกซ้ำ (Recursion)</b> คือฟังก์ชันที่เรียกตัวเองเพื่อแก้ปัญหาที่เล็กลง ต้องมี 2 ส่วนเสมอ: <b>กรณีฐาน (Base case)</b> ที่ตอบได้ทันทีโดยไม่เรียกซ้ำ และ<b>กรณีเรียกซ้ำ (Recursive case)</b> ที่ทำให้ปัญหาเล็กลงจนถึงกรณีฐาน ถ้าไม่มีกรณีฐานจะเรียกไม่รู้จบจนเกิด <code>RecursionError</code> (Stack Overflow)</p>
        <p>ทุกครั้งที่เรียกฟังก์ชัน เครื่องจะ push <b>เฟรม (Stack frame)</b> ที่เก็บค่าตัวแปรและจุดที่ต้องกลับไปลงใน <b>Call Stack</b> เมื่อฟังก์ชันคืนค่า เฟรมจะถูก pop ออก การเรียกซ้ำจึงทำงานด้วยสแตกนั่นเอง</p>
      </div>
      <figure class="bench" id="demo-recur">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 4.3</span><b>ดู Call Stack และต้นไม้การเรียก ขณะฟังก์ชันเรียกตัวเอง</b></figcaption>
        <div class="bench-tools">
          <label for="rc-fn">ฟังก์ชัน</label>
          <select id="rc-fn" style="width: 10em;"><option value="fact" selected>factorial(n)</option><option value="fib">fibonacci(n)</option></select>
          <label for="rc-n">n =</label>
          <select id="rc-n"><option>2</option><option>3</option><option selected>4</option><option>5</option></select>
        </div>
        <div class="legend"><span><i class="lg-cur"></i>กำลังทำงาน (บนสุดของ Call Stack)</span><span><i class="lg-acc"></i>รอผลจากฟังก์ชันที่เรียก</span><span><i class="lg-ok"></i>คืนค่าแล้ว</span></div>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <div class="callout"><span class="callout-k">สังเกต</span><p>fibonacci แบบเรียกซ้ำตรง ๆ คำนวณค่าเดิมซ้ำหลายครั้ง (เช่น fib(2) ถูกเรียกหลายรอบ) จำนวนการเรียกจึงโตแบบ <b>O(2ⁿ)</b> แก้ได้ด้วยการจำผลลัพธ์ไว้ (Memoization) ในใบงาน 4.3</p></div>
      <div class="recap"><h4>สรุปหัวข้อ 4.3</h4><ul>
        <li>Recursion ต้องมี Base case และ Recursive case ที่เข้าใกล้ Base case</li>
        <li>เรียกฟังก์ชัน = push เฟรม · คืนค่า = pop เฟรม · ความลึกของ Call Stack มีจำกัด</li>
        <li>factorial(n) เรียก n ครั้ง O(n) · fibonacci ตรง ๆ เรียกเกือบ 2ⁿ ครั้ง</li>
      </ul></div>
    </section>

    <section class="lesson" id="u4-4">
      <div class="lesson-h"><span class="lesson-no">4.4</span><h2>คิวและคิววงกลม<span class="en">Queue ADT · FIFO · Circular Queue</span></h2></div>
      <div class="prose">
        <p><b>คิว (Queue)</b> คือแถวรอคิวในชีวิตจริง ใครมาก่อนได้รับบริการก่อน (<b>FIFO</b>) เพิ่มข้อมูลที่ท้ายแถว (<b>rear</b>) ด้วย <code>enqueue(x)</code> และนำออกจากหัวแถว (<b>front</b>) ด้วย <code>dequeue()</code></p>
        <p>ถ้าสร้างด้วยอาร์เรย์ธรรมดา เมื่อ dequeue ไปเรื่อย ๆ ช่องด้านหน้าจะว่างแต่ใช้ไม่ได้ <b>คิววงกลม (Circular Queue)</b> แก้ปัญหานี้โดยให้ดัชนีวนกลับไปต้นอาร์เรย์ด้วย <code>(i + 1) % MAX</code></p>
      </div>
      <figure class="bench" id="demo-cqueue">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 4.4</span><b>คิววงกลมขนาด 6 ช่อง: front และ rear วนรอบด้วย % MAX</b></figcaption>
        <div class="bench-tools">
          <label for="cq-cmd">คำสั่ง</label>
          <input type="text" id="cq-cmd" value="enq 10, enq 20, enq 30, enq 40, deq, deq, enq 50, enq 60, enq 70, enq 80, enq 90, deq" style="width: min(100%, 36em);">
          <button class="btn btn-sm btn-primary" type="button" id="cq-run">สั่งงาน</button>
        </div>
        <div class="legend"><span><i class="lg-cur"></i>ช่องที่เพิ่งเปลี่ยน</span><span><i class="lg-acc"></i>ข้อมูลในคิว</span><span><i class="lg-dim"></i>ช่องว่าง</span></div>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 4.4</h4><ul>
        <li>FIFO: enqueue ที่ rear · dequeue ที่ front · ทุกคำสั่ง O(1)</li>
        <li>คิววงกลม: rear = (rear + 1) % MAX และ front = (front + 1) % MAX</li>
        <li>ใช้ตัวนับ count แยกคิวเต็ม (count = MAX) กับคิวว่าง (count = 0)</li>
      </ul></div>
    </section>

    <section class="lesson" id="u4-5">
      <div class="lesson-h"><span class="lesson-no">4.5</span><h2>คิวลำดับความสำคัญ และคิวสองหัว<span class="en">Priority Queue &amp; Deque</span></h2></div>
      <dl class="cols">
        <div class="term"><dt>คิวลำดับความสำคัญ <small>Priority Queue</small></dt><dd>ไม่ได้ออกตามลำดับที่มา แต่ออกตาม<b>ความสำคัญ</b> เช่น ห้องฉุกเฉินรักษาผู้ป่วยอาการหนักก่อน ถ้าความสำคัญเท่ากันจึงดูว่าใครมาก่อน สร้างด้วยลิสต์ที่เรียงไว้ (แทรก O(n)) หรือฮีป (แทรก/นำออก O(log n) เรียนในหน่วยที่ 5)</dd></div>
        <div class="term"><dt>คิวสองหัว <small>Deque</small></dt><dd>เพิ่มและนำออกได้ทั้ง 2 ด้าน ใช้ได้ทั้งแบบสแตกและแบบคิว Python มี <code>collections.deque</code> ที่ทำทุกคำสั่งที่หัวและท้ายได้ใน O(1)</dd></div>
      </dl>
      <figure class="bench" id="demo-pq">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 4.5</span><b>ห้องฉุกเฉิน: คิวลำดับความสำคัญแบบลิสต์เรียง</b></figcaption>
        <div class="legend"><span><i class="lg-cmp"></i>กำลังเปรียบเทียบ</span><span><i class="lg-cur"></i>แทรกตรงนี้</span><span><i class="lg-ok"></i>ได้รับการรักษา</span></div>
        <p class="small muted" style="padding: 8px 20px 0;">ระดับ 1 = วิกฤต · 2 = เร่งด่วน · 3 = ไม่เร่งด่วน (ตัวเลขน้อยได้ก่อน)</p>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <div class="tbl-wrap" style="margin-top: 18px;">
        <table class="t">
          <thead><tr><th>โครงสร้าง</th><th>เพิ่ม</th><th>นำออก</th><th>ใน Python</th></tr></thead>
          <tbody>
            <tr><td>สแตก</td><td>บนสุด O(1)</td><td>บนสุด O(1)</td><td class="mono">list.append / list.pop()</td></tr>
            <tr><td>คิว</td><td>ท้าย O(1)</td><td>หัว O(1)</td><td class="mono">deque.append / deque.popleft()</td></tr>
            <tr><td>คิวสองหัว</td><td>หัวหรือท้าย O(1)</td><td>หัวหรือท้าย O(1)</td><td class="mono">deque.appendleft / deque.pop()</td></tr>
            <tr><td>คิวลำดับความสำคัญ</td><td>O(log n) ด้วยฮีป</td><td>ค่าน้อยสุด O(log n)</td><td class="mono">heapq.heappush / heapq.heappop</td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout" style="margin-top: 14px;"><span class="callout-k">ระวัง</span><p>อย่าใช้ <code>list.pop(0)</code> ทำคิวใน Python เพราะต้องเลื่อนข้อมูลทุกตัว เป็น O(n) ให้ใช้ <code>collections.deque</code> แทน</p></div>
    </section>

    <section class="lesson" id="u4-6">
      <div class="lesson-h"><span class="lesson-no">4.6</span><h2>การประยุกต์คิว: จำลองคิวบริการ<span class="en">Queue Simulation</span></h2></div>
      <div class="prose">
        <p>ร้านค้า ธนาคาร และระบบคิวงานพิมพ์ใช้คิวจัดลำดับงาน การ<b>จำลอง (Simulation)</b> ช่วยให้ตอบได้ว่าควรเปิดเคาน์เตอร์กี่ช่องจึงจะไม่ให้ลูกค้ารอนานเกินไป โดยไม่ต้องทดลองกับลูกค้าจริง</p>
      </div>
      <figure class="bench" id="game-shop">
        <figcaption class="bench-h"><span class="eyebrow">เกม 4.6</span><b>ร้านชานมหน้าวิทยาลัย: เปิดกี่เคาน์เตอร์ ลูกค้าจึงรอเฉลี่ยไม่เกิน 3 นาที</b></figcaption>
        <div class="bench-tools">
          <label for="sh-c">เคาน์เตอร์</label>
          <select id="sh-c"><option>1</option><option selected>2</option><option>3</option><option>4</option></select>
          <label for="sh-rate">ช่วงเวลา</label>
          <select id="sh-rate" style="width: 12em;"><option value="0.35">ช่วงปกติ (คนน้อย)</option><option value="0.6" selected>พักเที่ยง (คนเยอะ)</option><option value="0.85">เลิกเรียน (คนแน่น)</option></select>
          <button class="btn btn-sm" type="button" id="sh-day">สุ่มวันใหม่</button>
        </div>
        <p class="small muted" style="padding: 8px 20px 0;">จำลอง 30 นาที แต่ละนาทีมีลูกค้าเข้ามา 0–2 คน ใช้เวลาชง 2–4 นาที ลูกค้าต่อแถวเดียว (คิว) ใครมาก่อนได้ก่อน เคาน์เตอร์ว่างจะ dequeue ลูกค้าคนแรก เป้าหมาย: ใช้เคาน์เตอร์<b>น้อยที่สุด</b>ที่ทำให้เวลารอเฉลี่ยไม่เกิน 3 นาที</p>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 4.6</h4><ul>
        <li>ลูกค้าเข้าคิว = enqueue · เคาน์เตอร์ว่างเรียกคนถัดไป = dequeue</li>
        <li>การจำลองช่วยหาจุดสมดุลระหว่างต้นทุน (จำนวนเคาน์เตอร์) กับคุณภาพบริการ (เวลารอ)</li>
      </ul></div>
    </section>

    <section class="lesson" id="u4-lab">
      <div class="lesson-h"><span class="lesson-no">LAB</span><h2>ใบงานปฏิบัติ หน่วยที่ 4<span class="en">ภาษา Python · ปฏิบัติ 4 ชั่วโมง</span></h2></div>
      <div class="prose" style="margin-bottom: 18px;">
        <p>ทำใบงานเป็นกลุ่ม 2–3 คน ใบงาน 4.1–4.4 ทำในชั่วโมงปฏิบัติ ใบงาน 4.5 เป็นงานเสริม ตรวจผลลัพธ์กับแอนิเมชันทุกครั้ง</p>
      </div>
      <div class="labs">
        <details class="lab" open>
          <summary><span class="lab-no">4.1</span><span class="lab-t">สแตกและการตรวจวงเล็บ<small>สร้างคลาส Stack ด้วยอาร์เรย์ขนาดคงที่ แล้วใช้ตรวจวงเล็บ</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม ตรวจผลกับแอนิเมชัน 4.2-ก</li><li>แก้ <code>is_balanced</code> ให้คืนตำแหน่งตัวอักษรที่ผิดด้วย</li><li>คำถาม: ทำไมต้องตรวจว่าสแตกว่างก่อน pop เมื่อเจอวงเล็บปิด</li></ol>
            <div class="codeblock"><pre>class Stack:
    def __init__(self, capacity=100):
        self.data = [None] * capacity
        self.top = -1

    def is_empty(self):
        return self.top == -1

    def is_full(self):
        return self.top == len(self.data) - 1

    def push(self, x):
        if self.is_full():
            raise OverflowError("Stack Overflow")
        self.top += 1
        self.data[self.top] = x

    def pop(self):
        if self.is_empty():
            raise IndexError("Stack Underflow")
        x = self.data[self.top]
        self.top -= 1
        return x

    def peek(self):
        return None if self.is_empty() else self.data[self.top]


PAIRS = {")": "(", "]": "[", "}": "{"}

def is_balanced(text):
    s = Stack()
    for ch in text:
        if ch in "([{":
            s.push(ch)
        elif ch in ")]}":
            if s.is_empty() or s.pop() != PAIRS[ch]:
                return False
    return s.is_empty()


for t in ["{ a[i] * (b + c) }", "( a + [ b ) ]", "(( x + y )", "f(x)) + 1"]:
    print(f"{t:&lt;20} {is_balanced(t)}")
# True, False, False, False</pre></div>
          </div>
        </details>
        <details class="lab">
          <summary><span class="lab-no">4.2</span><span class="lab-t">เครื่องคิดเลข Postfix<small>แปลง Infix เป็น Postfix ด้วย Shunting-yard แล้วคำนวณ</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม เทียบผลกับแอนิเมชัน 4.2-ข ทั้ง 3 ตัวอย่าง</li><li>เพิ่มตัวดำเนินการ <code>%</code> (หารเอาเศษ) ให้มีลำดับความสำคัญเท่ากับ <code>* /</code></li><li>คำถาม: ทำไมเมื่อคำนวณ Postfix ต้อง pop ได้ b ก่อน a</li></ol>
            <div class="codeblock"><pre>import re

PREC = {"+": 1, "-": 1, "*": 2, "/": 2, "^": 3}
RIGHT = {"^"}                          # ^ จัดกลุ่มจากขวา

def tokenize(expr):
    return re.findall(r"\d+|[A-Za-z]|[-+*/^()]", expr)

def to_postfix(expr):
    out, ops = [], []
    for t in tokenize(expr):
        if t.isalnum():
            out.append(t)
        elif t == "(":
            ops.append(t)
        elif t == ")":
            while ops[-1] != "(":
                out.append(ops.pop())
            ops.pop()                      # ทิ้ง "("
        else:
            while (ops and ops[-1] != "(" and
                   (PREC[ops[-1]] &gt; PREC[t] or
                    (PREC[ops[-1]] == PREC[t] and t not in RIGHT))):
                out.append(ops.pop())
            ops.append(t)
    while ops:
        out.append(ops.pop())
    return out

def eval_postfix(tokens):
    s = []
    for t in tokens:
        if t.isdigit():
            s.append(float(t))
        else:
            b = s.pop()                    # ตัวขวาออกก่อน
            a = s.pop()
            s.append({"+": a + b, "-": a - b, "*": a * b,
                      "/": a / b, "^": a ** b}[t])
    return s.pop()


for e in ["3 + 4 * (2 - 1) ^ 2", "(5 + 3) * 2 - 8 / 4", "2 ^ 3 ^ 2"]:
    p = to_postfix(e)
    print(e, "→", " ".join(p), "=", eval_postfix(p))
# 3 4 2 1 - 2 ^ * + = 7.0 · 5 3 + 2 * 8 4 / - = 14.0 · 2 3 2 ^ ^ = 512.0</pre></div>
          </div>
        </details>
        <details class="lab">
          <summary><span class="lab-no">4.3</span><span class="lab-t">การเรียกซ้ำและ Memoization<small>นับจำนวนการเรียก fibonacci แล้วทำให้เร็วขึ้นด้วยการจำผลลัพธ์</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม บันทึกจำนวนการเรียกของ fib(n) เมื่อ n = 10, 20, 25</li><li>เขียนฟังก์ชันเรียกซ้ำ <code>power(a, n)</code> และ <code>sum_digits(n)</code> พร้อมระบุกรณีฐาน</li><li>คำถาม: ทำไม <code>fib_memo(25)</code> เรียกน้อยกว่า <code>fib(25)</code> มาก</li></ol>
            <div class="codeblock"><pre>calls = 0

def fact(n):
    if n &lt;= 1:                 # กรณีฐาน
        return 1
    return n * fact(n - 1)     # กรณีเรียกซ้ำ

def fib(n):
    global calls
    calls += 1
    if n &lt;= 1:
        return n
    return fib(n - 1) + fib(n - 2)

memo = {}
memo_calls = 0

def fib_memo(n):
    global memo_calls
    memo_calls += 1
    if n &lt;= 1:
        return n
    if n not in memo:
        memo[n] = fib_memo(n - 1) + fib_memo(n - 2)
    return memo[n]

print("fact(5) =", fact(5))                       # 120
for n in [10, 20, 25]:
    calls = 0
    r = fib(n)
    memo.clear(); memo_calls = 0
    fib_memo(n)
    print(f"fib({n}) = {r}  เรียก {calls:,} ครั้ง | memo เรียก {memo_calls} ครั้ง")
# fib(10) = 55 เรียก 177 ครั้ง | memo เรียก 19 ครั้ง</pre></div>
          </div>
        </details>
        <details class="lab">
          <summary><span class="lab-no">4.4</span><span class="lab-t">คิววงกลมด้วยอาร์เรย์<small>enqueue / dequeue ด้วย % MAX และตรวจคิวเต็ม/ว่าง</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม เทียบค่า front, rear และอาร์เรย์กับแอนิเมชัน 4.4</li><li>เพิ่มเมธอด <code>peek()</code> และ <code>__len__()</code></li><li>คำถาม: ถ้าไม่ใช้ตัวแปร count จะแยกคิวเต็มกับคิวว่างได้อย่างไร</li></ol>
            <div class="codeblock"><pre>class CircularQueue:
    def __init__(self, capacity):
        self.data = [None] * capacity
        self.front = 0        # ตำแหน่งที่จะ dequeue
        self.rear = 0         # ตำแหน่งที่จะ enqueue ตัวถัดไป
        self.count = 0

    def enqueue(self, x):
        if self.count == len(self.data):
            raise OverflowError("Queue Overflow")
        self.data[self.rear] = x
        self.rear = (self.rear + 1) % len(self.data)
        self.count += 1

    def dequeue(self):
        if self.count == 0:
            raise IndexError("Queue Underflow")
        x = self.data[self.front]
        self.data[self.front] = None
        self.front = (self.front + 1) % len(self.data)
        self.count -= 1
        return x


q = CircularQueue(6)
for v in [10, 20, 30, 40]:
    q.enqueue(v)
print(q.dequeue(), q.dequeue())          # 10 20
for v in [50, 60, 70, 80]:
    q.enqueue(v)                         # 70 และ 80 วนไปใช้ช่อง 0 และ 1
print(q.data, "front =", q.front, "rear =", q.rear)
# [70, 80, 30, 40, 50, 60] front = 2 rear = 2
try:
    q.enqueue(90)
except OverflowError as e:
    print(e)                             # Queue Overflow</pre></div>
          </div>
        </details>
        <details class="lab">
          <summary><span class="lab-no">4.5</span><span class="lab-t">งานเสริม: จำลองห้องฉุกเฉินและร้านค้า<small>ใช้ heapq เป็นคิวลำดับความสำคัญ และ deque เป็นคิวบริการ</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันส่วนที่ 1 ตรวจลำดับการรักษากับแอนิเมชัน 4.5</li><li>รันส่วนที่ 2 ด้วยเคาน์เตอร์ 1–4 ช่อง บันทึกเวลารอเฉลี่ยลงตาราง</li><li>คำถาม: เคาน์เตอร์กี่ช่องจึงคุ้มค่าที่สุด ใช้ข้อมูลจากตารางอธิบาย</li></ol>
            <div class="codeblock"><pre>import heapq, random
from collections import deque

# ส่วนที่ 1: คิวลำดับความสำคัญ (ตัวเลขน้อย = สำคัญกว่า, ลำดับที่มาใช้ตัดสินเมื่อเท่ากัน)
er = []
arrivals = [("ต้น", 3), ("ฝน", 2), ("บีม", 1), ("ปอ", 3), ("แนน", 1)]
for order, (name, level) in enumerate(arrivals):
    heapq.heappush(er, (level, order, name))
while er:
    level, _, name = heapq.heappop(er)
    print("รักษา", name, "ระดับ", level)
# บีม 1, แนน 1, ฝน 2, ต้น 3, ปอ 3

# ส่วนที่ 2: จำลองคิวร้านค้า
def make_customers(rate=0.6, minutes=30, seed=7):
    rng = random.Random(seed)              # ลูกค้าชุดเดียวกันทุกครั้ง เทียบกันได้ยุติธรรม
    custs = []
    for t in range(minutes):
        for _ in range(2):                 # 2 โอกาสต่อนาที เฉลี่ย rate คน/นาที
            if rng.random() &lt; rate / 2:
                custs.append((t, rng.randint(2, 4)))   # (เวลามาถึง, เวลาชง)
    return custs

def simulate(counters, custs):
    arrivals = deque(custs)
    q, busy, waits = deque(), [0] * counters, []
    t = 0
    while arrivals or q or any(busy):
        while arrivals and arrivals[0][0] == t:
            q.append(arrivals.popleft())               # enqueue
        for c in range(counters):
            if busy[c] == 0 and q:
                arrive, service = q.popleft()          # dequeue ลูกค้าคนแรก
                waits.append(t - arrive)
                busy[c] = service
        busy = [max(0, b - 1) for b in busy]
        t += 1
    return sum(waits) / len(waits), len(waits)

custs = make_customers()

for c in range(1, 5):
    avg, n = simulate(c, custs)
    print(f"{c} เคาน์เตอร์: ลูกค้า {n} คน รอเฉลี่ย {avg:.2f} นาที")</pre></div>
          </div>
        </details>
      </div>
      <h3 style="margin: 26px 0 12px;">เกณฑ์การประเมินใบงาน</h3>
      <div class="tbl-wrap">
        <table class="t">
          <thead><tr><th>ประเด็น</th><th class="num">คะแนน</th><th>สิ่งที่ดู</th></tr></thead>
          <tbody>
            <tr><td>ความถูกต้องของโปรแกรม</td><td class="num">40</td><td>รันได้ ผลตรงตามคอมเมนต์ จัดการ Overflow/Underflow ได้</td></tr>
            <tr><td>การไล่สแตก/คิวด้วยมือ</td><td class="num">20</td><td>เขียนตารางสถานะสแตกหรือคิวทีละขั้นได้ถูกต้อง</td></tr>
            <tr><td>การบันทึกและวิเคราะห์ผล</td><td class="num">20</td><td>ตารางผลการจำลอง คำตอบท้ายใบงาน การอธิบายด้วย Big-O</td></tr>
            <tr><td>กิจนิสัย</td><td class="num">20</td><td>ความรับผิดชอบ ส่งตรงเวลา การทำงานเป็นทีม การสื่อสาร</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson" id="u4-quiz">
      <div class="lesson-h"><span class="lesson-no">QUIZ</span><h2>แบบทดสอบท้ายหน่วยที่ 4<span class="en">12 ข้อ · ตอบแล้วเห็นเฉลยทันที · เกณฑ์ผ่าน 70%</span></h2></div>
      <div id="quiz-u4"></div>
      <div class="next-unit">
        <div><p class="eyebrow">หน่วยถัดไป</p><h3>หน่วยที่ 5 ทรี</h3><p class="small muted">สัปดาห์ที่ 5 · โครงสร้างไม่เชิงเส้นแบบลำดับชั้น</p></div>
        <a class="btn btn-primary" href="#unit-5">เริ่มเรียนหน่วยที่ 5</a>
      </div>
    </section>
  </div>
  <footer class="wrap foot">
    <a href="#unit-3">← หน่วยที่ 3</a>
    <span>หน่วยที่ 4 · 31900-0005 โครงสร้างข้อมูลและอัลกอริทึม</span>
    <a href="#home">กลับหน้าภาพรวมรายวิชา</a>
  </footer>`;

  const root = DSA.mount('unit-4', HTML);
  if (!root) return;
  const $ = (s, r = root) => r.querySelector(s);
  const stageOf = (host) => host.querySelector('[data-stage]');
  const fmt = (v) => (typeof v === 'number' && !Number.isInteger(v) ? +v.toFixed(3) : v);

  /* แสดงสแตกแนวตั้ง: items จากล่างขึ้นบน */
  function stackCol(items, { cap = 0, cls = {}, label = '', topLabel = 'top' } = {}) {
    const n = Math.max(cap, items.length);
    const cells = [];
    for (let i = n - 1; i >= 0; i--) {
      const has = i < items.length;
      cells.push(el('div', { class: 'sk-row' },
        el('span', { class: 'sk-i' }, cap ? `[${i}]` : ''),
        el('div', { class: 'sk-cell' + (has ? '' : ' is-empty') + (cls[i] ? ' ' + cls[i] : '') }, has ? String(items[i]) : ''),
        el('span', { class: 'sk-top' }, has && i === items.length - 1 ? '← ' + topLabel : '')));
    }
    return el('div', { class: 'sk' }, label ? el('div', { class: 'memhead' }, el('span', {}, label)) : null,
      el('div', { class: 'sk-body' }, cells.length ? cells : [el('div', { class: 'sk-row' }, el('span'), el('div', { class: 'sk-cell is-empty' }, 'ว่าง'), el('span'))]), el('div', { class: 'sk-base' }));
  }

  /* ---------------------------------------------------------
     4.1 สแตกด้วยอาร์เรย์
     --------------------------------------------------------- */
  function demoStack() {
    const host = $('#demo-stack'); if (!host) return;
    const MAX = 5;
    const inp = $('#stk-cmd', host);
    const col = el('div');
    const vars = varPanel([['top', 'top'], ['size', 'size = top + 1'], ['ret', 'ค่าที่คืน']]);
    const code = codeView(py('def push(x):\n    if top == MAX - 1: raise Overflow\n    top += 1\n    A[top] = x\n\ndef pop():\n    if top == -1: raise Underflow\n    x = A[top]\n    top -= 1\n    return x'), 'โค้ด Python (ย่อ)');
    const log = el('div', { class: 'outline' });
    stageOf(host).append(el('div', { class: 'split' }, el('div', { class: 'stk-wrap' }, col, el('div', { class: 'stack-v' }, vars.el, el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'ประวัติคำสั่ง')), log))), code.el));
    const parse = (s) => s.split(/[,;\n]+/).map((t) => t.trim().toLowerCase()).filter(Boolean).map((t) => {
      const m = t.match(/^(push)\s*\(?\s*(-?\d+)\s*\)?$|^(pop|peek)\s*(\(\s*\))?$/);
      if (!m) return { bad: t };
      return m[1] ? { op: 'push', x: +m[2] } : { op: m[3] };
    }).slice(0, 14);
    const build = () => {
      const cmds = parse(inp.value);
      const A = [];
      const hist = [];
      const f = [];
      const snap = (o) => f.push({ A: A.slice(), hist: hist.slice(), top: A.length - 1, ...o });
      snap({ line: 0, caption: `สแตกว่าง top = −1 ความจุ MAX = ${MAX} ช่อง มีคำสั่ง ${cmds.length} คำสั่ง` });
      let asked = 0;
      cmds.forEach((c) => {
        if (c.bad) { hist.push(`✕ ${c.bad}`); snap({ line: 0, err: true, caption: `ไม่รู้จักคำสั่ง "${c.bad}" ใช้ push x, pop หรือ peek` }); return; }
        if (c.op === 'push') {
          if (A.length === MAX) { hist.push(`push(${c.x}) → Overflow`); snap({ line: 2, err: true, caption: `push(${c.x}) ไม่ได้: top = ${MAX - 1} = MAX − 1 สแตกเต็ม เกิด <b>Stack Overflow</b>` }); return; }
          snap({ line: 3, cls: {}, caption: `push(${c.x}): top เพิ่มจาก ${A.length - 1} เป็น ${A.length}`, chg: ['top'] });
          A.push(c.x); hist.push(`push(${c.x})`);
          snap({ line: 4, cls: { [A.length - 1]: 'is-cur' }, caption: `วาง ${c.x} ที่ A[${A.length - 1}] ซึ่งเป็นช่องบนสุด`, chg: ['size'] });
        } else if (c.op === 'pop') {
          if (!A.length) { hist.push('pop() → Underflow'); snap({ line: 7, err: true, caption: 'pop() ไม่ได้: top = −1 สแตกว่าง เกิด <b>Stack Underflow</b>' }); return; }
          const x = A[A.length - 1];
          let ask = null;
          if (asked < 2) {
            const opts = [...new Set([x, A[0], ...A])].slice(0, 3);
            for (let d = 1; opts.length < 3; d++) if (!opts.includes(x + d)) opts.push(x + d);
            const sh = DSA.shuffle(opts).map(String);
            ask = { q: 'pop() ครั้งนี้จะได้ค่าใด', options: sh, answer: sh.indexOf(String(x)), explain: `ได้ ${x} ซึ่งอยู่บนสุด (เข้ามาล่าสุด)` };
            asked++;
          }
          snap({ line: 8, cls: { [A.length - 1]: 'is-cmp' }, ask, caption: `pop(): อ่าน x = A[top] = A[${A.length - 1}] = <b>${x}</b>` });
          A.pop(); hist.push(`pop() → ${x}`);
          snap({ line: 10, ret: x, chg: ['top', 'ret'], caption: `top ลดลงเป็น ${A.length - 1} แล้วคืนค่า ${x} (ข้อมูลยังค้างในอาร์เรย์ แต่ถือว่าไม่อยู่ในสแตกแล้ว)` });
        } else {
          if (!A.length) { hist.push('peek() → ว่าง'); snap({ line: 0, err: true, caption: 'peek(): สแตกว่าง ไม่มีค่าบนสุด' }); return; }
          const x = A[A.length - 1]; hist.push(`peek() → ${x}`);
          snap({ line: 0, ret: x, cls: { [A.length - 1]: 'is-ok' }, chg: ['ret'], caption: `peek() ดูค่าบนสุด = <b>${x}</b> โดยไม่นำออก top ยังเป็น ${A.length - 1}` });
        }
      });
      snap({ line: 0, end: true, caption: `จบ: สแตกจากล่างขึ้นบน = [${A.join(', ')}] ทุกคำสั่งทำงานที่ top เท่านั้น จึงเป็น <b>O(1)</b> เสมอ` });
      return f;
    };
    const render = (fr) => {
      col.replaceChildren(stackCol(fr.A, { cap: MAX, cls: fr.cls || {}, label: `A[0..${MAX - 1}]` }));
      col.classList.toggle('is-err', !!fr.err);
      vars.set({ top: fr.top, size: fr.top + 1, ret: fr.ret }, fr.chg || []);
      code.set(fr.line);
      log.replaceChildren(...(fr.hist.length ? fr.hist.slice(-6).map((t, k, a) => el('div', { class: 'outline-i' + (k === a.length - 1 ? ' on' : '') }, t)) : [el('div', { class: 'outline-i' }, '—')]));
    };
    const st = new Stepper(host, { build, render, interval: 1100 });
    $('#stk-run', host).addEventListener('click', () => { st.rebuild(); st.play(); });
    inp.addEventListener('change', () => st.rebuild());
    $('#stk-rand', host).addEventListener('click', () => {
      const out = []; let n = 0;
      for (let k = 0; k < 9; k++) {
        if (n === 0 || (n < 5 && Math.random() < 0.6)) { out.push('push ' + DSA.rand(1, 99)); n++; } else { out.push(Math.random() < 0.8 ? 'pop' : 'peek'); if (out[out.length - 1] === 'pop') n--; }
      }
      inp.value = out.join(', ');
      st.rebuild();
    });
  }

  /* ---------------------------------------------------------
     4.2-ก ตรวจวงเล็บ
     --------------------------------------------------------- */
  function demoBrackets() {
    const host = $('#demo-brackets'); if (!host) return;
    const inp = $('#br-in', host);
    const strip = el('div', { class: 'chstrip' });
    const col = el('div');
    const verdict = el('div', { class: 'verdict' });
    stageOf(host).append(el('div', { class: 'stack-v' }, strip, el('div', { class: 'split' }, col, verdict)));
    const OPEN = '([{', CLOSE = ')]}';
    const PAIR = { ')': '(', ']': '[', '}': '{' };
    const build = () => {
      const s = inp.value.slice(0, 40);
      const st = [];
      const f = [];
      const snap = (o) => f.push({ s, st: st.slice(), ...o });
      snap({ i: -1, caption: `อ่านนิพจน์ทีละตัวอักษรจากซ้ายไปขวา สนใจเฉพาะวงเล็บ <code>( ) [ ] { }</code>` });
      let ok = true, asked = 0;
      for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (OPEN.includes(ch)) {
          st.push({ ch, i });
          snap({ i, push: true, caption: `เจอ <b>${ch}</b> วงเล็บเปิด → push ลงสแตก` });
        } else if (CLOSE.includes(ch)) {
          if (!st.length) {
            snap({ i, bad: true, end: true, verdict: 'bad', caption: `เจอ <b>${ch}</b> แต่สแตกว่าง ไม่มีวงเล็บเปิดให้จับคู่ → <b>ไม่สมดุล</b> (วงเล็บปิดเกิน)` });
            ok = false; break;
          }
          const top = st[st.length - 1];
          const match = top.ch === PAIR[ch];
          const ask = asked < 2 ? { q: `เจอ ${ch} และบนสุดของสแตกคือ ${top.ch} เป็นคู่กันหรือไม่`, options: ['เป็นคู่กัน → pop ต่อได้', 'ไม่ใช่คู่กัน → ผิด'], answer: match ? 0 : 1, explain: `${ch} ต้องคู่กับ ${PAIR[ch]}` } : null;
          if (ask) asked++;
          st.pop();
          if (match) snap({ i, pair: top.i, ask, caption: `เจอ <b>${ch}</b> → pop ได้ <b>${top.ch}</b> เป็นคู่กัน ✓` });
          else { snap({ i, pair: top.i, bad: true, end: true, verdict: 'bad', ask, caption: `เจอ <b>${ch}</b> → pop ได้ <b>${top.ch}</b> ไม่ใช่คู่กัน → <b>ไม่สมดุล</b>` }); ok = false; break; }
        }
      }
      if (ok) {
        if (st.length) snap({ i: s.length, bad: true, end: true, verdict: 'bad', caption: `อ่านจบแล้ว แต่สแตกยังเหลือ ${st.map((x) => x.ch).join(' ')} → วงเล็บเปิดค้าง <b>ไม่สมดุล</b>` });
        else snap({ i: s.length, end: true, verdict: 'ok', caption: 'อ่านจบและสแตกว่าง ทุกวงเล็บมีคู่ถูกต้อง → <b>สมดุล</b>' });
      }
      return f;
    };
    const render = (fr) => {
      strip.replaceChildren(...[...fr.s].map((ch, k) => {
        let c = 'ch';
        if (!OPEN.includes(ch) && !CLOSE.includes(ch)) c += ' is-plain';
        if (k < fr.i) c += ' is-past';
        if (k === fr.i) c += fr.bad ? ' is-bad' : ' is-cur';
        if (k === fr.pair) c += fr.bad ? ' is-bad' : ' is-ok';
        return el('span', { class: c }, ch === ' ' ? '·' : ch);
      }));
      col.replaceChildren(stackCol(fr.st.map((x) => x.ch), { cls: fr.push ? { [fr.st.length - 1]: 'is-cur' } : {}, label: 'สแตก' }));
      verdict.className = 'verdict' + (fr.verdict ? ' ' + fr.verdict : '');
      verdict.innerHTML = fr.verdict === 'ok' ? '<b>สมดุล ✓</b><span>ทุกวงเล็บปิดตรงกับวงเล็บเปิดล่าสุดที่ยังค้าง</span>'
        : fr.verdict === 'bad' ? '<b>ไม่สมดุล ✕</b><span>ดูตัวอักษรสีแดงว่าผิดตรงไหน</span>'
          : `<b>กำลังตรวจ…</b><span>อ่านแล้ว ${Math.max(0, fr.i)} / ${fr.s.length} ตัวอักษร</span>`;
    };
    const st = new Stepper(host, { build, render, interval: 900 });
    inp.addEventListener('change', () => st.rebuild());
    host.querySelectorAll('[data-br]').forEach((b) => b.addEventListener('click', () => { inp.value = b.dataset.br; st.rebuild(); }));
  }

  /* ---------------------------------------------------------
     4.2-ข Infix → Postfix → คำนวณ
     --------------------------------------------------------- */
  const PREC = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 3 };
  function tokenize(s) {
    const toks = [];
    const re = /\s*(\d+|[A-Za-z]|[-+*/^()]|\S)/g;
    let m;
    while ((m = re.exec(s))) toks.push(m[1]);
    return toks;
  }
  function demoPostfix() {
    const host = $('#demo-postfix'); if (!host) return;
    const inp = $('#pf-in', host);
    const toks = el('div', { class: 'chstrip' });
    const col = el('div');
    const outBox = el('div', { class: 'pf-out' });
    const phase = el('div', { class: 'pill hl' });
    stageOf(host).append(el('div', { class: 'stack-v' },
      el('div', { class: 'gamebar' }, phase, el('span', { class: 'small muted', 'data-res': '' })),
      el('div', {}, el('div', { class: 'memhead' }, el('span', { 'data-inlabel': '' }, 'อินพุต')), toks),
      el('div', { class: 'split' }, col, el('div', {}, el('div', { class: 'memhead' }, el('span', { 'data-outlabel': '' }, 'ผลลัพธ์ Postfix')), outBox))));
    let S;
    const build = () => {
      const T = tokenize(inp.value).slice(0, 25);
      const f = [];
      const bad = T.find((t) => !/^(\d+|[A-Za-z]|[-+*/^()])$/.test(t));
      if (bad) return [{ phase: 1, T, i: -1, ops: [], out: [], caption: `ไม่รู้จักสัญลักษณ์ "${bad}" ใช้ได้เฉพาะตัวเลข ตัวอักษร และ + - * / ^ ( )`, err: true }];
      const ops = [], out = [];
      const snap = (o) => f.push({ phase: 1, T, ops: ops.slice(), out: out.slice(), ...o });
      snap({ i: -1, caption: 'ขั้นที่ 1 แปลง Infix → Postfix: อ่านทีละโทเค็น ใช้สแตกพักตัวดำเนินการ' });
      let err = null, asked = 0;
      for (let i = 0; i < T.length && !err; i++) {
        const t = T[i];
        if (/^(\d+|[A-Za-z])$/.test(t)) { out.push(t); snap({ i, newOut: true, caption: `<b>${t}</b> เป็นตัวถูกดำเนินการ → ส่งออกทันที` }); }
        else if (t === '(') { ops.push(t); snap({ i, push: true, caption: '<b>(</b> → push ลงสแตกเพื่อกั้นขอบเขต' }); }
        else if (t === ')') {
          snap({ i, caption: '<b>)</b> → pop ตัวดำเนินการออกจนกว่าจะเจอ (' });
          while (ops.length && ops[ops.length - 1] !== '(') { const o = ops.pop(); out.push(o); snap({ i, newOut: true, caption: `pop <b>${o}</b> → ส่งออก` }); }
          if (!ops.length) { err = 'วงเล็บปิดไม่มีวงเล็บเปิดคู่'; break; }
          ops.pop(); snap({ i, caption: 'เจอ ( แล้ว → pop ทิ้ง (วงเล็บไม่ถูกส่งออก)' });
        } else {
          const top = ops[ops.length - 1];
          const willPop = top && top !== '(' && (PREC[top] > PREC[t] || (PREC[top] === PREC[t] && t !== '^'));
          const ask = top && top !== '(' && asked < 2 ? { q: `เจอ ${t} บนสุดของสแตกคือ ${top} ต้อง pop ${top} ออกก่อนหรือไม่`, options: [`pop ${top} ออกก่อน`, `push ${t} ทับเลย`], answer: willPop ? 0 : 1,
            explain: willPop ? `${top} สำคัญกว่าหรือเท่ากับ ${t}${t === '^' ? '' : ' (จัดกลุ่มจากซ้าย)'}` : (t === '^' && top === '^' ? '^ จัดกลุ่มจากขวา จึงไม่ pop ตัวที่เท่ากัน' : `${t} สำคัญกว่า ${top}`) } : null;
          if (ask) asked++;
          snap({ i, ask, caption: `<b>${t}</b> (ลำดับ ${PREC[t]}) → ตรวจบนสุดของสแตก${top ? ` (${top})` : ' (ว่าง)'}` });
          while (ops.length) {
            const o = ops[ops.length - 1];
            if (o === '(' || !(PREC[o] > PREC[t] || (PREC[o] === PREC[t] && t !== '^'))) break;
            ops.pop(); out.push(o);
            snap({ i, newOut: true, caption: `${o} สำคัญ${PREC[o] > PREC[t] ? 'กว่า' : 'เท่ากับ'} ${t} → pop <b>${o}</b> ส่งออกก่อน` });
          }
          ops.push(t); snap({ i, push: true, caption: `push <b>${t}</b> ลงสแตก` });
        }
      }
      if (!err) {
        while (ops.length) {
          const o = ops.pop();
          if (o === '(') { err = 'วงเล็บเปิดไม่มีวงเล็บปิดคู่'; break; }
          out.push(o); snap({ i: T.length, newOut: true, caption: `อ่านจบ → pop <b>${o}</b> ที่เหลือส่งออก` });
        }
      }
      if (err) { snap({ i: T.length, err: true, caption: `นิพจน์ผิดรูปแบบ: ${err}` }); S = { T }; return f; }
      const P = out.slice();
      snap({ i: T.length, caption: `ได้ Postfix: <b>${P.join(' ')}</b> ไม่มีวงเล็บแล้ว` });
      // ขั้นที่ 2 คำนวณ
      if (P.some((t) => /^[A-Za-z]$/.test(t))) {
        f[f.length - 1].end = true;
        f[f.length - 1].caption += ' (มีตัวแปร จึงคำนวณเป็นตัวเลขไม่ได้)';
        S = { T, P }; return f;
      }
      const vs = [];
      const snap2 = (o) => f.push({ phase: 2, T: P, ops: vs.slice(), out: P, ...o });
      snap2({ i: -1, caption: 'ขั้นที่ 2 คำนวณ Postfix: อ่านจากซ้ายไปขวา ใช้สแตกเก็บตัวเลข' });
      let asked2 = 0;
      for (let i = 0; i < P.length; i++) {
        const t = P[i];
        if (/^\d+$/.test(t)) { vs.push(+t); snap2({ i, push: true, caption: `<b>${t}</b> → push` }); continue; }
        if (vs.length < 2) { snap2({ i, err: true, caption: 'ตัวเลขไม่พอสำหรับตัวดำเนินการ นิพจน์ผิดรูปแบบ' }); S = { T, P }; return f; }
        const b = vs.pop(), a = vs.pop();
        const r = { '+': a + b, '-': a - b, '*': a * b, '/': a / b, '^': a ** b }[t];
        const ask = asked2 < 1 && (t === '-' || t === '/' || t === '^') ? { q: `เจอ ${t} pop ได้ ${fmt(b)} ก่อน แล้วได้ ${fmt(a)} ผลลัพธ์คือข้อใด`, options: DSA.shuffle([fmt(r), fmt({ '-': b - a, '/': b / a, '^': b ** a }[t])].filter((v, k, x) => x.indexOf(v) === k)).map(String), answer: 0, explain: `ตัวที่ pop ทีหลัง (${fmt(a)}) อยู่ทางซ้าย: ${fmt(a)} ${t} ${fmt(b)} = ${fmt(r)}` } : null;
        if (ask) { ask.answer = ask.options.indexOf(String(fmt(r))); asked2++; }
        vs.push(r);
        snap2({ i, push: true, ask: ask && ask.options.length > 1 ? ask : null, caption: `<b>${t}</b> → pop b = ${fmt(b)}, pop a = ${fmt(a)} → a ${t} b = ${fmt(a)} ${t} ${fmt(b)} = <b>${fmt(r)}</b> → push` });
      }
      snap2({ i: P.length, end: true, result: vs[0], caption: `อ่านจบ ค่าที่เหลือในสแตกคือคำตอบ = <b>${fmt(vs[0])}</b>` });
      S = { T, P };
      return f;
    };
    const render = (fr) => {
      phase.textContent = fr.phase === 1 ? 'ขั้นที่ 1: แปลงเป็น Postfix' : 'ขั้นที่ 2: คำนวณ Postfix';
      $('[data-inlabel]', host).textContent = fr.phase === 1 ? 'Infix (อินพุต)' : 'Postfix (อินพุต)';
      $('[data-outlabel]', host).textContent = fr.phase === 1 ? 'ผลลัพธ์ Postfix' : 'ผลลัพธ์';
      toks.replaceChildren(...fr.T.map((t, k) => el('span', { class: 'ch tok' + (k < fr.i ? ' is-past' : '') + (k === fr.i ? (fr.err ? ' is-bad' : ' is-cur') : '') }, t)));
      col.replaceChildren(stackCol(fr.ops.map(fmt), { cls: fr.push ? { [fr.ops.length - 1]: 'is-cur' } : {}, label: fr.phase === 1 ? 'สแตกตัวดำเนินการ' : 'สแตกตัวเลข' }));
      if (fr.phase === 1) outBox.replaceChildren(...(fr.out.length ? fr.out.map((t, k) => el('span', { class: 'ch tok' + (fr.newOut && k === fr.out.length - 1 ? ' is-cur' : ' is-ok') }, t)) : [el('span', { class: 'muted small' }, 'ยังไม่มี')]));
      else outBox.replaceChildren(fr.end ? el('span', { class: 'pf-result' }, '= ' + fmt(fr.result)) : el('span', { class: 'muted small' }, 'รอคำนวณ…'));
      $('[data-res]', host).textContent = S.P ? 'Postfix: ' + S.P.join(' ') : '';
    };
    const st = new Stepper(host, { build, render, interval: 1000 });
    inp.addEventListener('change', () => st.rebuild());
    host.querySelectorAll('[data-pf]').forEach((b) => b.addEventListener('click', () => { inp.value = b.dataset.pf; st.rebuild(); }));
  }

  /* ---------------------------------------------------------
     4.3 การเรียกซ้ำ: Call Stack + ต้นไม้การเรียก
     --------------------------------------------------------- */
  function demoRecur() {
    const host = $('#demo-recur'); if (!host) return;
    const selF = $('#rc-fn', host), selN = $('#rc-n', host);
    const stackBox = el('div', { class: 'cs' });
    const treeBox = el('div');
    const vars = varPanel([['calls', 'เรียกแล้ว (ครั้ง)'], ['depth', 'ความลึก Call Stack'], ['maxd', 'ลึกสุด']]);
    const CODE = {
      fact: py('def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n - 1)'),
      fib: py('def fib(n):\n    if n <= 1:\n        return n\n    return fib(n - 1) + fib(n - 2)'),
    };
    const code = codeView(CODE.fact, 'โค้ด Python');
    stageOf(host).append(el('div', { class: 'split' },
      el('div', { class: 'stack-v' }, el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'ต้นไม้การเรียก (Recursion tree)')), treeBox), vars.el),
      el('div', { class: 'stack-v' }, code.el, el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'Call Stack (บนสุด = กำลังทำงาน)')), stackBox))));
    let S;
    const build = () => {
      const fn = selF.value;
      const n = +selN.value;
      // สร้างต้นไม้การเรียกทั้งหมดก่อน เพื่อจัดตำแหน่ง
      let idc = 0;
      const nodes = [];
      const mkTree = (k, depth) => {
        const node = { id: idc++, k, depth, kids: [] };
        nodes.push(node);
        if (fn === 'fact') { if (k > 1) node.kids.push(mkTree(k - 1, depth + 1)); }
        else if (k > 1) { node.kids.push(mkTree(k - 1, depth + 1)); node.kids.push(mkTree(k - 2, depth + 1)); }
        return node;
      };
      const rootN = mkTree(n, 0);
      let leaf = 0;
      const place = (nd) => {
        if (!nd.kids.length) { nd.lx = leaf++; return nd.lx; }
        const xs = nd.kids.map(place);
        nd.lx = (xs[0] + xs[xs.length - 1]) / 2;
        return nd.lx;
      };
      place(rootN);
      const maxDepth = Math.max(...nodes.map((x) => x.depth));
      const W = 460, H = Math.max(180, 60 + maxDepth * 62);
      const span = Math.max(1, leaf - 1);
      const gnodes = nodes.map((x) => ({ id: x.id, x: leaf === 1 ? W / 2 : 40 + (x.lx / span) * (W - 80), y: 32 + x.depth * 62, label: `${fn === 'fact' ? 'f' : 'F'}(${x.k})` }));
      const gedges = [];
      nodes.forEach((x) => x.kids.forEach((c) => gedges.push({ a: x.id, b: c.id })));
      const gv = DSA.graphView({ w: W, h: H, nodes: gnodes, edges: gedges, r: 21, cls: 'gv-small', label: 'ต้นไม้การเรียกฟังก์ชัน' });
      treeBox.replaceChildren(gv.el);
      // จำลองการทำงานทีละขั้น
      const f = [];
      const stack = []; // {id, k, line, a, b}
      const status = {}; // id -> 'call' | 'wait' | 'done'
      const ret = {};
      let calls = 0, maxd = 0;
      const snap = (o) => f.push({ stack: stack.map((x) => ({ ...x })), status: { ...status }, ret: { ...ret }, calls, maxd, ...o });
      let firstBase = true;
      const run = (nd) => {
        calls++;
        stack.push({ id: nd.id, k: nd.k, note: '' });
        maxd = Math.max(maxd, stack.length);
        status[nd.id] = 'cur';
        snap({ line: 1, cur: nd.id, caption: `เรียก ${fn}(${nd.k}) → push เฟรมใหม่ลง Call Stack (ความลึก ${stack.length})` });
        const isBase = nd.k <= 1;
        snap({ line: 2, cur: nd.id, caption: `ตรวจกรณีฐาน: n = ${nd.k} ${isBase ? '≤ 1 จริง' : '≤ 1 ไม่จริง ต้องเรียกซ้ำ'}` });
        let v;
        if (isBase) {
          v = fn === 'fact' ? 1 : nd.k;
          const ask = firstBase ? { q: `${fn}(${nd.k}) เป็นกรณีฐาน จะคืนค่าเท่าใด`, options: fn === 'fact' ? ['0', '1', String(nd.k + 1)] : ['0', '1', '2'], answer: fn === 'fact' ? 1 : nd.k, explain: fn === 'fact' ? '0! = 1! = 1' : 'fib(0) = 0, fib(1) = 1' } : null;
          firstBase = false;
          status[nd.id] = 'done'; ret[nd.id] = v;
          snap({ line: 3, cur: nd.id, ask, caption: `กรณีฐาน → return <b>${v}</b> ทันที ไม่ต้องเรียกต่อ` });
        } else if (fn === 'fact') {
          stack[stack.length - 1].note = `รอ ${nd.k} × fact(${nd.k - 1})`;
          status[nd.id] = 'wait';
          const sub = run(nd.kids[0]);
          status[nd.id] = 'cur';
          v = nd.k * sub;
          stack[stack.length - 1].note = `${nd.k} × ${sub}`;
          snap({ line: 4, cur: nd.id, caption: `ได้ fact(${nd.k - 1}) = ${sub} กลับมา → คำนวณ ${nd.k} × ${sub} = <b>${v}</b>` });
          status[nd.id] = 'done'; ret[nd.id] = v;
        } else {
          stack[stack.length - 1].note = `รอ fib(${nd.k - 1})`;
          status[nd.id] = 'wait';
          const a = run(nd.kids[0]);
          status[nd.id] = 'cur';
          stack[stack.length - 1].note = `${a} + รอ fib(${nd.k - 2})`;
          snap({ line: 4, cur: nd.id, caption: `fib(${nd.k - 1}) = ${a} แล้ว ต่อไปเรียก fib(${nd.k - 2})` });
          status[nd.id] = 'wait';
          const b = run(nd.kids[1]);
          status[nd.id] = 'cur';
          v = a + b;
          stack[stack.length - 1].note = `${a} + ${b}`;
          snap({ line: 4, cur: nd.id, caption: `fib(${nd.k - 2}) = ${b} → คืนค่า ${a} + ${b} = <b>${v}</b>` });
          status[nd.id] = 'done'; ret[nd.id] = v;
        }
        stack.pop();
        snap({ line: 0, cur: stack.length ? stack[stack.length - 1].id : null, popped: nd.id, caption: `${fn}(${nd.k}) คืนค่า ${v} → pop เฟรมออก${stack.length ? ` กลับไปที่ ${fn}(${stack[stack.length - 1].k})` : ' Call Stack ว่างแล้ว'}` });
        return v;
      };
      snap({ line: 0, cur: null, caption: `เรียก ${fn}(${n}) จากโปรแกรมหลัก` });
      const result = run(rootN);
      const ans = String(result);
      const opts = DSA.shuffle([...new Set([ans, String(result + (fn === 'fact' ? n : 1)), String(Math.max(0, result - (fn === 'fact' ? result / n : 1))), String(result * 2)])]).slice(0, 4);
      if (!opts.includes(ans)) opts[0] = ans;
      /* ทายผลลัพธ์ตั้งแต่ต้น (ก่อนเห็นการคำนวณ) */
      f[1].ask = { q: `ทายก่อน: ${fn}(${n}) จะได้ผลลัพธ์เท่าใด`, options: opts, answer: opts.indexOf(ans), explain: `${fn}(${n}) = ${result} ดูต่อว่าได้มาอย่างไร` };
      f.push({ ...f[f.length - 1], ask: null, end: true, caption: `ได้ ${fn}(${n}) = <b>${result}</b> เรียกฟังก์ชันทั้งหมด <b>${calls}</b> ครั้ง Call Stack ลึกสุด ${maxd} ชั้น${fn === 'fib' ? ' (สังเกตว่ามีการคำนวณค่าเดิมซ้ำหลายครั้ง)' : ''}` });
      S = { fn, gv, nodes };
      return f;
    };
    const render = (fr) => {
      const node = {}, sub = {};
      S.nodes.forEach((x) => {
        const s = fr.status[x.id];
        if (!s) node[x.id] = 'is-dim';
        else if (s === 'done') { node[x.id] = 'is-ok'; sub[x.id] = '= ' + fr.ret[x.id]; }
        else if (s === 'wait') node[x.id] = 'is-visit';
      });
      if (fr.cur != null && fr.status[fr.cur] !== 'done') node[fr.cur] = 'is-cur';
      S.gv.set({ node, sub });
      stackBox.replaceChildren(...(fr.stack.length ? fr.stack.slice().reverse().map((x, k) => el('div', { class: 'cs-frame' + (k === 0 ? ' is-top' : '') },
        el('b', {}, `${S.fn}(${x.k})`), el('span', {}, `n = ${x.k}`), el('small', {}, x.note || (k === 0 ? 'กำลังทำงาน' : '')))) : [el('div', { class: 'cs-frame is-empty' }, 'ว่าง (โปรแกรมหลัก)')]));
      vars.set({ calls: fr.calls, depth: fr.stack.length, maxd: fr.maxd });
      code.set(fr.line, CODE[S.fn]);
    };
    const st = new Stepper(host, { build, render, interval: 1000 });
    [selF, selN].forEach((c) => c.addEventListener('change', () => st.rebuild()));
  }

  /* ---------------------------------------------------------
     4.4 คิววงกลม
     --------------------------------------------------------- */
  function demoCQueue() {
    const host = $('#demo-cqueue'); if (!host) return;
    const MAX = 6;
    const inp = $('#cq-cmd', host);
    const W = 300, H = 280, R = 92, cx = W / 2, cy = H / 2;
    const ring = el('div');
    const row = el('div', { class: 'cells cq-row' });
    const vars = varPanel([['front', 'front'], ['rear', 'rear'], ['count', 'count'], ['ret', 'ค่าที่คืน']]);
    const code = codeView(py('def enqueue(x):\n    if count == MAX: raise Overflow\n    A[rear] = x\n    rear = (rear + 1) % MAX\n    count += 1\n\ndef dequeue():\n    if count == 0: raise Underflow\n    x = A[front]\n    front = (front + 1) % MAX\n    count -= 1\n    return x'), 'โค้ด Python (ย่อ)');
    stageOf(host).append(el('div', { class: 'split' },
      el('div', { class: 'stack-v' }, ring, el('div', {}, el('div', { class: 'memhead' }, el('span', {}, `อาร์เรย์จริง A[0..${MAX - 1}]`)), row), vars.el),
      code.el));
    const gnodes = Array.from({ length: MAX }, (_, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / MAX;
      return { id: i, x: cx + R * Math.cos(a), y: cy + R * Math.sin(a), sdx: 40 * Math.cos(a), sdy: 36 * Math.sin(a) };
    });
    const gedges = gnodes.map((n) => ({ a: n.id, b: (n.id + 1) % MAX, dir: true }));
    const gv = DSA.graphView({ w: W, h: H, nodes: gnodes, edges: gedges, r: 24, cls: 'gv-ring', label: 'คิววงกลม' });
    ring.append(gv.el);
    const parse = (s) => s.split(/[,;\n]+/).map((t) => t.trim().toLowerCase()).filter(Boolean).map((t) => {
      const m = t.match(/^(enq|enqueue)\s*\(?\s*(-?\d+)\s*\)?$|^(deq|dequeue)\s*(\(\s*\))?$/);
      if (!m) return { bad: t };
      return m[1] ? { op: 'enq', x: +m[2] } : { op: 'deq' };
    }).slice(0, 16);
    const build = () => {
      const A = Array(MAX).fill(null);
      let front = 0, rear = 0, count = 0, asked = 0;
      const f = [];
      const snap = (o) => f.push({ A: A.slice(), front, rear, count, ...o });
      snap({ line: 0, caption: `คิวว่าง front = 0, rear = 0, count = 0 · rear คือช่องที่จะใส่ข้อมูลตัวถัดไป` });
      parse(inp.value).forEach((c) => {
        if (c.bad) { snap({ line: 0, err: true, caption: `ไม่รู้จักคำสั่ง "${c.bad}" ใช้ enq x หรือ deq` }); return; }
        if (c.op === 'enq') {
          if (count === MAX) { snap({ line: 2, err: true, caption: `enqueue(${c.x}) ไม่ได้: count = ${MAX} คิวเต็ม เกิด <b>Queue Overflow</b>` }); return; }
          A[rear] = c.x;
          snap({ line: 3, hl: rear, caption: `enqueue(${c.x}): วางที่ A[rear] = A[${rear}]` });
          const nr = (rear + 1) % MAX;
          const ask = rear === MAX - 1 && asked < 1 ? { q: `rear = ${rear} คำนวณ (rear + 1) % ${MAX} ได้เท่าใด`, options: [String(MAX), '0', String(rear)], answer: 1, explain: `(${rear} + 1) % ${MAX} = 0 วนกลับไปช่องแรก` } : null;
          if (ask) asked++;
          rear = nr; count++;
          snap({ line: 4, hl: (rear + MAX - 1) % MAX, ask, chg: ['rear', 'count'], caption: `rear = (${(rear + MAX - 1) % MAX} + 1) % ${MAX} = <b>${rear}</b>${rear === 0 ? ' ← วนกลับไปต้นอาร์เรย์!' : ''} · count = ${count}` });
        } else {
          if (count === 0) { snap({ line: 8, err: true, caption: 'dequeue() ไม่ได้: count = 0 คิวว่าง เกิด <b>Queue Underflow</b>' }); return; }
          const x = A[front];
          snap({ line: 9, out: front, caption: `dequeue(): อ่าน x = A[front] = A[${front}] = <b>${x}</b> (คนที่มาก่อนสุด)` });
          A[front] = null;
          const of = front;
          front = (front + 1) % MAX; count--;
          snap({ line: 10, ret: x, chg: ['front', 'count', 'ret'], caption: `front = (${of} + 1) % ${MAX} = <b>${front}</b> · count = ${count} · คืนค่า ${x}` });
        }
      });
      snap({ line: 0, end: true, caption: `จบ: ข้อมูลในคิวจาก front ไป rear = [${Array.from({ length: count }, (_, k) => A[(front + k) % MAX]).join(', ')}] ทุกคำสั่งเป็น <b>O(1)</b> และไม่เสียช่องว่างด้านหน้าเลย` });
      return f;
    };
    const render = (fr) => {
      const node = {}, sub = {}, badge = {};
      gnodes.forEach((n) => {
        n.label = fr.A[n.id] == null ? '' : fr.A[n.id];
        node[n.id] = fr.A[n.id] == null ? 'is-dim' : 'is-visit';
        sub[n.id] = `[${n.id}]`;
      });
      if (fr.hl != null) node[fr.hl] = 'is-cur';
      if (fr.out != null) node[fr.out] = 'is-cmp';
      const tags = {};
      (tags[fr.front] = tags[fr.front] || []).push('F');
      (tags[fr.rear] = tags[fr.rear] || []).push('R');
      Object.entries(tags).forEach(([k, v]) => { badge[k] = v.join(' '); });
      gv.setGraph(gnodes, gedges, { node, sub, badge });
      row.replaceChildren(...fr.A.map((v, j) => {
        let c = 'cell' + (v == null ? ' is-empty' : ' is-acc');
        if (fr.hl === j) c = 'cell is-cur';
        if (fr.out === j) c = 'cell is-cmp';
        const p = [j === fr.front ? 'F' : '', j === fr.rear ? 'R' : ''].filter(Boolean).join(' ');
        return el('div', { class: 'cellbox' }, el('div', { class: c }, v ?? ''), el('span', { class: 'idx' }, `[${j}]`), el('span', { class: 'ptr' + (p ? ' hl' : '') }, p));
      }));
      vars.set({ front: fr.front, rear: fr.rear, count: fr.count, ret: fr.ret }, fr.chg || []);
      code.set(fr.line);
    };
    const st = new Stepper(host, { build, render, interval: 1100 });
    $('#cq-run', host).addEventListener('click', () => { st.rebuild(); st.play(); });
    inp.addEventListener('change', () => st.rebuild());
  }

  /* ---------------------------------------------------------
     4.5 คิวลำดับความสำคัญ (ห้องฉุกเฉิน)
     --------------------------------------------------------- */
  function demoPQ() {
    const host = $('#demo-pq'); if (!host) return;
    const EVENTS = [
      { name: 'ต้น', lv: 3 }, { name: 'ฝน', lv: 2 }, { name: 'บีม', lv: 1 }, { serve: true },
      { name: 'ปอ', lv: 3 }, { name: 'แนน', lv: 1 }, { serve: true }, { serve: true }, { serve: true }, { serve: true },
    ];
    const qrow = el('div', { class: 'pq-row' });
    const served = el('ol', { class: 'jo-out' });
    stageOf(host).append(el('div', { class: 'split' },
      el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'คิว (หัวแถวอยู่ซ้าย เรียงตามระดับ แล้วตามลำดับที่มา)')), qrow),
      el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'ลำดับที่ได้รับการรักษา')), served)));
    const build = () => {
      const q = [], done = [];
      const f = [];
      let order = 0, asked = 0;
      const snap = (o) => f.push({ q: q.map((x) => ({ ...x })), done: done.slice(), ...o });
      snap({ caption: 'ห้องฉุกเฉินใช้คิวลำดับความสำคัญ: ผู้ป่วยระดับ 1 ได้ก่อนเสมอ ถ้าระดับเท่ากันใครมาก่อนได้ก่อน' });
      EVENTS.forEach((e) => {
        if (e.serve) {
          if (!q.length) return;
          const p = q[0];
          snap({ hi: 0, cls: 'is-ok', caption: `แพทย์ว่าง → dequeue หัวแถว: <b>${p.name}</b> (ระดับ ${p.lv}) ใช้ O(1) เพราะลิสต์เรียงไว้แล้ว`,
            ask: asked < 1 ? (() => { asked++; const opts = DSA.shuffle(q.map((x) => x.name)).slice(0, 3); if (!opts.includes(p.name)) opts[0] = p.name; return { q: 'แพทย์ว่างแล้ว ใครจะได้รับการรักษาก่อน', options: opts, answer: opts.indexOf(p.name), explain: `${p.name} ระดับ ${p.lv} สำคัญที่สุดและมาก่อน` }; })() : null });
          q.shift(); done.push(p);
          return;
        }
        const p = { name: e.name, lv: e.lv, ord: order++ };
        snap({ incoming: p, caption: `${p.name} มาถึง ระดับ ${p.lv} → หาตำแหน่งแทรกจากหัวแถว` });
        let k = 0, cmp = 0;
        while (k < q.length && q[k].lv <= p.lv) {
          cmp++;
          snap({ incoming: p, hi: k, cls: 'is-cmp', caption: `${q[k].name} ระดับ ${q[k].lv} ≤ ${p.lv} → ${p.name} ต้องอยู่หลัง ${q[k].name}` });
          k++;
        }
        if (k < q.length) { cmp++; snap({ incoming: p, hi: k, cls: 'is-cmp', caption: `${q[k].name} ระดับ ${q[k].lv} > ${p.lv} → แทรก ${p.name} ไว้ข้างหน้า ${q[k].name}` }); }
        q.splice(k, 0, p);
        snap({ hi: k, cls: 'is-cur', caption: `แทรก ${p.name} ที่ตำแหน่ง ${k} (เปรียบเทียบ ${cmp} ครั้ง) · กรณีแย่สุดต้องเทียบทั้งแถว การแทรกแบบลิสต์เรียงจึงเป็น O(n)` });
      });
      snap({ end: true, caption: `รักษาครบ: ${done.map((x) => `${x.name}(${x.lv})`).join(' → ')} · ฮีปในหน่วยที่ 5 ทำให้ทั้งแทรกและนำออกเป็น O(log n)` });
      return f;
    };
    const card = (p, c) => el('div', { class: 'pq-card lv' + p.lv + (c ? ' ' + c : '') }, el('b', {}, p.name), el('small', {}, 'ระดับ ' + p.lv));
    const render = (fr) => {
      qrow.replaceChildren(
        ...(fr.incoming ? [el('div', { class: 'pq-in' }, card(fr.incoming, 'is-new'), el('span', {}, 'มาใหม่ →'))] : []),
        ...(fr.q.length ? fr.q.map((p, k) => card(p, k === fr.hi ? fr.cls : '')) : [el('span', { class: 'muted small' }, 'คิวว่าง')]));
      served.replaceChildren(...(fr.done.length ? fr.done.map((p) => el('li', {}, `${p.name} (ระดับ ${p.lv})`)) : [el('li', { class: 'muted' }, 'ยังไม่มี')]));
    };
    new Stepper(host, { build, render, interval: 1300 });
  }

  /* ---------------------------------------------------------
     4.6 เกม: จำลองคิวร้านชานม
     --------------------------------------------------------- */
  function mulberry32(a) {
    return () => {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function simulateShop(counters, rate, seed, minutes = 30) {
    /* สร้างลูกค้าทั้งวันไว้ก่อน (เวลามาถึงและเวลาชง) เพื่อให้เทียบจำนวนเคาน์เตอร์กับลูกค้าชุดเดียวกัน */
    const rng = mulberry32(seed);
    const custs = [];
    let id = 0;
    for (let m = 0; m < minutes; m++) for (let k = 0; k < 2; k++) if (rng() < rate / 2) custs.push({ id: ++id, arrive: m, service: 2 + Math.floor(rng() * 3) });
    const q = [];
    const desk = Array.from({ length: counters }, () => null); // {id, left, total}
    const frames = [];
    const waits = [];
    let t = 0, maxQ = 0, next = 0;
    while (t < minutes || q.length || desk.some(Boolean)) {
      const arrivals = [];
      while (next < custs.length && custs[next].arrive === t) { q.push(custs[next]); arrivals.push(custs[next].id); next++; }
      const started = [];
      desk.forEach((d, i) => {
        if (!d && q.length) {
          const c = q.shift();
          const total = c.service;
          desk[i] = { id: c.id, left: total, total, wait: t - c.arrive };
          waits.push(t - c.arrive);
          started.push(c.id);
        }
      });
      maxQ = Math.max(maxQ, q.length);
      frames.push({ t, q: q.map((c) => ({ id: c.id, w: t - c.arrive })), desk: desk.map((d) => (d ? { ...d } : null)), arrivals, started, served: waits.length, avg: waits.length ? waits.reduce((a, b) => a + b, 0) / waits.length : 0, maxQ });
      desk.forEach((d, i) => { if (d) { d.left--; if (d.left === 0) desk[i] = null; } });
      t++;
      if (t > 120) break;
    }
    return { frames, avg: waits.length ? waits.reduce((a, b) => a + b, 0) / waits.length : 0, served: waits.length, maxQ, total: id };
  }
  function gameShop() {
    const host = $('#game-shop'); if (!host) return;
    const selC = $('#sh-c', host), selR = $('#sh-rate', host);
    let seed = 20261214;
    const line = el('div', { class: 'shop-q' });
    const desks = el('div', { class: 'shop-desks' });
    const vars = varPanel([['t', 'นาทีที่'], ['q', 'ยาวคิว (คน)'], ['served', 'ได้รับบริการ'], ['avg', 'รอเฉลี่ย (นาที)']]);
    const board = el('div', { class: 'shop-board' });
    stageOf(host).append(el('div', { class: 'stack-v' },
      el('div', { class: 'shop' },
        el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'แถวรอ (คิว) · หัวแถวอยู่ขวา'), el('span', {}, 'ตัวเลขเล็ก = นาทีที่รอแล้ว')), line),
        el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'เคาน์เตอร์')), desks)),
      vars.el, board));
    let R;
    const build = () => {
      const c = +selC.value, rate = +selR.value;
      R = simulateShop(c, rate, seed);
      // ตารางเปรียบเทียบ 1–4 เคาน์เตอร์ กับวันเดียวกัน (แสดงตอนจบ)
      R.compare = [1, 2, 3, 4].map((k) => ({ k, ...simulateShop(k, rate, seed) }));
      const best = R.compare.find((x) => x.avg <= 3);
      R.best = best ? best.k : null;
      const f = R.frames.map((fr) => ({ ...fr, caption: shopCaption(fr) }));
      const opts = ['1', '2', '3', '4'];
      f[0].ask = { q: `ทายก่อนเริ่ม: วันนี้ (${selR.selectedOptions[0].text}) ต้องเปิดอย่างน้อยกี่เคาน์เตอร์ ลูกค้าจึงรอเฉลี่ยไม่เกิน 3 นาที`, options: opts, answer: R.best ? R.best - 1 : 3, explain: R.best ? `อย่างน้อย ${R.best} เคาน์เตอร์ (ดูตารางเปรียบเทียบตอนจบ)` : 'แม้ 4 เคาน์เตอร์ก็ยังรอเกิน 3 นาที เลือก 4 ได้ใกล้ที่สุด' };
      // ย้ายคำถามไปเฟรมที่ 2 เพื่อให้ถามก่อนเริ่มเล่น
      if (f.length > 1) { f[1].ask = f[0].ask; f[0].ask = null; }
      const last = f[f.length - 1];
      const ok = R.avg <= 3;
      last.end = true;
      last.caption = `ปิดร้าน: ลูกค้า ${R.served} คน รอเฉลี่ย <b>${R.avg.toFixed(2)} นาที</b> คิวยาวสุด ${R.maxQ} คน → ${ok ? (R.best === c ? '<b>ผ่านเป้าหมาย</b> ด้วยจำนวนเคาน์เตอร์ที่น้อยที่สุด!' : `ผ่านเป้าหมาย แต่เปิดแค่ ${R.best} เคาน์เตอร์ก็พอ (ประหยัดกว่า)`) : '<b>ยังไม่ผ่าน</b> ลูกค้ารอนานเกินไป ลองเพิ่มเคาน์เตอร์'}`;
      last.verdict = ok && R.best === c ? 'win' : ok ? 'ok' : 'bad';
      return f;
    };
    function shopCaption(fr) {
      const parts = [`นาทีที่ ${fr.t}:`];
      if (fr.arrivals.length) parts.push(`ลูกค้า #${fr.arrivals.join(', #')} เข้าคิว (enqueue)`);
      if (fr.started.length) parts.push(`เคาน์เตอร์ว่างเรียก #${fr.started.join(', #')} (dequeue)`);
      if (!fr.arrivals.length && !fr.started.length) parts.push(fr.q.length ? 'ทุกเคาน์เตอร์ไม่ว่าง ลูกค้าในคิวต้องรอต่อ' : 'ไม่มีลูกค้าใหม่');
      return parts.join(' ');
    }
    const render = (fr) => {
      line.replaceChildren(...(fr.q.length ? fr.q.slice().reverse().map((c) => el('div', { class: 'cust' + (fr.arrivals.includes(c.id) ? ' is-new' : '') + (c.w >= 4 ? ' is-angry' : c.w >= 2 ? ' is-warn' : '') }, el('b', {}, '#' + c.id), el('small', {}, c.w + 'น.'))) : [el('span', { class: 'muted small' }, 'ไม่มีคนรอ')]));
      desks.replaceChildren(...fr.desk.map((d, i) => el('div', { class: 'desk' + (d ? ' is-busy' : '') },
        el('span', {}, 'เคาน์เตอร์ ' + (i + 1)),
        d ? el('b', { class: fr.started.includes(d.id) ? 'is-new' : '' }, '#' + d.id) : el('b', { class: 'muted' }, 'ว่าง'),
        el('div', { class: 'desk-bar' }, el('i', { style: { width: d ? ((d.total - d.left) / d.total * 100) + '%' : '0%' } })))));
      vars.set({ t: fr.t, q: fr.q.length, served: fr.served, avg: fr.avg.toFixed(2) });
      if (fr.end) {
        board.hidden = false;
        board.className = 'shop-board ' + fr.verdict;
        board.replaceChildren(el('table', { class: 'tbl-mini' },
          el('thead', {}, el('tr', {}, el('th', {}, 'เคาน์เตอร์ (วันเดียวกัน)'), el('th', {}, 'ลูกค้า'), el('th', {}, 'รอเฉลี่ย (นาที)'), el('th', {}, 'คิวยาวสุด'), el('th', {}, 'ผ่าน ≤ 3 นาที'))),
          el('tbody', {}, R.compare.map((x) => el('tr', { class: x.k === +selC.value ? 'is-hl' : '' },
            el('td', {}, x.k), el('td', {}, x.served), el('td', { class: x.avg <= 3 ? 'is-ok' : '' }, x.avg.toFixed(2)), el('td', {}, x.maxQ), el('td', {}, x.avg <= 3 ? '✓' : '✕'))))));
        if (fr.verdict === 'win') DSA.celebrate(board);
      } else board.hidden = true;
    };
    const st = new Stepper(host, { build, render, interval: 650 });
    [selC, selR].forEach((c) => c.addEventListener('change', () => st.rebuild()));
    $('#sh-day', host).addEventListener('click', () => { seed = Math.floor(Math.random() * 1e9); st.rebuild(); });
  }

  /* ---------------------------------------------------------
     แบบทดสอบท้ายหน่วยที่ 4
     --------------------------------------------------------- */
  const QUIZ = [
    { q: 'สแตกทำงานตามหลักการใด', options: ['FIFO', 'LIFO', 'เรียงตามค่า', 'สุ่ม'], answer: 1,
      explain: 'Last In, First Out ใส่ทีหลังออกก่อน' },
    { q: 'push 4, push 7, pop, push 2, push 9, pop, pop แล้วค่าบนสุดของสแตกคือ', options: ['4', '7', '2', '9'], answer: 0,
      explain: '[4] → [4,7] → [4] → [4,2] → [4,2,9] → [4,2] → [4] บนสุดคือ 4' },
    { q: 'สแตกด้วยอาร์เรย์ขนาด MAX ใช้ top เริ่มที่ −1 สแตกเต็มเมื่อใด', options: ['top = 0', 'top = −1', 'top = MAX − 1', 'top = MAX + 1'], answer: 2,
      explain: 'ช่องสุดท้ายคือ A[MAX − 1] เมื่อ top ถึงช่องนี้จะ push ต่อไม่ได้ (Overflow)' },
    { q: 'นิพจน์ใดมีวงเล็บ<b>ไม่สมดุล</b>', options: ['( [ ] )', '{ ( ) [ ] }', '( [ ) ]', '[ { } ( ) ]'], answer: 2,
      explain: 'เจอ ) แต่บนสุดของสแตกคือ [ ไม่ใช่คู่กัน' },
    { q: 'Postfix ของ <code>A + B * C</code> คือ', options: ['A B + C *', 'A B C * +', '+ A * B C', 'A B C + *'], answer: 1,
      explain: '* สำคัญกว่า + จึงคำนวณ B * C ก่อน: A (B C *) +' },
    { q: 'Postfix ของ <code>(A + B) * C</code> คือ', options: ['A B C + *', 'A B + C *', 'A + B C *', '* + A B C'], answer: 1,
      explain: 'วงเล็บบังคับให้ A + B ก่อน: (A B +) C *' },
    { q: 'คำนวณ Postfix <code>6 2 / 3 *</code> ได้เท่าใด', options: ['1', '4', '9', '36'], answer: 2,
      explain: '6 / 2 = 3 แล้ว 3 * 3 = 9' },
    { q: 'คำนวณ Postfix <code>8 5 -</code> เมื่อ pop ได้ 5 ก่อน แล้ว 8 ผลลัพธ์คือ', options: ['−3', '3', '13', '40'], answer: 1,
      explain: 'ตัวที่ pop ทีหลังอยู่ซ้าย: 8 − 5 = 3' },
    { q: 'ฟังก์ชันเรียกซ้ำที่ไม่มีกรณีฐานจะเกิดอะไรขึ้น', options: ['คืนค่า 0', 'ทำงานเร็วขึ้น', 'เรียกไม่รู้จบจน Call Stack ล้น (RecursionError)', 'คอมไพเลอร์เติมกรณีฐานให้เอง'], answer: 2,
      explain: 'ทุกการเรียกจะ push เฟรมเพิ่มจนเกินขีดจำกัดของ Call Stack' },
    { q: 'คิววงกลมขนาด 6 ช่อง rear = 5 หลัง enqueue อีก 1 ค่า rear จะเป็นเท่าใด', options: ['6', '0', '5', '1'], answer: 1,
      explain: '(5 + 1) % 6 = 0 วนกลับไปช่องแรก' },
    { q: 'โครงสร้างใดเหมาะกับ "คิวงานพิมพ์ที่ส่งมาก่อนพิมพ์ก่อน"', options: ['สแตก', 'คิว', 'ทรี', 'กราฟ'], answer: 1,
      explain: 'มาก่อนได้ก่อน (FIFO) คือคิว' },
    { q: 'ทำไมไม่ควรใช้ <code>list.pop(0)</code> เป็น dequeue ใน Python', options: ['เพราะ pop(0) คืนค่าผิด', 'เพราะต้องเลื่อนข้อมูลทุกตัว เป็น O(n)', 'เพราะ list ไม่มีเมธอด pop', 'เพราะคิวต้องเรียงข้อมูลเสมอ'], answer: 1,
      explain: 'ลบช่องแรกของอาร์เรย์ต้องเลื่อนทุกตัว ใช้ collections.deque.popleft() ที่เป็น O(1)' },
  ];

  demoStack();
  demoBrackets();
  demoPostfix();
  demoRecur();
  demoCQueue();
  demoPQ();
  gameShop();
  DSA.quiz('#quiz-u4', QUIZ);
  DSA.initLessonNav(root.querySelector('.lessonnav-in'));
})();
