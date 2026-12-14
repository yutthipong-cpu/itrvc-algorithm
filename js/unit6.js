/* =========================================================
   หน่วยที่ 6 กราฟ — เนื้อหา แอนิเมชัน เกม และแบบทดสอบ
   ========================================================= */
'use strict';

(() => {
  const { el, Stepper, codeView, varPanel, py, graphView } = DSA;

  const HTML = `
  <section class="wrap unit-hero">
    <p class="crumbs"><a href="#home">ภาพรวมรายวิชา</a> / หน่วยที่ 6</p>
    <p class="eyebrow">หน่วยที่ 6 · สัปดาห์ที่ 6</p>
    <h1>กราฟ</h1>
    <p class="lead">ทรีมีรากเดียวและไม่มีวงวน แต่โลกจริงซับซ้อนกว่านั้น ถนนเชื่อมเมืองหลายทาง เพื่อนเชื่อมกันเป็นเครือข่าย เราเตอร์ส่งข้อมูลหากันได้หลายเส้นทาง <b>กราฟ (Graph)</b> คือโครงสร้างที่เก็บความสัมพันธ์แบบหลายต่อหลาย และเป็นพื้นฐานของแอปนำทาง โซเชียลมีเดีย และระบบเครือข่ายคอมพิวเตอร์</p>
    <div class="unit-meta">
      <span>5 ชั่วโมง</span><span>ทฤษฎี 1 · ปฏิบัติ 4</span><span>5 หัวข้อ · 5 แอนิเมชัน · 1 เกม</span><span>ใบงาน 4 · แบบทดสอบ 12 ข้อ</span>
    </div>
    <div class="grid-2" style="margin-top: 12px;">
      <div class="panel">
        <h3>สมรรถนะประจำหน่วย</h3>
        <p class="muted">แทนกราฟในหน่วยความจำ ท่องกราฟด้วย BFS และ DFS และหาเส้นทางสั้นที่สุดและต้นไม้แผ่ทั่วที่น้อยที่สุดได้ (สอดคล้องกับสมรรถนะรายวิชาข้อ 1 และ 2)</p>
      </div>
      <div class="panel">
        <h3>จุดประสงค์เชิงพฤติกรรม</h3>
        <ol class="numlist small">
          <li><span>บอกศัพท์และชนิดของกราฟ และหาดีกรีของจุดได้</span></li>
          <li><span>แทนกราฟด้วย Adjacency Matrix และ Adjacency List ได้</span></li>
          <li><span>ท่องกราฟแบบ BFS และ DFS และบอกลำดับการเยี่ยมได้</span></li>
          <li><span>หาเส้นทางสั้นที่สุดด้วยอัลกอริทึมของ Dijkstra ได้</span></li>
          <li><span>หาต้นไม้แผ่ทั่วที่น้อยที่สุดด้วยอัลกอริทึมของ Prim ได้</span></li>
        </ol>
      </div>
    </div>
  </section>

  <nav class="lessonnav" aria-label="หัวข้อในหน่วยที่ 6">
    <div class="wrap lessonnav-in">
      <a href="#u6-1"><b>6.1</b>ศัพท์และชนิดของกราฟ</a>
      <a href="#u6-2"><b>6.2</b>การแทนกราฟ</a>
      <a href="#u6-3"><b>6.3</b>BFS</a>
      <a href="#u6-4"><b>6.4</b>DFS</a>
      <a href="#u6-5"><b>6.5</b>Dijkstra และ MST</a>
      <a href="#u6-lab"><b>✎</b>ใบงาน</a>
      <a href="#u6-quiz"><b>?</b>แบบทดสอบ</a>
    </div>
  </nav>

  <div class="wrap">

    <section class="lesson" id="u6-1">
      <div class="lesson-h"><span class="lesson-no">6.1</span><h2>ศัพท์พื้นฐานและชนิดของกราฟ<span class="en">Graph Terminology &amp; Types</span></h2></div>
      <div class="prose">
        <p>กราฟ G = (V, E) ประกอบด้วยเซตของ<b>จุด (vertex / node)</b> V และเซตของ<b>เส้นเชื่อม (edge)</b> E ที่เชื่อมระหว่างคู่ของจุด ต่างจากทรีตรงที่ไม่มีราก อาจมีวงวน และจุดหนึ่งเชื่อมกับจุดใดก็ได้</p>
      </div>
      <dl class="cols">
        <div class="term"><dt>กราฟไม่มีทิศทาง <small>Undirected</small></dt><dd>เส้นเชื่อมไปได้ทั้ง 2 ทาง เช่น ความเป็นเพื่อนใน Facebook ถนนสองทาง</dd></div>
        <div class="term"><dt>กราฟมีทิศทาง <small>Directed / Digraph</small></dt><dd>เส้นเชื่อมมีลูกศรไปทางเดียว เช่น การติดตามใน Instagram ถนนวันเวย์ ลิงก์ของเว็บเพจ</dd></div>
        <div class="term"><dt>กราฟมีน้ำหนัก <small>Weighted</small></dt><dd>เส้นเชื่อมมีค่า (ระยะทาง เวลา ค่าใช้จ่าย) เช่น แผนที่ที่บอกเวลาเดินทาง</dd></div>
        <div class="term"><dt>ดีกรี <small>Degree</small></dt><dd>จำนวนเส้นเชื่อมที่ต่อกับจุดนั้น · กราฟมีทิศทางแยกเป็น in-degree (ลูกศรเข้า) และ out-degree (ลูกศรออก) · ผลรวมดีกรีทุกจุด = 2 × จำนวนเส้นเชื่อม</dd></div>
        <div class="term"><dt>เส้นทาง / วงวน <small>Path / Cycle</small></dt><dd>เส้นทางคือลำดับของจุดที่เชื่อมต่อกัน · วงวนคือเส้นทางที่กลับมาจุดเริ่มต้น</dd></div>
        <div class="term"><dt>กราฟเชื่อมโยง / กราฟบริบูรณ์ <small>Connected / Complete</small></dt><dd>เชื่อมโยง: ทุกคู่จุดมีเส้นทางถึงกัน · บริบูรณ์: ทุกคู่จุดมีเส้นเชื่อมตรง มี n(n − 1)/2 เส้น</dd></div>
      </dl>
      <div class="callout"><span class="callout-k">เชื่อมโยง</span><p>ทรีคือกราฟไม่มีทิศทางที่เชื่อมโยงและไม่มีวงวน จึงมี n − 1 เส้นเชื่อมพอดี เพิ่มเส้นเชื่อมอีกเส้นเดียวจะเกิดวงวนทันที</p></div>
    </section>

    <section class="lesson" id="u6-2">
      <div class="lesson-h"><span class="lesson-no">6.2</span><h2>การแทนกราฟในหน่วยความจำ<span class="en">Adjacency Matrix &amp; Adjacency List</span></h2></div>
      <div class="prose">
        <p><b>Adjacency Matrix</b> คือตาราง n × n ที่ช่อง [i][j] = 1 ถ้ามีเส้นเชื่อมจาก i ไป j ตรวจว่ามีเส้นเชื่อมหรือไม่ได้ใน O(1) แต่ใช้หน่วยความจำ O(n²) เสมอ ส่วน <b>Adjacency List</b> เก็บรายชื่อเพื่อนบ้านของแต่ละจุด ใช้หน่วยความจำ O(n + e) เหมาะกับกราฟที่มีเส้นเชื่อมน้อย (Sparse) ซึ่งเป็นกราฟส่วนใหญ่ในโลกจริง</p>
      </div>
      <figure class="bench" id="demo-rep">
        <figcaption class="bench-h"><span class="eyebrow">กิจกรรม 6.2</span><b>คลิกช่องในเมทริกซ์เพื่อเพิ่ม/ลบเส้นเชื่อม แล้วดูกราฟและลิสต์เปลี่ยนตาม</b></figcaption>
        <div class="bench-tools">
          <label class="asktoggle" style="margin: 0;"><input type="checkbox" id="rep-dir"> กราฟมีทิศทาง</label>
          <button class="btn btn-sm" type="button" id="rep-reset">กราฟเริ่มต้น</button>
          <button class="btn btn-sm" type="button" id="rep-full">กราฟบริบูรณ์</button>
          <button class="btn btn-sm" type="button" id="rep-empty">ลบทั้งหมด</button>
        </div>
        <div class="stage"><div class="rep" data-body></div></div>
      </figure>
      <div class="tbl-wrap" style="margin-top: 18px;">
        <table class="t">
          <thead><tr><th>เปรียบเทียบ</th><th>Adjacency Matrix</th><th>Adjacency List</th></tr></thead>
          <tbody>
            <tr><td>หน่วยความจำ</td><td><span class="o-badge cplx-3">O(n²)</span></td><td><span class="o-badge cplx-2">O(n + e)</span></td></tr>
            <tr><td>มีเส้นเชื่อม u–v หรือไม่</td><td><span class="o-badge cplx-1">O(1)</span></td><td><span class="o-badge cplx-2">O(degree(u))</span></td></tr>
            <tr><td>ไล่เพื่อนบ้านทั้งหมดของ u</td><td><span class="o-badge cplx-3">O(n)</span></td><td><span class="o-badge cplx-2">O(degree(u))</span></td></tr>
            <tr><td>เหมาะกับ</td><td>กราฟหนาแน่น (Dense) จุดไม่มาก</td><td>กราฟเบาบาง (Sparse) เช่น ถนน โซเชียล</td></tr>
          </tbody>
        </table>
      </div>
      <div class="recap"><h4>สรุปหัวข้อ 6.1–6.2</h4><ul>
        <li>กราฟไม่มีทิศทาง: เมทริกซ์สมมาตร · ผลรวมดีกรี = 2e</li>
        <li>กราฟมีทิศทาง: แถว i คือลูกศรออกจาก i (out-degree) · หลัก j คือลูกศรเข้า j (in-degree)</li>
        <li>Matrix ใช้ O(n²) · List ใช้ O(n + e) — ในทางปฏิบัติใช้ List เป็นหลัก</li>
      </ul></div>
    </section>

    <section class="lesson" id="u6-3">
      <div class="lesson-h"><span class="lesson-no">6.3</span><h2>การค้นหาแนวกว้าง<span class="en">Breadth-First Search (BFS)</span></h2></div>
      <div class="prose">
        <p>BFS เริ่มจากจุดต้นทาง เยี่ยมเพื่อนบ้านทุกตัวก่อน แล้วจึงเยี่ยมเพื่อนบ้านของเพื่อนบ้าน กระจายออกเป็นชั้น ๆ เหมือนคลื่นน้ำ ใช้<b>คิว</b>เก็บจุดที่รอเยี่ยม และต้องจำว่าจุดใดเคยเห็นแล้ว (visited) เพื่อไม่ให้วนซ้ำ ผลพลอยได้สำคัญคือ BFS หา<b>เส้นทางที่ผ่านเส้นเชื่อมน้อยที่สุด</b>ในกราฟไม่มีน้ำหนักได้</p>
      </div>
      <p class="small muted gmap-legend" data-legend></p>
      <figure class="bench" id="demo-bfs">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 6.3</span><b>BFS บนแผนที่วิทยาลัย: กระจายทีละชั้นด้วยคิว</b></figcaption>
        <div class="bench-tools">
          <label for="bfs-s">เริ่มที่</label>
          <select id="bfs-s"></select>
        </div>
        <div class="legend"><span><i class="lg-cur"></i>กำลังประมวลผล</span><span><i class="lg-acc"></i>อยู่ในคิว</span><span><i class="lg-ok"></i>เยี่ยมเสร็จ</span><span><i class="lg-cmp"></i>กำลังตรวจ</span></div>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 6.3</h4><ul>
        <li>BFS ใช้คิว เยี่ยมทีละชั้นตามระยะห่าง (จำนวนเส้นเชื่อม) จากต้นทาง</li>
        <li>ทำเครื่องหมาย visited ตอน<b>ใส่ลงคิว</b> เพื่อไม่ให้ใส่จุดเดิมซ้ำ</li>
        <li>เวลา O(n + e) เมื่อใช้ Adjacency List · ใช้หาเส้นทางสั้นสุดในกราฟไม่มีน้ำหนัก หาเพื่อนของเพื่อน</li>
      </ul></div>
    </section>

    <section class="lesson" id="u6-4">
      <div class="lesson-h"><span class="lesson-no">6.4</span><h2>การค้นหาแนวลึก<span class="en">Depth-First Search (DFS)</span></h2></div>
      <div class="prose">
        <p>DFS เดินลึกไปเรื่อย ๆ จนกว่าจะไปต่อไม่ได้ แล้วจึง<b>ย้อนกลับ (backtrack)</b> มาลองทางอื่น เหมือนการเดินในเขาวงกตโดยเอามือแตะกำแพงไว้ ใช้<b>สแตก</b> (หรือการเรียกซ้ำซึ่งใช้ Call Stack) ใช้ตรวจว่ากราฟเชื่อมโยงหรือไม่ นับจำนวนกลุ่ม หาวงวน และแก้ปริศนาเขาวงกต</p>
      </div>
      <figure class="bench" id="demo-dfs">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 6.4</span><b>DFS แบบเรียกซ้ำ: ลงลึกก่อน แล้วย้อนกลับ</b></figcaption>
        <div class="bench-tools">
          <label for="dfs-s">เริ่มที่</label>
          <select id="dfs-s"></select>
        </div>
        <div class="legend"><span><i class="lg-cur"></i>กำลังทำงาน</span><span><i class="lg-acc"></i>อยู่ใน Call Stack</span><span><i class="lg-ok"></i>ย้อนกลับแล้ว</span><span><i class="lg-cmp"></i>กำลังตรวจ</span></div>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <div class="tbl-wrap" style="margin-top: 18px;">
        <table class="t">
          <thead><tr><th>เปรียบเทียบ</th><th>BFS</th><th>DFS</th></tr></thead>
          <tbody>
            <tr><td>โครงสร้างช่วย</td><td>คิว</td><td>สแตก / การเรียกซ้ำ</td></tr>
            <tr><td>ลักษณะการเดิน</td><td>กว้างทีละชั้น</td><td>ลึกสุดก่อนแล้วย้อนกลับ</td></tr>
            <tr><td>เวลา (Adjacency List)</td><td>O(n + e)</td><td>O(n + e)</td></tr>
            <tr><td>ใช้ทำ</td><td>เส้นทางสั้นสุด (ไม่มีน้ำหนัก) · ระดับความสัมพันธ์</td><td>นับกลุ่ม · หาวงวน · เขาวงกต · เรียงลำดับงาน</td></tr>
          </tbody>
        </table>
      </div>
      <div class="recap"><h4>สรุปหัวข้อ 6.4</h4><ul>
        <li>DFS ใช้สแตก/การเรียกซ้ำ ลงลึกก่อนแล้ว backtrack</li>
        <li>ลำดับการเยี่ยมขึ้นกับลำดับเพื่อนบ้านใน Adjacency List (บทเรียนนี้เรียงตามตัวอักษร)</li>
      </ul></div>
    </section>

    <section class="lesson" id="u6-5">
      <div class="lesson-h"><span class="lesson-no">6.5</span><h2>เส้นทางสั้นที่สุด และต้นไม้แผ่ทั่วที่น้อยที่สุด<span class="en">Dijkstra's Algorithm &amp; Minimum Spanning Tree</span></h2></div>
      <div class="prose">
        <p>เมื่อเส้นเชื่อมมีน้ำหนัก (เช่น นาทีที่ใช้เดิน) เส้นทางที่ผ่านน้อยจุดที่สุดอาจไม่ใช่เส้นทางที่เร็วที่สุด <b>อัลกอริทึมของ Dijkstra</b> หาระยะสั้นที่สุดจากต้นทางไปทุกจุด โดย:</p>
        <ol>
          <li>ตั้ง dist[ต้นทาง] = 0 และจุดอื่น = ∞</li>
          <li>เลือกจุด u ที่ยังไม่ยืนยันและมี dist น้อยที่สุด แล้ว<b>ยืนยัน</b>ค่านั้น (ใช้คิวลำดับความสำคัญ)</li>
          <li><b>ผ่อนคลาย (relax)</b> เพื่อนบ้าน v ทุกตัว: ถ้า dist[u] + w(u, v) &lt; dist[v] ให้ปรับ dist[v] และจำว่ามาจาก u</li>
          <li>ทำซ้ำจนยืนยันครบทุกจุด</li>
        </ol>
        <p>Dijkstra ใช้ได้เมื่อน้ำหนัก<b>ไม่ติดลบ</b>เท่านั้น ใช้ในแอปนำทาง และโปรโตคอลจัดเส้นทางเครือข่าย (OSPF)</p>
      </div>
      <figure class="bench" id="demo-dij">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 6.5-ก</span><b>Dijkstra: หาเวลาเดินที่น้อยที่สุดจากต้นทางไปทุกจุด (นาที)</b></figcaption>
        <div class="bench-tools">
          <label for="dij-s">ต้นทาง</label>
          <select id="dij-s"></select>
          <label for="dij-t">ปลายทาง</label>
          <select id="dij-t"></select>
        </div>
        <div class="legend"><span><i class="lg-cur"></i>จุดที่เพิ่งยืนยัน</span><span><i class="lg-acc"></i>มีค่าชั่วคราว (อยู่ในคิว)</span><span><i class="lg-ok"></i>ยืนยันแล้ว</span><span><i class="lg-cmp"></i>กำลังผ่อนคลาย</span></div>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>

      <div class="prose" style="margin-top: 26px;">
        <p><b>ต้นไม้แผ่ทั่ว (Spanning Tree)</b> คือทรีที่เชื่อมทุกจุดของกราฟโดยใช้ n − 1 เส้นเชื่อม <b>ต้นไม้แผ่ทั่วที่น้อยที่สุด (MST)</b> คือต้นที่ผลรวมน้ำหนักน้อยที่สุด เช่น การวางสายแลนหรือท่อน้ำให้ถึงทุกอาคารโดยใช้สายสั้นที่สุด</p>
        <ul>
          <li><b>Prim:</b> เริ่มจากจุดหนึ่ง แล้วเลือกเส้นเชื่อมที่เบาที่สุดที่ต่อจากต้นไม้ออกไปยังจุดใหม่ ทำซ้ำจนครบ</li>
          <li><b>Kruskal:</b> เรียงเส้นเชื่อมทั้งหมดจากเบาไปหนัก แล้วเลือกทีละเส้นถ้าไม่ทำให้เกิดวงวน</li>
        </ul>
      </div>
      <figure class="bench" id="demo-prim">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 6.5-ข</span><b>Prim: วางสายแลนเชื่อมทุกอาคารให้ใช้สายสั้นที่สุด (×10 เมตร)</b></figcaption>
        <div class="bench-tools">
          <label for="prim-s">เริ่มที่</label>
          <select id="prim-s"></select>
        </div>
        <div class="legend"><span><i class="lg-ok"></i>อยู่ในต้นไม้แล้ว</span><span><i class="lg-cur"></i>เส้นที่เพิ่งเลือก</span><span><i class="lg-cmp"></i>ทำให้เกิดวงวน (ข้าม)</span></div>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>

      <figure class="bench" id="game-path">
        <figcaption class="bench-h"><span class="eyebrow">เกม 6.5</span><b>นักนำทาง: คลิกสร้างเส้นทางจาก S ไป T ให้ใช้เวลาน้อยที่สุด แข่งกับ Dijkstra 5 รอบ</b></figcaption>
        <div class="stage"><div class="gamebox" data-game></div></div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 6.5</h4><ul>
        <li>Dijkstra: เลือกจุดที่ dist น้อยสุดมายืนยัน แล้วผ่อนคลายเพื่อนบ้าน · O((n + e) log n) ด้วยฮีป · ห้ามน้ำหนักติดลบ</li>
        <li>MST มี n − 1 เส้นเชื่อม · Prim ขยายต้นไม้จากจุดเริ่ม · Kruskal เลือกเส้นเบาสุดที่ไม่เกิดวงวน</li>
        <li>เส้นทางสั้นที่สุด (ต้นทางเดียว) กับ MST (เชื่อมทุกจุด) เป็นคนละปัญหา คำตอบจึงต่างกันได้</li>
      </ul></div>
    </section>

    <section class="lesson" id="u6-lab">
      <div class="lesson-h"><span class="lesson-no">LAB</span><h2>ใบงานปฏิบัติ หน่วยที่ 6<span class="en">ภาษา Python · ปฏิบัติ 4 ชั่วโมง</span></h2></div>
      <div class="prose" style="margin-bottom: 18px;">
        <p>ทำใบงานเป็นกลุ่ม 2–3 คน วาดกราฟด้วยมือก่อนเขียนโปรแกรมทุกครั้ง และตรวจผลกับแอนิเมชัน</p>
      </div>
      <div class="labs">
        <details class="lab" open>
          <summary><span class="lab-no">6.1</span><span class="lab-t">สร้างคลาส Graph<small>เก็บกราฟทั้งแบบ Adjacency Matrix และ Adjacency List แล้วหาดีกรี</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม เทียบเมทริกซ์และลิสต์กับกิจกรรม 6.2 (กราฟเริ่มต้น)</li><li>เพิ่มเมธอด <code>has_edge(u, v)</code> และ <code>remove_edge(u, v)</code></li><li>สร้างกราฟมีทิศทาง แล้วเขียนฟังก์ชัน <code>in_degree(v)</code> และ <code>out_degree(v)</code></li></ol>
            <div class="codeblock"><pre>class Graph:
    def __init__(self, n, directed=False):
        self.n, self.directed = n, directed
        self.matrix = [[0] * n for _ in range(n)]
        self.adj = [[] for _ in range(n)]

    def add_edge(self, u, v):
        self.matrix[u][v] = 1
        self.adj[u].append(v)
        if not self.directed:
            self.matrix[v][u] = 1
            self.adj[v].append(u)

    def degree(self, u):
        return len(self.adj[u])


g = Graph(5)
for u, v in [(0, 1), (0, 2), (1, 2), (1, 3), (3, 4)]:
    g.add_edge(u, v)

print("Adjacency Matrix")
for row in g.matrix:
    print(row)
print("Adjacency List")
for u in range(g.n):
    print(u, "→", g.adj[u], " degree =", g.degree(u))
print("ผลรวมดีกรี =", sum(g.degree(u) for u in range(g.n)), "= 2 × 5 เส้นเชื่อม")</pre></div>
          </div>
        </details>
        <details class="lab">
          <summary><span class="lab-no">6.2</span><span class="lab-t">BFS หาทางออกจากเขาวงกต<small>มองตารางเป็นกราฟ แต่ละช่องเป็นจุด แล้วใช้ BFS หาเส้นทางที่สั้นที่สุด</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม ดูเส้นทาง <code>*</code> ที่ BFS หาได้</li><li>แก้เขาวงกตให้ไม่มีทางออก แล้วตรวจว่าโปรแกรมแจ้งได้ถูกต้อง</li><li>คำถาม: ทำไม BFS จึงรับประกันว่าได้เส้นทางที่สั้นที่สุด แต่ DFS ไม่รับประกัน</li></ol>
            <div class="codeblock"><pre>from collections import deque

MAZE = [
    "S.#.....",
    ".##.###.",
    "....#...",
    ".##...#.",
    "...##.#G",
]

def solve(maze):
    rows, cols = len(maze), len(maze[0])
    for r in range(rows):
        for c in range(cols):
            if maze[r][c] == "S": start = (r, c)
            if maze[r][c] == "G": goal = (r, c)
    prev = {start: None}                 # ใช้เป็น visited ด้วย
    q = deque([start])
    while q:
        cur = q.popleft()
        if cur == goal:
            break
        r, c = cur
        for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            nr, nc = r + dr, c + dc
            if (0 &lt;= nr &lt; rows and 0 &lt;= nc &lt; cols and
                    maze[nr][nc] != "#" and (nr, nc) not in prev):
                prev[(nr, nc)] = cur
                q.append((nr, nc))
    if goal not in prev:
        return None
    path, cur = [], goal
    while cur is not None:               # ย้อนจากปลายทางกลับไปต้นทาง
        path.append(cur)
        cur = prev[cur]
    return path[::-1]

path = solve(MAZE)
grid = [list(row) for row in MAZE]
for r, c in path[1:-1]:
    grid[r][c] = "*"
for row in grid:
    print("".join(row))
print("เดิน", len(path) - 1, "ก้าว")
# เดิน 13 ก้าว</pre></div>
          </div>
        </details>
        <details class="lab">
          <summary><span class="lab-no">6.3</span><span class="lab-t">DFS และการนับเกาะ<small>ท่องกราฟแบบลึก และใช้ DFS นับกลุ่มที่เชื่อมต่อกัน (Connected Components)</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม เทียบลำดับ DFS กับแอนิเมชัน 6.4</li><li>เขียน DFS แบบไม่เรียกซ้ำ (ใช้ list เป็นสแตก) แล้วเทียบลำดับที่ได้</li><li>แก้ <code>count_islands</code> ให้นับแบบ 8 ทิศ (รวมแนวทแยง) แล้วบันทึกผลที่เปลี่ยนไป</li></ol>
            <div class="codeblock"><pre>CAMPUS = {
    "A": ["B", "C"],      "B": ["A", "C", "E"], "C": ["A", "B", "D", "F"],
    "D": ["C", "E", "F", "G"], "E": ["B", "D", "G"],
    "F": ["C", "D", "G"], "G": ["D", "E", "F"],
}

def dfs(graph, u, visited, order):
    visited.add(u)
    order.append(u)
    for v in graph[u]:
        if v not in visited:
            dfs(graph, v, visited, order)
    return order

print("DFS:", " ".join(dfs(CAMPUS, "A", set(), [])))   # A B C D E G F

# นับเกาะ: ช่อง "1" ที่ติดกัน 4 ทิศคือเกาะเดียวกัน
GRID = [
    "11000110",
    "11000100",
    "00100000",
    "00011011",
    "00000011",
]

def count_islands(grid):
    rows, cols = len(grid), len(grid[0])
    seen = set()
    def sink(r, c):                      # DFS ทำเครื่องหมายทั้งเกาะ คืนขนาดเกาะ
        if not (0 &lt;= r &lt; rows and 0 &lt;= c &lt; cols): return 0
        if grid[r][c] != "1" or (r, c) in seen: return 0
        seen.add((r, c))
        return 1 + sink(r + 1, c) + sink(r - 1, c) + sink(r, c + 1) + sink(r, c - 1)
    sizes = []
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1" and (r, c) not in seen:
                sizes.append(sink(r, c))
    return sizes

sizes = count_islands(GRID)
print("จำนวนเกาะ =", len(sizes), "ขนาด", sizes)      # 5 เกาะ [4, 3, 1, 2, 4]</pre></div>
          </div>
        </details>
        <details class="lab">
          <summary><span class="lab-no">6.4</span><span class="lab-t">Dijkstra และ Prim ด้วย heapq<small>หาเวลาเดินสั้นสุดบนแผนที่วิทยาลัย และวางสายแลนให้สั้นที่สุด</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม เทียบ dist และ MST กับแอนิเมชัน 6.5-ก และ 6.5-ข</li><li>เขียนอัลกอริทึมของ Kruskal (เรียงเส้นเชื่อม + ตรวจวงวน) แล้วตรวจว่าได้น้ำหนักรวมเท่ากับ Prim</li><li>คำถาม: ถ้ามีเส้นเชื่อมน้ำหนักติดลบ Dijkstra อาจผิดอย่างไร ยกตัวอย่างกราฟ 3 จุด</li></ol>
            <div class="codeblock"><pre>import heapq

EDGES = [("A", "B", 4), ("A", "C", 2), ("B", "C", 1), ("B", "E", 5),
         ("C", "D", 8), ("C", "F", 10), ("D", "E", 3), ("D", "F", 6),
         ("D", "G", 3), ("E", "G", 6), ("F", "G", 2)]
graph = {}
for u, v, w in EDGES:
    graph.setdefault(u, []).append((v, w))
    graph.setdefault(v, []).append((u, w))

def dijkstra(graph, s):
    dist = {v: float("inf") for v in graph}
    prev = {}
    dist[s] = 0
    pq = [(0, s)]
    while pq:
        d, u = heapq.heappop(pq)
        if d &gt; dist[u]:
            continue                     # ค่าเก่าที่ค้างในคิว ข้าม
        for v, w in graph[u]:
            if d + w &lt; dist[v]:          # ผ่อนคลาย (relax)
                dist[v] = d + w
                prev[v] = u
                heapq.heappush(pq, (dist[v], v))
    return dist, prev

def path_to(prev, s, t):
    path = [t]
    while path[-1] != s:
        path.append(prev[path[-1]])
    return path[::-1]

def prim(graph, s):
    in_tree, tree, total = {s}, [], 0
    pq = [(w, s, v) for v, w in graph[s]]
    heapq.heapify(pq)
    while pq and len(in_tree) &lt; len(graph):
        w, u, v = heapq.heappop(pq)
        if v in in_tree:
            continue                     # จะเกิดวงวน
        in_tree.add(v)
        tree.append((u, v, w))
        total += w
        for x, wx in graph[v]:
            if x not in in_tree:
                heapq.heappush(pq, (wx, v, x))
    return tree, total

dist, prev = dijkstra(graph, "A")
print(dict(sorted(dist.items())))
print("A → G:", " → ".join(path_to(prev, "A", "G")), "ใช้", dist["G"], "นาที")
tree, total = prim(graph, "A")
print("MST:", tree, "รวม", total)
# A→G = 13 นาที (A C D G) · MST รวม 16</pre></div>
          </div>
        </details>
      </div>
      <h3 style="margin: 26px 0 12px;">เกณฑ์การประเมินใบงาน</h3>
      <div class="tbl-wrap">
        <table class="t">
          <thead><tr><th>ประเด็น</th><th class="num">คะแนน</th><th>สิ่งที่ดู</th></tr></thead>
          <tbody>
            <tr><td>ความถูกต้องของโปรแกรม</td><td class="num">40</td><td>รันได้ ผลตรงตามคอมเมนต์ ฟังก์ชันที่เขียนเพิ่มทำงานถูกต้อง</td></tr>
            <tr><td>การวาดและไล่กราฟด้วยมือ</td><td class="num">20</td><td>เขียนเมทริกซ์/ลิสต์ ลำดับ BFS/DFS และตาราง dist ได้ถูกต้อง</td></tr>
            <tr><td>การบันทึกและวิเคราะห์ผล</td><td class="num">20</td><td>คำตอบท้ายใบงาน การเลือกโครงสร้างและอธิบายด้วย Big-O</td></tr>
            <tr><td>กิจนิสัย</td><td class="num">20</td><td>ความรับผิดชอบ ส่งตรงเวลา การทำงานเป็นทีม การสื่อสาร</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson" id="u6-quiz">
      <div class="lesson-h"><span class="lesson-no">QUIZ</span><h2>แบบทดสอบท้ายหน่วยที่ 6<span class="en">12 ข้อ · ตอบแล้วเห็นเฉลยทันที · เกณฑ์ผ่าน 70%</span></h2></div>
      <div id="quiz-u6"></div>
      <div class="next-unit">
        <div><p class="eyebrow">หน่วยถัดไป</p><h3>หน่วยที่ 7 อัลกอริทึมการจัดเรียงข้อมูล</h3><p class="small muted">สัปดาห์ที่ 7 · Bubble, Selection, Insertion, Merge และ Quick Sort</p></div>
        <a class="btn btn-primary" href="#unit-7">เริ่มเรียนหน่วยที่ 7</a>
      </div>
    </section>
  </div>
  <footer class="wrap foot">
    <a href="#unit-5">← หน่วยที่ 5</a>
    <span>หน่วยที่ 6 · 31900-0005 โครงสร้างข้อมูลและอัลกอริทึม</span>
    <a href="#home">กลับหน้าภาพรวมรายวิชา</a>
  </footer>`;

  const root = DSA.mount('unit-6', HTML);
  if (!root) return;
  const $ = (s, r = root) => r.querySelector(s);
  const stageOf = (host) => host.querySelector('[data-stage]');

  /* ---------- แผนที่วิทยาลัย (ใช้ร่วมกันทุกแอนิเมชัน) ---------- */
  const CAMPUS_N = [
    { id: 'A', x: 60, y: 170, name: 'ประตูหน้า', sdx: -2, sdy: 38 },
    { id: 'B', x: 185, y: 75, name: 'ลานจอดรถ', sdx: 0, sdy: -34 },
    { id: 'C', x: 185, y: 265, name: 'โรงอาหาร', sdx: 0, sdy: 36 },
    { id: 'D', x: 330, y: 170, name: 'อาคารเรียนรวม', sdx: -36, sdy: -26 },
    { id: 'E', x: 340, y: 50, name: 'ห้องสมุด', sdx: 40, sdy: 0 },
    { id: 'F', x: 335, y: 285, name: 'สนามกีฬา', sdx: 40, sdy: 14 },
    { id: 'G', x: 480, y: 170, name: 'แผนก IT', sdx: 0, sdy: 36 },
  ];
  const CAMPUS_E = [
    ['A', 'B', 4], ['A', 'C', 2], ['B', 'C', 1], ['B', 'E', 5], ['C', 'D', 8], ['C', 'F', 10],
    ['D', 'E', 3], ['D', 'F', 6], ['D', 'G', 3], ['E', 'G', 6], ['F', 'G', 2],
  ];
  const IDS = CAMPUS_N.map((n) => n.id);
  const ADJ = Object.fromEntries(IDS.map((id) => [id, []]));
  CAMPUS_E.forEach(([a, b, w]) => { ADJ[a].push([b, w]); ADJ[b].push([a, w]); });
  Object.values(ADJ).forEach((l) => l.sort((p, q) => (p[0] < q[0] ? -1 : 1)));
  const NAME = Object.fromEntries(CAMPUS_N.map((n) => [n.id, n.name]));
  const ek = (a, b) => a + '-' + b;
  const GW = 540, GH = 330;
  function campusView(weighted, label) {
    return graphView({ w: GW, h: GH, nodes: CAMPUS_N.map((n) => ({ ...n })), edges: CAMPUS_E.map(([a, b, w]) => ({ a, b, w: weighted ? w : undefined })), r: 21, label });
  }
  function fillSelect(sel, def) {
    sel.replaceChildren(...IDS.map((id) => el('option', { value: id }, `${id} ${NAME[id]}`)));
    sel.value = def;
  }
  const chips = (arr, cls = '') => (arr.length ? arr.map((t, k) => el('span', { class: 'ch tok ' + (typeof cls === 'function' ? cls(t, k) : cls) }, t)) : [el('span', { class: 'muted small' }, 'ว่าง')]);
  root.querySelectorAll('[data-legend]').forEach((p) => { p.textContent = 'แผนที่: ' + CAMPUS_N.map((n) => `${n.id} = ${n.name}`).join(' · '); });

  /* ---------------------------------------------------------
     6.2 การแทนกราฟ: Matrix ↔ List ↔ ภาพ
     --------------------------------------------------------- */
  function demoRep() {
    const host = $('#demo-rep'); if (!host) return;
    const body = $('[data-body]', host);
    const chk = $('#rep-dir', host);
    const N = 5;
    const R = 92, cx = 140, cy = 125;
    const pos = Array.from({ length: N }, (_, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / N;
      return { id: i, x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) };
    });
    const DEF = [[0, 1], [0, 2], [1, 2], [1, 3], [3, 4]];
    let M, sel = null;
    const reset = (pairs) => { M = Array.from({ length: N }, () => Array(N).fill(0)); pairs.forEach(([a, b]) => { M[a][b] = 1; M[b][a] = 1; }); };
    reset(DEF);
    const gBox = el('div');
    const mBox = el('div', { class: 'scroll-x' });
    const lBox = el('div', { class: 'adjlist' });
    const info = el('div', { class: 'formula' });
    body.append(el('div', { class: 'rep-top' }, el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'ภาพกราฟ (คลิกจุดได้)')), gBox), el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'Adjacency Matrix')), mBox), el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'Adjacency List')), lBox)), info);
    let gv;
    function draw() {
      const dir = chk.checked;
      const edges = [];
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
        if (!M[i][j]) continue;
        if (dir) edges.push({ a: i, b: j, dir: true });
        else if (i < j) edges.push({ a: i, b: j });
      }
      gv = graphView({ w: 280, h: 250, nodes: pos.map((p) => ({ ...p })), edges, r: 20, cls: 'gv-click', label: 'กราฟจากเมทริกซ์' });
      const node = {}, edge = {};
      if (sel != null) {
        node[sel] = 'is-cur';
        for (let j = 0; j < N; j++) if (M[sel][j]) { node[j] = 'is-ok'; edge[ek(sel, j)] = 'is-path'; }
        if (dir) for (let i = 0; i < N; i++) if (M[i][sel] && !M[sel][i]) node[i] = 'is-visit';
      }
      gv.set({ node, edge });
      gv.el.addEventListener('click', (e) => { const g = e.target.closest('.gv-n'); if (g) { sel = +g.dataset.id === sel ? null : +g.dataset.id; draw(); } });
      gBox.replaceChildren(gv.el);
      const tbl = el('table', { class: 'mtx' },
        el('thead', {}, el('tr', {}, el('th', {}, dir ? 'จาก\\ไป' : ''), ...pos.map((p) => el('th', { class: p.id === sel ? 'on' : '' }, p.id)))),
        el('tbody', {}, pos.map((p) => el('tr', {}, el('th', { class: p.id === sel ? 'on' : '' }, p.id), ...pos.map((q) => {
          const v = M[p.id][q.id];
          const b = el('button', { type: 'button', class: 'mxcell' + (v ? ' on' : '') + (p.id === sel ? ' row' : ''), disabled: p.id === q.id, 'aria-label': `แถว ${p.id} หลัก ${q.id}` }, p.id === q.id ? '–' : String(v));
          b.addEventListener('click', () => {
            const nv = M[p.id][q.id] ? 0 : 1;
            M[p.id][q.id] = nv;
            if (!dir) M[q.id][p.id] = nv;
            draw();
          });
          return el('td', {}, b);
        })))));
      mBox.replaceChildren(tbl);
      lBox.replaceChildren(...pos.map((p) => el('div', { class: 'adj-row' + (p.id === sel ? ' on' : '') }, el('b', {}, p.id), el('span', { class: 'arr' }, '→'),
        ...(M[p.id].some(Boolean) ? M[p.id].map((v, j) => (v ? el('span', { class: 'adj-n' }, j) : null)).filter(Boolean) : [el('span', { class: 'muted small' }, 'ว่าง')]))));
      const ones = M.flat().reduce((a, b) => a + b, 0);
      const e = dir ? ones : ones / 2;
      const deg = pos.map((p) => M[p.id].reduce((a, b) => a + b, 0));
      const indeg = pos.map((p) => M.reduce((a, row) => a + row[p.id], 0));
      const symmetric = M.every((row, i) => row.every((v, j) => v === M[j][i]));
      const lines = [
        el('div', { class: 'fl' }, `${dir ? 'กราฟมีทิศทาง' : 'กราฟไม่มีทิศทาง'}: n = ${N} จุด, e = ${e} เส้นเชื่อม${dir ? '' : symmetric ? ' (เมทริกซ์สมมาตร)' : ''}`),
        dir ? el('div', { class: 'fl' }, 'out-degree: ' + deg.map((d, i) => `${i}:${d}`).join(' ') + ' · in-degree: ' + indeg.map((d, i) => `${i}:${d}`).join(' '))
          : el('div', { class: 'fl' }, 'degree: ' + deg.map((d, i) => `${i}:${d}`).join('  ') + ` · ผลรวม = ${deg.reduce((a, b) => a + b, 0)} = 2 × ${e}`),
        el('div', { class: 'fl on' }, `หน่วยความจำ: Matrix ${N}² = ${N * N} ช่องเสมอ · List ${N} หัวรายการ + ${ones} รายการ = ${N + ones}`),
      ];
      if (sel != null) lines.push(el('div', { class: 'fl' }, dir ? `จุด ${sel}: ลูกศรออกไป [${M[sel].map((v, j) => (v ? j : null)).filter((x) => x != null).join(', ')}] (แถว ${sel}) · ลูกศรเข้าจาก [${M.map((r, i) => (r[sel] ? i : null)).filter((x) => x != null).join(', ')}] (หลัก ${sel})` : `จุด ${sel}: เพื่อนบ้าน [${M[sel].map((v, j) => (v ? j : null)).filter((x) => x != null).join(', ')}] = แถว ${sel} ของเมทริกซ์`));
      if (!dir && e === N * (N - 1) / 2) lines.push(el('div', { class: 'fl' }, `กราฟบริบูรณ์: e = n(n − 1)/2 = ${e}`));
      info.replaceChildren(...lines);
    }
    chk.addEventListener('change', () => {
      if (!chk.checked) for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (M[i][j]) M[j][i] = 1;
      draw();
    });
    $('#rep-reset', host).addEventListener('click', () => { reset(DEF); sel = null; draw(); });
    $('#rep-full', host).addEventListener('click', () => { const p = []; for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) p.push([i, j]); reset(p); draw(); });
    $('#rep-empty', host).addEventListener('click', () => { reset([]); draw(); });
    draw();
  }

  /* ---------------------------------------------------------
     6.3 BFS และ 6.4 DFS
     --------------------------------------------------------- */
  const BFS_CODE = py('def bfs(graph, s):\n    visited = {s}\n    q = deque([s])\n    while q:\n        u = q.popleft()\n        print(u)\n        for v in graph[u]:\n            if v not in visited:\n                visited.add(v)\n                q.append(v)');
  const DFS_CODE = py('def dfs(graph, u, visited):\n    visited.add(u)\n    print(u)\n    for v in graph[u]:\n        if v not in visited:\n            dfs(graph, v, visited)');

  function demoBFS() {
    const host = $('#demo-bfs'); if (!host) return;
    const selS = $('#bfs-s', host);
    fillSelect(selS, 'A');
    const gv = campusView(false, 'แผนที่วิทยาลัยแบบไม่มีน้ำหนัก');
    const qRow = el('div', { class: 'chstrip' });
    const oRow = el('div', { class: 'chstrip' });
    const code = codeView(BFS_CODE, 'โค้ด Python');
    stageOf(host).append(el('div', { class: 'split' },
      el('div', { class: 'stack-v' }, gv.el, el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'คิว (หัวคิวอยู่ซ้าย)')), qRow), el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'ลำดับการเยี่ยม')), oRow)),
      code.el));
    const build = () => {
      const s = selS.value;
      const dist = { [s]: 0 }, par = {};
      const q = [s], order = [];
      const f = [];
      const snap = (o) => f.push({ q: q.slice(), order: order.slice(), dist: { ...dist }, par: { ...par }, ...o });
      snap({ line: 3, caption: `เริ่มที่ ${s} (${NAME[s]}): ทำเครื่องหมาย visited แล้วใส่ลงคิว ระยะ = 0` });
      let pops = 0, askedNb = 0;
      while (q.length) {
        const u = q.shift();
        pops++;
        let ask = null;
        if (pops === 3 || pops === 5) {
          const cands = [...new Set([u, ...q, ...IDS.filter((x) => !(x in dist))])].slice(0, 4);
          const opts = DSA.shuffle(cands.slice(0, 3).includes(u) ? cands.slice(0, 3) : [u, ...cands.slice(0, 2)]);
          if (opts.length >= 2) ask = { q: `จุดใดจะถูกนำออกจากคิวเป็นลำดับต่อไป`, options: opts, answer: opts.indexOf(u), explain: `${u} อยู่หัวคิว (เข้าคิวก่อน ออกก่อน)` };
        }
        order.push(u);
        snap({ cur: u, line: 6, ask, caption: `dequeue ได้ <b>${u}</b> (ระยะ ${dist[u]}) → เยี่ยม ${u} แล้วตรวจเพื่อนบ้าน: ${ADJ[u].map(([v]) => v).join(', ')}` });
        ADJ[u].forEach(([v]) => {
          if (v in dist) { snap({ cur: u, chk: v, line: 8, caption: `${v} เคยเห็นแล้ว ข้าม` }); return; }
          let ask2 = null;
          if (askedNb < 1 && dist[u] >= 1) { askedNb++; ask2 = { q: `${v} ยังไม่เคยเห็น ระยะของ ${v} จากต้นทางคือเท่าใด`, options: [String(dist[u]), String(dist[u] + 1), String(dist[u] + 2)], answer: 1, explain: `ระยะของ ${u} + 1 = ${dist[u] + 1}` }; }
          dist[v] = dist[u] + 1; par[v] = u; q.push(v);
          snap({ cur: u, chk: v, line: 10, ask: ask2, caption: `${v} ยังไม่เคยเห็น → visited และ enqueue ระยะ = ${dist[u]} + 1 = <b>${dist[v]}</b>` });
        });
      }
      const levels = {};
      Object.entries(dist).forEach(([k, d]) => { (levels[d] = levels[d] || []).push(k); });
      snap({ line: 4, end: true, caption: `คิวว่าง จบ BFS ลำดับ: <b>${order.join(' ')}</b> · ชั้น: ${Object.entries(levels).map(([d, ks]) => `ระยะ ${d} = {${ks.join(', ')}}`).join(' · ')} · เส้นสีน้ำเงินคือต้นไม้ BFS (เส้นทางที่ผ่านน้อยจุดที่สุด)` });
      return f;
    };
    const render = (fr) => {
      const node = {}, edge = {}, sub = {}, badge = {};
      IDS.forEach((id) => { if (fr.dist[id] != null) sub[id] = 'ระยะ ' + fr.dist[id]; });
      fr.q.forEach((id) => { node[id] = 'is-visit'; });
      fr.order.forEach((id, k) => { node[id] = 'is-ok'; badge[id] = String(k + 1); });
      Object.entries(fr.par).forEach(([v, u]) => { edge[ek(u, v)] = 'is-tree'; });
      if (fr.cur) node[fr.cur] = 'is-cur';
      if (fr.chk) { node[fr.chk] = node[fr.chk] === 'is-ok' ? 'is-ok' : 'is-cmp'; edge[ek(fr.cur, fr.chk)] = 'is-cur'; }
      gv.set({ node, edge, sub, badge });
      qRow.replaceChildren(...chips(fr.q, (t) => (fr.chk === t ? 'is-cur' : '')));
      oRow.replaceChildren(...chips(fr.order, 'is-ok'));
      code.set(fr.line);
    };
    const st = new Stepper(host, { build, render, interval: 900 });
    selS.addEventListener('change', () => st.rebuild());
  }

  function demoDFS() {
    const host = $('#demo-dfs'); if (!host) return;
    const selS = $('#dfs-s', host);
    fillSelect(selS, 'A');
    const gv = campusView(false, 'แผนที่วิทยาลัยแบบไม่มีน้ำหนัก');
    const stk = el('div', { class: 'cs' });
    const oRow = el('div', { class: 'chstrip' });
    const code = codeView(DFS_CODE, 'โค้ด Python');
    stageOf(host).append(el('div', { class: 'split' },
      el('div', { class: 'stack-v' }, gv.el, el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'ลำดับการเยี่ยม')), oRow)),
      el('div', { class: 'stack-v' }, code.el, el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'Call Stack (บนสุด = ทำงานอยู่)')), stk))));
    const build = () => {
      const s = selS.value;
      const seen = new Set(), order = [], stack = [], par = {}, fin = new Set();
      const f = [];
      const snap = (o) => f.push({ order: order.slice(), stack: stack.slice(), par: { ...par }, fin: [...fin], ...o });
      let asked = 0;
      const rec = (u, from) => {
        let ask = null;
        if (from && asked < 2 && order.length >= 2) {
          const cands = DSA.shuffle(IDS.filter((x) => !seen.has(x) && x !== u)).slice(0, 2);
          if (cands.length) { const opts = DSA.shuffle([u, ...cands]); ask = { q: `DFS อยู่ที่ ${from} จุดถัดไปที่จะถูกเยี่ยมคือ`, options: opts, answer: opts.indexOf(u), explain: `${u} คือเพื่อนบ้านตัวแรก (ตามตัวอักษร) ของ ${from} ที่ยังไม่เคยเยี่ยม` }; asked++; }
        }
        seen.add(u); order.push(u); stack.push(u);
        if (from) par[u] = from;
        snap({ cur: u, line: 3, ask, caption: from ? `เรียก dfs(${u}) จาก ${from} → push ลง Call Stack แล้วเยี่ยม <b>${u}</b>` : `เริ่ม dfs(${u}) → เยี่ยม <b>${u}</b>` });
        ADJ[u].forEach(([v]) => {
          if (seen.has(v)) { snap({ cur: u, chk: v, line: 5, caption: `ที่ ${u}: เพื่อนบ้าน ${v} เคยเยี่ยมแล้ว ข้าม` }); return; }
          snap({ cur: u, chk: v, line: 6, caption: `ที่ ${u}: เพื่อนบ้าน ${v} ยังไม่เคยเยี่ยม → ลงลึกไปที่ ${v} ทันที` });
          rec(v, u);
        });
        stack.pop(); fin.add(u);
        snap({ cur: stack[stack.length - 1], back: u, line: 4, caption: `${u} ไม่มีทางไปต่อ → return (pop) <b>ย้อนกลับ</b>${stack.length ? `ไปที่ ${stack[stack.length - 1]}` : ' Call Stack ว่าง'}` });
      };
      snap({ line: 1, caption: `เริ่ม DFS ที่ ${s} (${NAME[s]}) เพื่อนบ้านเรียงตามตัวอักษร` });
      rec(s, null);
      snap({ line: 1, end: true, caption: `จบ DFS ลำดับ: <b>${order.join(' ')}</b> · เส้นสีน้ำเงินคือต้นไม้ DFS (เส้นทางลึก ไม่ใช่ทางที่สั้นที่สุด) · เทียบกับ BFS จากจุดเดียวกัน` });
      return f;
    };
    const render = (fr) => {
      const node = {}, edge = {}, badge = {};
      fr.order.forEach((id, k) => { badge[id] = String(k + 1); node[id] = 'is-ok'; });
      fr.stack.forEach((id) => { node[id] = 'is-visit'; });
      Object.entries(fr.par).forEach(([v, u]) => { edge[ek(u, v)] = 'is-tree'; });
      if (fr.cur) node[fr.cur] = 'is-cur';
      if (fr.chk) { if (!fr.order.includes(fr.chk)) node[fr.chk] = 'is-cmp'; edge[ek(fr.cur, fr.chk)] = 'is-cur'; }
      if (fr.back && fr.cur) edge[ek(fr.cur, fr.back)] = 'is-path';
      gv.set({ node, edge, badge });
      stk.replaceChildren(...(fr.stack.length ? fr.stack.slice().reverse().map((id, k) => el('div', { class: 'cs-frame' + (k === 0 ? ' is-top' : '') }, el('b', {}, `dfs(${id})`), el('span', {}, NAME[id]), el('small', {}, fr.par[id] ? `เรียกจาก ${fr.par[id]}` : 'จุดเริ่ม'))) : [el('div', { class: 'cs-frame is-empty' }, 'ว่าง')]));
      oRow.replaceChildren(...chips(fr.order, 'is-ok'));
      code.set(fr.line);
    };
    const st = new Stepper(host, { build, render, interval: 900 });
    selS.addEventListener('change', () => st.rebuild());
  }

  /* ---------------------------------------------------------
     6.5-ก Dijkstra
     --------------------------------------------------------- */
  const DIJ_CODE = py('def dijkstra(graph, s):\n    dist = {v: INF for v in graph}\n    dist[s] = 0; prev = {}\n    pq = [(0, s)]\n    while pq:\n        d, u = heappop(pq)\n        if d > dist[u]: continue      # ค่าเก่า ข้าม\n        for v, w in graph[u]:\n            if d + w < dist[v]:\n                dist[v] = d + w\n                prev[v] = u\n                heappush(pq, (dist[v], v))');
  const pqSort = (pq) => pq.sort((p, q) => p[0] - q[0] || (p[1] < q[1] ? -1 : 1));
  function dijkstraCore(adj, s) {
    const dist = {}, prev = {};
    Object.keys(adj).forEach((k) => { dist[k] = Infinity; });
    dist[s] = 0;
    const pq = [[0, s]];
    while (pq.length) {
      pqSort(pq);
      const [d, u] = pq.shift();
      if (d > dist[u]) continue;
      adj[u].forEach(([v, w]) => { if (d + w < dist[v]) { dist[v] = d + w; prev[v] = u; pq.push([dist[v], v]); } });
    }
    return { dist, prev };
  }
  const pathTo = (prev, s, t) => { const p = [t]; while (p[p.length - 1] !== s) { const x = prev[p[p.length - 1]]; if (x == null) return null; p.push(x); } return p.reverse(); };
  const show = (d) => (d === Infinity ? '∞' : String(d));

  function demoDij() {
    const host = $('#demo-dij'); if (!host) return;
    const selS = $('#dij-s', host), selT = $('#dij-t', host);
    fillSelect(selS, 'A'); fillSelect(selT, 'G');
    const gv = campusView(true, 'แผนที่วิทยาลัย น้ำหนัก = นาทีที่ใช้เดิน');
    const tbl = el('div', { class: 'scroll-x' });
    const pqRow = el('div', { class: 'chstrip' });
    const code = codeView(DIJ_CODE, 'โค้ด Python');
    stageOf(host).append(el('div', { class: 'split' },
      el('div', { class: 'stack-v' }, gv.el, el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'คิวลำดับความสำคัญ (dist, จุด) เรียงจากน้อย')), pqRow)),
      el('div', { class: 'stack-v' }, tbl, code.el)));
    const build = () => {
      const s = selS.value, t = selT.value;
      const dist = {}, prev = {}, done = new Set();
      IDS.forEach((k) => { dist[k] = Infinity; });
      dist[s] = 0;
      const pq = [[0, s]];
      const f = [];
      const snap = (o) => f.push({ dist: { ...dist }, prev: { ...prev }, done: [...done], pq: pqSort(pq.slice()), ...o });
      snap({ line: 4, caption: `dist[${s}] = 0 จุดอื่น = ∞ แล้วใส่ (0, ${s}) ลงคิว` });
      let pops = 0, askedRelax = 0;
      while (pq.length) {
        pqSort(pq);
        const [d, u] = pq.shift();
        if (d > dist[u]) { snap({ cur: null, stale: u, line: 7, caption: `ดึง (${d}, ${u}) ออกมา แต่ dist[${u}] = ${dist[u]} น้อยกว่าแล้ว → เป็นค่าเก่า ข้าม` }); continue; }
        pops++;
        let ask = null;
        if (pops === 2 || pops === 4) {
          const cand = [...new Set(pqSort([[d, u], ...pq]).map((p) => p[1]))].filter((x) => !done.has(x));
          const tie = pq.some((p) => p[0] === d && p[1] !== u);
          if (cand.length >= 2 && !tie) {
            const opts = DSA.shuffle(cand.slice(0, 3));
            ask = { q: `จุดใดจะถูก<b>ยืนยัน</b>เป็นลำดับต่อไป (ดูค่า dist ชั่วคราวในตาราง)`, options: opts, answer: opts.indexOf(u), explain: `${u} มี dist ชั่วคราวน้อยที่สุด = ${d}` };
          }
        }
        done.add(u);
        snap({ cur: u, line: 6, ask, caption: `ดึง (${d}, ${u}) ที่น้อยที่สุดออกจากคิว → <b>ยืนยัน dist[${u}] = ${d}</b> ไม่มีทางอื่นที่สั้นกว่านี้แล้ว` });
        ADJ[u].forEach(([v, w]) => {
          if (done.has(v)) return;
          const nd = d + w, old = dist[v];
          const better = nd < old;
          let ask2 = null;
          if (askedRelax < 2 && old !== Infinity) { askedRelax++; ask2 = { q: `ผ่อนคลาย ${u} → ${v}: ${d} + ${w} = ${nd} เทียบกับ dist[${v}] = ${old} จะอัปเดตหรือไม่`, options: ['อัปเดต', 'ไม่อัปเดต'], answer: better ? 0 : 1, explain: better ? `${nd} < ${old} พบทางที่เร็วกว่า` : `${nd} ≥ ${old} ทางเดิมดีกว่าหรือเท่ากัน` }; }
          if (better) { dist[v] = nd; prev[v] = u; pq.push([nd, v]); }
          snap({ cur: u, chk: v, line: better ? 10 : 9, ask: ask2, upd: better, caption: `ผ่อนคลาย ${u} → ${v} (${w} นาที): ${d} + ${w} = ${nd} ${better ? `&lt; ${show(old)} → <b>อัปเดต dist[${v}] = ${nd}</b> มาจาก ${u}` : `≥ ${show(old)} → ไม่อัปเดต`}` });
        });
      }
      const p = pathTo(prev, s, t);
      snap({ line: 5, end: true, path: p, caption: `ยืนยันครบทุกจุด · เส้นทางสั้นสุด ${s} → ${t} = <b>${p ? p.join(' → ') : '—'}</b> ใช้ <b>${show(dist[t])} นาที</b> · เส้นสีน้ำเงินคือต้นไม้เส้นทางสั้นสุดจาก ${s}` });
      return f;
    };
    const render = (fr) => {
      const node = {}, edge = {}, sub = {};
      IDS.forEach((id) => { sub[id] = show(fr.dist[id]); if (fr.dist[id] !== Infinity) node[id] = 'is-visit'; });
      fr.done.forEach((id) => { node[id] = 'is-ok'; });
      Object.entries(fr.prev).forEach(([v, u]) => { edge[ek(u, v)] = 'is-tree'; });
      if (fr.cur) node[fr.cur] = 'is-cur';
      if (fr.chk) { node[fr.chk] = 'is-cmp'; edge[ek(fr.cur, fr.chk)] = 'is-cur'; }
      if (fr.path) for (let i = 1; i < fr.path.length; i++) edge[ek(fr.path[i - 1], fr.path[i])] = 'is-path';
      gv.set({ node, edge, sub });
      tbl.replaceChildren(el('table', { class: 'tbl-mini dtab' },
        el('thead', {}, el('tr', {}, el('th', {}, 'จุด'), el('th', {}, 'dist'), el('th', {}, 'prev'), el('th', {}, 'สถานะ'))),
        el('tbody', {}, IDS.map((id) => el('tr', { class: id === fr.cur ? 'is-hl' : id === fr.chk ? (fr.upd ? 'is-upd' : 'is-chk') : '' },
          el('td', {}, `${id} ${NAME[id]}`), el('td', { class: 'mono' }, show(fr.dist[id])), el('td', { class: 'mono' }, fr.prev[id] || '—'),
          el('td', {}, fr.done.includes(id) ? '✓ ยืนยัน' : fr.dist[id] === Infinity ? 'ยังไม่พบ' : 'ชั่วคราว'))))));
      pqRow.replaceChildren(...chips(fr.pq.map(([d, u]) => `(${d}, ${u})`), (t, k) => (k === 0 ? 'is-cur' : '')));
      code.set(fr.line);
    };
    const st = new Stepper(host, { build, render, interval: 1000 });
    [selS, selT].forEach((c) => c.addEventListener('change', () => st.rebuild()));
  }

  /* ---------------------------------------------------------
     6.5-ข Prim MST
     --------------------------------------------------------- */
  const PRIM_CODE = py('def prim(graph, s):\n    in_tree = {s}\n    pq = [(w, s, v) for v, w in graph[s]]\n    heapify(pq); total = 0\n    while pq and len(in_tree) < len(graph):\n        w, u, v = heappop(pq)\n        if v in in_tree: continue    # จะเกิดวงวน\n        in_tree.add(v); total += w\n        for x, wx in graph[v]:\n            if x not in in_tree:\n                heappush(pq, (wx, v, x))');
  function demoPrim() {
    const host = $('#demo-prim'); if (!host) return;
    const selS = $('#prim-s', host);
    fillSelect(selS, 'A');
    const gv = campusView(true, 'แผนที่วิทยาลัย น้ำหนัก = ความยาวสาย');
    const pqRow = el('div', { class: 'chstrip' });
    const vars = varPanel([['tree', 'จุดในต้นไม้'], ['edges', 'เส้นที่เลือก'], ['total', 'ความยาวรวม']]);
    const code = codeView(PRIM_CODE, 'โค้ด Python');
    stageOf(host).append(el('div', { class: 'split' },
      el('div', { class: 'stack-v' }, gv.el, el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'เส้นเชื่อมที่รอพิจารณา (น้ำหนัก, จาก, ไป)')), pqRow)),
      el('div', { class: 'stack-v' }, vars.el, code.el)));
    const esort = (pq) => pq.sort((p, q) => p[0] - q[0] || (p[1] + p[2] < q[1] + q[2] ? -1 : 1));
    const build = () => {
      const s = selS.value;
      const inT = new Set([s]), chosen = [];
      let total = 0;
      const pq = ADJ[s].map(([v, w]) => [w, s, v]);
      const f = [];
      const snap = (o) => f.push({ inT: [...inT], chosen: chosen.slice(), total, pq: esort(pq.slice()), ...o });
      snap({ line: 3, caption: `เริ่มที่ ${s}: ใส่เส้นเชื่อมทุกเส้นที่ออกจาก ${s} ลงคิว` });
      let asked = 0;
      while (pq.length && inT.size < IDS.length) {
        esort(pq);
        const [w, u, v] = pq.shift();
        if (inT.has(v)) { snap({ rej: [u, v], line: 7, caption: `ดึง ${u}–${v} (${w}) แต่ ${v} อยู่ในต้นไม้แล้ว → เพิ่มแล้วจะเกิด<b>วงวน</b> ข้าม` }); continue; }
        let ask = null;
        if (asked < 2 && chosen.length >= 1) {
          const valid = esort([[w, u, v], ...pq]).filter((e) => !inT.has(e[2]));
          const tie = valid.length > 1 && valid[1][0] === w;
          if (valid.length >= 2 && !tie) {
            const labels = [...new Set(valid.map((e) => `${e[1]}–${e[2]} (${e[0]})`))].slice(0, 3);
            const opts = DSA.shuffle(labels);
            ask = { q: 'เส้นเชื่อมใดจะถูกเลือกเข้าต้นไม้เป็นเส้นถัดไป', options: opts, answer: opts.indexOf(`${u}–${v} (${w})`), explain: `${u}–${v} เบาที่สุดในบรรดาเส้นที่ต่อจากต้นไม้ไปยังจุดใหม่` };
            asked++;
          }
        }
        inT.add(v); chosen.push([u, v, w]); total += w;
        ADJ[v].forEach(([x, wx]) => { if (!inT.has(x)) pq.push([wx, v, x]); });
        snap({ pick: [u, v], cur: v, line: 8, ask, caption: `เลือก <b>${u}–${v} (${w})</b> เบาที่สุดที่ต่อไปจุดใหม่ → เพิ่ม ${v} (${NAME[v]}) เข้าต้นไม้ รวม = ${total} แล้วใส่เส้นที่ออกจาก ${v} ลงคิว` });
      }
      snap({ line: 5, end: true, caption: `ครบ ${IDS.length} จุด ใช้ ${chosen.length} = n − 1 เส้น ความยาวรวมน้อยที่สุด = <b>${total}</b> (×10 เมตร) · ไม่ว่าเริ่มจากจุดใดจะได้น้ำหนักรวมเท่ากันเสมอ` });
      return f;
    };
    const render = (fr) => {
      const node = {}, edge = {};
      fr.inT.forEach((id) => { node[id] = 'is-ok'; });
      fr.chosen.forEach(([u, v]) => { edge[ek(u, v)] = 'is-tree'; });
      if (fr.pick) edge[ek(fr.pick[0], fr.pick[1])] = 'is-path';
      if (fr.cur) node[fr.cur] = 'is-cur';
      if (fr.rej) edge[ek(fr.rej[0], fr.rej[1])] = 'is-bad';
      CAMPUS_E.forEach(([a, b]) => { if (!edge[ek(a, b)] && !edge[ek(b, a)] && fr.end) edge[ek(a, b)] = 'is-dim'; });
      gv.set({ node, edge });
      pqRow.replaceChildren(...chips(fr.pq.map(([w, u, v]) => `${u}–${v} (${w})`), (t, k) => (k === 0 ? 'is-cur' : '')));
      vars.set({ tree: fr.inT.length + ' / ' + IDS.length, edges: fr.chosen.length, total: fr.total }, fr.pick ? ['total'] : []);
      code.set(fr.line);
    };
    const st = new Stepper(host, { build, render, interval: 1100 });
    selS.addEventListener('change', () => st.rebuild());
  }

  /* ---------------------------------------------------------
     เกม 6.5 นักนำทาง
     --------------------------------------------------------- */
  function gamePath() {
    const host = $('#game-path'); if (!host) return;
    const box = $('[data-game]', host);
    const P = [
      { id: 0, x: 50, y: 160, label: 'S' }, { id: 1, x: 180, y: 55 }, { id: 2, x: 180, y: 160 }, { id: 3, x: 180, y: 265 },
      { id: 4, x: 350, y: 55 }, { id: 5, x: 350, y: 160 }, { id: 6, x: 350, y: 265 }, { id: 7, x: 480, y: 160, label: 'T' },
    ];
    P.forEach((p) => { if (!p.label) p.label = String(p.id); });
    const EP = [[0, 1], [0, 2], [0, 3], [1, 2], [2, 3], [1, 4], [2, 5], [3, 6], [2, 4], [2, 6], [4, 5], [5, 6], [4, 7], [5, 7], [6, 7]];
    const ROUNDS = 5;
    const sc = el('span', { class: 'pill' });
    const costEl = el('span', { class: 'pill hl' });
    const msg = el('div', { class: 'gamemsg' });
    const gBox = el('div', { class: 'game-tree' });
    const btnUndo = el('button', { class: 'btn btn-sm', type: 'button' }, 'ย้อน 1 ก้าว');
    const btnNext = el('button', { class: 'btn btn-sm btn-primary', type: 'button' }, 'เริ่มเกม');
    box.append(el('div', { class: 'gamebar' }, el('div', { class: 'scoreline' }, sc, costEl), el('div', { class: 'scoreline' }, btnUndo, btnNext)), gBox, msg);
    let round = 0, wins = 0, W, path, done, gv, best;
    const adjOf = () => {
      const a = {};
      P.forEach((p) => { a[p.id] = []; });
      EP.forEach(([u, v], k) => { a[u].push([v, W[k]]); a[v].push([u, W[k]]); });
      return a;
    };
    const wOf = (u, v) => { const k = EP.findIndex(([a, b]) => (a === u && b === v) || (a === v && b === u)); return k < 0 ? null : W[k]; };
    const cost = () => path.slice(1).reduce((s, v, i) => s + wOf(path[i], v), 0);
    function newRound() {
      round++;
      W = EP.map(() => DSA.rand(1, 9));
      const adj = adjOf();
      const r = dijkstraCore(adj, 0);
      best = { d: r.dist[7], path: pathTo(r.prev, 0, 7) };
      path = [0]; done = false;
      gv = graphView({ w: 530, h: 320, nodes: P.map((p) => ({ ...p })), edges: EP.map(([a, b], k) => ({ a, b, w: W[k] })), r: 21, cls: 'gv-click', label: 'แผนที่เกมนักนำทาง' });
      gv.el.addEventListener('click', onClick);
      gBox.replaceChildren(gv.el);
      btnNext.textContent = 'ข้ามรอบนี้';
      msg.className = 'gamemsg';
      msg.innerHTML = `รอบ ${round}/${ROUNDS}: คลิกจุดที่ติดกันทีละจุด เริ่มจาก <b>S</b> ไปให้ถึง <b>T</b> ให้ผลรวมน้ำหนัก (นาที) น้อยที่สุด`;
      paint();
    }
    function paint(showBest) {
      const node = {}, edge = {};
      path.forEach((id) => { node[id] = 'is-visit'; });
      node[path[path.length - 1]] = 'is-cur';
      for (let i = 1; i < path.length; i++) edge[ek(path[i - 1], path[i])] = 'is-cur';
      if (showBest) {
        for (let i = 1; i < best.path.length; i++) { const k = ek(best.path[i - 1], best.path[i]); edge[k] = edge[k] === 'is-cur' ? 'is-path' : 'is-tree'; }
        best.path.forEach((id) => { if (!path.includes(id)) node[id] = 'is-ok'; });
      }
      gv.set({ node, edge });
      sc.textContent = `รอบ ${round}/${ROUNDS} · ชนะ Dijkstra ${wins}`;
      costEl.textContent = `เส้นทางของคุณ: ${cost()} นาที`;
    }
    function onClick(e) {
      if (done) return;
      const g = e.target.closest('.gv-n'); if (!g) return;
      const v = +g.dataset.id;
      const last = path[path.length - 1];
      if (v === last && path.length > 1) { path.pop(); paint(); return; }
      if (path.includes(v)) { msg.className = 'gamemsg bad'; msg.textContent = 'ห้ามเดินกลับไปจุดที่ผ่านมาแล้ว (ถ้าต้องการย้อน คลิกจุดสุดท้ายหรือกด "ย้อน 1 ก้าว")'; return; }
      if (wOf(last, v) == null) { msg.className = 'gamemsg bad'; msg.textContent = `จุด ${P[v].label} ไม่ติดกับจุด ${P[last].label} เลือกจุดที่มีเส้นเชื่อมตรง`; return; }
      path.push(v);
      msg.className = 'gamemsg'; msg.textContent = `เดินไป ${P[v].label} แล้ว`;
      if (v === 7) finish(); else paint();
    }
    function finish() {
      done = true;
      const c = cost();
      const ok = c === best.d;
      if (ok) wins++;
      paint(true);
      msg.className = 'gamemsg ' + (ok ? 'ok' : 'bad');
      msg.innerHTML = ok ? `<b>เยี่ยม!</b> ${c} นาที เท่ากับคำตอบของ Dijkstra (${best.path.map((x) => P[x].label).join(' → ')})`
        : `ได้ ${c} นาที แต่ Dijkstra หาได้ <b>${best.d} นาที</b> ทาง ${best.path.map((x) => P[x].label).join(' → ')} (เส้นสีน้ำเงิน) ช้ากว่า ${c - best.d} นาที`;
      endRoundButton();
    }
    function endRoundButton() {
      if (round >= ROUNDS) {
        btnNext.textContent = 'เล่นใหม่';
        DSA.progress.star('u6', 'game-path', wins, ROUNDS);
        msg.innerHTML += `<br><b>จบเกม:</b> หาเส้นทางดีที่สุดได้ ${wins}/${ROUNDS} รอบ ได้ ★ ${wins}`;
        if (wins >= 4) DSA.celebrate(box);
      } else btnNext.textContent = 'รอบถัดไป →';
    }
    btnNext.addEventListener('click', () => {
      if (round >= ROUNDS && done) { round = 0; wins = 0; newRound(); return; }
      if (round && !done) { done = true; path = [0]; paint(true); msg.className = 'gamemsg'; msg.innerHTML = `ข้ามรอบ: คำตอบคือ ${best.path.map((x) => P[x].label).join(' → ')} = ${best.d} นาที`; endRoundButton(); return; }
      newRound();
    });
    btnUndo.addEventListener('click', () => { if (!done && path.length > 1) { path.pop(); paint(); } });
    newRound();
  }

  /* ---------------------------------------------------------
     แบบทดสอบท้ายหน่วยที่ 6
     --------------------------------------------------------- */
  const QUIZ = [
    { q: 'กราฟไม่มีทิศทางมี 6 เส้นเชื่อม ผลรวมดีกรีของทุกจุดเท่ากับเท่าใด', options: ['6', '12', '18', '36'], answer: 1,
      explain: 'แต่ละเส้นเชื่อมนับให้ปลายทั้ง 2 ข้าง ผลรวมดีกรี = 2 × 6 = 12' },
    { q: 'กราฟบริบูรณ์ (ไม่มีทิศทาง) ที่มี 6 จุด มีเส้นเชื่อมกี่เส้น', options: ['6', '12', '15', '30'], answer: 2,
      explain: 'n(n − 1)/2 = 6 × 5 / 2 = 15' },
    { q: 'Adjacency Matrix ของกราฟไม่มีทิศทางมีลักษณะใด', options: ['เป็นเมทริกซ์สมมาตร', 'มีแต่ 1 ทุกช่อง', 'มีแต่เส้นทแยงมุมเป็น 1', 'เป็นเมทริกซ์สามเหลี่ยมบน'], answer: 0,
      explain: 'มีเส้น u–v ก็มีเส้น v–u จึงได้ M[u][v] = M[v][u]' },
    { q: 'กราฟถนนในจังหวัดมี 10,000 จุด แต่ละจุดเชื่อมเฉลี่ย 3 เส้น ควรเก็บแบบใด', options: ['Adjacency Matrix เพราะตรวจเส้นเชื่อมได้ O(1)', 'Adjacency List เพราะกราฟเบาบาง ใช้หน่วยความจำ O(n + e)', 'อาร์เรย์ 1 มิติ', 'สแตก'], answer: 1,
      explain: 'เมทริกซ์ต้องใช้ 10⁸ ช่องแม้มีเส้นเชื่อมแค่ราว 15,000 เส้น' },
    { q: 'BFS ใช้โครงสร้างข้อมูลใดช่วย', options: ['สแตก', 'คิว', 'ฮีป', 'ทรี'], answer: 1,
      explain: 'คิวทำให้เยี่ยมจุดที่ใกล้กว่าก่อน กระจายทีละชั้น' },
    { q: 'กราฟ A–B, A–C, B–D, C–D, D–E (เพื่อนบ้านเรียงตามตัวอักษร) BFS จาก A ได้ลำดับใด', options: ['A B D C E', 'A B C D E', 'A C B D E', 'A B D E C'], answer: 1,
      explain: 'ชั้น 0: A · ชั้น 1: B, C · ชั้น 2: D · ชั้น 3: E' },
    { q: 'กราฟเดียวกัน DFS จาก A ได้ลำดับใด', options: ['A B C D E', 'A B D C E', 'A C D B E', 'A B D E C'], answer: 1,
      explain: 'A → B → D → C (เพื่อนบ้านตัวแรกของ D ที่ยังไม่เยี่ยม) ย้อนกลับมา D → E' },
    { q: 'ต้องการหาเส้นทางที่ "ผ่านสถานีน้อยที่สุด" ในแผนที่รถไฟฟ้า (ไม่สนระยะทาง) ควรใช้อัลกอริทึมใด', options: ['DFS', 'BFS', 'Prim', 'Bubble Sort'], answer: 1,
      explain: 'BFS หาเส้นทางที่มีจำนวนเส้นเชื่อมน้อยที่สุดในกราฟไม่มีน้ำหนัก' },
    { q: 'ในแต่ละรอบ Dijkstra เลือกจุดใดมายืนยัน', options: ['จุดที่มีดีกรีมากที่สุด', 'จุดที่ยังไม่ยืนยันและมี dist ชั่วคราวน้อยที่สุด', 'จุดถัดไปตามตัวอักษร', 'จุดที่อยู่ไกลที่สุด'], answer: 1,
      explain: 'จุดที่ dist น้อยสุดจะไม่มีทางอื่นที่สั้นกว่าอีกแล้ว (เมื่อน้ำหนักไม่ติดลบ)' },
    { q: 'dist[u] = 5, w(u, v) = 3, dist[v] = 10 หลังผ่อนคลาย u → v ค่า dist[v] เป็นเท่าใด', options: ['10', '8', '5', '13'], answer: 1,
      explain: '5 + 3 = 8 < 10 จึงอัปเดตเป็น 8' },
    { q: 'Dijkstra อาจให้คำตอบผิดในกรณีใด', options: ['กราฟมีวงวน', 'มีเส้นเชื่อมน้ำหนักติดลบ', 'กราฟมีทิศทาง', 'น้ำหนักเป็นทศนิยม'], answer: 1,
      explain: 'น้ำหนักติดลบทำให้จุดที่ยืนยันแล้วอาจมีทางที่สั้นกว่าในภายหลัง (ใช้ Bellman-Ford แทน)' },
    { q: 'ต้นไม้แผ่ทั่วที่น้อยที่สุดของกราฟเชื่อมโยง 8 จุด มีเส้นเชื่อมกี่เส้น', options: ['7', '8', '9', '28'], answer: 0,
      explain: 'ต้นไม้แผ่ทั่วเป็นทรีที่เชื่อมทุกจุด จึงมี n − 1 = 7 เส้น' },
  ];

  demoRep();
  demoBFS();
  demoDFS();
  demoDij();
  demoPrim();
  gamePath();
  DSA.quiz('#quiz-u6', QUIZ);
  DSA.initLessonNav(root.querySelector('.lessonnav-in'));
})();
