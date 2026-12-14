/* =========================================================
   หน่วยที่ 10 บูรณาการการพัฒนาโปรแกรม — โครงงาน เครื่องมือ เกม และแบบทดสอบรวม
   ========================================================= */
'use strict';

(() => {
  const { el, svg, Stepper, codeView, varPanel } = DSA;

  const HTML = `
  <section class="wrap unit-hero">
    <p class="crumbs"><a href="#home">ภาพรวมรายวิชา</a> / หน่วยที่ 10</p>
    <p class="eyebrow">หน่วยที่ 10 · สัปดาห์ที่ 10</p>
    <h1>บูรณาการการพัฒนาโปรแกรม</h1>
    <p class="lead">หน่วยสุดท้ายนำทุกอย่างมารวมกันในโครงงานจริง 1 ชิ้น ตั้งแต่<b>วิเคราะห์ปัญหา</b> เลือกโครงสร้างข้อมูล ออกแบบอัลกอริทึมด้วยรหัสเทียมและผังงาน <b>พัฒนาเป็นทีม</b> ทดสอบ วัดประสิทธิภาพ จนถึง<b>นำเสนอผลงาน</b> เหมือนการทำงานของนักพัฒนาซอฟต์แวร์จริง</p>
    <div class="unit-meta">
      <span>5 ชั่วโมง</span><span>ทฤษฎี 1 · ปฏิบัติ 4</span><span>4 หัวข้อ · 2 เครื่องมือ · 2 เกม</span><span>ใบงาน 3 · โครงงาน 1 · แบบทดสอบรวม 15 ข้อ</span>
    </div>
    <div class="grid-2" style="margin-top: 12px;">
      <div class="panel">
        <h3>สมรรถนะประจำหน่วย</h3>
        <p class="muted">พัฒนาโปรแกรมที่ประยุกต์ใช้โครงสร้างข้อมูลและอัลกอริทึมแก้ปัญหาตามข้อกำหนด ทดสอบ วัดประสิทธิภาพ และนำเสนอผลงานได้ (สอดคล้องกับสมรรถนะรายวิชาข้อ 3)</p>
      </div>
      <div class="panel">
        <h3>จุดประสงค์เชิงพฤติกรรม</h3>
        <ol class="numlist small">
          <li><span>วิเคราะห์ปัญหาและเลือกโครงสร้างข้อมูลที่เหมาะสมพร้อมให้เหตุผลได้</span></li>
          <li><span>ออกแบบอัลกอริทึมด้วยรหัสเทียมและผังงาน และไล่ตารางทดสอบได้</span></li>
          <li><span>เขียนกรณีทดสอบแบบปกติ ขอบเขต และผิดพลาดได้</span></li>
          <li><span>วัดเวลาทำงานและสรุปอัตราการเติบโตเป็น Big-O ได้</span></li>
          <li><span>ทำงานเป็นทีมและนำเสนอผลงานตามเกณฑ์ได้</span></li>
        </ol>
      </div>
    </div>
  </section>

  <nav class="lessonnav" aria-label="หัวข้อในหน่วยที่ 10">
    <div class="wrap lessonnav-in">
      <a href="#u10-1"><b>10.1</b>วิเคราะห์และเลือกโครงสร้าง</a>
      <a href="#u10-2"><b>10.2</b>ออกแบบอัลกอริทึม</a>
      <a href="#u10-3"><b>10.3</b>พัฒนา ทดสอบ วัดผล</a>
      <a href="#u10-4"><b>10.4</b>นำเสนอผลงาน</a>
      <a href="#u10-lab"><b>✎</b>ใบงาน</a>
      <a href="#u10-quiz"><b>?</b>แบบทดสอบรวม</a>
    </div>
  </nav>

  <div class="wrap">

    <section class="lesson" id="u10-1">
      <div class="lesson-h"><span class="lesson-no">10.1</span><h2>วิเคราะห์ปัญหาและเลือกโครงสร้างข้อมูล<span class="en">Problem Analysis &amp; Data Structure Selection</span></h2></div>
      <div class="prose">
        <p>ก่อนเขียนโค้ดบรรทัดแรก ให้ตอบ 4 คำถาม: <b>(1)</b> ข้อมูลเข้า/ออกคืออะไร <b>(2)</b> ข้อมูลมีมากแค่ไหนและเพิ่มขึ้นอย่างไร <b>(3)</b> การทำงานใดเกิดบ่อยที่สุด (ค้นหา เพิ่ม ลบ เรียง หรือเอาตัวแรก/ตัวล่าสุด) <b>(4)</b> ต้องรักษาลำดับหรือความสัมพันธ์แบบใด (ตามเวลา ตามความสำคัญ ลำดับชั้น เครือข่าย) แล้วเลือกโครงสร้างที่ทำ "การทำงานที่บ่อยที่สุด" ได้เร็วที่สุด</p>
      </div>
      <div class="tbl-wrap">
        <table class="t">
          <thead><tr><th>โครงสร้างข้อมูล</th><th>เหมาะกับ</th><th>เข้าถึง/ค้นหา</th><th>เพิ่ม/ลบ</th><th>ใน Python</th><th>หน่วย</th></tr></thead>
          <tbody>
            <tr><td>อาร์เรย์ / ลิสต์</td><td>เข้าถึงตามตำแหน่ง ข้อมูลขนาดคงที่</td><td>O(1) ตามดัชนี · O(n) ค้นหา</td><td>O(1) ท้าย · O(n) กลาง</td><td class="mono">list</td><td>2</td></tr>
            <tr><td>ลิงค์ลิสต์</td><td>แทรก/ลบกลางรายการบ่อย</td><td>O(n)</td><td>O(1) เมื่อรู้ตำแหน่งโหนด</td><td class="mono">deque / คลาสโหนด</td><td>3</td></tr>
            <tr><td>สแตก</td><td>ย้อนกลับ (Undo) จับคู่วงเล็บ เรียกซ้ำ</td><td>O(1) ตัวบนสุด</td><td>O(1)</td><td class="mono">list.append/pop</td><td>4</td></tr>
            <tr><td>คิว</td><td>มาก่อนได้ก่อน งานรอประมวลผล</td><td>O(1) ตัวหน้า</td><td>O(1)</td><td class="mono">collections.deque</td><td>4</td></tr>
            <tr><td>คิวลำดับความสำคัญ (ฮีป)</td><td>เอาตัวที่สำคัญ/น้อยที่สุดก่อน</td><td>O(1) ดูตัวแรก</td><td>O(log n)</td><td class="mono">heapq</td><td>4–5</td></tr>
            <tr><td>ทรี / BST</td><td>ลำดับชั้น ข้อมูลเรียงที่เปลี่ยนบ่อย</td><td>O(log n) ถ้าสมดุล</td><td>O(log n) ถ้าสมดุล</td><td class="mono">คลาสโหนด</td><td>5</td></tr>
            <tr><td>กราฟ</td><td>เครือข่าย เส้นทาง ความสัมพันธ์หลายต่อหลาย</td><td>BFS/DFS O(V + E)</td><td>O(1) เพิ่มเส้นเชื่อม</td><td class="mono">dict ของ list</td><td>6</td></tr>
            <tr><td>ลิสต์ที่เรียงแล้ว</td><td>ค้นหาบ่อย หาเป็นช่วง จัดอันดับ</td><td>O(log n)</td><td>O(n)</td><td class="mono">sorted + bisect</td><td>7–8</td></tr>
            <tr><td>ตารางแฮช</td><td>ค้นหาด้วยคีย์ตรงตัว นับความถี่ ตัดค่าซ้ำ</td><td>O(1) เฉลี่ย</td><td>O(1) เฉลี่ย</td><td class="mono">dict / set</td><td>8</td></tr>
            <tr><td>ต้นไม้ตัดสินใจ</td><td>กฎเงื่อนไขหลายชั้น จำแนกประเภท</td><td>O(ความลึก)</td><td>—</td><td class="mono">dict ซ้อน / if-else</td><td>9</td></tr>
          </tbody>
        </table>
      </div>
      <figure class="bench" id="game-arch">
        <figcaption class="bench-h"><span class="eyebrow">เกม 10.1</span><b>สถาปนิกข้อมูล: อ่านโจทย์ แล้วเลือกโครงสร้างข้อมูลที่เหมาะที่สุด 8 ข้อ</b></figcaption>
        <div class="stage"><div class="gamebox" data-game></div></div>
      </figure>
      <h3 style="margin: 26px 0 12px;">หัวข้อโครงงานให้เลือก (หรือเสนอเอง)</h3>
      <div class="projs">
        <article class="proj"><h4>ระบบคิวห้องพยาบาล</h4><p>รับผู้ป่วย จัดลำดับตามอาการ เรียกคิว และสรุปสถิติรายวัน</p><div class="tags"><span class="tag">คิวลำดับความสำคัญ</span><span class="tag">คิว</span><span class="tag">dict</span></div></article>
        <article class="proj"><h4>แผนที่นำทางในวิทยาลัย</h4><p>หาเส้นทางสั้นที่สุดระหว่างอาคาร และเส้นทางที่ผ่านจุดน้อยที่สุด</p><div class="tags"><span class="tag">กราฟ</span><span class="tag">BFS</span><span class="tag">Dijkstra</span></div></article>
        <article class="proj"><h4>สมุดคะแนนและจัดอันดับ</h4><p>ค้นหานักเรียน จัดอันดับ หาคะแนนเป็นช่วง และส่งออกรายงาน</p><div class="tags"><span class="tag">dict</span><span class="tag">การเรียงลำดับ</span><span class="tag">Binary Search</span></div></article>
        <article class="proj"><h4>เครื่องคิดเลขนิพจน์</h4><p>รับนิพจน์ ตรวจวงเล็บ แปลงเป็น Postfix คำนวณ และย้อนกลับได้</p><div class="tags"><span class="tag">สแตก</span><span class="tag">Expression Tree</span></div></article>
        <article class="proj"><h4>ระบบคลังสินค้าสหกรณ์</h4><p>เพิ่ม/ขายสินค้า แจ้งเตือนสินค้าใกล้หมด ค้นตามช่วงราคา และย้อนการแก้ไข</p><div class="tags"><span class="tag">dict</span><span class="tag">heapq</span><span class="tag">สแตก</span><span class="tag">คิว</span></div></article>
        <article class="proj"><h4>ผู้ช่วยวินิจฉัยปัญหาคอมพิวเตอร์</h4><p>ถามอาการทีละข้อ แนะนำวิธีแก้ และเรียนรู้กรณีใหม่จากช่างได้</p><div class="tags"><span class="tag">ต้นไม้ตัดสินใจ</span><span class="tag">ทรี</span><span class="tag">JSON</span></div></article>
      </div>
      <div class="callout" style="margin-top: 14px;"><span class="callout-k">ข้อกำหนดขั้นต่ำ</span><p>ใช้โครงสร้างข้อมูลอย่างน้อย 2 ชนิดพร้อมเหตุผล · มีอัลกอริทึมค้นหาหรือเรียงลำดับอย่างน้อย 1 อย่าง · มีกรณีทดสอบอย่างน้อย 6 กรณี (ปกติ ขอบเขต ผิดพลาด) · วัดเวลาทำงานกับข้อมูลอย่างน้อย 3 ขนาด · ทุกคนในทีมมีส่วนในโค้ด</p></div>
      <div class="recap"><h4>สรุปหัวข้อ 10.1</h4><ul>
        <li>เลือกโครงสร้างจาก "การทำงานที่บ่อยที่สุด" และ "ลำดับหรือความสัมพันธ์ที่ต้องรักษา"</li>
        <li>โปรแกรมจริงมักใช้หลายโครงสร้างร่วมกัน เช่น dict สำหรับค้นหา + heap สำหรับจัดลำดับ</li>
      </ul></div>
    </section>

    <section class="lesson" id="u10-2">
      <div class="lesson-h"><span class="lesson-no">10.2</span><h2>ออกแบบอัลกอริทึมด้วยรหัสเทียมและผังงาน<span class="en">Pseudocode · Flowchart · Trace Table</span></h2></div>
      <div class="prose">
        <p><b>รหัสเทียม (Pseudocode)</b> เขียนขั้นตอนด้วยภาษาคนที่มีโครงสร้างแบบโปรแกรม ส่วน<b>ผังงาน (Flowchart)</b> ใช้สัญลักษณ์มาตรฐาน: วงรี = เริ่ม/จบ · สี่เหลี่ยมด้านขนาน = รับ/แสดงข้อมูล · สี่เหลี่ยมผืนผ้า = ประมวลผล · ข้าวหลามตัด = ตัดสินใจ · ลูกศร = ทิศทาง ก่อนเขียนโค้ดจริงให้ทดสอบด้วยมือด้วย<b>ตารางไล่โปรแกรม (Trace table)</b> ว่าตัวแปรเปลี่ยนค่าอย่างไรทุกรอบ</p>
      </div>
      <figure class="bench" id="demo-flow">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 10.2</span><b>ผังงาน ↔ รหัสเทียม ↔ ตารางไล่โปรแกรม: นับคนสอบผ่านและหาคะแนนสูงสุด</b></figcaption>
        <div class="bench-tools">
          <label for="fl-data">คะแนน</label>
          <input type="text" id="fl-data" value="62, 45, 88, 50, 31" style="width: min(100%, 16em);">
          <button class="btn btn-sm" type="button" id="fl-rand">สุ่มคะแนน</button>
        </div>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <h3 style="margin: 26px 0 12px;">แบบเสนอโครงงาน (คัดลอกไปกรอก)</h3>
      <div class="codeblock"><pre>ชื่อโครงงาน      :
สมาชิก / หน้าที่  : 1) ............ (หัวหน้า/ออกแบบ)  2) ............ (เขียนโค้ด)  3) ............ (ทดสอบ/เอกสาร)
ปัญหาและผู้ใช้     : ใครใช้ ใช้ทำอะไร ปัจจุบันลำบากอย่างไร
ข้อมูลเข้า / ออก   :
การทำงานหลัก      : 1) ............ (ทำบ่อยแค่ไหน)  2) ............  3) ............
โครงสร้างข้อมูล    : ............ เพราะ ............ (Big-O ของการทำงานหลัก)
อัลกอริทึม         : ............ (แนบรหัสเทียมหรือผังงาน)
กรณีทดสอบ         : ปกติ ......  ขอบเขต ......  ผิดพลาด ......
แผนงาน            : ชม.1 วิเคราะห์ · ชม.2 ออกแบบ · ชม.3–4 พัฒนา ทดสอบ วัดผล · ชม.5 นำเสนอ</pre></div>
      <div class="recap"><h4>สรุปหัวข้อ 10.2</h4><ul>
        <li>รหัสเทียมและผังงานแสดงลำดับ (Sequence) ทางเลือก (Selection) และการวนซ้ำ (Iteration) โดยไม่ขึ้นกับภาษา</li>
        <li>ตารางไล่โปรแกรมช่วยหาข้อผิดพลาดก่อนเขียนโค้ด และใช้เป็นกรณีทดสอบได้ทันที</li>
      </ul></div>
    </section>

    <section class="lesson" id="u10-3">
      <div class="lesson-h"><span class="lesson-no">10.3</span><h2>พัฒนาเป็นทีม ทดสอบ และวัดประสิทธิภาพ<span class="en">Teamwork · Testing · Benchmarking</span></h2></div>
      <dl class="cols">
        <div class="term"><dt>แบ่งงานตามโมดูล <small>Modular design</small></dt><dd>แยกโปรแกรมเป็นฟังก์ชัน/คลาสที่มีหน้าที่ชัดเจน ตกลงชื่อฟังก์ชัน พารามิเตอร์ และค่าที่คืนก่อน แล้วแยกกันเขียนได้พร้อมกัน</dd></div>
        <div class="term"><dt>ควบคุมเวอร์ชัน <small>Git</small></dt><dd>ทุกคน commit งานของตัวเองบ่อย ๆ พร้อมข้อความที่บอกว่าแก้อะไร ทำงานบน branch แล้วรวมเมื่อผ่านการทดสอบ</dd></div>
        <div class="term"><dt>กรณีทดสอบ 3 แบบ <small>Test cases</small></dt><dd><b>ปกติ</b> ข้อมูลทั่วไป · <b>ขอบเขต</b> ค่าตรงรอยต่อ เช่น 0, 1 ตัว, ตัวแรก/ตัวสุดท้าย, คะแนน 79/80 · <b>ผิดพลาด</b> ข้อมูลว่าง ค่าเกินช่วง ชนิดผิด</dd></div>
        <div class="term"><dt>วัดประสิทธิภาพ <small>Benchmark</small></dt><dd>จับเวลากับข้อมูลหลายขนาด เพิ่ม n ทีละ 2 เท่า ถ้าเวลาเพิ่ม ≈2 เท่า → O(n) หรือ O(n log n) · ≈4 เท่า → O(n²) · แทบไม่เปลี่ยน → O(1) หรือ O(log n)</dd></div>
      </dl>
      <figure class="bench" id="game-bug">
        <figcaption class="bench-h"><span class="eyebrow">เกม 10.3</span><b>นักล่าบั๊ก: ฟังก์ชันนี้มีบั๊ก เลือกกรณีทดสอบที่ทำให้บั๊กโผล่ 4 รอบ</b></figcaption>
        <div class="stage"><div class="gamebox" data-game></div></div>
      </figure>
      <figure class="bench" id="demo-bench10">
        <figcaption class="bench-h"><span class="eyebrow">เครื่องมือ 10.3</span><b>ห้องทดลองวัดเวลาจริงในเบราว์เซอร์: เพิ่ม n ทีละ 2 เท่าแล้วดูอัตราการเพิ่มของเวลา</b></figcaption>
        <div class="bench-tools">
          <label for="bm-task">งาน</label>
          <select id="bm-task" style="width: 17em;">
            <option value="search" selected>ค้นหา 1,000 ครั้ง</option>
            <option value="sort">เรียงลำดับข้อมูล</option>
            <option value="dedupe">ตัดค่าซ้ำออกจากรายการ</option>
          </select>
          <button class="btn btn-sm btn-primary" type="button" id="bm-run">เริ่มวัด</button>
        </div>
        <div class="stage"><div class="stack-v" data-body></div></div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 10.3</h4><ul>
        <li>ทดสอบให้ครบ 3 แบบ บั๊กส่วนใหญ่ซ่อนอยู่ที่ค่าขอบเขตและข้อมูลว่าง</li>
        <li>เวลาจริงขึ้นกับเครื่อง แต่ "อัตราการเพิ่ม" เมื่อ n เพิ่มเป็น 2 เท่า บอก Big-O ได้</li>
      </ul></div>
    </section>

    <section class="lesson" id="u10-4">
      <div class="lesson-h"><span class="lesson-no">10.4</span><h2>นำเสนอผลงาน<span class="en">Presentation</span></h2></div>
      <div class="grid-2">
        <div class="panel">
          <h3>โครงการนำเสนอ 7 นาที</h3>
          <ol class="numlist small">
            <li><span><b>ปัญหาและผู้ใช้</b> (1 นาที) ใครเดือดร้อนเรื่องอะไร</span></li>
            <li><span><b>การออกแบบ</b> (2 นาที) โครงสร้างข้อมูลที่เลือกและเหตุผล รหัสเทียม/ผังงานของส่วนสำคัญ</span></li>
            <li><span><b>สาธิตโปรแกรม</b> (2 นาที) กรณีปกติ 1 กรณี และกรณีขอบเขต/ผิดพลาด 1 กรณี</span></li>
            <li><span><b>ผลการทดสอบและวัดเวลา</b> (1 นาที) ตารางเวลาตามขนาดข้อมูล สรุป Big-O</span></li>
            <li><span><b>สิ่งที่เรียนรู้และพัฒนาต่อ</b> (1 นาที) และตอบคำถาม</span></li>
          </ol>
        </div>
        <div class="panel">
          <h3>เกณฑ์ประเมินโครงงาน (100 คะแนน)</h3>
          <div class="tbl-wrap">
            <table class="t">
              <tbody>
                <tr><td>วิเคราะห์ปัญหาและเลือกโครงสร้างข้อมูลพร้อมเหตุผล</td><td class="num">20</td></tr>
                <tr><td>ออกแบบอัลกอริทึม (รหัสเทียม/ผังงาน)</td><td class="num">15</td></tr>
                <tr><td>โปรแกรมทำงานถูกต้อง อ่านง่าย แบ่งโมดูล</td><td class="num">25</td></tr>
                <tr><td>การทดสอบและวัดประสิทธิภาพ</td><td class="num">15</td></tr>
                <tr><td>การนำเสนอและตอบคำถาม</td><td class="num">15</td></tr>
                <tr><td>การทำงานเป็นทีม (ประวัติ commit ประเมินเพื่อน)</td><td class="num">10</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div class="recap"><h4>สรุปหัวข้อ 10.4</h4><ul>
        <li>เล่าจากปัญหา → การออกแบบ → หลักฐาน (สาธิต ผลทดสอบ ตัวเลขเวลา)</li>
        <li>เตรียมตอบว่า "ทำไมเลือกโครงสร้างนี้ แทนแบบอื่น" ด้วย Big-O</li>
      </ul></div>
    </section>

    <section class="lesson" id="u10-lab">
      <div class="lesson-h"><span class="lesson-no">LAB</span><h2>ใบงานปฏิบัติ หน่วยที่ 10<span class="en">ภาษา Python · ใช้เป็นต้นแบบของโครงงาน</span></h2></div>
      <div class="prose" style="margin-bottom: 18px;">
        <p>ใบงาน 10.1 เป็นตัวอย่างโครงงานขนาดเล็กที่รวมโครงสร้างข้อมูล 5 แบบ ใบงาน 10.2–10.3 เป็นเครื่องมือทดสอบและวัดเวลาที่นำไปใช้กับโครงงานของกลุ่มได้ทันที</p>
      </div>
      <div class="labs">
        <details class="lab" open>
          <summary><span class="lab-no">10.1</span><span class="lab-t">โครงงานตัวอย่าง: ระบบคลังสินค้าสหกรณ์<small>dict + heapq + stack + queue + sorted/bisect ในโปรแกรมเดียว</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม อธิบายว่าแต่ละเมธอดใช้โครงสร้างข้อมูลใด และ Big-O เท่าใด</li><li>เพิ่มเมธอด <code>top_value(k)</code> คืนสินค้าที่มีมูลค่าคงคลัง (ราคา × จำนวน) สูงสุด k รายการ</li><li>เพิ่มกรณีทดสอบ (assert) ของเมธอดใหม่อย่างน้อย 3 กรณี</li></ol>
            <div class="codeblock"><pre>import heapq, bisect
from collections import deque

class Inventory:
    """ระบบคลังสินค้าสหกรณ์: รวมโครงสร้างข้อมูลหลายแบบในโปรแกรมเดียว"""
    def __init__(self, low=5):
        self.items = {}            # dict  รหัส → [ชื่อ, ราคา, จำนวน]  ค้นหา O(1)
        self.undo_stack = []       # stack ย้อนการแก้จำนวนล่าสุด         O(1)
        self.orders = deque()      # queue คำสั่งซื้อ มาก่อนได้ก่อน       O(1)
        self.low = low

    def add(self, code, name, price, qty):
        self.items[code] = [name, price, qty]

    def change_qty(self, code, delta):
        if code not in self.items:
            raise KeyError("ไม่มีสินค้ารหัส " + code)
        item = self.items[code]
        if item[2] + delta &lt; 0:
            raise ValueError(item[0] + " เหลือไม่พอ")
        item[2] += delta
        self.undo_stack.append((code, delta))

    def undo(self):
        if self.undo_stack:
            code, delta = self.undo_stack.pop()
            self.items[code][2] -= delta

    def order(self, code, qty):
        self.orders.append((code, qty))

    def process_orders(self):
        log = []
        while self.orders:
            code, qty = self.orders.popleft()
            try:
                self.change_qty(code, -qty)
                log.append(f"ขาย {self.items[code][0]} x{qty}")
            except (KeyError, ValueError) as e:
                log.append(f"ไม่สำเร็จ: {e.args[0]}")
        return log

    def low_stock(self, k=3):     # heap: เหลือน้อยสุด k รายการ  O(n log k)
        return heapq.nsmallest(k, [(q, n) for n, p, q in self.items.values() if q &lt;= self.low])

    def price_range(self, lo, hi): # เรียงแล้วใช้ bisect  O(n log n) + O(log n)
        rows = sorted((p, n) for n, p, q in self.items.values())
        prices = [p for p, _ in rows]
        i, j = bisect.bisect_left(prices, lo), bisect.bisect_right(prices, hi)
        return [n for _, n in rows[i:j]]


inv = Inventory()
for row in [("P01", "ปากกา", 10, 40), ("P02", "สมุด", 25, 12), ("P03", "ยางลบ", 5, 3),
            ("P04", "ไม้บรรทัด", 15, 4), ("P05", "แฟ้ม", 35, 8)]:
    inv.add(*row)
inv.order("P02", 10); inv.order("P03", 5); inv.order("P01", 2); inv.order("P09", 1)
for line in inv.process_orders():
    print(line)
print("ใกล้หมด:", inv.low_stock())          # [(2, 'สมุด'), (3, 'ยางลบ'), (4, 'ไม้บรรทัด')]
inv.undo()                                  # ย้อนการขายปากกา 2 ด้าม
print("ปากกาเหลือ", inv.items["P01"][2])    # 40
print("ราคา 10–25 บาท:", inv.price_range(10, 25))   # ['ปากกา', 'ไม้บรรทัด', 'สมุด']

assert inv.items["P02"][2] == 2             # กรณีปกติ
assert inv.items["P03"][2] == 3             # ขอบเขต: สั่งเกินที่มี ต้องไม่ถูกตัด
assert inv.price_range(100, 200) == []      # ไม่มีสินค้าในช่วง
print("ผ่านการทดสอบทั้งหมด")</pre></div>
          </div>
        </details>
        <details class="lab">
          <summary><span class="lab-no">10.2</span><span class="lab-t">เขียนกรณีทดสอบด้วย unittest<small>ทดสอบแบบปกติ ขอบเขต และผิดพลาด</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม ทุกการทดสอบต้องขึ้น ok</li><li>ลองแก้ <code>score &gt;= 70</code> เป็น <code>score &gt; 70</code> แล้วรันใหม่ การทดสอบใดจับบั๊กได้</li><li>เขียนคลาสทดสอบของฟังก์ชันหลักในโครงงานของกลุ่ม อย่างน้อย 6 กรณี</li></ol>
            <div class="codeblock"><pre>import unittest

def grade(score):
    if not 0 &lt;= score &lt;= 100:
        raise ValueError("คะแนนต้องอยู่ระหว่าง 0–100")
    if score &gt;= 80: return "A"
    if score &gt;= 70: return "B"
    if score &gt;= 60: return "C"
    if score &gt;= 50: return "D"
    return "F"

def binary_search(a, x):
    low, high = 0, len(a) - 1
    while low &lt;= high:
        mid = (low + high) // 2
        if a[mid] == x:
            return mid
        if a[mid] &lt; x:
            low = mid + 1
        else:
            high = mid - 1
    return -1

class TestGrade(unittest.TestCase):
    def test_normal(self):                  # กรณีปกติ
        self.assertEqual(grade(85), "A")
        self.assertEqual(grade(65), "C")

    def test_boundary(self):                # กรณีขอบเขต: ค่าตรงรอยต่อ
        for s, g in [(100, "A"), (80, "A"), (79, "B"), (70, "B"), (50, "D"), (49, "F"), (0, "F")]:
            self.assertEqual(grade(s), g, f"grade({s})")

    def test_error(self):                   # กรณีผิดพลาด
        with self.assertRaises(ValueError):
            grade(101)
        with self.assertRaises(ValueError):
            grade(-1)

class TestBinarySearch(unittest.TestCase):
    def test_every_position(self):          # ตัวแรก ตัวกลาง ตัวสุดท้าย
        a = [1, 3, 5, 7, 9]
        for i, x in enumerate(a):
            self.assertEqual(binary_search(a, x), i)

    def test_missing_and_empty(self):
        self.assertEqual(binary_search([1, 3, 5], 4), -1)
        self.assertEqual(binary_search([], 4), -1)
        self.assertEqual(binary_search([7], 7), 0)

result = unittest.main(argv=["lab"], verbosity=2, exit=False).result
print("ทดสอบ", result.testsRun, "ชุด · ล้มเหลว", len(result.failures) + len(result.errors))   # ทดสอบ 5 ชุด · ล้มเหลว 0</pre></div>
          </div>
        </details>
        <details class="lab">
          <summary><span class="lab-no">10.3</span><span class="lab-t">เครื่องมือวัดอัตราการเติบโต<small>เพิ่ม n ทีละ 2 เท่า แล้วอ่าน Big-O จากอัตราส่วนเวลา</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม บันทึกอัตราส่วน (คอลัมน์ "เพิ่มขึ้น") ของแต่ละฟังก์ชัน</li><li>สรุป Big-O ของแต่ละฟังก์ชันจากอัตราส่วนที่ได้</li><li>นำฟังก์ชัน <code>measure</code> ไปวัดการทำงานหลักในโครงงานของกลุ่ม</li></ol>
            <div class="codeblock"><pre>import random, time

def timed(func, data):
    d = list(data)                           # สำเนา เพื่อไม่ให้รอบก่อนเรียงข้อมูลไว้แล้ว
    t = time.perf_counter()
    func(d)
    return time.perf_counter() - t

def measure(name, func, sizes, repeat=5):
    print()
    print(name)
    print(f"{'n':&gt;9} {'ms':&gt;10} {'เพิ่มขึ้น':&gt;9}")
    prev = None
    for n in sizes:
        data = random.sample(range(n * 10), n)
        best = min(timed(func, data) for _ in range(repeat))
        ratio = f"x{best / prev:.1f}" if prev else ""
        print(f"{n:9,} {best * 1000:10.2f} {ratio:&gt;9}")
        prev = best

def insertion_sort(a):
    for i in range(1, len(a)):
        key, j = a[i], i - 1
        while j &gt;= 0 and a[j] &gt; key:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = key

def dedupe_list(a):                          # ตรวจซ้ำด้วย list: O(n²)
    out = []
    for x in a:
        if x not in out:
            out.append(x)
    return out

def dedupe_set(a):                           # ตรวจซ้ำด้วย set: O(n)
    seen, out = set(), []
    for x in a:
        if x not in seen:
            seen.add(x)
            out.append(x)
    return out

measure("insertion sort", insertion_sort, [500, 1000, 2000, 4000])       # ≈ x4
measure("sorted (Timsort)", sorted, [20_000, 40_000, 80_000, 160_000])    # ≈ x2
measure("dedupe ด้วย list", dedupe_list, [1000, 2000, 4000, 8000])        # ≈ x4
measure("dedupe ด้วย set", dedupe_set, [20_000, 40_000, 80_000, 160_000]) # ≈ x2</pre></div>
          </div>
        </details>
      </div>
      <h3 style="margin: 26px 0 12px;">เกณฑ์การประเมินใบงาน</h3>
      <div class="tbl-wrap">
        <table class="t">
          <thead><tr><th>ประเด็น</th><th class="num">คะแนน</th><th>สิ่งที่ดู</th></tr></thead>
          <tbody>
            <tr><td>ความถูกต้องของโปรแกรม</td><td class="num">40</td><td>รันได้ เมธอดที่เพิ่มทำงานถูกต้อง ผ่านการทดสอบทั้งหมด</td></tr>
            <tr><td>กรณีทดสอบ</td><td class="num">20</td><td>ครบ 3 แบบ ครอบคลุมค่าขอบเขต</td></tr>
            <tr><td>การวัดและวิเคราะห์ผล</td><td class="num">20</td><td>ตารางเวลา อัตราส่วน และ Big-O ที่สรุปได้ถูกต้อง</td></tr>
            <tr><td>กิจนิสัย</td><td class="num">20</td><td>ความรับผิดชอบ ส่งตรงเวลา การทำงานเป็นทีม การสื่อสาร</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson" id="u10-quiz">
      <div class="lesson-h"><span class="lesson-no">QUIZ</span><h2>แบบทดสอบรวมทั้งรายวิชา<span class="en">15 ข้อ ครอบคลุมหน่วยที่ 1–10 · เกณฑ์ผ่าน 70%</span></h2></div>
      <div id="quiz-u10"></div>
      <div class="panel" id="u10-progress" style="margin-top: 26px;">
        <h3>สรุปความก้าวหน้าทั้งรายวิชา</h3>
        <p class="small muted">บันทึกในเบราว์เซอร์เครื่องนี้เท่านั้น</p>
        <div data-body></div>
      </div>
    </section>
  </div>
  <footer class="wrap foot">
    <a href="#unit-9">← หน่วยที่ 9</a>
    <span>หน่วยที่ 10 · 31900-0005 โครงสร้างข้อมูลและอัลกอริทึม</span>
    <a href="#home">กลับหน้าภาพรวมรายวิชา</a>
  </footer>`;

  const root = DSA.mount('unit-10', HTML);
  if (!root) return;
  const $ = (s, r = root) => r.querySelector(s);

  /* ---------------------------------------------------------
     เกม 10.1 สถาปนิกข้อมูล
     --------------------------------------------------------- */
  const DS = ['ลิสต์ (อาร์เรย์)', 'ลิงค์ลิสต์คู่', 'สแตก', 'คิว', 'คิวลำดับความสำคัญ (ฮีป)', 'ตารางแฮช (dict/set)', 'ทรี', 'กราฟ', 'ลิสต์เรียงแล้ว + Binary Search', 'ต้นไม้ตัดสินใจ'];
  const SCEN = [
    { q: 'ปุ่ม <b>Undo</b> ในโปรแกรมวาดภาพ ย้อนการกระทำล่าสุดก่อนเสมอ', a: 2, alt: [3, 0, 7], why: 'ย้อนสิ่งที่ทำล่าสุดก่อน = เข้าหลังออกก่อน (LIFO)' },
    { q: 'เครื่องกดบัตรคิวที่ธนาคาร เรียกลูกค้าตามลำดับที่มาถึง', a: 3, alt: [2, 4, 6], why: 'มาก่อนได้ก่อน (FIFO) เพิ่มท้าย เอาออกหน้า O(1)' },
    { q: 'ห้องฉุกเฉินรับผู้ป่วยตาม<b>ความรุนแรง</b> ไม่ใช่ตามเวลาที่มาถึง', a: 4, alt: [3, 2, 0], why: 'เอาตัวที่สำคัญที่สุดออกก่อน ฮีปเพิ่ม/เอาออก O(log n)' },
    { q: 'ตรวจรหัสนักเรียนหน้าห้องสอบว่ามีสิทธิ์สอบหรือไม่ วันละหลายพันครั้ง', a: 5, alt: [0, 1, 6], why: 'ค้นหาด้วยคีย์ตรงตัวบ่อยมาก ตารางแฮชเฉลี่ย O(1)' },
    { q: 'หาเส้นทางเดินที่สั้นที่สุดจากหอพักไปอาคารเรียนต่าง ๆ', a: 7, alt: [6, 0, 9], why: 'อาคารเป็นจุดยอด ทางเดินเป็นเส้นเชื่อมมีน้ำหนัก ใช้ Dijkstra' },
    { q: 'โครงสร้างแผนก → สาขา → ห้องเรียน → นักเรียน ที่ต้องแสดงเป็นลำดับชั้น', a: 6, alt: [7, 0, 3], why: 'ความสัมพันธ์แบบพ่อ-ลูกหลายชั้น คือทรี' },
    { q: 'ระบบแนะนำสาขาเรียนจากคำตอบใช่/ไม่ใช่ทีละข้อ', a: 9, alt: [7, 5, 2], why: 'กฎเงื่อนไขหลายชั้น แต่ละคำตอบพาไปคำถามถัดไปจนถึงข้อสรุป' },
    { q: 'เพลย์ลิสต์ที่แทรก/ลบเพลงตรงกลางบ่อย และกดเพลงก่อนหน้า/ถัดไปได้', a: 1, alt: [0, 3, 5], why: 'แทรก/ลบที่โหนดปัจจุบัน O(1) และเดินได้ทั้งสองทิศ' },
    { q: 'เก็บคะแนนนักเรียน 40 คน และเปิดดูคะแนนตาม<b>เลขที่</b> 1–40', a: 0, alt: [5, 1, 6], why: 'ขนาดคงที่ เข้าถึงตามดัชนี O(1) ไม่ต้องใช้อะไรซับซ้อน' },
    { q: 'ค้นหาคะแนนสอบที่อยู่ในช่วง 60–79 บ่อยมาก ข้อมูลแทบไม่เปลี่ยน', a: 8, alt: [5, 3, 2], why: 'เรียงครั้งเดียว แล้วใช้ bisect หาขอบช่วงได้ O(log n) ส่วนตารางแฮชไม่เก็บลำดับ' },
  ];
  function gamePick() {
    const host = $('#game-arch'); if (!host) return;
    const box = $('[data-game]', host);
    const ROUNDS = 8;
    const sc = el('span', { class: 'pill' });
    const q = el('div', { class: 'pick-q' });
    const opts = el('div', { class: 'qopts' });
    const msg = el('div', { class: 'gamemsg' });
    const next = el('button', { class: 'btn btn-sm btn-primary', type: 'button' }, 'ข้อถัดไป →');
    box.append(el('div', { class: 'gamebar' }, el('div', { class: 'scoreline' }, sc), el('div', { class: 'scoreline' }, next)), q, opts, msg);
    let order, k, right, answered;
    function start() { order = DSA.shuffle(SCEN.slice()).slice(0, ROUNDS); k = 0; right = 0; show(); }
    function show() {
      answered = false;
      const s = order[k];
      sc.textContent = `ข้อ ${k + 1}/${ROUNDS} · ถูก ${right}`;
      q.innerHTML = `<span class="eyebrow">โจทย์</span><div>${s.q}</div>`;
      const choices = DSA.shuffle([s.a, ...s.alt]);
      opts.replaceChildren(...choices.map((d) => el('button', { class: 'qopt', type: 'button', onclick: (e) => pick(d, e.currentTarget) }, DS[d])));
      msg.className = 'gamemsg'; msg.textContent = 'เลือกโครงสร้างข้อมูลที่เหมาะที่สุด';
      next.hidden = true;
    }
    function pick(d, btn) {
      if (answered) return;
      answered = true;
      const s = order[k];
      const ok = d === s.a;
      if (ok) right++;
      opts.querySelectorAll('.qopt').forEach((b) => { b.disabled = true; if (b.textContent === DS[s.a]) b.classList.add('is-right'); else if (b !== btn) b.classList.add('is-faded'); });
      if (!ok) btn.classList.add('is-wrong');
      msg.className = 'gamemsg ' + (ok ? 'ok' : 'bad');
      msg.innerHTML = `${ok ? '<b>ถูกต้อง!</b>' : `<b>ยังไม่ใช่</b> คำตอบคือ ${DS[s.a]}`} · ${s.why}`;
      sc.textContent = `ข้อ ${k + 1}/${ROUNDS} · ถูก ${right}`;
      next.hidden = false;
      if (k === ROUNDS - 1) {
        DSA.progress.star('u10', 'game-arch', right, ROUNDS);
        msg.innerHTML += `<br><b>จบเกม:</b> ถูก ${right}/${ROUNDS} ได้ ★ ${right}${right >= 7 ? ' สถาปนิกข้อมูลตัวจริง!' : right >= 5 ? ' ดีมาก' : ' ลองทบทวนตารางด้านบนแล้วเล่นใหม่'}`;
        next.textContent = 'เล่นใหม่';
        if (right === ROUNDS) DSA.celebrate(box);
      } else next.textContent = 'ข้อถัดไป →';
    }
    next.addEventListener('click', () => { if (k >= ROUNDS - 1) start(); else { k++; show(); } });
    start();
  }

  /* ---------------------------------------------------------
     10.2 ผังงาน ↔ รหัสเทียม ↔ ตารางไล่โปรแกรม
     --------------------------------------------------------- */
  const FN = {
    S: { x: 230, y: 28, w: 100, h: 34, t: 'oval', label: 'เริ่ม', line: 1 },
    I: { x: 230, y: 86, w: 190, h: 36, t: 'io', label: 'รับ scores (n ตัว)', line: 2 },
    P1: { x: 230, y: 148, w: 270, h: 38, t: 'proc', label: 'passed ← 0, best ← scores[0], i ← 0', line: 3 },
    D1: { x: 230, y: 218, w: 170, h: 58, t: 'dec', label: 'i < n ?', line: 4 },
    D2: { x: 230, y: 304, w: 200, h: 58, t: 'dec', label: 'scores[i] ≥ 50 ?', line: 5 },
    P2: { x: 480, y: 304, w: 190, h: 38, t: 'proc', label: 'passed ← passed + 1', line: 6 },
    D3: { x: 230, y: 398, w: 200, h: 58, t: 'dec', label: 'scores[i] > best ?', line: 7 },
    P3: { x: 480, y: 398, w: 170, h: 38, t: 'proc', label: 'best ← scores[i]', line: 8 },
    P4: { x: 230, y: 482, w: 150, h: 38, t: 'proc', label: 'i ← i + 1', line: 9 },
    O: { x: 480, y: 218, w: 190, h: 36, t: 'io', label: 'แสดง passed, best', line: 10 },
    E: { x: 660, y: 218, w: 90, h: 34, t: 'oval', label: 'จบ', line: 11 },
  };
  const FE = {
    e1: { pts: [[230, 45], [230, 68]] },
    e2: { pts: [[230, 104], [230, 129]] },
    e3: { pts: [[230, 167], [230, 189]] },
    e4: { pts: [[230, 247], [230, 275]], lb: ['ใช่', 246, 263] },
    e5: { pts: [[315, 218], [385, 218]], lb: ['ไม่ใช่', 348, 208] },
    e6: { pts: [[575, 218], [615, 218]] },
    e7: { pts: [[330, 304], [385, 304]], lb: ['ใช่', 356, 294] },
    e8: { pts: [[230, 333], [230, 369]], lb: ['ไม่ใช่', 256, 343] },
    e9: { pts: [[480, 323], [480, 352], [230, 352], [230, 369]] },
    e10: { pts: [[330, 398], [395, 398]], lb: ['ใช่', 360, 388] },
    e11: { pts: [[230, 427], [230, 463]], lb: ['ไม่ใช่', 256, 437] },
    e12: { pts: [[480, 417], [480, 446], [230, 446], [230, 463]] },
    e13: { pts: [[155, 482], [40, 482], [40, 218], [145, 218]] },
  };
  const PSEUDO = [
    '<b>เริ่มต้น</b>',
    '  รับ scores (n ตัว)',
    '  passed ← 0 ; best ← scores[0] ; i ← 0',
    '  <b>ขณะที่</b> i &lt; n <b>ทำ</b>',
    '    <b>ถ้า</b> scores[i] ≥ 50 <b>แล้ว</b>',
    '      passed ← passed + 1',
    '    <b>ถ้า</b> scores[i] &gt; best <b>แล้ว</b>',
    '      best ← scores[i]',
    '    i ← i + 1',
    '  แสดง passed, best',
    '<b>จบ</b>',
  ];
  function flowSVG() {
    const s = svg('svg', { class: 'flow', viewBox: '0 0 720 510', role: 'img', 'aria-label': 'ผังงานนับคนสอบผ่านและหาคะแนนสูงสุด' });
    s.append(svg('defs', {}, svg('marker', { id: 'fl-arr', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, svg('path', { d: 'M0,0 L10,5 L0,10 z', class: 'fl-ah' }))));
    const E = {}, N = {};
    Object.entries(FE).forEach(([id, e]) => {
      const g = svg('g', { class: 'fe' }, svg('polyline', { points: e.pts.map((p) => p.join(',')).join(' '), 'marker-end': 'url(#fl-arr)' }));
      if (e.lb) g.append(svg('text', { x: e.lb[1], y: e.lb[2], class: 'fe-lb' }, e.lb[0]));
      E[id] = g; s.append(g);
    });
    Object.entries(FN).forEach(([id, n]) => {
      const { x, y, w, h } = n;
      let shape;
      if (n.t === 'oval') shape = svg('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: h / 2 });
      else if (n.t === 'proc') shape = svg('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 4 });
      else if (n.t === 'io') shape = svg('polygon', { points: `${x - w / 2 + 14},${y - h / 2} ${x + w / 2 + 6},${y - h / 2} ${x + w / 2 - 14},${y + h / 2} ${x - w / 2 - 6},${y + h / 2}` });
      else shape = svg('polygon', { points: `${x},${y - h / 2} ${x + w / 2},${y} ${x},${y + h / 2} ${x - w / 2},${y}` });
      const g = svg('g', { class: 'fn fn-' + n.t }, shape, svg('text', { x, y: y + 1 }, n.label));
      N[id] = g; s.append(g);
    });
    return { s, E, N };
  }
  function demoFlow() {
    const host = $('#demo-flow'); if (!host) return;
    const inp = $('#fl-data', host);
    const F = flowSVG();
    const vars = varPanel([['i', 'i'], ['si', 'scores[i]'], ['passed', 'passed'], ['best', 'best']]);
    const code = codeView(PSEUDO, 'รหัสเทียม');
    const trace = el('div', { class: 'scroll-x' });
    host.querySelector('[data-stage]').append(el('div', { class: 'stack-v' }, el('div', { class: 'flow-box' }, F.s),
      el('div', { class: 'split' }, code.el, el('div', { class: 'stack-v' }, vars.el, el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'ตารางไล่โปรแกรม (Trace table)')), trace)))));
    const parse = () => {
      const a = inp.value.split(/[,\s]+/).map((t) => Math.round(+t)).filter((v) => Number.isFinite(v) && v >= 0 && v <= 100).slice(0, 8);
      return a.length ? a : [62, 45, 88, 50, 31];
    };
    const build = () => {
      const A = parse();
      const n = A.length;
      const f = [];
      const rows = [];
      let passed = null, best = null, i = null;
      const P = A.filter((v) => v >= 50).length;
      const snap = (node, edge, caption, extra = {}) => f.push({ node, edge, caption, i, passed, best, si: i != null && i < n ? A[i] : null, rows: rows.map((r) => ({ ...r })), ...extra });
      snap('S', null, 'เริ่มต้นอัลกอริทึม');
      const opts = [...new Set([P, Math.max(0, P - 1), P + 1, n].filter((v) => v <= n))].slice(0, 4).sort((a, b) => a - b).map(String);
      snap('I', 'e1', `รับคะแนน ${n} ตัว: [${A.join(', ')}]`, { ask: opts.length >= 2 ? { q: `ไล่ในใจก่อน: เมื่อจบ passed (จำนวนคนที่ได้ ≥ 50) จะเป็นเท่าใด`, options: opts, answer: opts.indexOf(String(P)), explain: `คะแนนที่ ≥ 50 คือ ${A.filter((v) => v >= 50).join(', ') || 'ไม่มี'} รวม ${P} คน (50 พอดีก็ผ่าน)` } : null });
      passed = 0; best = A[0]; i = 0;
      snap('P1', 'e2', `กำหนดค่าเริ่มต้น passed = 0, best = scores[0] = ${A[0]}, i = 0`);
      let askedBest = false;
      let into = 'e3';
      for (;;) {
        const c = i < n;
        snap('D1', into, `ตรวจ i &lt; n → ${i} &lt; ${n} เป็น<b>${c ? 'จริง' : 'เท็จ'}</b>${c ? ' เข้าวงวน' : ' ออกจากวงวน'}`);
        if (!c) break;
        const row = { i, s: A[i], pass: A[i] >= 50, newBest: false };
        snap('D2', 'e4', `scores[${i}] = ${A[i]} ≥ 50 ? → <b>${A[i] >= 50 ? 'ใช่' : 'ไม่ใช่'}</b>`);
        let toD3 = 'e8';
        if (A[i] >= 50) { passed++; snap('P2', 'e7', `สอบผ่าน: passed = ${passed}`); toD3 = 'e9'; }
        row.passed = passed;
        const gt = A[i] > best;
        let ask = null;
        if (!askedBest && i > 0) { askedBest = true; ask = { q: `scores[${i}] = ${A[i]}, best = ${best} จะไปทางใดของข้าวหลามตัด`, options: ['ใช่ (อัปเดต best)', 'ไม่ใช่'], answer: gt ? 0 : 1, explain: `${A[i]} ${gt ? '>' : '≤'} ${best}` }; }
        snap('D3', toD3, `scores[${i}] = ${A[i]} &gt; best (${best}) ? → <b>${gt ? 'ใช่' : 'ไม่ใช่'}</b>`, { ask });
        let toP4 = 'e11';
        if (gt) { best = A[i]; row.newBest = true; snap('P3', 'e10', `ได้ค่าสูงสุดใหม่: best = ${best}`); toP4 = 'e12'; }
        row.best = best;
        rows.push(row);
        i++;
        snap('P4', toP4, `เลื่อนไปตัวถัดไป: i = ${i}`);
        into = 'e13';
      }
      snap('O', 'e5', `แสดงผล: สอบผ่าน <b>${passed}</b> คน คะแนนสูงสุด <b>${best}</b>`);
      snap('E', 'e6', `จบ · วนซ้ำ ${n} รอบ ทำงานแบบ O(n) ตรวจแต่ละคะแนนครั้งเดียว`, { end: true });
      return f;
    };
    const render = (fr) => {
      Object.entries(F.N).forEach(([id, g]) => g.classList.toggle('on', id === fr.node));
      Object.entries(F.E).forEach(([id, g]) => g.classList.toggle('on', id === fr.edge));
      code.set(FN[fr.node].line);
      vars.set({ i: fr.i, si: fr.si, passed: fr.passed, best: fr.best }, fr.node === 'P2' ? ['passed'] : fr.node === 'P3' ? ['best'] : fr.node === 'P4' || fr.node === 'P1' ? ['i'] : []);
      trace.replaceChildren(el('table', { class: 'tbl-mini' },
        el('thead', {}, el('tr', {}, ...['i', 'scores[i]', '≥ 50 ?', 'passed', 'best'].map((t) => el('th', {}, t)))),
        el('tbody', {}, ...(fr.rows.length ? fr.rows.map((r, k) => el('tr', { class: k === fr.rows.length - 1 && fr.node === 'P4' ? 'is-hl' : '' },
          el('td', {}, r.i), el('td', {}, r.s), el('td', { class: r.pass ? 'is-ok' : 'is-dim' }, r.pass ? 'ใช่' : 'ไม่'), el('td', {}, r.passed), el('td', { class: r.newBest ? 'is-acc' : '' }, r.best)))
          : [el('tr', {}, el('td', { colspan: 5, class: 'is-dim' }, 'ยังไม่เริ่มวนซ้ำ'))]))));
    };
    const st = new Stepper(host, { build, render, interval: 900 });
    inp.addEventListener('change', () => st.rebuild());
    $('#fl-rand', host).addEventListener('click', () => { inp.value = Array.from({ length: DSA.rand(4, 7) }, () => DSA.rand(20, 99)).join(', '); st.rebuild(); });
  }

  /* ---------------------------------------------------------
     เกม 10.3 นักล่าบั๊ก
     --------------------------------------------------------- */
  const BUGS = [
    { title: 'หาค่ามากที่สุด', code: 'def find_max(a):\n    best = 0\n    for x in a:\n        if x > best:\n            best = x\n    return best',
      opts: ['[3, 8, 1]', '[5]', '[-5, -2, -9]', '[7, 7, 7]'], a: 2, kind: 'ขอบเขต',
      why: 'คาดหวัง −2 แต่ได้ 0 เพราะตั้ง best = 0 ซึ่งมากกว่าทุกค่าที่ติดลบ ควรเริ่มที่ best = a[0]' },
    { title: 'Binary Search', code: 'def search(a, x):\n    low, high = 0, len(a) - 1\n    while low < high:\n        mid = (low + high) // 2\n        if a[mid] == x:\n            return mid\n        elif a[mid] < x:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1',
      opts: ['a = [1, 3, 5, 7, 9], x = 5', 'a = [1, 3, 5, 7, 9], x = 1', 'a = [1, 3, 5, 7, 9], x = 9', 'a = [1, 3, 5, 7, 9], x = 4'], a: 2, kind: 'ขอบเขต',
      why: 'ค้นหา 9 ได้ −1: low = high = 4 แล้วหลุดวงวนก่อนตรวจ เงื่อนไขต้องเป็น low <= high (5 และ 1 เจอกลางทาง ส่วน 4 ไม่มีอยู่แล้วจึงได้ −1 ถูก)' },
    { title: 'ค่าเฉลี่ย', code: 'def average(scores):\n    return sum(scores) / len(scores)',
      opts: ['[80, 90]', '[0, 0, 0]', '[]', '[100]'], a: 2, kind: 'ผิดพลาด',
      why: 'ลิสต์ว่างทำให้หารด้วยศูนย์ (ZeroDivisionError) ต้องตรวจกรณีไม่มีข้อมูลก่อน' },
    { title: 'ตัดเกรด (70–79 ได้ B)', code: 'def grade(score):\n    if score >= 80:\n        return "A"\n    elif score > 70:\n        return "B"\n    elif score >= 50:\n        return "C"\n    return "F"',
      opts: ['85', '75', '70', '40'], a: 2, kind: 'ขอบเขต',
      why: 'คะแนน 70 ควรได้ B แต่ได้ C เพราะใช้ > แทน >= บั๊กที่รอยต่อจับได้ด้วยค่าขอบเขตเท่านั้น' },
    { title: 'นับความถี่ของคำ', code: 'def count_words(text):\n    freq = {}\n    for w in text.split():\n        freq[w] = 1\n    return freq',
      opts: ['"แมว หมา นก"', '"แมว"', '"แมว แมว หมา"', '""'], a: 2, kind: 'ปกติ',
      why: 'ได้ แมว: 1 แทนที่จะเป็น 2 เพราะเขียนทับแทนการบวกเพิ่ม ควรเป็น freq[w] = freq.get(w, 0) + 1 (กรณีอื่นไม่มีคำซ้ำ บั๊กจึงไม่โผล่)' },
  ];
  function gameBug() {
    const host = $('#game-bug'); if (!host) return;
    const box = $('[data-game]', host);
    const ROUNDS = 4;
    const sc = el('span', { class: 'pill' });
    const title = el('div', { class: 'pick-q' });
    const code = codeView([], 'ฟังก์ชันที่มีบั๊ก');
    const opts = el('div', { class: 'qopts' });
    const msg = el('div', { class: 'gamemsg' });
    const next = el('button', { class: 'btn btn-sm btn-primary', type: 'button' }, 'รอบถัดไป →');
    box.append(el('div', { class: 'gamebar' }, el('div', { class: 'scoreline' }, sc), el('div', { class: 'scoreline' }, next)), el('div', { class: 'split' }, el('div', { class: 'stack-v' }, title, opts, msg), code.el));
    let order, k, right, answered;
    function start() { order = DSA.shuffle(BUGS.slice()).slice(0, ROUNDS); k = 0; right = 0; show(); }
    function show() {
      answered = false;
      const b = order[k];
      sc.textContent = `รอบ ${k + 1}/${ROUNDS} · จับได้ ${right}`;
      title.innerHTML = `<span class="eyebrow">ฟังก์ชัน: ${b.title}</span><div>กรณีทดสอบใดทำให้ผลลัพธ์ผิด หรือโปรแกรมพัง</div>`;
      code.set(0, DSA.py(b.code));
      opts.replaceChildren(...DSA.shuffle(b.opts.map((t, i) => [t, i])).map(([t, i]) => el('button', { class: 'qopt mono', type: 'button', 'data-i': i, onclick: (e) => pick(i, e.currentTarget) }, t)));
      msg.className = 'gamemsg'; msg.textContent = 'อ่านโค้ดแล้วไล่ในใจทีละกรณี';
      next.hidden = true;
    }
    function pick(i, btn) {
      if (answered) return;
      answered = true;
      const b = order[k];
      const ok = i === b.a;
      if (ok) right++;
      [...opts.children].forEach((x) => { x.disabled = true; if (+x.dataset.i === b.a) x.classList.add('is-right'); else if (x !== btn) x.classList.add('is-faded'); });
      if (!ok) btn.classList.add('is-wrong');
      msg.className = 'gamemsg ' + (ok ? 'ok' : 'bad');
      msg.innerHTML = `${ok ? '<b>จับบั๊กได้!</b>' : `<b>กรณีนี้ผ่าน</b> บั๊กโผล่ที่ ${b.opts[b.a]}`} (กรณี${b.kind}) · ${b.why.replace(/</g, '&lt;')}`;
      sc.textContent = `รอบ ${k + 1}/${ROUNDS} · จับได้ ${right}`;
      next.hidden = false;
      if (k === ROUNDS - 1) {
        DSA.progress.star('u10', 'game-bug', right, ROUNDS);
        msg.innerHTML += `<br><b>จบเกม:</b> จับบั๊กได้ ${right}/${ROUNDS} ได้ ★ ${right}`;
        next.textContent = 'เล่นใหม่';
        if (right === ROUNDS) DSA.celebrate(box);
      } else next.textContent = 'รอบถัดไป →';
    }
    next.addEventListener('click', () => { if (k >= ROUNDS - 1) start(); else { k++; show(); } });
    start();
  }

  /* ---------------------------------------------------------
     10.3 ห้องทดลองวัดเวลา
     --------------------------------------------------------- */
  function binHas(a, x) { let lo = 0, hi = a.length - 1; while (lo <= hi) { const m = (lo + hi) >> 1; if (a[m] === x) return true; if (a[m] < x) lo = m + 1; else hi = m - 1; } return false; }
  function insSort(a) { for (let i = 1; i < a.length; i++) { const key = a[i]; let j = i - 1; while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; } a[j + 1] = key; } return a; }
  const randArr = (n) => Array.from({ length: n }, () => Math.floor(Math.random() * n * 10));
  const TASKS = {
    search: {
      sizes: [5000, 10000, 20000, 40000],
      prep: (n) => { const data = randArr(n); return { data, sorted: data.slice().sort((a, b) => a - b), set: new Set(data), qs: randArr(1000).map((x) => x % (n * 10)) }; },
      methods: [
        ['Array.includes (ลำดับ)', 'O(n)', (d) => { let c = 0; for (const x of d.qs) if (d.data.includes(x)) c++; return c; }],
        ['Binary Search', 'O(log n)', (d) => { let c = 0; for (const x of d.qs) if (binHas(d.sorted, x)) c++; return c; }],
        ['Set.has (แฮช)', 'O(1)', (d) => { let c = 0; for (const x of d.qs) if (d.set.has(x)) c++; return c; }],
      ],
      note: 'ทั้งสามวิธีต้องนับได้จำนวนเท่ากัน ต่างกันแค่เวลา (ไม่รวมเวลาเรียงและสร้าง Set)',
    },
    sort: {
      sizes: [2000, 4000, 8000, 16000],
      prep: (n) => ({ data: randArr(n) }),
      methods: [
        ['Insertion Sort', 'O(n²)', (d) => insSort(d.data.slice())[0]],
        ['Array.sort (Timsort/Merge)', 'O(n log n)', (d) => d.data.slice().sort((a, b) => a - b)[0]],
      ],
      note: 'ทั้งสองวิธีต้องได้ค่าน้อยสุดตรงกัน (รวมเวลาคัดลอกข้อมูลทั้งสองวิธี)',
    },
    dedupe: {
      sizes: [1000, 2000, 4000, 8000],
      prep: (n) => ({ data: randArr(n).map((x) => x % Math.ceil(n / 2)) }),
      methods: [
        ['ตรวจซ้ำด้วย Array.includes', 'O(n²)', (d) => { const out = []; for (const x of d.data) if (!out.includes(x)) out.push(x); return out.length; }],
        ['ตรวจซ้ำด้วย Set', 'O(n)', (d) => { const seen = new Set(); const out = []; for (const x of d.data) if (!seen.has(x)) { seen.add(x); out.push(x); } return out.length; }],
      ],
      note: 'ทั้งสองวิธีต้องได้จำนวนค่าไม่ซ้ำเท่ากัน',
    },
  };
  /* จับเวลาแบบทำซ้ำจนนานพอ เพื่อลดผลของความละเอียดนาฬิกาเบราว์เซอร์ */
  function timeIt(fn, d) {
    let reps = 1, out, dt;
    for (;;) {
      const t0 = performance.now();
      for (let r = 0; r < reps; r++) out = fn(d);
      dt = performance.now() - t0;
      if (dt >= 10 || reps >= 4096) break;
      reps *= dt < 1 ? 8 : 2;
    }
    let best = dt / reps;
    for (let k = 0; k < 2; k++) {      /* วัดซ้ำอีก 2 ครั้ง เก็บค่าที่น้อยที่สุด */
      const t0 = performance.now();
      for (let r = 0; r < reps; r++) out = fn(d);
      best = Math.min(best, (performance.now() - t0) / reps);
    }
    return { ms: best, out };
  }
  function demoBench() {
    const host = $('#demo-bench10'); if (!host) return;
    const body = $('[data-body]', host);
    const sel = $('#bm-task', host), run = $('#bm-run', host);
    const tbl = el('div', { class: 'scroll-x' });
    const note = el('div', { class: 'gamemsg' });
    body.append(tbl, note);
    let busy = false;
    const fmt = (ms) => (ms >= 100 ? ms.toFixed(0) : ms >= 1 ? ms.toFixed(2) : ms.toFixed(3));
    const verdict = (r) => (r >= 3 ? 'O(n²)' : r >= 1.6 ? 'O(n) / O(n log n)' : 'O(1) / O(log n)');
    function draw(task, res) {
      const T = TASKS[task];
      tbl.replaceChildren(el('table', { class: 't bm-tab' },
        el('thead', {}, el('tr', {}, el('th', {}, 'วิธี'), el('th', {}, 'ทฤษฎี'), ...T.sizes.map((n) => el('th', { class: 'num' }, `n = ${n.toLocaleString()}`)), el('th', {}, 'อัตราเพิ่มเฉลี่ย'))),
        el('tbody', {}, ...T.methods.map(([name, big], m) => {
          const row = res[m] || [];
          const ratios = row.slice(1).map((v, k) => v.ms / Math.max(row[k].ms, 1e-6));
          const avg = ratios.length ? Math.exp(ratios.reduce((s, r) => s + Math.log(r), 0) / ratios.length) : null;
          const maxMs = Math.max(...res.flat().map((v) => v.ms), 1e-6);
          return el('tr', {}, el('td', {}, name), el('td', { class: 'mono' }, big),
            ...T.sizes.map((_, k) => el('td', { class: 'num' }, row[k] ? [el('span', {}, fmt(row[k].ms) + ' ms'), el('i', { class: 'bm-bar', style: { width: Math.max(2, Math.log10(1 + row[k].ms * 1000) / Math.log10(1 + maxMs * 1000) * 100) + '%' } }), k ? el('small', {}, '×' + ratios[k - 1].toFixed(1)) : null] : '…')),
            el('td', {}, avg && row.length === T.sizes.length ? el('span', { class: 'pill ' + (avg >= 3 ? 'bad' : avg >= 1.6 ? '' : 'ok') }, `×${avg.toFixed(1)} → ${verdict(avg)}`) : '—'));
        }))));
    }
    sel.addEventListener('change', () => { if (!busy) { draw(sel.value, []); note.className = 'gamemsg'; note.textContent = 'กด "เริ่มวัด" ทายก่อนว่าวิธีใดเวลาจะเพิ่ม ×4 เมื่อ n เพิ่ม ×2'; } });
    run.addEventListener('click', async () => {
      if (busy) return;
      busy = true; run.disabled = true; sel.disabled = true;
      const task = sel.value, T = TASKS[task];
      const res = T.methods.map(() => []);
      let mismatch = false;
      draw(task, res);
      note.className = 'gamemsg'; note.textContent = 'อุ่นเครื่อง (ให้ JavaScript คอมไพล์โค้ดก่อนจับเวลาจริง) …';
      await new Promise((r) => setTimeout(r, 30));
      const warm = T.prep(T.sizes[0]);
      T.methods.forEach((m) => m[2](warm));
      for (const n of T.sizes) {
        note.className = 'gamemsg'; note.textContent = `กำลังวัด n = ${n.toLocaleString()} …`;
        await new Promise((r) => setTimeout(r, 30));
        const d = T.prep(n);
        const outs = [];
        for (let m = 0; m < T.methods.length; m++) {
          const r = timeIt(T.methods[m][2], d);
          res[m].push(r); outs.push(r.out);
          draw(task, res);
          await new Promise((rr) => setTimeout(rr, 10));
        }
        if (outs.some((o) => o !== outs[0])) mismatch = true;
      }
      note.className = 'gamemsg ' + (mismatch ? 'bad' : 'ok');
      note.innerHTML = mismatch ? 'ผลลัพธ์ของแต่ละวิธีไม่ตรงกัน ตรวจโปรแกรม!' : `<b>ผลลัพธ์ทุกวิธีตรงกัน</b> · ${T.note} · อ่าน Big-O จาก "อัตราเพิ่มเฉลี่ย" (ตัวเลขเวลาขึ้นกับเครื่อง ลองวัดซ้ำได้)`;
      busy = false; run.disabled = false; sel.disabled = false;
    });
    draw(sel.value, []);
    note.textContent = 'กด "เริ่มวัด" ทายก่อนว่าวิธีใดเวลาจะเพิ่ม ×4 เมื่อ n เพิ่ม ×2';
  }

  /* ---------------------------------------------------------
     สรุปความก้าวหน้าทั้งรายวิชา
     --------------------------------------------------------- */
  function progressPanel() {
    const host = $('#u10-progress'); if (!host || typeof COURSE === 'undefined') return;
    const body = $('[data-body]', host);
    function draw() {
      let passed = 0, stars = 0;
      const rows = COURSE.units.map((u) => {
        const s = DSA.progress.summary('u' + u.no);
        if (s.passed) passed++;
        stars += s.stars;
        return el('tr', {}, el('td', {}, el('a', { href: '#unit-' + u.no }, `หน่วยที่ ${u.no}`)), el('td', {}, u.title),
          el('td', { class: 'num' }, s.quiz ? `${s.quiz.right}/${s.quiz.total}` : '—'),
          el('td', {}, s.passed ? el('span', { class: 'pill ok' }, 'ผ่าน') : s.quiz ? el('span', { class: 'pill bad' }, 'ยังไม่ผ่าน') : el('span', { class: 'pill' }, 'ยังไม่ทำ')),
          el('td', { class: 'num' }, '★ ' + s.stars));
      });
      const all = passed === COURSE.units.length;
      body.replaceChildren(
        el('div', { class: 'prog-sum' + (all ? ' all' : '') }, el('b', {}, `ผ่าน ${passed}/${COURSE.units.length} หน่วย`), el('span', {}, `ดาวสะสม ★ ${stars}`),
          el('span', {}, all ? 'ยอดเยี่ยม! ผ่านแบบทดสอบครบทุกหน่วยแล้ว พร้อมทำโครงงาน' : 'ทำแบบทดสอบท้ายหน่วยให้ได้อย่างน้อย 70% ทุกหน่วย')),
        el('div', { class: 'tbl-wrap' }, el('table', { class: 't' }, el('thead', {}, el('tr', {}, ...['หน่วย', 'ชื่อหน่วย', 'แบบทดสอบ', 'สถานะ', 'ดาว'].map((t) => el('th', {}, t)))), el('tbody', {}, ...rows))),
        el('button', { class: 'btn btn-sm', type: 'button', style: { marginTop: '12px' }, onclick: () => { if (confirm('ล้างความก้าวหน้าทั้งหมด (คะแนนแบบทดสอบและดาว) ในเครื่องนี้?')) DSA.progress.reset(); } }, 'ล้างความก้าวหน้า'));
    }
    document.addEventListener('dsa:progress', draw);
    draw();
  }

  /* ---------------------------------------------------------
     แบบทดสอบรวมทั้งรายวิชา
     --------------------------------------------------------- */
  const QUIZ = [
    { q: '(หน่วย 1) อัลกอริทึมที่ดีต้องมีคุณสมบัติข้อใด', options: ['ใช้ภาษา Python เท่านั้น', 'มีขั้นตอนชัดเจนและต้องจบในจำนวนขั้นที่จำกัด', 'ทำงานเร็วที่สุดเสมอ', 'ต้องมีการวนซ้ำ'], answer: 1,
      explain: 'ชัดเจน ไม่กำกวม มีข้อมูลเข้า/ออก และต้องสิ้นสุด' },
    { q: '(หน่วย 2) วงวนซ้อน 2 ชั้น ชั้นละ n รอบ มีความซับซ้อนเท่าใด', options: ['O(n)', 'O(2n)', 'O(n²)', 'O(log n)'], answer: 2,
      explain: 'n × n = n² ครั้ง' },
    { q: '(หน่วย 2) list ของ Python ที่มี n ตัว การแทรกที่ตำแหน่ง 0 ใช้เวลาเท่าใด', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], answer: 2,
      explain: 'ต้องเลื่อนสมาชิกทุกตัวไปทางขวา 1 ช่อง' },
    { q: '(หน่วย 3) จุดเด่นของลิงค์ลิสต์เมื่อเทียบกับอาร์เรย์คือ', options: ['เข้าถึงตัวที่ i ได้ O(1)', 'แทรก/ลบเมื่อรู้ตำแหน่งโหนดได้ O(1) โดยไม่ต้องเลื่อนข้อมูล', 'ใช้หน่วยความจำน้อยกว่าเสมอ', 'เรียงลำดับเองอัตโนมัติ'], answer: 1,
      explain: 'แค่เปลี่ยนตัวชี้ แต่การเข้าถึงตามตำแหน่งต้องไล่ O(n)' },
    { q: '(หน่วย 4) push 1, 2, 3 ลงสแตก แล้ว pop 2 ครั้ง ค่าที่ได้ตามลำดับคือ', options: ['1, 2', '3, 2', '2, 3', '1, 3'], answer: 1,
      explain: 'LIFO: ออกตัวล่าสุดก่อน 3 แล้ว 2' },
    { q: '(หน่วย 4) นิพจน์ Postfix "5 3 2 * +" มีค่าเท่าใด', options: ['11', '16', '25', '13'], answer: 0,
      explain: '3 × 2 = 6 แล้ว 5 + 6 = 11' },
    { q: '(หน่วย 5) ท่องไบนารีเสิร์ชทรีแบบ Inorder จะได้ข้อมูลแบบใด', options: ['เรียงจากน้อยไปมาก', 'เรียงจากมากไปน้อย', 'ตามลำดับที่แทรก', 'ทีละระดับ'], answer: 0,
      explain: 'ซ้าย → ราก → ขวา ใน BST ได้ลำดับจากน้อยไปมาก' },
    { q: '(หน่วย 5) ฮีปที่เก็บในอาร์เรย์ (เริ่มดัชนี 0) โหนดลูกซ้ายของดัชนี i อยู่ที่ใด', options: ['i + 1', '2i', '2i + 1', 'i // 2'], answer: 2,
      explain: 'ลูกซ้าย 2i + 1 · ลูกขวา 2i + 2 · พ่อ (i − 1) // 2' },
    { q: '(หน่วย 6) ต้องการเส้นทางที่ผ่านจำนวนเส้นเชื่อมน้อยที่สุดในกราฟไม่มีน้ำหนัก ใช้อัลกอริทึมใด', options: ['DFS', 'BFS', 'Bubble Sort', 'Binary Search'], answer: 1,
      explain: 'BFS ขยายทีละระดับ จึงเจอปลายทางด้วยจำนวนก้าวน้อยที่สุดก่อน' },
    { q: '(หน่วย 6) Minimum Spanning Tree ของกราฟที่มี 8 จุดยอด มีเส้นเชื่อมกี่เส้น', options: ['7', '8', '9', '16'], answer: 0,
      explain: 'ต้นไม้ที่มี V จุดยอด มี V − 1 เส้นเชื่อม' },
    { q: '(หน่วย 7) อัลกอริทึมเรียงลำดับใดรับประกัน O(n log n) ทุกกรณีและเสถียร', options: ['Quick Sort', 'Merge Sort', 'Selection Sort', 'Bubble Sort'], answer: 1,
      explain: 'Merge Sort แบ่งครึ่งเสมอ และรวมโดยรักษาลำดับเดิมของค่าที่เท่ากัน' },
    { q: '(หน่วย 8) ข้อมูลเรียงแล้ว 1,024 ตัว Binary Search เปรียบเทียบอย่างมากกี่ครั้ง', options: ['10', '11', '512', '1,024'], answer: 1,
      explain: '⌊log₂ 1024⌋ + 1 = 10 + 1 = 11' },
    { q: '(หน่วย 8) h(k) = k mod 7 ใช้ Linear Probing ใส่ 14 แล้ว 21 ค่า 21 อยู่ช่องใด', options: ['0', '1', '3', '6'], answer: 1,
      explain: 'h(14) = 0 → ช่อง 0 · h(21) = 0 ชน → ช่อง 1' },
    { q: '(หน่วย 9) ID3 เลือกคุณลักษณะเป็นโหนดด้วยเกณฑ์ใด', options: ['Entropy สูงสุด', 'Information Gain สูงสุด', 'จำนวนค่ามากที่สุด', 'ตามลำดับคอลัมน์'], answer: 1,
      explain: 'Gain สูงสุด = แบ่งแล้วความปนกันลดลงมากที่สุด' },
    { q: '(หน่วย 10) วัดเวลาแล้วพบว่าเมื่อ n เพิ่ม 2 เท่า เวลาเพิ่มประมาณ 4 เท่า อัลกอริทึมนี้น่าจะเป็น', options: ['O(log n)', 'O(n)', 'O(n log n)', 'O(n²)'], answer: 3,
      explain: '(2n)² = 4n² เวลาจึงเพิ่ม 4 เท่า' },
  ];

  gamePick();
  demoFlow();
  gameBug();
  demoBench();
  DSA.quiz('#quiz-u10', QUIZ);
  progressPanel();
  DSA.initLessonNav(root.querySelector('.lessonnav-in'));
})();
