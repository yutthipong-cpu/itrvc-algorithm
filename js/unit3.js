/* =========================================================
   หน่วยที่ 3 ลิงค์ลิสต์ — เนื้อหา แอนิเมชัน เกม และแบบทดสอบ
   เนื้อหา HTML อยู่ในไฟล์นี้ แล้วใส่ลง <main id="unit-3"> ด้วย DSA.mount
   ========================================================= */
'use strict';

(() => {
  const { el, svg, Stepper, codeView, varPanel, py } = DSA;

  const HTML = `
  <section class="wrap unit-hero">
    <p class="crumbs"><a href="#home">ภาพรวมรายวิชา</a> / หน่วยที่ 3</p>
    <p class="eyebrow">หน่วยที่ 3 · สัปดาห์ที่ 3</p>
    <h1>ลิงค์ลิสต์</h1>
    <p class="lead">อาร์เรย์ต้องอยู่ติดกัน การแทรกตรงกลางจึงต้องเลื่อนข้อมูลทั้งแถว ลิงค์ลิสต์แก้ปัญหานี้ด้วยการให้ข้อมูลแต่ละตัว<b>จำที่อยู่ของตัวถัดไป</b>ไว้เอง ข้อมูลจึงกระจายอยู่ตรงไหนของหน่วยความจำก็ได้ และการแทรกหรือลบทำได้ด้วยการเปลี่ยนตัวชี้เพียง 1–2 ตัว</p>
    <div class="unit-meta">
      <span>5 ชั่วโมง</span><span>ทฤษฎี 1 · ปฏิบัติ 4</span><span>5 หัวข้อ · 4 แอนิเมชัน · 1 เกม</span><span>ใบงาน 4 · แบบทดสอบ 12 ข้อ</span>
    </div>
    <div class="grid-2" style="margin-top: 12px;">
      <div class="panel">
        <h3>สมรรถนะประจำหน่วย</h3>
        <p class="muted">สร้างและจัดการลิงค์ลิสต์ทางเดียว สองทาง และวงกลม และเลือกใช้ลิงค์ลิสต์หรืออาร์เรย์ให้เหมาะกับงานได้ (สอดคล้องกับสมรรถนะรายวิชาข้อ 1 และ 2)</p>
      </div>
      <div class="panel">
        <h3>จุดประสงค์เชิงพฤติกรรม</h3>
        <ol class="numlist small">
          <li><span>อธิบายโครงสร้างของโหนดและการเชื่อมโยงด้วยตัวชี้ได้</span></li>
          <li><span>เขียนโปรแกรมแทรก ลบ ค้นหา และท่องลิงค์ลิสต์ทางเดียวได้</span></li>
          <li><span>อธิบายการเปลี่ยนตัวชี้เมื่อแทรก/ลบในลิงค์ลิสต์สองทางได้</span></li>
          <li><span>ประยุกต์ลิงค์ลิสต์วงกลมแก้ปัญหาที่วนรอบได้</span></li>
          <li><span>เปรียบเทียบประสิทธิภาพของอาร์เรย์กับลิงค์ลิสต์ได้</span></li>
        </ol>
      </div>
    </div>
  </section>

  <nav class="lessonnav" aria-label="หัวข้อในหน่วยที่ 3">
    <div class="wrap lessonnav-in">
      <a href="#u3-1"><b>3.1</b>โหนดและตัวชี้</a>
      <a href="#u3-2"><b>3.2</b>ลิงค์ลิสต์ทางเดียว</a>
      <a href="#u3-3"><b>3.3</b>ลิงค์ลิสต์สองทาง</a>
      <a href="#u3-4"><b>3.4</b>ลิงค์ลิสต์วงกลม</a>
      <a href="#u3-5"><b>3.5</b>อาร์เรย์ หรือ ลิงค์ลิสต์</a>
      <a href="#u3-lab"><b>✎</b>ใบงาน</a>
      <a href="#u3-quiz"><b>?</b>แบบทดสอบ</a>
    </div>
  </nav>

  <div class="wrap">

    <section class="lesson" id="u3-1">
      <div class="lesson-h"><span class="lesson-no">3.1</span><h2>แนวคิดโหนดและตัวชี้<span class="en">Nodes &amp; Pointers</span></h2></div>
      <div class="prose">
        <p><b>ลิงค์ลิสต์ (Linked List)</b> คือลิสต์ที่ประกอบด้วย<b>โหนด (Node)</b> หลายตัวต่อกันเป็นสาย แต่ละโหนดมี 2 ส่วน คือ <b>data</b> เก็บข้อมูล และ <b>next</b> เก็บ<b>ตัวชี้ (pointer/reference)</b> ไปยังโหนดถัดไป โหนดสุดท้ายชี้ไปที่ <code>None</code> (ในภาษา C คือ <code>NULL</code>) เพื่อบอกว่าจบสายแล้ว</p>
        <p>โปรแกรมจำเพียงที่อยู่ของโหนดแรกไว้ในตัวแปร <b>head</b> เมื่อต้องการข้อมูลตัวที่ k ต้องเริ่มที่ head แล้วเดินตาม next ไปทีละโหนด เรียกว่าการ<b>ท่องลิสต์ (Traverse)</b></p>
      </div>
      <dl class="cols">
        <div class="term"><dt>โหนด <small>Node</small></dt><dd>กล่องที่มี data และ next ถูกสร้างขึ้นทีละตัวเมื่อต้องการ (dynamic allocation)</dd></div>
        <div class="term"><dt>ตัวชี้ <small>Pointer / Reference</small></dt><dd>ค่าที่เก็บ<b>ที่อยู่</b>ของโหนดอื่น ไม่ใช่ตัวข้อมูล ใน Python ทุกตัวแปรเป็น reference อยู่แล้ว</dd></div>
        <div class="term"><dt>head / None <small>Head &amp; Null</small></dt><dd>head ชี้โหนดแรก · next ของโหนดสุดท้ายเป็น None · ลิสต์ว่างคือ head = None</dd></div>
      </dl>
      <div class="cols">
        <div class="codeblock"><pre># Python
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None      # ยังไม่ชี้ไปไหน

a = Node(12)
b = Node(7)
a.next = b                # a ชี้ไป b
head = a</pre></div>
        <div class="codeblock"><pre>// ภาษา C
struct Node {
    int data;
    struct Node *next;
};

struct Node *a = malloc(sizeof(struct Node));
a-&gt;data = 12;
a-&gt;next = NULL;</pre></div>
      </div>
      <figure class="bench" id="demo-llmem">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 3.1</span><b>โหนดกระจายอยู่ในหน่วยความจำ แต่เดินตาม next ได้ครบทุกตัว</b></figcaption>
        <div class="legend"><span><i class="lg-cur"></i>โหนดที่ p ชี้อยู่</span><span><i class="lg-dim"></i>เยี่ยมแล้ว</span><span><i class="lg-acc"></i>โหนดของลิสต์</span></div>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 3.1</h4><ul>
        <li>โหนด = data + next · head ชี้โหนดแรก · โหนดสุดท้าย next = None</li>
        <li>โหนดไม่จำเป็นต้องอยู่ติดกัน จึงขยายลิสต์ได้เรื่อย ๆ โดยไม่ต้องจองล่วงหน้า</li>
        <li>เข้าถึงตัวที่ k ต้องเดินจาก head ทีละโหนด จึงเป็น O(n) ไม่ใช่ O(1) แบบอาร์เรย์</li>
      </ul></div>
    </section>

    <section class="lesson" id="u3-2">
      <div class="lesson-h"><span class="lesson-no">3.2</span><h2>ลิงค์ลิสต์ทางเดียว: แทรก ลบ ค้นหา<span class="en">Singly Linked List Operations</span></h2></div>
      <div class="prose">
        <p>หัวใจของลิงค์ลิสต์คือ<b>ลำดับการเปลี่ยนตัวชี้</b> ถ้าเปลี่ยนผิดลำดับ โหนดที่เหลือทั้งสายจะหลุดหายไปทันที เพราะไม่มีใครจำที่อยู่ของมันไว้แล้ว</p>
        <ul>
          <li><b>แทรกหน้าสุด:</b> <code>new.next = head</code> แล้ว <code>head = new</code> ใช้ 2 คำสั่งเสมอ → O(1)</li>
          <li><b>แทรกหลังโหนด p:</b> <code>new.next = p.next</code> <i>ก่อน</i> แล้วจึง <code>p.next = new</code></li>
          <li><b>ลบโหนด cur:</b> ต้องรู้โหนดก่อนหน้า (prev) แล้วให้ <code>prev.next = cur.next</code> คือ "กระโดดข้าม" cur</li>
        </ul>
      </div>
      <figure class="bench" id="demo-sll">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 3.2</span><b>สั่งงานลิงค์ลิสต์ แล้วดูตัวชี้เปลี่ยนทีละคำสั่ง</b></figcaption>
        <div class="bench-tools">
          <label for="sll-op">คำสั่ง</label>
          <select id="sll-op" style="width: 13em;">
            <option value="first">แทรกหน้าสุด insert_first(x)</option>
            <option value="after" selected>แทรกหลังค่า t insert_after(t, x)</option>
            <option value="delete">ลบค่า x delete(x)</option>
            <option value="search">ค้นหา x search(x)</option>
          </select>
          <label for="sll-t" data-tlabel>t =</label>
          <input type="number" id="sll-t" value="7">
          <label for="sll-x">x =</label>
          <input type="number" id="sll-x" value="40">
          <button class="btn btn-sm btn-primary" type="button" id="sll-run">สั่งงาน</button>
          <button class="btn btn-sm" type="button" id="sll-reset">รีเซ็ตลิสต์</button>
        </div>
        <p class="small muted" style="padding: 8px 20px 0;">เล่นจนจบแล้ว ลิสต์ใหม่จะเป็นข้อมูลตั้งต้นของคำสั่งถัดไป (สูงสุด 7 โหนด) เปิด "ทายก่อนดู" ไว้ แล้วลองตอบว่าควรเปลี่ยนตัวชี้ตัวไหนก่อน</p>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <div class="tbl-wrap" style="margin-top: 18px;">
        <table class="t">
          <thead><tr><th>การดำเนินการ</th><th>งานที่ต้องทำ</th><th>Big-O</th></tr></thead>
          <tbody>
            <tr><td>แทรก/ลบหน้าสุด</td><td>เปลี่ยน head และตัวชี้ 1 ตัว</td><td><span class="o-badge cplx-1">O(1)</span></td></tr>
            <tr><td>แทรกหลังโหนด p ที่รู้อยู่แล้ว</td><td>เปลี่ยนตัวชี้ 2 ตัว ไม่ต้องเลื่อนข้อมูล</td><td><span class="o-badge cplx-1">O(1)</span></td></tr>
            <tr><td>หาโหนดที่มีค่า t / ตัวที่ k</td><td>เดินจาก head ทีละโหนด</td><td><span class="o-badge cplx-3">O(n)</span></td></tr>
            <tr><td>ลบค่า x</td><td>เดินหา prev ก่อน แล้วเปลี่ยนตัวชี้ 1 ตัว</td><td><span class="o-badge cplx-3">O(n)</span></td></tr>
            <tr><td>เพิ่มท้ายสุด (ไม่มี tail)</td><td>เดินไปโหนดสุดท้ายก่อน</td><td><span class="o-badge cplx-3">O(n)</span> · มี tail = O(1)</td></tr>
          </tbody>
        </table>
      </div>
      <div class="recap"><h4>สรุปหัวข้อ 3.2</h4><ul>
        <li>แทรก: ต่อสายใหม่ก่อน (new.next = p.next) แล้วค่อยตัดสายเดิม (p.next = new)</li>
        <li>ลบ: prev.next = cur.next · ลบหน้าสุด: head = head.next</li>
        <li>เปลี่ยนตัวชี้เป็น O(1) แต่การเดินหาตำแหน่งเป็น O(n)</li>
      </ul></div>
    </section>

    <section class="lesson" id="u3-3">
      <div class="lesson-h"><span class="lesson-no">3.3</span><h2>ลิงค์ลิสต์สองทาง<span class="en">Doubly Linked List</span></h2></div>
      <div class="prose">
        <p>ลิงค์ลิสต์ทางเดียวเดินย้อนกลับไม่ได้ และลบโหนดต้องหา prev ก่อนเสมอ <b>ลิงค์ลิสต์สองทาง</b>เพิ่มตัวชี้ <b>prev</b> ในทุกโหนด และเก็บทั้ง <b>head</b> และ <b>tail</b> จึงเดินได้ทั้งไปข้างหน้าและถอยหลัง แลกกับพื้นที่ตัวชี้ที่เพิ่มขึ้นและต้องดูแลตัวชี้ 4 ตัวเมื่อแทรก</p>
        <p>ตัวอย่างการใช้งานจริง: ปุ่มย้อนกลับ/ไปข้างหน้าของเบราว์เซอร์ เพลย์ลิสต์ที่กดเพลงก่อนหน้าได้ และ <code>collections.deque</code> ของ Python</p>
      </div>
      <figure class="bench" id="demo-dll">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 3.3</span><b>แทรก ลบ และเดินถอยหลังในลิงค์ลิสต์สองทาง</b></figcaption>
        <div class="bench-tools">
          <label for="dll-op">คำสั่ง</label>
          <select id="dll-op" style="width: 12em;"><option value="insert" selected>แทรกหลังโหนดที่ k</option><option value="delete">ลบโหนดที่ k</option><option value="back">เดินถอยหลังจาก tail</option></select>
          <label for="dll-k">k =</label>
          <select id="dll-k"><option value="0">0</option><option value="1" selected>1</option><option value="2">2</option><option value="3">3</option></select>
          <span class="small muted">ลิสต์: 5 ⇄ 10 ⇄ 20 ⇄ 30 · ค่าที่แทรก = 15</span>
        </div>
        <div class="legend"><span><i class="lg-cur"></i>ตัวชี้ที่เพิ่งเปลี่ยน / โหนดปัจจุบัน</span><span><i class="lg-acc"></i>next (เส้นบน)</span><span><i class="lg-cmp"></i>prev (เส้นล่าง)</span></div>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 3.3</h4><ul>
        <li>โหนด = prev + data + next · มีทั้ง head และ tail</li>
        <li>แทรกหลัง p: new.prev = p, new.next = p.next, p.next.prev = new, p.next = new</li>
        <li>ลบโหนดที่รู้ตำแหน่งแล้วได้ใน O(1) เพราะรู้ prev อยู่แล้ว</li>
      </ul></div>
    </section>

    <section class="lesson" id="u3-4">
      <div class="lesson-h"><span class="lesson-no">3.4</span><h2>ลิงค์ลิสต์วงกลม<span class="en">Circular Linked List</span></h2></div>
      <div class="prose">
        <p><b>ลิงค์ลิสต์วงกลม</b>ให้ next ของโหนดสุดท้ายชี้กลับไปโหนดแรกแทน None จึงเดินวนได้ไม่สิ้นสุด เหมาะกับงานที่ต้องผลัดกันเป็นรอบ เช่น การแบ่งเวลา CPU แบบ Round Robin การวนตาเล่นเกมกระดาน และเพลย์ลิสต์แบบเล่นซ้ำ</p>
        <p>ระวัง: ลูปท่องลิสต์แบบ <code>while p is not None</code> จะไม่มีวันจบ ต้องหยุดเมื่อ<b>กลับมาถึงโหนดเริ่มต้น</b>แทน</p>
      </div>
      <figure class="bench" id="demo-cll">
        <figcaption class="bench-h"><span class="eyebrow">เกม 3.4</span><b>ล้อมวงนับเลข (ปัญหาโจเซฟัส): ใครจะเป็นคนสุดท้ายที่เหลืออยู่</b></figcaption>
        <div class="bench-tools">
          <label for="jo-n">จำนวนคน n</label>
          <select id="jo-n"><option>5</option><option>6</option><option selected>7</option><option>8</option><option>9</option><option>10</option></select>
          <label for="jo-k">นับถึง k แล้วออก</label>
          <select id="jo-k"><option>2</option><option selected>3</option><option>4</option></select>
        </div>
        <p class="small muted" style="padding: 8px 20px 0;">ทุกคนนั่งล้อมวง เริ่มนับ 1 ที่คนแรก นับไปเรื่อย ๆ ตามเข็มนาฬิกา คนที่นับได้ k ต้องออกจากวง แล้วเริ่มนับ 1 ใหม่ที่คนถัดไป เปิด "ทายก่อนดู" แล้วลองทายว่าใครจะออกและใครจะรอด</p>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 3.4</h4><ul>
        <li>โหนดสุดท้ายชี้กลับไปโหนดแรก ไม่มี None ในลิสต์</li>
        <li>ลบโหนดออกจากวง: prev.next = cur.next เหมือนลิงค์ลิสต์ทางเดียว</li>
        <li>หยุดท่องลิสต์เมื่อกลับมาถึงจุดเริ่มต้น ไม่ใช่เมื่อเจอ None</li>
      </ul></div>
    </section>

    <section class="lesson" id="u3-5">
      <div class="lesson-h"><span class="lesson-no">3.5</span><h2>เปรียบเทียบอาร์เรย์กับลิงค์ลิสต์<span class="en">Array vs Linked List</span></h2></div>
      <div class="tbl-wrap" style="margin-bottom: 18px;">
        <table class="t">
          <thead><tr><th>ประเด็น</th><th>อาร์เรย์</th><th>ลิงค์ลิสต์</th></tr></thead>
          <tbody>
            <tr><td>การจัดเก็บ</td><td>ติดกันเป็นแถว</td><td>กระจาย เชื่อมด้วยตัวชี้</td></tr>
            <tr><td>เข้าถึงตัวที่ k</td><td><span class="o-badge cplx-1">O(1)</span> คำนวณที่อยู่</td><td><span class="o-badge cplx-3">O(n)</span> เดินจาก head</td></tr>
            <tr><td>แทรก/ลบหน้าสุด</td><td><span class="o-badge cplx-3">O(n)</span> เลื่อนทุกตัว</td><td><span class="o-badge cplx-1">O(1)</span></td></tr>
            <tr><td>แทรก/ลบเมื่อรู้ตำแหน่งแล้ว</td><td><span class="o-badge cplx-3">O(n)</span> เลื่อนข้อมูล</td><td><span class="o-badge cplx-1">O(1)</span> เปลี่ยนตัวชี้</td></tr>
            <tr><td>ขนาด</td><td>คงที่ (หรือขยายด้วยการคัดลอก)</td><td>เพิ่มทีละโหนดได้เรื่อย ๆ</td></tr>
            <tr><td>พื้นที่เพิ่มเติม</td><td>ไม่มี (อาจมีช่องว่างสำรอง)</td><td>ตัวชี้ 1–2 ตัวต่อโหนด</td></tr>
            <tr><td>ความเร็วจริงในเครื่อง</td><td>เร็ว เพราะอ่านหน่วยความจำต่อเนื่อง (cache)</td><td>ช้ากว่า เพราะกระโดดไปมา</td></tr>
          </tbody>
        </table>
      </div>
      <figure class="bench" id="game-pick">
        <figcaption class="bench-h"><span class="eyebrow">เกม 3.5</span><b>เลือกให้ถูก: งานนี้ควรใช้อาร์เรย์หรือลิงค์ลิสต์</b></figcaption>
        <div class="stage"><div class="gamebox" data-game></div></div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 3.5</h4><ul>
        <li>อ่านตามตำแหน่งบ่อย ขนาดค่อนข้างคงที่ → อาร์เรย์</li>
        <li>แทรก/ลบที่ต้นหรือกลางลิสต์บ่อย ขนาดเปลี่ยนตลอด → ลิงค์ลิสต์</li>
        <li>ลิงค์ลิสต์คือพื้นฐานของสแตก คิว ทรี และกราฟในหน่วยถัดไป</li>
      </ul></div>
    </section>

    <section class="lesson" id="u3-lab">
      <div class="lesson-h"><span class="lesson-no">LAB</span><h2>ใบงานปฏิบัติ หน่วยที่ 3<span class="en">ภาษา Python · ปฏิบัติ 4 ชั่วโมง</span></h2></div>
      <div class="prose" style="margin-bottom: 18px;">
        <p>ทำใบงานเป็นกลุ่ม 2–3 คน ใบละประมาณ 1 ชั่วโมง วาดภาพโหนดและตัวชี้ประกอบทุกครั้งที่เขียนคำสั่งเปลี่ยนตัวชี้ ส่งไฟล์ <code>.py</code> พร้อมภาพหน้าจอผลลัพธ์</p>
      </div>
      <div class="labs">
        <details class="lab" open>
          <summary><span class="lab-no">3.1</span><span class="lab-t">สร้างลิงค์ลิสต์ทางเดียว<small>insert_first, append, insert_after, delete, search และการแสดงผล</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม ตรวจผลกับแอนิเมชัน 3.2 (ผลที่ถูกต้องเขียนไว้ในคอมเมนต์)</li><li>เพิ่มเมธอด <code>get(k)</code> คืนค่าโหนดที่ k และ <code>reverse()</code> กลับลำดับลิสต์โดยไม่สร้างโหนดใหม่</li><li>คำถาม: ทำไม <code>append</code> จึงเป็น O(n) แก้ให้เป็น O(1) ได้อย่างไร</li></ol>
            <div class="codeblock"><pre>class Node:
    def __init__(self, data, next=None):
        self.data = data
        self.next = next


class SinglyLinkedList:
    def __init__(self):
        self.head = None
        self.size = 0

    def insert_first(self, x):
        self.head = Node(x, self.head)      # new.next = head; head = new
        self.size += 1

    def append(self, x):
        new = Node(x)
        if self.head is None:
            self.head = new
        else:
            p = self.head
            while p.next is not None:      # เดินไปโหนดสุดท้าย
                p = p.next
            p.next = new
        self.size += 1

    def insert_after(self, t, x):
        p = self.head
        while p is not None and p.data != t:
            p = p.next
        if p is None:
            return False                   # ไม่พบ t
        p.next = Node(x, p.next)           # new.next = p.next; p.next = new
        self.size += 1
        return True

    def delete(self, x):
        prev, cur = None, self.head
        while cur is not None and cur.data != x:
            prev, cur = cur, cur.next
        if cur is None:
            return False
        if prev is None:
            self.head = cur.next           # ลบหน้าสุด
        else:
            prev.next = cur.next           # กระโดดข้าม cur
        self.size -= 1
        return True

    def search(self, x):
        p, i = self.head, 0
        while p is not None:
            if p.data == x:
                return i
            p, i = p.next, i + 1
        return -1

    def __str__(self):
        items, p = [], self.head
        while p is not None:
            items.append(str(p.data))
            p = p.next
        return " -&gt; ".join(items + ["None"])


L = SinglyLinkedList()
for v in [12, 7, 25, 3]:
    L.append(v)
print(L)                  # 12 -&gt; 7 -&gt; 25 -&gt; 3 -&gt; None
L.insert_after(7, 40)
L.insert_first(1)
print(L)                  # 1 -&gt; 12 -&gt; 7 -&gt; 40 -&gt; 25 -&gt; 3 -&gt; None
L.delete(25)
print(L, "size =", L.size)  # 1 -&gt; 12 -&gt; 7 -&gt; 40 -&gt; 3 -&gt; None size = 5
print(L.search(40), L.search(99))  # 3 -1</pre></div>
          </div>
        </details>
        <details class="lab">
          <summary><span class="lab-no">3.2</span><span class="lab-t">ลิงค์ลิสต์สองทาง: เพลย์ลิสต์เพลง<small>เล่นเพลงถัดไป ย้อนเพลงก่อนหน้า และลบเพลงที่กำลังเล่น</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม ตรวจว่าแสดงเพลงทั้งไปข้างหน้าและถอยหลังถูกต้อง</li><li>เพิ่มเมธอด <code>insert_after_current(title)</code> แทรกเพลงต่อจากเพลงที่กำลังเล่น</li><li>คำถาม: ถ้าใช้ลิงค์ลิสต์ทางเดียว เมธอด <code>prev_song()</code> จะต้องทำงานอย่างไร และเป็น Big-O เท่าไร</li></ol>
            <div class="codeblock"><pre>class DNode:
    def __init__(self, data):
        self.data = data
        self.prev = None
        self.next = None


class Playlist:
    def __init__(self):
        self.head = self.tail = self.current = None

    def add(self, title):                  # เพิ่มท้ายสุด O(1) เพราะมี tail
        node = DNode(title)
        if self.tail is None:
            self.head = self.tail = self.current = node
        else:
            node.prev = self.tail
            self.tail.next = node
            self.tail = node

    def next_song(self):
        if self.current and self.current.next:
            self.current = self.current.next
        return self.current.data

    def prev_song(self):
        if self.current and self.current.prev:
            self.current = self.current.prev
        return self.current.data

    def remove_current(self):              # ลบโหนดที่รู้ตำแหน่ง O(1)
        c = self.current
        if c.prev: c.prev.next = c.next
        else:      self.head = c.next
        if c.next: c.next.prev = c.prev
        else:      self.tail = c.prev
        self.current = c.next or c.prev
        return c.data

    def forward(self):
        out, p = [], self.head
        while p:
            out.append(p.data); p = p.next
        return out

    def backward(self):
        out, p = [], self.tail
        while p:
            out.append(p.data); p = p.prev
        return out


pl = Playlist()
for t in ["A", "B", "C", "D"]:
    pl.add(t)
print(pl.next_song(), pl.next_song(), pl.prev_song())   # B C B
print("ลบ", pl.remove_current())                         # ลบ B
print(pl.forward(), pl.backward())     # ['A', 'C', 'D'] ['D', 'C', 'A']</pre></div>
          </div>
        </details>
        <details class="lab">
          <summary><span class="lab-no">3.3</span><span class="lab-t">ลิงค์ลิสต์วงกลม: ปัญหาโจเซฟัส<small>จำลองการล้อมวงนับเลขแล้วหาผู้รอด</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม เทียบลำดับการออกกับเกม 3.4 เมื่อ n = 7, k = 3</li><li>ทดลอง n = 10, k = 2 แล้วบันทึกผู้รอด ตรวจกับเกมอีกครั้ง</li><li>คำถาม: ทำไมโปรแกรมเริ่มให้ prev ชี้โหนดสุดท้าย (tail) แทนที่จะเป็น None</li></ol>
            <div class="codeblock"><pre>class Node:
    def __init__(self, data):
        self.data = data
        self.next = None


def josephus(n, k):
    head = Node(1)
    tail = head
    for i in range(2, n + 1):
        tail.next = Node(i)
        tail = tail.next
    tail.next = head                       # ปิดวง: โหนดสุดท้ายชี้กลับโหนดแรก

    prev, cur = tail, head
    order = []
    while cur.next is not cur:             # เหลือมากกว่า 1 คน
        for _ in range(k - 1):             # นับไป k - 1 ก้าว
            prev, cur = cur, cur.next
        order.append(cur.data)             # คนที่นับได้ k ออก
        prev.next = cur.next
        cur = cur.next
    return order, cur.data


order, survivor = josephus(7, 3)
print("ลำดับที่ออก", order)               # [3, 6, 2, 7, 5, 1]
print("ผู้รอด", survivor)                  # 4</pre></div>
          </div>
        </details>
        <details class="lab">
          <summary><span class="lab-no">3.4</span><span class="lab-t">วัดเวลา: แทรกหน้าสุดใน list กับ deque<small>เห็นผลของ O(n) กับ O(1) ด้วยเวลาจริง</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม บันทึกเวลาลงตาราง แล้ววาดกราฟเปรียบเทียบ</li><li>เปลี่ยนเป็นการแทรก<b>ท้ายสุด</b> (<code>append</code>) ทั้งสองแบบ แล้วเทียบผลอีกครั้ง</li><li>คำถาม: เมื่อ n เพิ่ม 2 เท่า เวลาของแต่ละแบบเพิ่มประมาณกี่เท่า อธิบายด้วย Big-O</li></ol>
            <div class="codeblock"><pre>import time
from collections import deque     # deque สร้างจากลิงค์ลิสต์สองทางของบล็อก

for n in [10_000, 20_000, 40_000, 80_000]:
    a = []
    t0 = time.perf_counter()
    for i in range(n):
        a.insert(0, i)            # อาร์เรย์: ต้องเลื่อนทุกตัว O(n) ต่อครั้ง
    t1 = time.perf_counter()

    d = deque()
    for i in range(n):
        d.appendleft(i)           # ลิงค์ลิสต์: เปลี่ยนตัวชี้ O(1) ต่อครั้ง
    t2 = time.perf_counter()
    print(f"n={n:&gt;6}  list.insert(0)={t1 - t0:7.3f}s  deque.appendleft={t2 - t1:7.4f}s")</pre></div>
          </div>
        </details>
      </div>
      <h3 style="margin: 26px 0 12px;">เกณฑ์การประเมินใบงาน</h3>
      <div class="tbl-wrap">
        <table class="t">
          <thead><tr><th>ประเด็น</th><th class="num">คะแนน</th><th>สิ่งที่ดู</th></tr></thead>
          <tbody>
            <tr><td>ความถูกต้องของโปรแกรม</td><td class="num">40</td><td>รันได้ ผลตรงตามคอมเมนต์ จัดการกรณีลิสต์ว่างและไม่พบข้อมูล</td></tr>
            <tr><td>ภาพโหนดและตัวชี้</td><td class="num">20</td><td>วาดการเปลี่ยนตัวชี้ทีละขั้นได้ตรงกับโค้ด</td></tr>
            <tr><td>การบันทึกและวิเคราะห์ผล</td><td class="num">20</td><td>ตารางเวลา กราฟ คำตอบท้ายใบงาน การอธิบายด้วย Big-O</td></tr>
            <tr><td>กิจนิสัย</td><td class="num">20</td><td>ความรับผิดชอบ ส่งตรงเวลา การทำงานเป็นทีม การสื่อสาร</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson" id="u3-quiz">
      <div class="lesson-h"><span class="lesson-no">QUIZ</span><h2>แบบทดสอบท้ายหน่วยที่ 3<span class="en">12 ข้อ · ตอบแล้วเห็นเฉลยทันที · เกณฑ์ผ่าน 70%</span></h2></div>
      <div id="quiz-u3"></div>
      <div class="next-unit">
        <div><p class="eyebrow">หน่วยถัดไป</p><h3>หน่วยที่ 4 สแตกและคิว</h3><p class="small muted">สัปดาห์ที่ 4 · นำอาร์เรย์และลิงค์ลิสต์มาสร้างโครงสร้างแบบ LIFO และ FIFO</p></div>
        <a class="btn btn-primary" href="#unit-4">เริ่มเรียนหน่วยที่ 4</a>
      </div>
    </section>
  </div>
  <footer class="wrap foot">
    <a href="#unit-2">← หน่วยที่ 2</a>
    <span>หน่วยที่ 3 · 31900-0005 โครงสร้างข้อมูลและอัลกอริทึม</span>
    <a href="#home">กลับหน้าภาพรวมรายวิชา</a>
  </footer>`;

  const root = DSA.mount('unit-3', HTML);
  if (!root) return;
  const $ = (s, r = root) => r.querySelector(s);
  const stageOf = (host) => host.querySelector('[data-stage]');

  /* ---------------------------------------------------------
     ตัววาดลิงค์ลิสต์ (SVG): โหนดเป็นกล่อง [data|next] หรือ [prev|data|next]
     state = { row: [id], float: {id, after}, next: {id: id|null}, prev: {id: id|null},
               val: {id: v}, head, tail, tags: {id: ['p']}, cls: {id: 'is-cur'},
               lcls: {'id>id': 'is-cur'}, gone: Set }
     --------------------------------------------------------- */
  function llView({ dbl = false, height = 240 } = {}) {
    const W = dbl ? 108 : 84, H = 40, GAP = dbl ? 150 : 118, X0 = 84, Y = 92, YF = 182;
    const s = svg('svg', { class: 'llv', role: 'img', 'aria-label': 'ภาพลิงค์ลิสต์' });
    const mk = (id, cls) => svg('marker', { id, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 11, markerHeight: 11, markerUnits: 'userSpaceOnUse', orient: 'auto-start-reverse' }, svg('path', { d: 'M0,0 L10,5 L0,10 z', class: cls }));
    const uid = 'll' + Math.random().toString(36).slice(2, 7);
    s.append(svg('defs', {}, mk(uid + 'n', 'ah-n'), mk(uid + 'p', 'ah-p'), mk(uid + 'c', 'ah-c')));
    const g = svg('g');
    s.append(g);
    function pos(st) {
      const P = {};
      st.row.forEach((id, i) => { P[id] = { x: X0 + i * GAP, y: Y }; });
      if (st.float) {
        const a = st.float.after;
        const x = a < 0 ? X0 - GAP * 0.1 : X0 + a * GAP + GAP / 2;
        P[st.float.id] = { x, y: YF };
      }
      return P;
    }
    function arrow(x1, y1, x2, y2, kind, cls, skip) {
      let d;
      const sameRow = Math.abs(y1 - y2) < 2;
      if (sameRow && x2 > x1 && !skip) d = `M${x1},${y1} L${x2},${y2}`;
      else if (sameRow && skip) {
        const lift = kind === 'prev' ? 62 : -62;
        d = `M${x1},${y1} C${x1 + 30},${y1 + lift} ${x2 - 30},${y2 + lift} ${x2},${y2}`;
      } else if (sameRow && x2 <= x1) {
        d = `M${x1},${y1} C${x1 - 30},${y1 + 50} ${x2 + 30},${y2 + 50} ${x2},${y2}`;
      } else {
        const dx = Math.max(40, Math.abs(x2 - x1) / 2);
        const dir = kind === 'prev' ? -1 : 1;
        d = `M${x1},${y1} C${x1 + dx * dir},${y1} ${x2 - dx * dir},${y2} ${x2},${y2}`;
      }
      const m = cls.includes('is-cur') ? 'c' : kind === 'prev' ? 'p' : 'n';
      return svg('path', { d, class: `lk lk-${kind} ${cls}`, 'marker-end': `url(#${uid}${m})` });
    }
    function draw(st) {
      const P = pos(st);
      const ids = Object.keys(P);
      const maxX = Math.max(X0 + 2 * GAP, ...ids.map((id) => P[id].x)) + W + 70;
      s.setAttribute('viewBox', `0 0 ${maxX} ${height}`);
      g.replaceChildren();
      const lc = st.lcls || {};
      const gone = st.gone || new Set();
      // head / tail pointer boxes
      const ptrBox = (label, to, y, right) => {
        const x = right ? maxX - 58 : 8;
        g.append(svg('rect', { x, y: y - 13, width: 50, height: 26, rx: 6, class: 'll-hp' + (lc[label] ? ' ' + lc[label] : '') }));
        g.append(svg('text', { x: x + 25, y, class: 'll-ht' }, label));
        if (to != null && P[to]) {
          const t = P[to];
          if (right) g.append(arrow(x, y, t.x + W, t.y + H / 2 + (dbl ? 8 : 0), 'prev', lc[label] || ''));
          else g.append(arrow(x + 50, y, t.x, t.y + (dbl ? 12 : H / 2), 'next', lc[label] || ''));
        } else {
          g.append(svg('text', { x: x + 25, y: y + 26, class: 'll-null' }, 'None'));
        }
      };
      // links
      for (const id of ids) {
        const a = P[id];
        const nx = st.next[id];
        if (nx != null && P[nx]) {
          const b = P[nx];
          const x1 = a.x + (dbl ? W - 13 : W - 16), y1 = a.y + (dbl ? 12 : H / 2);
          const x2 = b.x, y2 = b.y + (dbl ? 12 : H / 2);
          const skip = Math.abs(a.y - b.y) < 2 && b.x - a.x > GAP * 1.5;
          g.append(arrow(x1, y1, x2, y2, 'next', lc[id + '>' + nx] || '', skip));
        }
        const pv = st.prev ? st.prev[id] : null;
        if (dbl && pv != null && P[pv]) {
          const b = P[pv];
          const x1 = a.x + 13, y1 = a.y + 28;
          const x2 = b.x + W, y2 = b.y + 28;
          const skip = Math.abs(a.y - b.y) < 2 && a.x - b.x > GAP * 1.5;
          let d;
          if (Math.abs(y1 - y2) < 2 && !skip) d = `M${x1},${y1} L${x2},${y2}`;
          else if (Math.abs(y1 - y2) < 2) d = `M${x1},${y1} C${x1 - 30},${y1 + 62} ${x2 + 30},${y2 + 62} ${x2},${y2}`;
          else d = `M${x1},${y1} C${x1 - 50},${y1} ${x2 + 50},${y2} ${x2},${y2}`;
          const c = lc[id + '<' + pv] || '';
          g.append(svg('path', { d, class: 'lk lk-prev ' + c, 'marker-end': `url(#${uid}${c.includes('is-cur') ? 'c' : 'p'})` }));
        }
      }
      // nodes
      for (const id of ids) {
        const { x, y } = P[id];
        const cls = (st.cls && st.cls[id]) || '';
        const ng = svg('g', { class: 'lln ' + cls + (gone.has(id) ? ' is-gone' : '') });
        ng.append(svg('rect', { x, y, width: W, height: H, rx: 7, class: 'll-box' }));
        if (dbl) {
          ng.append(svg('line', { x1: x + 26, y1: y, x2: x + 26, y2: y + H, class: 'll-div' }));
          ng.append(svg('line', { x1: x + W - 26, y1: y, x2: x + W - 26, y2: y + H, class: 'll-div' }));
          ng.append(svg('text', { x: x + W / 2, y: y + H / 2, class: 'll-v' }, st.val[id]));
          if (st.prev[id] == null) ng.append(svg('text', { x: x + 13, y: y + H / 2, class: 'll-nul' }, '∅'));
          if (st.next[id] == null) ng.append(svg('text', { x: x + W - 13, y: y + H / 2, class: 'll-nul' }, '∅'));
        } else {
          ng.append(svg('line', { x1: x + W - 32, y1: y, x2: x + W - 32, y2: y + H, class: 'll-div' }));
          ng.append(svg('text', { x: x + (W - 32) / 2, y: y + H / 2, class: 'll-v' }, st.val[id]));
          if (st.next[id] == null) ng.append(svg('text', { x: x + W - 16, y: y + H / 2, class: 'll-nul' }, '∅'));
          else ng.append(svg('circle', { cx: x + W - 16, cy: y + H / 2, r: 3.5, class: 'll-dot' }));
        }
        const tags = st.tags && st.tags[id];
        if (tags && tags.length) {
          const t = tags.join(', ');
          const tw = t.length * 8 + 14;
          ng.append(svg('rect', { x: x + W / 2 - tw / 2, y: y - 34, width: tw, height: 20, rx: 10, class: 'll-tag' }));
          ng.append(svg('text', { x: x + W / 2, y: y - 24, class: 'll-tagt' }, t));
          ng.append(svg('line', { x1: x + W / 2, y1: y - 14, x2: x + W / 2, y2: y - 3, class: 'll-tagl' }));
        }
        if (st.addr && st.addr[id] != null) ng.append(svg('text', { x: x + W / 2, y: y + H + 15, class: 'll-addr' }, st.addr[id]));
        g.append(ng);
      }
      ptrBox('head', st.head, 40, false);
      if (dbl) ptrBox('tail', st.tail, height - 30, true);
    }
    return { el: s, draw };
  }

  /* ---------------------------------------------------------
     3.1 โหนดในหน่วยความจำ
     --------------------------------------------------------- */
  function demoMem() {
    const host = $('#demo-llmem'); if (!host) return;
    const NODES = [ // id, data, address
      { id: 'a', v: 12, addr: 1040 },
      { id: 'b', v: 7, addr: 1008 },
      { id: 'c', v: 25, addr: 1096 },
      { id: 'd', v: 3, addr: 1024 },
    ];
    const order = NODES.map((n) => n.id);
    const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));
    const next = { a: 'b', b: 'c', c: 'd', d: null };
    const view = llView({ height: 170 });
    const mem = el('div', { class: 'memmap' });
    const vars = varPanel([['p', 'p (ที่อยู่)'], ['data', 'p.data'], ['next', 'p.next'], ['count', 'นับได้']]);
    const code = codeView(py('p = head\ncount = 0\nwhile p is not None:\n    count += 1\n    p = p.next\nprint(count)'), 'โค้ด Python: นับจำนวนโหนด');
    stageOf(host).append(el('div', { class: 'split' },
      el('div', { class: 'stack-v' },
        el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'มุมมองเชิงตรรกะ: โหนดต่อกันเป็นสาย')), view.el),
        el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'มุมมองหน่วยความจำจริง (ช่องละ 8 ไบต์)'), el('span', {}, 'ช่องว่าง = ไม่ได้ใช้')), mem)),
      el('div', { class: 'stack-v' }, code.el, vars.el)));
    const ADDRS = Array.from({ length: 14 }, (_, k) => 1000 + k * 8);
    const build = () => {
      const f = [];
      const addrOf = (id) => (id ? byId[id].addr : 'None');
      f.push({ line: 0, p: null, visited: [], caption: 'ลิสต์ 12 → 7 → 25 → 3 มี 4 โหนด แต่ในหน่วยความจำจริงโหนด<b>ไม่ได้อยู่ติดกัน</b> แต่ละโหนดจึงต้องเก็บที่อยู่ของโหนดถัดไปไว้ในช่อง next' });
      f.push({ line: 1, p: 'a', visited: [], count: null, caption: `p = head → p เก็บที่อยู่ <b>${byId.a.addr}</b> ซึ่งเป็นที่อยู่ของโหนดแรก (data = 12)` });
      f.push({ line: 2, p: 'a', visited: [], count: 0, caption: 'ตั้งตัวนับ count = 0' });
      let p = 'a', count = 0;
      const visited = [];
      let first = true;
      while (p) {
        f.push({ line: 3, p, visited: visited.slice(), count, caption: `p = ${byId[p].addr} ไม่ใช่ None จึงทำงานในลูปต่อ` });
        count++;
        f.push({ line: 4, p, visited: visited.slice(), count, chg: ['count'], caption: `นับโหนดที่ ${count}: data = ${byId[p].v}` });
        visited.push(p);
        const nx = next[p];
        const ask = first ? {
          q: `โหนดนี้มี next = ${addrOf(nx)} หลังทำ p = p.next ตัวแปร p จะชี้โหนดที่มี data เท่าใด`,
          options: NODES.map((n) => n.v).concat(['None']).filter((v, k, a) => a.indexOf(v) === k).slice(0, 4),
          answer: NODES.findIndex((n) => n.id === nx),
          explain: `ที่อยู่ ${addrOf(nx)} คือโหนดที่มี data = ${nx ? byId[nx].v : '-'}`,
        } : null;
        first = false;
        f.push({ line: 5, p: nx, visited: visited.slice(), count, chg: ['p'], ask, caption: nx
          ? `p = p.next → อ่านช่อง next ได้ <b>${byId[nx].addr}</b> กระโดดไปโหนดที่อยู่ ${byId[nx].addr} (data = ${byId[nx].v}) ไม่ได้เดินไปช่องข้าง ๆ`
          : 'p = p.next → next ของโหนดสุดท้ายเป็น <b>None</b> แปลว่าจบสายแล้ว' });
        p = nx;
      }
      f.push({ line: 3, p: null, visited: visited.slice(), count, caption: 'p เป็น None เงื่อนไขของ while เป็นเท็จ ออกจากลูป' });
      f.push({ line: 6, p: null, visited: visited.slice(), count, end: true, caption: `ได้ count = <b>${count}</b> ต้องเดินผ่านทุกโหนด 1 ครั้ง การท่องลิสต์จึงเป็น <b>O(n)</b>` });
      return f;
    };
    const render = (fr) => {
      const tags = {};
      if (fr.p) tags[fr.p] = ['p'];
      const cls = {};
      order.forEach((id) => { cls[id] = fr.visited.includes(id) ? 'is-dim' : ''; });
      if (fr.p) cls[fr.p] = 'is-cur';
      view.draw({ row: order, next, val: Object.fromEntries(NODES.map((n) => [n.id, n.v])), head: 'a', tags, cls, addr: Object.fromEntries(NODES.map((n) => [n.id, '@' + n.addr])) });
      mem.replaceChildren(...ADDRS.map((a) => {
        const n = NODES.find((x) => x.addr === a);
        let c = 'mm';
        if (n) c += fr.p === n.id ? ' is-cur' : fr.visited.includes(n.id) ? ' is-dim' : ' is-node';
        return el('div', { class: c },
          el('small', {}, a),
          n ? el('b', {}, n.v) : el('b', {}, ''),
          n ? el('span', {}, 'next ' + (next[n.id] ? byId[next[n.id]].addr : '∅')) : el('span', {}, ''));
      }));
      const P = fr.p ? byId[fr.p] : null;
      vars.set({ p: P ? P.addr : (fr.line >= 1 ? 'None' : null), data: P ? P.v : null, next: P ? (next[P.id] ? byId[next[P.id]].addr : 'None') : null, count: fr.count }, fr.chg || []);
      code.set(fr.line);
    };
    new Stepper(host, { build, render, interval: 1500 });
  }

  /* ---------------------------------------------------------
     3.2 ลิงค์ลิสต์ทางเดียว: แทรก ลบ ค้นหา (ผลลัพธ์ต่อเนื่อง)
     --------------------------------------------------------- */
  function demoSLL() {
    const host = $('#demo-sll'); if (!host) return;
    const START = [12, 7, 25, 3];
    let seq = 0;
    const mkList = (vals) => {
      const ids = vals.map(() => 'n' + (++seq));
      const val = {}, next = {};
      ids.forEach((id, k) => { val[id] = vals[k]; next[id] = ids[k + 1] || null; });
      return { ids, val, next, head: ids[0] || null };
    };
    let L = mkList(START);
    const selOp = $('#sll-op', host), inT = $('#sll-t', host), inX = $('#sll-x', host);
    const view = llView();
    const vars = varPanel([['n', 'จำนวนโหนด'], ['steps', 'เดินผ่าน (โหนด)'], ['ptr', 'เปลี่ยนตัวชี้ (ครั้ง)']]);
    const CODE = {
      first: py('def insert_first(self, x):\n    new = Node(x)\n    new.next = self.head\n    self.head = new'),
      after: py('def insert_after(self, t, x):\n    p = self.head\n    while p is not None and p.data != t:\n        p = p.next\n    if p is None: return False\n    new = Node(x)\n    new.next = p.next\n    p.next = new'),
      delete: py('def delete(self, x):\n    prev, cur = None, self.head\n    while cur is not None and cur.data != x:\n        prev, cur = cur, cur.next\n    if cur is None: return False\n    if prev is None: self.head = cur.next\n    else: prev.next = cur.next'),
      search: py('def search(self, x):\n    p, i = self.head, 0\n    while p is not None:\n        if p.data == x: return i\n        p, i = p.next, i + 1\n    return -1'),
    };
    const code = codeView(CODE.after, 'โค้ด Python');
    stageOf(host).append(el('div', { class: 'stack-v' },
      el('div', { class: 'scroll-x' }, view.el),
      el('div', { class: 'split' }, code.el, el('div', { class: 'stack-v' }, vars.el, el('p', { class: 'small muted', 'data-note': '' })))));
    let S;
    const sync = () => {
      const op = selOp.value;
      const showT = op === 'after';
      inT.disabled = !showT;
      $('[data-tlabel]', host).style.opacity = showT ? 1 : 0.4;
    };
    const build = () => {
      const op = selOp.value;
      const t = Math.floor(+inT.value || 0), x = Math.floor(+inX.value || 0);
      const st = { row: L.ids.slice(), next: { ...L.next }, val: { ...L.val }, head: L.head };
      const f = [];
      let steps = 0, ptr = 0;
      const snap = (o) => f.push({
        row: st.row.slice(), next: { ...st.next }, val: { ...st.val }, head: st.head, float: st.float ? { ...st.float } : null,
        steps, ptr, n: st.row.length, ...o,
      });
      const full = L.ids.length >= 7;
      if (op === 'first') {
        if (full) { snap({ line: 1, caption: 'ลิสต์มี 7 โหนดแล้ว (ขีดจำกัดของภาพ) กด "รีเซ็ตลิสต์" ก่อน', end: true }); }
        else {
          snap({ line: 1, caption: `แทรก ${x} ไว้หน้าสุด ไม่ต้องเดินหาตำแหน่งเลย` });
          const nid = 'n' + (++seq); st.val[nid] = x; st.next[nid] = null; st.float = { id: nid, after: -1 };
          snap({ line: 2, cls: { [nid]: 'is-cur' }, tags: { [nid]: ['new'] }, caption: `สร้างโหนดใหม่ new = Node(${x}) ตอนนี้ next ยังเป็น None` });
          st.next[nid] = st.head; ptr++;
          snap({ line: 3, cls: { [nid]: 'is-cur' }, tags: { [nid]: ['new'] }, lcls: { [nid + '>' + st.head]: 'is-cur' }, caption: 'new.next = head → โหนดใหม่ชี้ไปโหนดแรกเดิม',
            ask: { q: 'ขั้นต่อไปต้องทำอะไร', options: ['head = new', 'new = head', 'head.next = new'], answer: 0, explain: 'ให้ head ชี้โหนดใหม่ โหนดใหม่จึงกลายเป็นโหนดแรก' } });
          st.head = nid; ptr++;
          snap({ line: 4, cls: { [nid]: 'is-cur' }, tags: { [nid]: ['new'] }, lcls: { head: 'is-cur' }, caption: 'head = new → ตอนนี้ head ชี้โหนดใหม่ โหนดใหม่จึงเป็นโหนดแรก' });
          st.row = [nid, ...st.row]; st.float = null;
          snap({ line: 0, cls: { [nid]: 'is-ok' }, end: true, caption: `จัดภาพให้เป็นแถวเดียว ใช้ 2 คำสั่งเปลี่ยนตัวชี้ ไม่ว่าลิสต์ยาวเท่าใด → <b>O(1)</b> (อาร์เรย์ต้องเลื่อนทุกตัว O(n))` });
        }
      } else if (op === 'after') {
        if (full) { snap({ line: 1, caption: 'ลิสต์มี 7 โหนดแล้ว (ขีดจำกัดของภาพ) กด "รีเซ็ตลิสต์" ก่อน', end: true }); }
        else {
          snap({ line: 1, caption: `แทรก ${x} ต่อจากโหนดที่มีค่า ${t} ต้องหาโหนดนั้นก่อน` });
          let i = 0;
          let p = st.head;
          if (p) snap({ line: 2, tags: { [p]: ['p'] }, cls: { [p]: 'is-cur' }, caption: 'p = head เริ่มที่โหนดแรก' });
          while (p && st.val[p] !== t) {
            snap({ line: 3, tags: { [p]: ['p'] }, cls: { [p]: 'is-cur' }, caption: `p.data = ${st.val[p]} ≠ ${t} ยังไม่ใช่` });
            p = st.next[p]; i++; steps++;
            if (p) snap({ line: 4, tags: { [p]: ['p'] }, cls: { [p]: 'is-cur' }, caption: `p = p.next เลื่อนไปโหนดถัดไป (เดินแล้ว ${steps} ก้าว)` });
          }
          if (!p) {
            snap({ line: 5, end: true, caption: `เดินจนสุดลิสต์ p = None ไม่พบค่า ${t} จึงไม่แทรก คืนค่า False` });
          } else {
            const pi = st.row.indexOf(p);
            snap({ line: 3, tags: { [p]: ['p'] }, cls: { [p]: 'is-ok' }, caption: `p.data = ${t} พบโหนดที่ต้องการแล้ว` });
            const nid = 'n' + (++seq); st.val[nid] = x; st.next[nid] = null; st.float = { id: nid, after: pi };
            const q = st.next[p];
            snap({ line: 6, tags: { [p]: ['p'], [nid]: ['new'] }, cls: { [p]: 'is-ok', [nid]: 'is-cur' }, caption: `สร้างโหนดใหม่ new = Node(${x})`,
              ask: null });
            st.next[nid] = q; ptr++;
            snap({ line: 7, tags: { [p]: ['p'], [nid]: ['new'] }, cls: { [p]: 'is-ok', [nid]: 'is-cur' }, lcls: q ? { [nid + '>' + q]: 'is-cur' } : {},
              ask: { q: 'ต้องเปลี่ยนตัวชี้ 2 ตัว ควรทำคำสั่งใดก่อน', options: ['new.next = p.next', 'p.next = new'], answer: 0, explain: 'ถ้าทำ p.next = new ก่อน เราจะเสียที่อยู่ของโหนดที่เหลือทั้งหมด' },
              caption: q ? `new.next = p.next → โหนดใหม่ชี้ไปโหนด ${st.val[q]} ก่อน (ต่อสายใหม่ก่อน ยังไม่ตัดสายเดิม)` : 'new.next = p.next → p เป็นโหนดสุดท้าย new.next จึงเป็น None' });
            st.next[p] = nid; ptr++;
            snap({ line: 8, tags: { [p]: ['p'], [nid]: ['new'] }, cls: { [p]: 'is-ok', [nid]: 'is-cur' }, lcls: { [p + '>' + nid]: 'is-cur' }, caption: 'p.next = new → ตัดสายเดิม ให้ p ชี้โหนดใหม่แทน' });
            st.row.splice(pi + 1, 0, nid); st.float = null;
            snap({ line: 0, cls: { [nid]: 'is-ok' }, end: true, caption: `เสร็จ: เดินหา ${steps} ก้าว (O(n)) แต่การแทรกจริงเปลี่ยนตัวชี้แค่ <b>2 ครั้ง</b> (O(1)) ไม่มีการเลื่อนข้อมูลเลย` });
          }
        }
      } else if (op === 'delete') {
        let prev = null, cur = st.head;
        snap({ line: 2, tags: cur ? { [cur]: ['cur'] } : {}, cls: cur ? { [cur]: 'is-cur' } : {}, caption: `ลบโหนดที่มีค่า ${x} เริ่มที่ prev = None, cur = head` });
        while (cur && st.val[cur] !== x) {
          snap({ line: 3, tags: { ...(prev ? { [prev]: ['prev'] } : {}), [cur]: ['cur'] }, cls: { [cur]: 'is-cur' }, caption: `cur.data = ${st.val[cur]} ≠ ${x}` });
          prev = cur; cur = st.next[cur]; steps++;
          snap({ line: 4, tags: { [prev]: ['prev'], ...(cur ? { [cur]: ['cur'] } : {}) }, cls: cur ? { [cur]: 'is-cur' } : {}, caption: 'prev, cur = cur, cur.next เลื่อนทั้งสองตัวไปข้างหน้า 1 โหนด' });
        }
        if (!cur) snap({ line: 5, end: true, tags: prev ? { [prev]: ['prev'] } : {}, caption: `cur = None ไม่พบค่า ${x} คืนค่า False` });
        else {
          const tg = { ...(prev ? { [prev]: ['prev'] } : {}), [cur]: ['cur'] };
          snap({ line: 3, tags: tg, cls: { [cur]: 'is-cmp' }, caption: `cur.data = ${x} พบโหนดที่จะลบ` });
          const after = st.next[cur];
          if (!prev) {
            st.head = after; ptr++;
            snap({ line: 6, tags: tg, cls: { [cur]: 'is-cmp' }, lcls: { head: 'is-cur' }, caption: 'prev เป็น None แปลว่า cur คือโหนดแรก จึงให้ head = cur.next',
              ask: null });
          } else {
            st.next[prev] = after; ptr++;
            snap({ line: 7, tags: tg, cls: { [cur]: 'is-cmp' }, lcls: after ? { [prev + '>' + after]: 'is-cur' } : {}, caption: after ? `prev.next = cur.next → โหนด ${st.val[prev]} กระโดดข้ามไปชี้โหนด ${st.val[after]}` : `prev.next = cur.next → cur เป็นโหนดสุดท้าย prev จึงกลายเป็นโหนดสุดท้าย (next = None)` });
          }
          st.row = st.row.filter((id) => id !== cur);
          delete st.next[cur];
          snap({ line: 0, end: true, caption: `ไม่มีตัวชี้ใดชี้โหนด ${x} แล้ว Python จะคืนหน่วยความจำให้เอง (garbage collection) ในภาษา C ต้องสั่ง free() เอง · เดิน ${steps} ก้าว เปลี่ยนตัวชี้ 1 ครั้ง` });
        }
      } else {
        let p = st.head, i = 0, found = -1;
        snap({ line: 2, tags: p ? { [p]: ['p'] } : {}, cls: p ? { [p]: 'is-cur' } : {}, caption: `ค้นหา ${x} เริ่มที่ p = head, i = 0` });
        while (p) {
          const eq = st.val[p] === x;
          snap({ line: 4, tags: { [p]: ['p'] }, cls: { [p]: eq ? 'is-ok' : 'is-cmp' }, caption: `เปรียบเทียบ p.data = ${st.val[p]} กับ ${x} → ${eq ? '<b>เท่ากัน</b>' : 'ไม่เท่ากัน'}` });
          if (eq) { found = i; break; }
          p = st.next[p]; i++; steps++;
          if (p) snap({ line: 5, tags: { [p]: ['p'] }, cls: { [p]: 'is-cur' }, caption: `p = p.next, i = ${i}` });
        }
        if (found >= 0) snap({ line: 4, tags: { [p]: ['p'] }, cls: { [p]: 'is-ok' }, end: true, caption: `พบ ${x} ที่ตำแหน่ง ${found} ต้องเดินจาก head เสมอ ค้นหาแบบไบนารีไม่ได้เพราะกระโดดไปตรงกลางไม่ได้ → <b>O(n)</b>` });
        else snap({ line: 6, end: true, caption: `เดินจนสุดลิสต์ ไม่พบ ${x} คืนค่า −1 (เดิน ${steps} ก้าว)` });
      }
      S = { op };
      return f;
    };
    const onFrame = (fr) => {
      if (!fr.end || S.committed) return;
      S.committed = true;
      // ผลลัพธ์กลายเป็นลิสต์ตั้งต้นของคำสั่งถัดไป
      const ids = [];
      let p = fr.head;
      const guard = new Set();
      while (p && !guard.has(p)) { guard.add(p); ids.push(p); p = fr.next[p]; }
      L = { ids, val: fr.val, next: fr.next, head: fr.head };
    };
    const render = (fr) => {
      view.draw({ row: fr.row, float: fr.float, next: fr.next, val: fr.val, head: fr.head, tags: fr.tags || {}, cls: fr.cls || {}, lcls: fr.lcls || {} });
      code.set(fr.line, CODE[S.op]);
      vars.set({ n: fr.n, steps: fr.steps, ptr: fr.ptr }, fr.ptr ? ['ptr'] : []);
      $('[data-note]', host).textContent = 'ลิสต์ตอนนี้: ' + listText(fr);
    };
    const listText = (fr) => {
      const out = []; let p = fr.head; const seen = new Set();
      while (p && !seen.has(p)) { seen.add(p); out.push(fr.val[p]); p = fr.next[p]; }
      return out.concat('None').join(' → ');
    };
    sync();
    const st = new Stepper(host, { build, render, onFrame, interval: 1300 });
    $('#sll-run', host).addEventListener('click', () => { sync(); st.rebuild(); st.play(); });
    $('#sll-reset', host).addEventListener('click', () => { L = mkList(START); st.rebuild(); });
    [selOp, inT, inX].forEach((c) => c.addEventListener('change', () => { sync(); st.rebuild(); }));
  }

  /* ---------------------------------------------------------
     3.3 ลิงค์ลิสต์สองทาง
     --------------------------------------------------------- */
  function demoDLL() {
    const host = $('#demo-dll'); if (!host) return;
    const selOp = $('#dll-op', host), selK = $('#dll-k', host);
    const view = llView({ dbl: true, height: 250 });
    const CODE = {
      insert: py('def insert_after(self, p, x):\n    new = DNode(x)\n    new.prev = p\n    new.next = p.next\n    if p.next: p.next.prev = new\n    else: self.tail = new\n    p.next = new'),
      delete: py('def remove(self, d):\n    if d.prev: d.prev.next = d.next\n    else: self.head = d.next\n    if d.next: d.next.prev = d.prev\n    else: self.tail = d.prev'),
      back: py('p = self.tail\nwhile p is not None:\n    print(p.data)\n    p = p.prev'),
    };
    const code = codeView(CODE.insert, 'โค้ด Python');
    const out = el('div', { class: 'outline' });
    stageOf(host).append(el('div', { class: 'stack-v' }, el('div', { class: 'scroll-x' }, view.el), el('div', { class: 'split' }, code.el, el('div', { class: 'stack-v' }, el('div', { class: 'memhead' }, el('span', {}, 'ผลลัพธ์ / ตัวชี้ที่เปลี่ยน')), out))));
    let S;
    const build = () => {
      const op = selOp.value, k = +selK.value;
      const ids = ['d0', 'd1', 'd2', 'd3'];
      const st = { row: ids.slice(), val: { d0: 5, d1: 10, d2: 20, d3: 30 }, next: {}, prev: {}, head: 'd0', tail: 'd3' };
      ids.forEach((id, i) => { st.next[id] = ids[i + 1] || null; st.prev[id] = ids[i - 1] || null; });
      const f = [];
      const log = [];
      const snap = (o) => f.push({ row: st.row.slice(), val: { ...st.val }, next: { ...st.next }, prev: { ...st.prev }, head: st.head, tail: st.tail, float: st.float ? { ...st.float } : null, log: log.slice(), ...o });
      if (op === 'insert') {
        const p = ids[k];
        snap({ line: 1, tags: { [p]: ['p'] }, cls: { [p]: 'is-ok' }, caption: `แทรก 15 ต่อจากโหนดที่ ${k} (data = ${st.val[p]}) ลิงค์ลิสต์สองทางต้องดูแลตัวชี้ 4 ตัว` });
        st.val.nw = 15; st.next.nw = null; st.prev.nw = null; st.float = { id: 'nw', after: k };
        snap({ line: 2, tags: { [p]: ['p'], nw: ['new'] }, cls: { [p]: 'is-ok', nw: 'is-cur' }, caption: 'สร้างโหนดใหม่ prev และ next ยังเป็น None' });
        st.prev.nw = p; log.push('new.prev = p');
        snap({ line: 3, tags: { [p]: ['p'], nw: ['new'] }, cls: { [p]: 'is-ok', nw: 'is-cur' }, lcls: { ['nw<' + p]: 'is-cur' }, caption: `① new.prev = p → โหนดใหม่ชี้ย้อนกลับไปหา ${st.val[p]}` });
        const q = st.next[p];
        st.next.nw = q; log.push('new.next = p.next');
        snap({ line: 4, tags: { [p]: ['p'], nw: ['new'], ...(q ? { [q]: ['p.next'] } : {}) }, cls: { [p]: 'is-ok', nw: 'is-cur' }, lcls: q ? { ['nw>' + q]: 'is-cur' } : {}, caption: q ? `② new.next = p.next → โหนดใหม่ชี้ไปข้างหน้าหา ${st.val[q]}` : '② new.next = p.next → p เป็น tail จึงได้ None' });
        if (q) {
          st.prev[q] = 'nw'; log.push('p.next.prev = new');
          snap({ line: 5, tags: { [p]: ['p'], nw: ['new'], [q]: ['p.next'] }, cls: { [p]: 'is-ok', nw: 'is-cur' }, lcls: { [q + '<nw']: 'is-cur' },
            ask: { q: 'ยังเหลือตัวชี้ที่ต้องเปลี่ยนอีกกี่ตัว', options: ['0 ตัว', '1 ตัว', '2 ตัว'], answer: 1, explain: 'เหลือ p.next = new อีก 1 ตัว' },
            caption: `③ p.next.prev = new → โหนด ${st.val[q]} เปลี่ยน prev มาชี้โหนดใหม่` });
        } else {
          st.tail = 'nw'; log.push('tail = new');
          snap({ line: 6, tags: { [p]: ['p'], nw: ['new'] }, cls: { [p]: 'is-ok', nw: 'is-cur' }, lcls: { tail: 'is-cur' }, caption: '③ p เป็นโหนดสุดท้าย จึงย้าย tail มาชี้โหนดใหม่แทน' });
        }
        st.next[p] = 'nw'; log.push('p.next = new');
        snap({ line: 7, tags: { [p]: ['p'], nw: ['new'] }, cls: { [p]: 'is-ok', nw: 'is-cur' }, lcls: { [p + '>nw']: 'is-cur' }, caption: `④ p.next = new → โหนด ${st.val[p]} ชี้ไปข้างหน้าหาโหนดใหม่ ครบ 4 ตัวชี้` });
        st.row.splice(k + 1, 0, 'nw'); st.float = null;
        snap({ line: 0, cls: { nw: 'is-ok' }, caption: 'จัดภาพให้เป็นแถวเดียว ทุกโหนดชี้ได้ทั้งไปและกลับ' });
      } else if (op === 'delete') {
        const d = ids[k];
        snap({ line: 1, tags: { [d]: ['d'] }, cls: { [d]: 'is-cmp' }, caption: `ลบโหนดที่ ${k} (data = ${st.val[d]}) เรารู้ทั้ง d.prev และ d.next อยู่แล้ว ไม่ต้องเดินหา prev` });
        const a = st.prev[d], b = st.next[d];
        if (a) { st.next[a] = b; log.push('d.prev.next = d.next'); snap({ line: 2, tags: { [d]: ['d'], [a]: ['d.prev'] }, cls: { [d]: 'is-cmp' }, lcls: b ? { [a + '>' + b]: 'is-cur' } : {}, caption: b ? `d.prev.next = d.next → ${st.val[a]} ชี้ข้ามไปหา ${st.val[b]}` : `d.prev.next = d.next → ${st.val[a]} กลายเป็นโหนดสุดท้าย` }); }
        else { st.head = b; log.push('head = d.next'); snap({ line: 3, tags: { [d]: ['d'] }, cls: { [d]: 'is-cmp' }, lcls: { head: 'is-cur' }, caption: 'd เป็นโหนดแรก จึงให้ head = d.next' }); }
        if (b) { st.prev[b] = a; log.push('d.next.prev = d.prev'); snap({ line: 4, tags: { [d]: ['d'], [b]: ['d.next'] }, cls: { [d]: 'is-cmp' }, lcls: a ? { [b + '<' + a]: 'is-cur' } : {}, caption: a ? `d.next.prev = d.prev → ${st.val[b]} ชี้ย้อนข้ามไปหา ${st.val[a]}` : `d.next.prev = d.prev → ${st.val[b]} กลายเป็นโหนดแรก (prev = None)` }); }
        else { st.tail = a; log.push('tail = d.prev'); snap({ line: 5, tags: { [d]: ['d'] }, cls: { [d]: 'is-cmp' }, lcls: { tail: 'is-cur' }, caption: 'd เป็นโหนดสุดท้าย จึงให้ tail = d.prev' }); }
        st.row = st.row.filter((x) => x !== d); delete st.next[d]; delete st.prev[d];
        snap({ line: 0, caption: `ลบเสร็จด้วยการเปลี่ยนตัวชี้ 2 ตัว ไม่ต้องเดินหา prev → <b>O(1)</b> (ลิงค์ลิสต์ทางเดียวต้องเดินหา prev ก่อน)` });
      } else {
        let p = st.tail;
        snap({ line: 1, tags: { [p]: ['p'] }, cls: { [p]: 'is-cur' }, caption: 'p = tail เริ่มที่โหนดสุดท้าย ลิงค์ลิสต์ทางเดียวทำแบบนี้ไม่ได้' });
        const seen = [];
        let first = true;
        while (p) {
          log.push(String(st.val[p])); seen.push(p);
          const cls = Object.fromEntries(seen.map((x) => [x, 'is-dim'])); cls[p] = 'is-cur';
          snap({ line: 3, tags: { [p]: ['p'] }, cls, caption: `print(p.data) → แสดง ${st.val[p]}` });
          const pv = st.prev[p];
          snap({ line: 4, tags: pv ? { [pv]: ['p'] } : {}, cls: { ...Object.fromEntries(seen.map((x) => [x, 'is-dim'])), ...(pv ? { [pv]: 'is-cur' } : {}) }, lcls: pv ? { [p + '<' + pv]: 'is-cur' } : {},
            ask: first ? { q: 'p = p.prev แล้ว p จะชี้โหนดใด', options: ['5', '20', '30', 'None'], answer: 1, explain: 'prev ของโหนด 30 คือโหนด 20' } : null,
            caption: pv ? `p = p.prev → ถอยกลับไปโหนด ${st.val[pv]}` : 'p = p.prev → prev ของโหนดแรกเป็น None จบการเดิน' });
          first = false;
          p = pv;
        }
        snap({ line: 2, caption: `แสดงผลถอยหลังครบ: ${log.join(' ')} ใช้ O(n) เท่ากับเดินไปข้างหน้า` });
      }
      S = { op };
      return f;
    };
    const render = (fr) => {
      view.draw({ row: fr.row, float: fr.float, next: fr.next, prev: fr.prev, val: fr.val, head: fr.head, tail: fr.tail, tags: fr.tags || {}, cls: fr.cls || {}, lcls: fr.lcls || {} });
      code.set(fr.line, CODE[S.op]);
      out.replaceChildren(...(fr.log.length ? fr.log.map((t, k) => el('div', { class: 'outline-i' + (k === fr.log.length - 1 ? ' on' : '') }, S.op === 'back' ? 'แสดง ' + t : `${k + 1}. ${t}`)) : [el('div', { class: 'outline-i muted' }, '—')]));
    };
    const st = new Stepper(host, { build, render, interval: 1500 });
    const syncK = () => { selK.disabled = selOp.value === 'back'; };
    [selOp, selK].forEach((c) => c.addEventListener('change', () => { syncK(); st.rebuild(); }));
    syncK();
  }

  /* ---------------------------------------------------------
     3.4 ลิงค์ลิสต์วงกลม: ปัญหาโจเซฟัส
     --------------------------------------------------------- */
  const NAMES = ['ก้อง', 'ขิม', 'แคท', 'ดิว', 'เอิร์น', 'ฝน', 'กาย', 'ฮาย', 'ไอซ์', 'จูน'];
  function josephus(n, k) {
    const people = Array.from({ length: n }, (_, i) => i);
    const order = [];
    let idx = 0;
    while (people.length > 1) {
      idx = (idx + k - 1) % people.length;
      order.push(people.splice(idx, 1)[0]);
      if (idx >= people.length) idx = 0;
    }
    return { order, survivor: people[0] };
  }
  function demoCLL() {
    const host = $('#demo-cll'); if (!host) return;
    const selN = $('#jo-n', host), selK = $('#jo-k', host);
    const W = 420, H = 340, R = 118, cx = W / 2, cy = H / 2 + 2;
    let gv;
    const box = el('div', {});
    const list = el('ol', { class: 'jo-out' });
    const vars = varPanel([['cur', 'cur'], ['count', 'นับ'], ['left', 'เหลือ (คน)']]);
    stageOf(host).append(el('div', { class: 'split' }, box, el('div', { class: 'stack-v' }, vars.el, el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'ลำดับที่ออกจากวง')), list))));
    let S;
    const build = () => {
      const n = +selN.value, k = +selK.value;
      const nodes = Array.from({ length: n }, (_, i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
        return { id: i, x: cx + R * Math.cos(a), y: cy + R * Math.sin(a), label: i + 1, sdx: 44 * Math.cos(a), sdy: 38 * Math.sin(a) };
      });
      gv = DSA.graphView({ w: W, h: H, nodes, edges: [], r: 22, label: 'ผู้เล่นล้อมวงเป็นลิงค์ลิสต์วงกลม' });
      box.replaceChildren(gv.el);
      const next = {}; for (let i = 0; i < n; i++) next[i] = (i + 1) % n;
      const out = [];
      const f = [];
      const truth = josephus(n, k);
      const alive = () => nodes.filter((x) => !out.includes(x.id)).map((x) => x.id);
      const snap = (o) => f.push({ next: { ...next }, out: out.slice(), ...o });
      snap({ cur: 0, count: null, caption: `${n} คนล้อมวง แต่ละคนคือโหนดที่ next ชี้คนถัดไป คนสุดท้าย (${NAMES[n - 1]}) ชี้กลับไปคนแรก จึงเป็น<b>ลิงค์ลิสต์วงกลม</b>` });
      let prev = n - 1, cur = 0, round = 0;
      while (next[cur] !== cur) {
        for (let c = 1; c <= k; c++) {
          if (c > 1) { prev = cur; cur = next[cur]; }
          snap({ cur, prev, count: c, caption: c < k ? `${NAMES[cur]} นับ ${c}` : `${NAMES[cur]} นับได้ <b>${k}</b> ต้องออกจากวง`,
            ask: c === k && round < 2 ? (() => {
              const cand = alive().filter((x) => x !== cur);
              const opts = DSA.shuffle([cur, ...DSA.shuffle(cand).slice(0, 2)]);
              return { q: `นับต่อจากนี้ ใครจะเป็นคนที่นับได้ ${k} และต้องออก`, options: opts.map((x) => NAMES[x]), answer: opts.indexOf(cur), explain: `${NAMES[cur]} นับได้ ${k}` };
            })() : null });
        }
        next[prev] = next[cur]; out.push(cur); round++;
        snap({ cur, prev, count: k, removed: cur, lcls: [prev, next[prev]], caption: `prev.next = cur.next → ${NAMES[prev]} ชี้ข้าม ${NAMES[cur]} ไปหา ${NAMES[next[prev]]} (${NAMES[cur]} ออกเป็นคนที่ ${out.length})` });
        cur = next[cur];
        if (next[cur] !== cur) snap({ cur, prev, count: null, caption: `cur = cur.next → เริ่มนับ 1 ใหม่ที่ ${NAMES[cur]}` });
      }
      snap({ cur, count: null, end: true,
        caption: `เหลือ <b>${NAMES[cur]}</b> คนเดียว (cur.next ชี้ตัวเอง) เป็นผู้รอด! ลำดับที่ออก: ${out.map((x) => NAMES[x]).join(' → ')}` });
      /* คำถามแรกสุด: ทายผู้รอดก่อนเริ่มนับ */
      const opts = DSA.shuffle([cur, ...DSA.shuffle(nodes.map((x) => x.id).filter((x) => x !== cur)).slice(0, 3)]);
      f[1].ask = { q: `ก่อนเริ่มนับ ลองทายว่าใครจะเป็นผู้รอดคนสุดท้าย (n = ${n}, k = ${k})`, options: opts.map((x) => NAMES[x]), answer: opts.indexOf(cur), explain: `${NAMES[cur]} (คนที่ ${cur + 1}) จะรอด ดูต่อว่าเพราะอะไร` };
      S = { nodes, n, truth };
      if (truth.survivor !== cur) console.error('josephus mismatch');
      return f;
    };
    const render = (fr) => {
      const edges = Object.entries(fr.next).filter(([a]) => !fr.out.includes(+a) || +a === fr.removed).map(([a, b]) => ({ a: +a, b, dir: true }));
      const node = {}, sub = {}, badge = {};
      S.nodes.forEach((x) => { sub[x.id] = NAMES[x.id]; });
      fr.out.forEach((id, i) => { node[id] = 'is-dim'; sub[id] = `${NAMES[id]} ✕${i + 1}`; });
      if (fr.cur != null) node[fr.cur] = fr.end ? 'is-ok' : fr.removed === fr.cur ? 'is-cmp' : 'is-cur';
      if (fr.count != null && fr.cur != null) badge[fr.cur] = 'นับ ' + fr.count;
      const edge = {};
      if (fr.lcls) edge[fr.lcls[0] + '-' + fr.lcls[1]] = 'is-cur';
      if (fr.removed != null) { edge[fr.removed + '-' + fr.next[fr.removed]] = 'is-dim'; }
      gv.setGraph(S.nodes, edges, { node, sub, badge, edge });
      list.replaceChildren(...(fr.out.length ? fr.out.map((id) => el('li', {}, NAMES[id])) : [el('li', { class: 'muted' }, 'ยังไม่มีใครออก')]));
      vars.set({ cur: fr.cur != null ? NAMES[fr.cur] : null, count: fr.count, left: S.n - fr.out.length }, fr.count ? ['count'] : []);
    };
    const st = new Stepper(host, { build, render, interval: 900 });
    [selN, selK].forEach((c) => c.addEventListener('change', () => st.rebuild()));
  }

  /* ---------------------------------------------------------
     3.5 เกม: อาร์เรย์หรือลิงค์ลิสต์
     --------------------------------------------------------- */
  function gamePick() {
    const host = $('#game-pick'); if (!host) return;
    const box = $('[data-game]', host);
    const CARDS = [
      { t: 'เก็บคะแนนสอบของนักเรียนเลขที่ 1–40 แล้วเปิดดูคะแนนตามเลขที่บ่อย ๆ', a: 'array', why: 'อ่านตามตำแหน่งบ่อย ขนาดคงที่ อาร์เรย์เข้าถึง A[i] ได้ O(1)' },
      { t: 'คิวผู้ป่วยที่มีคนแทรกเข้ามาตรงกลางตามความเร่งด่วนบ่อยมาก', a: 'll', why: 'แทรกตรงกลางบ่อย ลิงค์ลิสต์เปลี่ยนตัวชี้ได้โดยไม่ต้องเลื่อนข้อมูลทั้งแถว' },
      { t: 'ภาพขนาด 1920×1080 พิกเซล ต้องอ่านค่าสีของพิกเซล (x, y) ใด ๆ อย่างรวดเร็ว', a: 'array', why: 'ข้อมูลขนาดคงที่ ต้องเข้าถึงตามพิกัด ใช้อาร์เรย์ 2 มิติคำนวณตำแหน่งได้ทันที' },
      { t: 'ประวัติ Undo ของโปรแกรมวาดภาพ ที่เพิ่มและนำออกจากด้านหน้าตลอดเวลา ไม่รู้ว่าจะยาวเท่าไร', a: 'll', why: 'เพิ่ม/ลบหน้าสุดบ่อยและขนาดไม่แน่นอน ลิงค์ลิสต์ทำได้ O(1)' },
      { t: 'ตารางราคาสินค้า 500 รายการที่แทบไม่เปลี่ยน ต้องค้นหาราคาตามรหัสลำดับสินค้า', a: 'array', why: 'ข้อมูลคงที่และเข้าถึงตามลำดับ อาร์เรย์ใช้พื้นที่น้อยและเร็วกว่า' },
      { t: 'เพลย์ลิสต์ที่ผู้ใช้กดเพลงถัดไป/ก่อนหน้า และลากเพลงไปแทรกที่อื่นได้บ่อย', a: 'll', why: 'ลิงค์ลิสต์สองทางเดินไป-กลับได้ และย้ายโหนดได้ด้วยการเปลี่ยนตัวชี้' },
      { t: 'วนผลัดตาผู้เล่น 4 คนในเกมกระดาน มีคนออกจากเกมกลางคันได้', a: 'll', why: 'ลิงค์ลิสต์วงกลมวนรอบได้เอง และลบผู้เล่นได้ด้วย prev.next = cur.next' },
      { t: 'ต้องการหาค่ามัธยฐานโดยกระโดดไปดูข้อมูลตำแหน่งกลางของชุดข้อมูลที่เรียงแล้วบ่อย ๆ', a: 'array', why: 'กระโดดไปตำแหน่งกลางได้ทันทีด้วยดัชนี ลิงค์ลิสต์ต้องเดินไปครึ่งสาย O(n)' },
    ];
    let order, i, score, answered;
    const msg = el('div', { class: 'gamemsg' });
    const card = el('div', { class: 'gcard' });
    const sc = el('span', { class: 'pill hl' });
    const prog = el('span', { class: 'pill' });
    const bA = el('button', { type: 'button', class: 'btn', onclick: () => pick('array') }, 'อาร์เรย์');
    const bL = el('button', { type: 'button', class: 'btn', onclick: () => pick('ll') }, 'ลิงค์ลิสต์');
    const bN = el('button', { type: 'button', class: 'btn btn-primary', onclick: () => nextCard() }, 'ข้อต่อไป →');
    box.append(el('div', { class: 'gamebar' }, el('div', { class: 'scoreline' }, prog, sc), el('button', { type: 'button', class: 'btn btn-sm', onclick: () => start() }, 'เริ่มใหม่')),
      card, el('div', { class: 'gchoices' }, bA, bL, bN), msg);
    function start() { order = DSA.shuffle(CARDS); i = 0; score = 0; show(); }
    function show() {
      answered = false;
      const c = order[i];
      card.replaceChildren(el('span', { class: 'eyebrow' }, `สถานการณ์ที่ ${i + 1}`), el('p', {}, c.t));
      prog.textContent = `ข้อ ${i + 1}/${order.length}`;
      sc.textContent = `ถูก ${score}`;
      msg.className = 'gamemsg'; msg.textContent = 'เลือกโครงสร้างข้อมูลที่เหมาะที่สุด';
      bA.disabled = bL.disabled = false; bN.hidden = true;
    }
    function pick(a) {
      if (answered) return;
      answered = true;
      const c = order[i], ok = a === c.a;
      if (ok) score++;
      sc.textContent = `ถูก ${score}`;
      msg.className = 'gamemsg ' + (ok ? 'ok' : 'bad');
      msg.innerHTML = (ok ? '<b>ถูกต้อง</b> · ' : `<b>ยังไม่ใช่</b> คำตอบคือ${c.a === 'array' ? 'อาร์เรย์' : 'ลิงค์ลิสต์'} · `) + c.why;
      bA.disabled = bL.disabled = true;
      bN.hidden = false;
      bN.textContent = i < order.length - 1 ? 'ข้อต่อไป →' : 'ดูผลรวม';
    }
    function nextCard() {
      if (i < order.length - 1) { i++; show(); return; }
      DSA.progress.star('u3', 'game-pick', score, order.length);
      card.replaceChildren(el('span', { class: 'eyebrow' }, 'จบเกม'), el('p', {}, el('b', {}, `ได้ ${score}/${order.length} คะแนน `), score === order.length ? 'เลือกถูกทุกข้อ ยอดเยี่ยม!' : 'กด "เริ่มใหม่" เพื่อเล่นอีกรอบ (ข้อจะสลับลำดับ)'));
      msg.className = 'gamemsg ok'; msg.textContent = `บันทึก ★ ${score} ดาวลงความคืบหน้าแล้ว`;
      bA.disabled = bL.disabled = true; bN.hidden = true;
      if (score >= 6) DSA.celebrate(box);
    }
    start();
  }

  /* ---------------------------------------------------------
     แบบทดสอบท้ายหน่วยที่ 3
     --------------------------------------------------------- */
  const QUIZ = [
    { q: 'โหนดของลิงค์ลิสต์ทางเดียวประกอบด้วยส่วนใดบ้าง', options: ['data และ index', 'data และ next', 'prev และ next', 'head และ tail'], answer: 1,
      explain: 'โหนดทางเดียวมี data เก็บข้อมูล และ next เก็บตัวชี้ไปโหนดถัดไป' },
    { q: 'next ของโหนดสุดท้ายในลิงค์ลิสต์ทางเดียวมีค่าเป็นอะไร', options: ['0', 'head', 'None (NULL)', 'ตัวมันเอง'], answer: 2,
      explain: 'None บอกว่าจบสายแล้ว ถ้าชี้กลับ head จะกลายเป็นลิงค์ลิสต์วงกลม' },
    { q: 'การอ่านข้อมูลตัวที่ k ในลิงค์ลิสต์มี Big-O เท่าใด', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], answer: 2,
      explain: 'ต้องเดินจาก head ไปทีละโหนด k ก้าว กรณีแย่สุดคือ n ก้าว' },
    { q: 'แทรกโหนด new ต่อจากโหนด p ข้อใดเรียงคำสั่งถูกต้อง', options: ['p.next = new แล้ว new.next = p.next', 'new.next = p.next แล้ว p.next = new', 'new.next = p แล้ว p.next = new', 'head = new แล้ว new.next = p'], answer: 1,
      explain: 'ต้องให้ new จำที่อยู่ของโหนดถัดไปก่อน ถ้าเปลี่ยน p.next ก่อนจะเสียที่อยู่ของโหนดที่เหลือ' },
    { q: 'ลบโหนด cur ที่ไม่ใช่โหนดแรก (รู้ prev แล้ว) ต้องทำคำสั่งใด', options: ['cur.next = prev', 'prev = cur.next', 'prev.next = cur.next', 'cur = None'], answer: 2,
      explain: 'ให้ prev ชี้ข้าม cur ไปหาโหนดถัดไป' },
    { q: 'ลิสต์ 12 → 7 → 25 → None ทำ insert_first(1) แล้ว insert_after(7, 40) จะได้ลิสต์ใด', options: ['1 → 12 → 7 → 40 → 25', '12 → 7 → 40 → 25 → 1', '1 → 12 → 40 → 7 → 25', '40 → 1 → 12 → 7 → 25'], answer: 0,
      explain: 'insert_first ใส่ 1 หน้าสุด จากนั้นใส่ 40 ต่อจากโหนดที่มีค่า 7' },
    { q: 'ข้อใดคือข้อได้เปรียบของลิงค์ลิสต์สองทางเหนือทางเดียว', options: ['ใช้หน่วยความจำน้อยกว่า', 'เข้าถึงตัวที่ k ได้ O(1)', 'เดินถอยหลังได้ และลบโหนดที่รู้ตำแหน่งได้ O(1)', 'ไม่ต้องมี head'], answer: 2,
      explain: 'มี prev ทำให้เดินกลับได้ และรู้โหนดก่อนหน้าทันที แต่ใช้พื้นที่เพิ่มขึ้น' },
    { q: 'แทรกโหนดตรงกลางลิงค์ลิสต์สองทาง (ไม่ใช่หัวหรือท้าย) ต้องเปลี่ยนตัวชี้กี่ตัว', options: ['1 ตัว', '2 ตัว', '3 ตัว', '4 ตัว'], answer: 3,
      explain: 'new.prev, new.next, p.next.prev และ p.next รวม 4 ตัว' },
    { q: 'ท่องลิงค์ลิสต์วงกลมต้องใช้เงื่อนไขใดหยุดลูป', options: ['เมื่อ p เป็น None', 'เมื่อ p กลับมาถึงโหนดเริ่มต้น', 'เมื่อ p.data เป็น 0', 'ไม่ต้องหยุด'], answer: 1,
      explain: 'ไม่มี None ในวง ถ้ารอ None ลูปจะไม่มีวันจบ' },
    { q: 'ปัญหาโจเซฟัส n = 5, k = 2 (คนที่ 1–5 นับเริ่มที่คนที่ 1) ใครรอด', options: ['คนที่ 1', 'คนที่ 3', 'คนที่ 4', 'คนที่ 5'], answer: 1,
      explain: 'ลำดับที่ออก 2, 4, 1, 5 จึงเหลือคนที่ 3 ลองตรวจด้วยเกม 3.4' },
    { q: 'งานใดเหมาะกับ<b>อาร์เรย์</b>มากกว่าลิงค์ลิสต์', options: ['แทรกข้อมูลหน้าสุดบ่อยมาก', 'อ่านข้อมูลตามตำแหน่งแบบสุ่มบ่อยมาก', 'ขนาดข้อมูลเปลี่ยนตลอดเวลาและคาดเดาไม่ได้', 'ลบข้อมูลตรงกลางที่รู้ตำแหน่งแล้วบ่อยมาก'], answer: 1,
      explain: 'อาร์เรย์คำนวณที่อยู่ได้ทันที O(1) ลิงค์ลิสต์ต้องเดินทีละโหนด' },
    { q: 'ในภาษา Python เมื่อไม่มีตัวแปรหรือตัวชี้ใดอ้างถึงโหนดแล้ว จะเกิดอะไรขึ้น', options: ['เกิด Error ทันที', 'โหนดค้างในหน่วยความจำตลอดไป', 'Garbage collector คืนหน่วยความจำให้อัตโนมัติ', 'โหนดย้ายไปท้ายลิสต์'], answer: 2,
      explain: 'Python จัดการหน่วยความจำให้ ส่วนภาษา C ต้องเรียก free() เอง ไม่เช่นนั้นจะเกิด memory leak' },
  ];

  demoMem();
  demoSLL();
  demoDLL();
  demoCLL();
  gamePick();
  DSA.quiz('#quiz-u3', QUIZ);
  DSA.initLessonNav(root.querySelector('.lessonnav-in'));
})();
