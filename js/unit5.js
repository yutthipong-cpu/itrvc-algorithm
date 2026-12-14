/* =========================================================
   หน่วยที่ 5 ทรี — เนื้อหา แอนิเมชัน เกม และแบบทดสอบ
   ========================================================= */
'use strict';

(() => {
  const { el, Stepper, codeView, varPanel, py, graphView } = DSA;

  const HTML = `
  <section class="wrap unit-hero">
    <p class="crumbs"><a href="#home">ภาพรวมรายวิชา</a> / หน่วยที่ 5</p>
    <p class="eyebrow">หน่วยที่ 5 · สัปดาห์ที่ 5</p>
    <h1>ทรี</h1>
    <p class="lead">โครงสร้างเชิงเส้นเก็บข้อมูลเป็นแถว แต่ข้อมูลจริงหลายอย่างเป็น<b>ลำดับชั้น</b> เช่น โฟลเดอร์ในคอมพิวเตอร์ ผังองค์กร หรือแผนผังครอบครัว <b>ทรี (Tree)</b> คือโครงสร้างไม่เชิงเส้นที่เก็บความสัมพันธ์แบบหนึ่งต่อหลาย และถ้าจัดให้ดี (ไบนารีเสิร์ชทรี) จะค้นหาได้เร็วเหมือน Binary Search แต่ยังแทรกและลบได้ง่าย</p>
    <div class="unit-meta">
      <span>5 ชั่วโมง</span><span>ทฤษฎี 1 · ปฏิบัติ 4</span><span>5 หัวข้อ · 5 แอนิเมชัน · 2 เกม</span><span>ใบงาน 4 · แบบทดสอบ 12 ข้อ</span>
    </div>
    <div class="grid-2" style="margin-top: 12px;">
      <div class="panel">
        <h3>สมรรถนะประจำหน่วย</h3>
        <p class="muted">อธิบายโครงสร้างทรี ท่องทรีทั้ง 4 แบบ และสร้างไบนารีเสิร์ชทรี ทรีนิพจน์ และฮีปด้วยโปรแกรมได้ (สอดคล้องกับสมรรถนะรายวิชาข้อ 1 และ 2)</p>
      </div>
      <div class="panel">
        <h3>จุดประสงค์เชิงพฤติกรรม</h3>
        <ol class="numlist small">
          <li><span>บอกศัพท์ของทรี เช่น root, leaf, level, height, degree ได้</span></li>
          <li><span>แทนไบนารีทรีด้วยโหนดเชื่อมโยงและด้วยอาร์เรย์ได้</span></li>
          <li><span>ท่องทรีแบบ Preorder, Inorder, Postorder และ Level-order ได้</span></li>
          <li><span>เพิ่ม ค้นหา และลบข้อมูลในไบนารีเสิร์ชทรีได้</span></li>
          <li><span>สร้างทรีนิพจน์และอธิบายการทำงานของฮีปได้</span></li>
        </ol>
      </div>
    </div>
  </section>

  <nav class="lessonnav" aria-label="หัวข้อในหน่วยที่ 5">
    <div class="wrap lessonnav-in">
      <a href="#u5-1"><b>5.1</b>ศัพท์พื้นฐาน</a>
      <a href="#u5-2"><b>5.2</b>ไบนารีทรี</a>
      <a href="#u5-3"><b>5.3</b>การท่องทรี</a>
      <a href="#u5-4"><b>5.4</b>BST</a>
      <a href="#u5-5"><b>5.5</b>ทรีนิพจน์และฮีป</a>
      <a href="#u5-lab"><b>✎</b>ใบงาน</a>
      <a href="#u5-quiz"><b>?</b>แบบทดสอบ</a>
    </div>
  </nav>

  <div class="wrap">

    <section class="lesson" id="u5-1">
      <div class="lesson-h"><span class="lesson-no">5.1</span><h2>ศัพท์พื้นฐานของทรี<span class="en">Tree Terminology</span></h2></div>
      <div class="prose">
        <p>ทรีประกอบด้วย<b>โหนด (node)</b> ที่เชื่อมกันด้วย<b>กิ่ง (edge)</b> โดยมีโหนดบนสุดเพียงโหนดเดียวเรียกว่า<b>ราก (root)</b> ทุกโหนดยกเว้นรากมีพ่อได้เพียง 1 โหนด และไม่มีวงวน (cycle) ทรีที่มี n โหนดจึงมีกิ่งเท่ากับ n − 1 เสมอ</p>
      </div>
      <dl class="cols">
        <div class="term"><dt>ราก / ใบ <small>root / leaf</small></dt><dd>รากคือโหนดบนสุดที่ไม่มีพ่อ · ใบคือโหนดที่ไม่มีลูก</dd></div>
        <div class="term"><dt>พ่อ ลูก พี่น้อง <small>parent / child / sibling</small></dt><dd>โหนดที่อยู่เหนือขึ้นไป 1 ชั้นคือพ่อ · โหนดที่มีพ่อเดียวกันคือพี่น้อง</dd></div>
        <div class="term"><dt>บรรพบุรุษ / ลูกหลาน <small>ancestor / descendant</small></dt><dd>ทุกโหนดบนเส้นทางจากโหนดนั้นขึ้นไปถึงราก / ทุกโหนดในทรีย่อย (subtree) ใต้โหนดนั้น</dd></div>
        <div class="term"><dt>ระดับ / ความลึก <small>level / depth</small></dt><dd>จำนวนกิ่งจากรากถึงโหนดนั้น (ในบทเรียนนี้รากอยู่ระดับ 0 บางตำราเริ่มที่ 1)</dd></div>
        <div class="term"><dt>ความสูง <small>height</small></dt><dd>จำนวนกิ่งบนเส้นทางที่ยาวที่สุดจากโหนดนั้นลงไปถึงใบ · ความสูงของทรี = ความสูงของราก</dd></div>
        <div class="term"><dt>ดีกรี <small>degree</small></dt><dd>จำนวนลูกของโหนด · ดีกรีของทรีคือดีกรีที่มากที่สุดของทุกโหนด</dd></div>
      </dl>
      <figure class="bench" id="demo-terms">
        <figcaption class="bench-h"><span class="eyebrow">กิจกรรม 5.1</span><b>คลิกโหนดเพื่อดูคุณสมบัติ แล้วลองทำภารกิจ 6 ข้อ</b></figcaption>
        <div class="stage">
          <div class="split">
            <div data-tree></div>
            <div class="stack-v">
              <div class="tinfo" data-info></div>
              <div class="mission" data-mission></div>
            </div>
          </div>
        </div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 5.1</h4><ul>
        <li>ทรีมีรากเดียว ไม่มีวงวน n โหนดมี n − 1 กิ่ง</li>
        <li>level นับจากราก (บนลงล่าง) · height นับจากใบ (ล่างขึ้นบน)</li>
        <li>degree ของโหนด = จำนวนลูก</li>
      </ul></div>
    </section>

    <section class="lesson" id="u5-2">
      <div class="lesson-h"><span class="lesson-no">5.2</span><h2>ไบนารีทรีและการแทนในหน่วยความจำ<span class="en">Binary Trees &amp; Representation</span></h2></div>
      <div class="prose">
        <p><b>ไบนารีทรี (Binary Tree)</b> คือทรีที่แต่ละโหนดมีลูกได้ไม่เกิน 2 ตัว เรียกว่า<b>ลูกซ้าย</b>และ<b>ลูกขวา</b> ไบนารีทรีที่ทุกระดับเต็มยกเว้นระดับสุดท้ายซึ่งเติมจากซ้ายไปขวา เรียกว่า<b>ไบนารีทรีแบบสมบูรณ์ (Complete Binary Tree)</b> ไบนารีทรีที่มีความสูง h มีโหนดได้มากที่สุด 2<sup>h+1</sup> − 1 โหนด</p>
        <p>แทนในหน่วยความจำได้ 2 แบบ คือ<b>โหนดเชื่อมโยง</b> (แต่ละโหนดมี data, left, right เหมือนลิงค์ลิสต์) และ<b>อาร์เรย์</b> ซึ่งเหมาะกับทรีแบบสมบูรณ์ เพราะคำนวณตำแหน่งของลูกและพ่อได้ทันทีโดยไม่ต้องเก็บตัวชี้</p>
      </div>
      <div class="cols">
        <div class="codeblock"><pre>class TreeNode:
    def __init__(self, data):
        self.data = data
        self.left = None     # ลูกซ้าย
        self.right = None    # ลูกขวา</pre></div>
        <div class="callout" style="margin: 0;"><span class="callout-k">สูตร</span><p class="mono">โหนดที่ดัชนี i (เริ่มที่ 0)<br>ลูกซ้าย = 2i + 1<br>ลูกขวา = 2i + 2<br>พ่อ = (i − 1) // 2</p></div>
      </div>
      <figure class="bench" id="demo-arrtree">
        <figcaption class="bench-h"><span class="eyebrow">กิจกรรม 5.2</span><b>คลิกโหนดหรือช่องอาร์เรย์ แล้วดูว่าลูกและพ่ออยู่ดัชนีใด</b></figcaption>
        <div class="stage"><div class="stack-v" data-body></div></div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 5.2</h4><ul>
        <li>ไบนารีทรี: ลูกไม่เกิน 2 ตัว (ซ้าย/ขวา)</li>
        <li>แทนด้วยอาร์เรย์: ลูกซ้าย 2i + 1 · ลูกขวา 2i + 2 · พ่อ (i − 1) // 2</li>
        <li>ทรีที่ไม่สมบูรณ์เก็บในอาร์เรย์จะมีช่องว่างเปล่าจำนวนมาก จึงนิยมใช้โหนดเชื่อมโยง</li>
      </ul></div>
    </section>

    <section class="lesson" id="u5-3">
      <div class="lesson-h"><span class="lesson-no">5.3</span><h2>การท่องทรี<span class="en">Tree Traversal</span></h2></div>
      <div class="prose">
        <p>การท่องทรีคือการเยี่ยมทุกโหนดครบโหนดละ 1 ครั้ง ไบนารีทรีท่องแบบแนวลึกได้ 3 แบบ ตาม<b>ตำแหน่งที่พิมพ์ค่าของโหนด (V)</b> เทียบกับการไปลูกซ้าย (L) และลูกขวา (R) และท่องแบบแนวกว้างอีก 1 แบบ</p>
      </div>
      <div class="tbl-wrap" style="margin-block: 14px;">
        <table class="t">
          <thead><tr><th>แบบ</th><th>ลำดับ</th><th>จำง่าย ๆ</th><th>การใช้งาน</th></tr></thead>
          <tbody>
            <tr><td>Preorder</td><td class="mono">V L R</td><td>พิมพ์ก่อน แล้วค่อยลงไป</td><td>คัดลอกทรี · นิพจน์ Prefix</td></tr>
            <tr><td>Inorder</td><td class="mono">L V R</td><td>พิมพ์ตอนอยู่ระหว่างซ้ายกับขวา</td><td>BST ได้ข้อมูลเรียงจากน้อยไปมาก · นิพจน์ Infix</td></tr>
            <tr><td>Postorder</td><td class="mono">L R V</td><td>ลูกเสร็จหมดแล้วค่อยพิมพ์</td><td>ลบทรี · คำนวณขนาดโฟลเดอร์ · นิพจน์ Postfix</td></tr>
            <tr><td>Level-order</td><td class="mono">ทีละระดับ</td><td>บนลงล่าง ซ้ายไปขวา (ใช้คิว)</td><td>หาเส้นทางสั้นสุด · พิมพ์ผังองค์กรตามชั้น</td></tr>
          </tbody>
        </table>
      </div>
      <figure class="bench" id="demo-trav">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 5.3</span><b>ท่องทรีทีละโหนด พร้อม Call Stack / คิว</b></figcaption>
        <div class="bench-tools">
          <label for="tv-kind">วิธีท่อง</label>
          <select id="tv-kind" style="width: 10em;"><option value="pre" selected>Preorder</option><option value="in">Inorder</option><option value="post">Postorder</option><option value="level">Level-order</option></select>
          <button class="btn btn-sm" type="button" id="tv-rand">สุ่มทรีใหม่</button>
          <button class="btn btn-sm" type="button" id="tv-sample">ทรีตัวอย่าง</button>
        </div>
        <div class="legend"><span><i class="lg-cur"></i>โหนดปัจจุบัน</span><span><i class="lg-acc"></i>อยู่ใน Call Stack / คิว</span><span><i class="lg-ok"></i>พิมพ์แล้ว (ตัวเลข = ลำดับ)</span></div>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <figure class="bench" id="game-trav">
        <figcaption class="bench-h"><span class="eyebrow">เกม 5.3</span><b>คลิกโหนดตามลำดับการท่อง ให้ถูกโดยผิดน้อยที่สุด</b></figcaption>
        <div class="stage"><div class="gamebox" data-game></div></div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 5.3</h4><ul>
        <li>Preorder V L R · Inorder L V R · Postorder L R V · Level-order ใช้คิว</li>
        <li>ทุกแบบเยี่ยมทุกโหนดครั้งเดียว จึงเป็น O(n)</li>
      </ul></div>
    </section>

    <section class="lesson" id="u5-4">
      <div class="lesson-h"><span class="lesson-no">5.4</span><h2>ไบนารีเสิร์ชทรี<span class="en">Binary Search Tree (BST)</span></h2></div>
      <div class="prose">
        <p><b>ไบนารีเสิร์ชทรี</b>คือไบนารีทรีที่ทุกโหนดมีกฎ: <b>ค่าทุกตัวในทรีย่อยซ้ายน้อยกว่า</b>ค่าของโหนด และ<b>ค่าทุกตัวในทรีย่อยขวามากกว่า</b> การค้นหาจึงตัดทิ้งได้ครึ่งหนึ่งทุกครั้งที่เปรียบเทียบ (ถ้าทรีสมดุล) และท่องแบบ Inorder จะได้ข้อมูลเรียงจากน้อยไปมากเสมอ</p>
        <ul>
          <li><b>ค้นหา/เพิ่ม:</b> เริ่มที่ราก น้อยกว่าไปซ้าย มากกว่าไปขวา จนเจอหรือเจอช่องว่าง</li>
          <li><b>ลบ:</b> มี 3 กรณี — โหนดใบ (ตัดทิ้ง) · มีลูก 1 ตัว (ให้ลูกขึ้นมาแทน) · มีลูก 2 ตัว (แทนด้วย<b>ตัวถัดไปแบบ Inorder (successor)</b> คือค่าน้อยสุดในทรีย่อยขวา)</li>
        </ul>
      </div>
      <figure class="bench" id="demo-bst">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 5.4</span><b>เพิ่ม ค้นหา และลบใน BST</b></figcaption>
        <div class="bench-tools">
          <label for="bst-op">คำสั่ง</label>
          <select id="bst-op" style="width: 9em;"><option value="insert" selected>เพิ่ม (insert)</option><option value="search">ค้นหา (search)</option><option value="delete">ลบ (delete)</option></select>
          <label for="bst-x">x =</label>
          <input type="number" id="bst-x" value="45" min="1" max="99">
          <button class="btn btn-sm btn-primary" type="button" id="bst-run">สั่งงาน</button>
          <button class="btn btn-sm" type="button" id="bst-sample">ทรีตัวอย่าง</button>
          <button class="btn btn-sm" type="button" id="bst-sorted">ใส่ข้อมูลที่เรียงแล้ว</button>
          <button class="btn btn-sm" type="button" id="bst-clear">ล้างทรี</button>
        </div>
        <p class="small muted" style="padding: 8px 20px 0;">เล่นจนจบแล้วทรีจะเปลี่ยนตามคำสั่ง (สูงสุด 15 โหนด) ลองลบ 30 (มีลูก 2 ตัว) แล้วดูว่า successor คือใคร</p>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <div class="tbl-wrap" style="margin-top: 18px;">
        <table class="t">
          <thead><tr><th>การดำเนินการ</th><th>ทรีสมดุล (สูง ≈ log₂ n)</th><th>ทรีเบ้ (ใส่ข้อมูลที่เรียงแล้ว)</th></tr></thead>
          <tbody>
            <tr><td>ค้นหา / เพิ่ม / ลบ</td><td><span class="o-badge cplx-2">O(log n)</span></td><td><span class="o-badge cplx-3">O(n)</span> เหมือนลิงค์ลิสต์</td></tr>
            <tr><td>ท่อง Inorder (ได้ข้อมูลเรียง)</td><td colspan="2"><span class="o-badge cplx-3">O(n)</span></td></tr>
          </tbody>
        </table>
      </div>
      <p class="small muted" style="max-width: 72ch; margin-top: 10px;">ทรีที่ปรับสมดุลตัวเองได้ เช่น AVL Tree และ Red-Black Tree รับประกันความสูง O(log n) ทุกกรณี (เกินขอบเขตรายวิชา แต่เป็นสิ่งที่ภาษาโปรแกรมใช้จริง)</p>
      <div class="recap"><h4>สรุปหัวข้อ 5.4</h4><ul>
        <li>BST: ซ้าย &lt; โหนด &lt; ขวา · Inorder ได้ข้อมูลเรียง</li>
        <li>ความเร็วขึ้นกับความสูงของทรี: สมดุล O(log n) · เบ้ O(n)</li>
        <li>ลบโหนดที่มีลูก 2 ตัว: แทนด้วย successor (ค่าน้อยสุดในทรีย่อยขวา)</li>
      </ul></div>
    </section>

    <section class="lesson" id="u5-5">
      <div class="lesson-h"><span class="lesson-no">5.5</span><h2>ทรีนิพจน์ และฮีป<span class="en">Expression Tree &amp; Heap</span></h2></div>
      <div class="prose">
        <p><b>ทรีนิพจน์ (Expression Tree)</b> เก็บนิพจน์คณิตศาสตร์ไว้ในไบนารีทรี ใบคือตัวถูกดำเนินการ โหนดภายในคือตัวดำเนินการ ท่อง Preorder ได้ Prefix ท่อง Inorder ได้ Infix และท่อง Postorder ได้ Postfix คอมไพเลอร์ใช้ทรีแบบนี้ (Syntax Tree) ทำความเข้าใจโค้ดของเรา</p>
      </div>
      <figure class="bench" id="demo-expr">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 5.5-ก</span><b>สร้างทรีนิพจน์จาก Postfix ด้วยสแตก แล้วคำนวณด้วย Postorder</b></figcaption>
        <div class="bench-tools">
          <label for="ex-in">Infix</label>
          <input type="text" id="ex-in" value="(8 - 2) * (3 + 1) / 4" style="width: 15em;">
          <button class="btn btn-sm" type="button" data-ex="3 + 4 * 2">ตัวอย่าง 1</button>
          <button class="btn btn-sm" type="button" data-ex="(5 + 3) * (6 - 4) ^ 2">ตัวอย่าง 2</button>
        </div>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <div class="prose" style="margin-top: 26px;">
        <p><b>ฮีป (Heap)</b> คือไบนารีทรีแบบสมบูรณ์ที่พ่อทุกโหนด<b>น้อยกว่าหรือเท่ากับ</b>ลูก (Min-heap) หรือ<b>มากกว่าหรือเท่ากับ</b>ลูก (Max-heap) ค่าที่น้อยที่สุดจึงอยู่ที่รากเสมอ เก็บด้วยอาร์เรย์ตามสูตรในหัวข้อ 5.2 และเป็นวิธีสร้างคิวลำดับความสำคัญที่ดีที่สุด (<code>heapq</code> ของ Python คือ Min-heap)</p>
        <ul>
          <li><b>เพิ่ม:</b> ใส่ท้ายอาร์เรย์ แล้ว<b>ดันขึ้น (sift up)</b> สลับกับพ่อตราบที่น้อยกว่าพ่อ</li>
          <li><b>นำค่าน้อยสุดออก:</b> นำราก เอาตัวสุดท้ายขึ้นมาแทน แล้ว<b>ดันลง (sift down)</b> สลับกับลูกที่น้อยกว่าตราบที่มากกว่าลูก</li>
        </ul>
      </div>
      <figure class="bench" id="demo-heap">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 5.5-ข</span><b>Min-heap: sift up และ sift down ทั้งในทรีและในอาร์เรย์</b></figcaption>
        <div class="bench-tools">
          <label for="hp-cmd">คำสั่ง</label>
          <input type="text" id="hp-cmd" value="push 40, push 25, push 60, push 10, push 30, push 5, pop, pop" style="width: min(100%, 30em);">
          <button class="btn btn-sm btn-primary" type="button" id="hp-run">สั่งงาน</button>
        </div>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 5.5</h4><ul>
        <li>ทรีนิพจน์: ใบ = ตัวเลข · โหนดภายใน = ตัวดำเนินการ · คำนวณด้วย Postorder</li>
        <li>Min-heap: พ่อ ≤ ลูก ค่าน้อยสุดอยู่ที่ราก · push/pop เป็น O(log n) เพราะทรีสูง log₂ n</li>
      </ul></div>
    </section>

    <section class="lesson" id="u5-lab">
      <div class="lesson-h"><span class="lesson-no">LAB</span><h2>ใบงานปฏิบัติ หน่วยที่ 5<span class="en">ภาษา Python · ปฏิบัติ 4 ชั่วโมง</span></h2></div>
      <div class="prose" style="margin-bottom: 18px;">
        <p>ทำใบงานเป็นกลุ่ม 2–3 คน ใบละประมาณ 1 ชั่วโมง วาดทรีด้วยมือประกอบคำตอบทุกข้อ ส่งไฟล์ <code>.py</code> พร้อมภาพหน้าจอผลลัพธ์</p>
      </div>
      <div class="labs">
        <details class="lab" open>
          <summary><span class="lab-no">5.1</span><span class="lab-t">สร้างไบนารีทรีและท่องทรี 4 แบบ<small>เขียน preorder, inorder, postorder แบบเรียกซ้ำ และ level-order ด้วยคิว</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม เทียบผลกับแอนิเมชัน 5.3 (ทรีตัวอย่าง)</li><li>เขียนฟังก์ชัน <code>count_leaves(node)</code> และ <code>height(node)</code></li><li>คำถาม: ถ้าทรีมี n โหนด การท่องแต่ละแบบเรียกฟังก์ชันกี่ครั้ง (รวมการเรียกที่ node เป็น None)</li></ol>
            <div class="codeblock"><pre>from collections import deque

class TreeNode:
    def __init__(self, data, left=None, right=None):
        self.data, self.left, self.right = data, left, right

#         A
#       /   \\
#      B     C
#     / \\     \\
#    D   E     F
#       / \\   /
#      G   H I
root = TreeNode("A",
        TreeNode("B", TreeNode("D"), TreeNode("E", TreeNode("G"), TreeNode("H"))),
        TreeNode("C", None, TreeNode("F", TreeNode("I"))))

def preorder(n, out):
    if n is None: return
    out.append(n.data)          # V
    preorder(n.left, out)       # L
    preorder(n.right, out)      # R

def inorder(n, out):
    if n is None: return
    inorder(n.left, out)
    out.append(n.data)
    inorder(n.right, out)

def postorder(n, out):
    if n is None: return
    postorder(n.left, out)
    postorder(n.right, out)
    out.append(n.data)

def level_order(root):
    out, q = [], deque([root])
    while q:
        n = q.popleft()
        out.append(n.data)
        if n.left:  q.append(n.left)
        if n.right: q.append(n.right)
    return out

for name, fn in [("pre", preorder), ("in", inorder), ("post", postorder)]:
    out = []; fn(root, out); print(name, " ".join(out))
print("level", " ".join(level_order(root)))
# pre A B D E G H C F I · in D B G E H A C I F
# post D G H E B I F C A · level A B C D E F G H I</pre></div>
          </div>
        </details>
        <details class="lab">
          <summary><span class="lab-no">5.2</span><span class="lab-t">ไบนารีเสิร์ชทรี<small>insert, search, delete (3 กรณี), inorder และความสูง</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม เทียบผลกับแอนิเมชัน 5.4</li><li>เพิ่มเมธอด <code>min()</code>, <code>max()</code> และ <code>count_range(a, b)</code> นับค่าที่อยู่ระหว่าง a ถึง b</li><li>ทดลองใส่ข้อมูล 1–1000 แบบเรียงลำดับ กับแบบสุ่ม แล้วเปรียบเทียบความสูง อธิบายด้วย Big-O</li></ol>
            <div class="codeblock"><pre>import random

class Node:
    def __init__(self, data):
        self.data, self.left, self.right = data, None, None

class BST:
    def __init__(self):
        self.root = None

    def insert(self, x):
        def _ins(n, x):
            if n is None: return Node(x)
            if x &lt; n.data:   n.left = _ins(n.left, x)
            elif x &gt; n.data: n.right = _ins(n.right, x)
            return n                      # ค่าซ้ำไม่เพิ่ม
        self.root = _ins(self.root, x)

    def search(self, x):
        n, steps = self.root, 0
        while n is not None:
            steps += 1
            if x == n.data: return True, steps
            n = n.left if x &lt; n.data else n.right
        return False, steps

    def delete(self, x):
        def _del(n, x):
            if n is None: return None
            if x &lt; n.data:   n.left = _del(n.left, x)
            elif x &gt; n.data: n.right = _del(n.right, x)
            else:
                if n.left is None:  return n.right     # ใบ หรือมีลูกขวาตัวเดียว
                if n.right is None: return n.left      # มีลูกซ้ายตัวเดียว
                s = n.right                            # ลูก 2 ตัว: หา successor
                while s.left: s = s.left
                n.data = s.data
                n.right = _del(n.right, s.data)
            return n
        self.root = _del(self.root, x)

    def inorder(self):
        out = []
        def _in(n):
            if n: _in(n.left); out.append(n.data); _in(n.right)
        _in(self.root)
        return out

    def height(self):
        def _h(n):
            return -1 if n is None else 1 + max(_h(n.left), _h(n.right))
        return _h(self.root)


t = BST()
for v in [50, 30, 70, 20, 40, 60, 80, 35, 65]:
    t.insert(v)
print(t.inorder(), "height =", t.height())   # เรียงแล้ว, height = 3
print(t.search(65), t.search(45))            # (True, 4) (False, 3)
t.delete(30)                                 # ลูก 2 ตัว → successor = 35
print(t.inorder())                           # [20, 35, 40, 50, 60, 65, 70, 80]

skew, rand = BST(), BST()
data = list(range(1, 501))
for v in data: skew.insert(v)
random.seed(1); random.shuffle(data)
for v in data: rand.insert(v)
print("เรียง:", skew.height(), " สุ่ม:", rand.height())</pre></div>
            <p class="small muted">หมายเหตุ: ทรีเบ้ 500 โหนดทำให้ฟังก์ชันเรียกซ้ำลึก 500 ชั้น ซึ่งยังไม่เกินขีดจำกัดของ Python (1000) ถ้าทดลอง 1000 ค่าขึ้นไปให้เพิ่ม <code>sys.setrecursionlimit(5000)</code></p>
          </div>
        </details>
        <details class="lab">
          <summary><span class="lab-no">5.3</span><span class="lab-t">ทรีนิพจน์<small>สร้างทรีจาก Postfix ด้วยสแตก คำนวณ และพิมพ์ทั้ง 3 รูปแบบ</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม เทียบกับแอนิเมชัน 5.5-ก</li><li>แก้ฟังก์ชัน <code>to_infix</code> ให้ใส่วงเล็บเฉพาะเมื่อจำเป็น</li><li>คำถาม: ทำไมการคำนวณทรีนิพจน์จึงต้องใช้ Postorder</li></ol>
            <div class="codeblock"><pre>class Node:
    def __init__(self, data, left=None, right=None):
        self.data, self.left, self.right = data, left, right

OPS = {"+": lambda a, b: a + b, "-": lambda a, b: a - b,
       "*": lambda a, b: a * b, "/": lambda a, b: a / b, "^": lambda a, b: a ** b}

def build(postfix):
    stack = []
    for t in postfix.split():
        if t in OPS:
            right = stack.pop()           # pop ได้ตัวขวาก่อน
            left = stack.pop()
            stack.append(Node(t, left, right))
        else:
            stack.append(Node(t))
    return stack.pop()

def evaluate(n):                          # Postorder: ลูกก่อน แล้วค่อยพ่อ
    if n.left is None:
        return float(n.data)
    return OPS[n.data](evaluate(n.left), evaluate(n.right))

def to_prefix(n):
    return n.data if n.left is None else f"{n.data} {to_prefix(n.left)} {to_prefix(n.right)}"

def to_infix(n):
    return n.data if n.left is None else f"({to_infix(n.left)} {n.data} {to_infix(n.right)})"

root = build("8 2 - 3 1 + * 4 /")
print(to_prefix(root))     # / * - 8 2 + 3 1 4
print(to_infix(root))      # (((8 - 2) * (3 + 1)) / 4)
print(evaluate(root))      # 6.0</pre></div>
          </div>
        </details>
        <details class="lab">
          <summary><span class="lab-no">5.4</span><span class="lab-t">Min-heap ด้วยอาร์เรย์<small>เขียน push / pop เอง แล้วเทียบกับ heapq</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม ตรวจว่าอาร์เรย์ตรงกับแอนิเมชัน 5.5-ข</li><li>ใช้ MinHeap เรียงข้อมูล (Heap Sort): push ทุกค่า แล้ว pop ทีละค่า</li><li>คำถาม: ทำไม push และ pop จึงเป็น O(log n)</li></ol>
            <div class="codeblock"><pre>import heapq

class MinHeap:
    def __init__(self):
        self.a = []

    def push(self, x):
        a = self.a
        a.append(x)
        i = len(a) - 1
        while i &gt; 0 and a[(i - 1) // 2] &gt; a[i]:          # sift up
            p = (i - 1) // 2
            a[i], a[p] = a[p], a[i]
            i = p

    def pop(self):
        a = self.a
        top = a[0]
        a[0] = a[-1]
        a.pop()
        i = 0
        while True:                                         # sift down
            l, r, m = 2 * i + 1, 2 * i + 2, i
            if l &lt; len(a) and a[l] &lt; a[m]: m = l
            if r &lt; len(a) and a[r] &lt; a[m]: m = r
            if m == i: break
            a[i], a[m] = a[m], a[i]
            i = m
        return top


h, ref = MinHeap(), []
for v in [40, 25, 60, 10, 30, 5]:
    h.push(v); heapq.heappush(ref, v)
print(h.a, ref)                       # [5, 25, 10, 40, 30, 60] เหมือนกัน
print(h.pop(), h.pop(), h.a)          # 5 10 [25, 30, 60, 40]</pre></div>
          </div>
        </details>
      </div>
      <h3 style="margin: 26px 0 12px;">เกณฑ์การประเมินใบงาน</h3>
      <div class="tbl-wrap">
        <table class="t">
          <thead><tr><th>ประเด็น</th><th class="num">คะแนน</th><th>สิ่งที่ดู</th></tr></thead>
          <tbody>
            <tr><td>ความถูกต้องของโปรแกรม</td><td class="num">40</td><td>รันได้ ผลตรงตามคอมเมนต์ ฟังก์ชันที่เขียนเพิ่มทำงานถูกต้อง</td></tr>
            <tr><td>การวาดทรีด้วยมือ</td><td class="num">20</td><td>วาดทรีก่อน/หลังการเพิ่ม ลบ และลำดับการท่องได้ถูกต้อง</td></tr>
            <tr><td>การบันทึกและวิเคราะห์ผล</td><td class="num">20</td><td>เปรียบเทียบความสูงของทรีเรียง/สุ่ม อธิบายด้วย Big-O</td></tr>
            <tr><td>กิจนิสัย</td><td class="num">20</td><td>ความรับผิดชอบ ส่งตรงเวลา การทำงานเป็นทีม การสื่อสาร</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson" id="u5-quiz">
      <div class="lesson-h"><span class="lesson-no">QUIZ</span><h2>แบบทดสอบท้ายหน่วยที่ 5<span class="en">12 ข้อ · ตอบแล้วเห็นเฉลยทันที · เกณฑ์ผ่าน 70%</span></h2></div>
      <div id="quiz-u5"></div>
      <div class="next-unit">
        <div><p class="eyebrow">หน่วยถัดไป</p><h3>หน่วยที่ 6 กราฟ</h3><p class="small muted">สัปดาห์ที่ 6 · โครงสร้างแบบเครือข่าย BFS DFS และเส้นทางสั้นที่สุด</p></div>
        <a class="btn btn-primary" href="#unit-6">เริ่มเรียนหน่วยที่ 6</a>
      </div>
    </section>
  </div>
  <footer class="wrap foot">
    <a href="#unit-4">← หน่วยที่ 4</a>
    <span>หน่วยที่ 5 · 31900-0005 โครงสร้างข้อมูลและอัลกอริทึม</span>
    <a href="#home">กลับหน้าภาพรวมรายวิชา</a>
  </footer>`;

  const root = DSA.mount('unit-5', HTML);
  if (!root) return;
  const $ = (s, r = root) => r.querySelector(s);
  const stageOf = (host) => host.querySelector('[data-stage]');
  const fmt = (v) => (typeof v === 'number' && !Number.isInteger(v) ? +v.toFixed(3) : v);

  /* ---------- เครื่องมือทรีที่ใช้ร่วมกัน ---------- */
  /* T = { root, n: { id: { v, l, r } } } */
  const clone = (T) => ({ root: T.root, n: Object.fromEntries(Object.entries(T.n).map(([k, x]) => [k, { ...x }])) });
  function layoutBin(T, W, { top = 34, gap = 62 } = {}) {
    const P = {};
    let k = 0, maxD = 0;
    const walk = (id, d) => {
      if (id == null) return;
      walk(T.n[id].l, d + 1);
      P[id] = { k: k++, d };
      maxD = Math.max(maxD, d);
      walk(T.n[id].r, d + 1);
    };
    walk(T.root, 0);
    const cnt = Math.max(1, k);
    const pad = 30;
    for (const id in P) P[id] = { x: cnt === 1 ? W / 2 : pad + (P[id].k + 0.5) * ((W - 2 * pad) / cnt), y: top + P[id].d * gap };
    return { P, h: top + maxD * gap + 46, count: k };
  }
  function toGraph(T, P, labelOf = (x) => x.v) {
    const nodes = [], edges = [];
    for (const id in P) {
      const x = T.n[id];
      nodes.push({ id, x: P[id].x, y: P[id].y, label: labelOf(x, id) });
      if (x.l != null) edges.push({ a: id, b: x.l });
      if (x.r != null) edges.push({ a: id, b: x.r });
    }
    return { nodes, edges };
  }
  const heightOf = (T, id = T.root) => (id == null ? -1 : 1 + Math.max(heightOf(T, T.n[id].l), heightOf(T, T.n[id].r)));

  /* ---------------------------------------------------------
     5.1 ศัพท์พื้นฐาน + ภารกิจ
     --------------------------------------------------------- */
  function demoTerms() {
    const host = $('#demo-terms'); if (!host) return;
    const KIDS = { A: ['B', 'C', 'D'], B: ['E', 'F'], C: ['G'], D: ['H', 'I', 'J'], E: ['K'], H: ['L'], F: [], G: [], I: [], J: [], K: [], L: [] };
    const parent = {};
    for (const [p, ks] of Object.entries(KIDS)) ks.forEach((c) => { parent[c] = p; });
    const level = { A: 0 };
    const order = ['A'];
    for (let i = 0; i < order.length; i++) KIDS[order[i]].forEach((c) => { level[c] = level[order[i]] + 1; order.push(c); });
    const height = {};
    const hOf = (x) => (height[x] = KIDS[x].length ? 1 + Math.max(...KIDS[x].map(hOf)) : 0);
    hOf('A');
    const desc = (x) => KIDS[x].flatMap((c) => [c, ...desc(c)]);
    const anc = (x) => (parent[x] ? [parent[x], ...anc(parent[x])] : []);
    // layout ทรีทั่วไป
    const W = 460, P = {};
    let leaf = 0;
    const place = (x) => {
      if (!KIDS[x].length) { P[x] = { lx: leaf++ }; return P[x].lx; }
      const xs = KIDS[x].map(place);
      P[x] = { lx: (xs[0] + xs[xs.length - 1]) / 2 };
      return P[x].lx;
    };
    place('A');
    const nodes = order.map((x) => ({ id: x, x: 30 + (P[x].lx + 0.5) * ((W - 60) / leaf), y: 36 + level[x] * 70 }));
    const edges = order.filter((x) => parent[x]).map((x) => ({ a: parent[x], b: x }));
    const gv = graphView({ w: W, h: 290, nodes, edges, r: 19, cls: 'gv-click', label: 'ทรีตัวอย่างสำหรับฝึกศัพท์' });
    $('[data-tree]', host).append(gv.el);
    const info = $('[data-info]', host);
    const mBox = $('[data-mission]', host);
    let sel = null;
    const MISSIONS = [
      { q: 'คลิกโหนด<b>ราก (root)</b>', ok: ['A'] },
      { q: 'คลิก<b>พ่อ (parent)</b> ของโหนด K', ok: ['E'] },
      { q: 'คลิกโหนดที่มี<b>ดีกรีมากที่สุด</b>', ok: ['A', 'D'], why: 'A และ D มีลูก 3 ตัว (ดีกรีของทรี = 3)' },
      { q: 'คลิก<b>พี่น้อง (sibling)</b> ของโหนด E', ok: ['F'] },
      { q: 'คลิก<b>ใบ (leaf)</b> ที่อยู่<b>ระดับลึกที่สุด</b>', ok: ['K', 'L'], why: 'K และ L อยู่ระดับ 3' },
      { q: 'คลิก<b>บรรพบุรุษร่วมที่ใกล้ที่สุด</b>ของ K และ F', ok: ['B'], why: 'B เป็นบรรพบุรุษของทั้ง K (ผ่าน E) และ F' },
    ];
    let mi = 0, right = 0, tries = 0;
    const msg = el('div', { class: 'gamemsg' });
    function drawMission() {
      if (mi >= MISSIONS.length) {
        mBox.replaceChildren(el('div', { class: 'mission-h' }, el('b', {}, 'ภารกิจสำเร็จ!'), el('span', { class: 'pill ok' }, `ถูกครั้งแรก ${right}/${MISSIONS.length}`)),
          el('p', { class: 'small' }, 'คลิกโหนดต่อเพื่อสำรวจคุณสมบัติได้ตามต้องการ'),
          el('button', { class: 'btn btn-sm', type: 'button', onclick: () => { mi = 0; right = 0; tries = 0; drawMission(); } }, 'เล่นใหม่'));
        DSA.progress.star('u5', 'game-terms', right, MISSIONS.length);
        if (right >= 5) DSA.celebrate(mBox);
        return;
      }
      mBox.replaceChildren(el('div', { class: 'mission-h' }, el('span', { class: 'pill hl' }, `ภารกิจ ${mi + 1}/${MISSIONS.length}`), el('span', { class: 'pill' }, `ถูก ${right}`)),
        el('p', { html: MISSIONS[mi].q }), msg);
      msg.className = 'gamemsg'; msg.textContent = 'คลิกโหนดในทรีด้านซ้าย';
    }
    function showInfo(x) {
      const rows = [
        ['พ่อ', parent[x] || '— (เป็นราก)'],
        ['ลูก', KIDS[x].join(', ') || '— (เป็นใบ)'],
        ['พี่น้อง', parent[x] ? KIDS[parent[x]].filter((y) => y !== x).join(', ') || '—' : '—'],
        ['ระดับ (level)', level[x]],
        ['ความสูง (height)', height[x]],
        ['ดีกรี (degree)', KIDS[x].length],
        ['บรรพบุรุษ', anc(x).join(', ') || '—'],
        ['ลูกหลาน', desc(x).join(', ') || '—'],
      ];
      info.replaceChildren(el('div', { class: 'tinfo-h' }, el('b', {}, 'โหนด ' + x), el('span', { class: 'pill' + (KIDS[x].length ? '' : ' ok') }, x === 'A' ? 'ราก' : KIDS[x].length ? 'โหนดภายใน' : 'ใบ')),
        el('dl', {}, rows.map(([k, v]) => [el('dt', {}, k), el('dd', {}, String(v))])));
      const node = {};
      anc(x).forEach((y) => { node[y] = 'is-visit'; });
      desc(x).forEach((y) => { node[y] = 'is-ok'; });
      node[x] = 'is-cur';
      const edge = {};
      desc(x).forEach((y) => { edge[parent[y] + '-' + y] = 'is-tree'; });
      gv.set({ node, edge, sub: Object.fromEntries(order.map((y) => [y, ''])) });
    }
    info.replaceChildren(el('p', { class: 'muted small' }, 'คลิกโหนดใดก็ได้ จะแสดงคุณสมบัติที่นี่ · สีเหลือง = โหนดที่เลือก · สีฟ้าอ่อน = บรรพบุรุษ · สีเขียว = ลูกหลาน (ทรีย่อย)'),
      el('p', { class: 'small' }, `ทรีนี้มี ${order.length} โหนด ${edges.length} กิ่ง (n − 1) ความสูงของทรี = ${height.A} ดีกรีของทรี = 3`));
    gv.el.addEventListener('click', (e) => {
      const g = e.target.closest('.gv-n'); if (!g) return;
      const x = g.dataset.id;
      sel = x;
      showInfo(x);
      if (mi < MISSIONS.length) {
        const m = MISSIONS[mi];
        tries++;
        if (m.ok.includes(x)) {
          if (tries === 1) right++;
          msg.className = 'gamemsg ok'; msg.innerHTML = `<b>ถูกต้อง!</b> ${m.why || ''}`;
          mi++; tries = 0;
          setTimeout(drawMission, 1100);
        } else { msg.className = 'gamemsg bad'; msg.innerHTML = `ยังไม่ใช่ โหนด ${x} ไม่ตรงเงื่อนไข ดูคุณสมบัติด้านบนแล้วลองใหม่`; }
      }
    });
    drawMission();
  }

  /* ---------------------------------------------------------
     5.2 ไบนารีทรีในอาร์เรย์
     --------------------------------------------------------- */
  function demoArrTree() {
    const host = $('#demo-arrtree'); if (!host) return;
    const body = $('[data-body]', host);
    const VAL = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
    const n = VAL.length;
    const W = 520;
    const pos = (i) => {
      const lv = Math.floor(Math.log2(i + 1));
      const k = i - (2 ** lv - 1);
      return { x: (k + 0.5) * (W / 2 ** lv), y: 34 + lv * 64 };
    };
    const nodes = VAL.map((v, i) => ({ id: i, label: v, ...pos(i) }));
    const edges = [];
    for (let i = 1; i < n; i++) edges.push({ a: Math.floor((i - 1) / 2), b: i });
    const gv = graphView({ w: W, h: 250, nodes, edges, r: 19, cls: 'gv-click', label: 'ไบนารีทรีแบบสมบูรณ์ 10 โหนด' });
    const row = el('div', { class: 'cells arr-tree' });
    const fx = el('div', { class: 'formula' });
    body.append(el('div', { class: 'split' }, gv.el, fx), el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'อาร์เรย์ (คลิกช่องได้)')), row));
    function show(i) {
      const l = 2 * i + 1, r = 2 * i + 2, p = Math.floor((i - 1) / 2);
      const node = {}, sub = {};
      VAL.forEach((_, k) => { sub[k] = '[' + k + ']'; });
      node[i] = 'is-cur';
      if (l < n) node[l] = 'is-ok';
      if (r < n) node[r] = 'is-ok';
      if (i > 0) node[p] = 'is-visit';
      gv.set({ node, sub });
      row.replaceChildren(...VAL.map((v, k) => el('div', { class: 'cellbox', onclick: () => show(k) },
        el('div', { class: 'cell' + (k === i ? ' is-cur' : k === l || k === r ? ' is-ok' : k === p && i > 0 ? ' is-acc' : '') }, v),
        el('span', { class: 'idx' }, `[${k}]`),
        el('span', { class: 'ptr' + (k === i || k === l || k === r || (k === p && i > 0) ? ' hl' : '') }, k === i ? 'i' : k === l ? 'L' : k === r ? 'R' : k === p && i > 0 ? 'P' : ''))));
      fx.replaceChildren(
        el('div', { class: 'fl' }, `โหนด ${VAL[i]} อยู่ที่ i = ${i}`),
        el('div', { class: 'fl' + (l < n ? ' on' : '') }, `ลูกซ้าย = 2×${i} + 1 = ${l} → ${l < n ? VAL[l] : 'ไม่มี (เกินขนาด)'}`),
        el('div', { class: 'fl' + (r < n ? ' on' : '') }, `ลูกขวา = 2×${i} + 2 = ${r} → ${r < n ? VAL[r] : 'ไม่มี (เกินขนาด)'}`),
        el('div', { class: 'fl' }, i > 0 ? `พ่อ = (${i} − 1) // 2 = ${p} → ${VAL[p]}` : 'พ่อ = ไม่มี (เป็นราก)'));
    }
    gv.el.addEventListener('click', (e) => { const g = e.target.closest('.gv-n'); if (g) show(+g.dataset.id); });
    show(1);
  }

  /* ---------------------------------------------------------
     5.3 การท่องทรี
     --------------------------------------------------------- */
  const SAMPLE = (() => {
    const n = {
      A: { v: 'A', l: 'B', r: 'C' }, B: { v: 'B', l: 'D', r: 'E' }, C: { v: 'C', l: null, r: 'F' },
      D: { v: 'D', l: null, r: null }, E: { v: 'E', l: 'G', r: 'H' }, F: { v: 'F', l: 'I', r: null },
      G: { v: 'G', l: null, r: null }, H: { v: 'H', l: null, r: null }, I: { v: 'I', l: null, r: null },
    };
    return { root: 'A', n };
  })();
  function randomBST(k = 8) {
    const vals = DSA.shuffle(Array.from({ length: 40 }, (_, i) => (i + 1) * 2 + DSA.rand(0, 1))).slice(0, k);
    const T = { root: null, n: {} };
    vals.forEach((v) => {
      const id = 'v' + v;
      T.n[id] = { v, l: null, r: null };
      if (T.root == null) { T.root = id; return; }
      let c = T.root;
      for (;;) {
        const side = v < T.n[c].v ? 'l' : 'r';
        if (T.n[c][side] == null) { T.n[c][side] = id; break; }
        c = T.n[c][side];
      }
    });
    return T;
  }
  function traverse(T, kind) {
    // คืนรายการเหตุการณ์ {type:'enter'|'print', id, stack:[], queue:[]}
    const ev = [];
    if (kind === 'level') {
      const q = [T.root];
      ev.push({ type: 'init', queue: q.slice() });
      while (q.length) {
        const id = q.shift();
        ev.push({ type: 'deq', id, queue: q.slice() });
        ev.push({ type: 'print', id, queue: q.slice() });
        const x = T.n[id];
        if (x.l != null) q.push(x.l);
        if (x.r != null) q.push(x.r);
        if (x.l != null || x.r != null) ev.push({ type: 'enq', id, kids: [x.l, x.r].filter((c) => c != null), queue: q.slice() });
      }
      return ev;
    }
    const stack = [];
    const rec = (id, via) => {
      if (id == null) return;
      stack.push(id);
      ev.push({ type: 'enter', id, via, stack: stack.slice() });
      const x = T.n[id];
      if (kind === 'pre') ev.push({ type: 'print', id, stack: stack.slice() });
      rec(x.l, 'ซ้าย');
      if (kind === 'in') ev.push({ type: 'print', id, stack: stack.slice() });
      rec(x.r, 'ขวา');
      if (kind === 'post') ev.push({ type: 'print', id, stack: stack.slice() });
      stack.pop();
    };
    rec(T.root, null);
    return ev;
  }
  const TRAV_CODE = {
    pre: py('def preorder(node):\n    if node is None: return\n    print(node.data)      # V\n    preorder(node.left)   # L\n    preorder(node.right)  # R'),
    in: py('def inorder(node):\n    if node is None: return\n    inorder(node.left)    # L\n    print(node.data)      # V\n    inorder(node.right)   # R'),
    post: py('def postorder(node):\n    if node is None: return\n    postorder(node.left)  # L\n    postorder(node.right) # R\n    print(node.data)      # V'),
    level: py('q = deque([root])\nwhile q:\n    node = q.popleft()\n    print(node.data)\n    if node.left: q.append(node.left)\n    if node.right: q.append(node.right)'),
  };
  const PRINT_LINE = { pre: 3, in: 4, post: 5 };
  const KIND_NAME = { pre: 'Preorder', in: 'Inorder', post: 'Postorder', level: 'Level-order' };
  function demoTrav() {
    const host = $('#demo-trav'); if (!host) return;
    const selK = $('#tv-kind', host);
    let T = SAMPLE;
    const treeBox = el('div');
    const outRow = el('div', { class: 'chstrip' });
    const side = el('div', { class: 'cs' });
    const code = codeView(TRAV_CODE.pre, 'โค้ด Python');
    stageOf(host).append(el('div', { class: 'split' },
      el('div', { class: 'stack-v' }, treeBox, el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'ผลลัพธ์ที่พิมพ์')), outRow)),
      el('div', { class: 'stack-v' }, code.el, el('div', {}, el('div', { class: 'memhead' }, el('span', { 'data-side': '' }, 'Call Stack')), side))));
    let S;
    const build = () => {
      const kind = selK.value;
      const W = 460;
      const { P, h } = layoutBin(T, W);
      const g = toGraph(T, P);
      const gv = graphView({ w: W, h, nodes: g.nodes, edges: g.edges, r: 19, label: 'ไบนารีทรีที่กำลังท่อง' });
      treeBox.replaceChildren(gv.el);
      const ev = traverse(T, kind);
      const printed = [];
      const f = [];
      const label = (id) => T.n[id].v;
      const allIds = Object.keys(T.n);
      f.push({ printed: [], stack: [], queue: [], line: 0, caption: `ท่องทรีแบบ <b>${KIND_NAME[kind]}</b>${kind === 'level' ? ' ใช้คิวเก็บโหนดที่รอเยี่ยม' : ' ด้วยการเรียกซ้ำ ' + { pre: 'V L R', in: 'L V R', post: 'L R V' }[kind]}` });
      let asked = 0, printCount = 0;
      ev.forEach((e) => {
        if (e.type === 'print') {
          printCount++;
          let ask = null;
          if (asked < 2 && (printCount === 2 || printCount === 5)) {
            const rest = allIds.filter((x) => !printed.includes(x) && x !== e.id);
            const opts = DSA.shuffle([e.id, ...DSA.shuffle(rest).slice(0, 2)]);
            ask = { q: `โหนดถัดไปที่จะถูกพิมพ์คือโหนดใด (พิมพ์แล้ว: ${printed.map(label).join(' ') || '—'})`, options: opts.map(label), answer: opts.indexOf(e.id), explain: `${label(e.id)} ตามลำดับ ${KIND_NAME[kind]}` };
            asked++;
          }
          printed.push(e.id);
          f.push({ cur: e.id, printed: printed.slice(), stack: e.stack || [], queue: e.queue || [], line: kind === 'level' ? 4 : PRINT_LINE[kind], ask, caption: `พิมพ์ <b>${label(e.id)}</b> (ลำดับที่ ${printed.length})` });
        } else if (e.type === 'enter') {
          f.push({ cur: e.id, printed: printed.slice(), stack: e.stack, queue: [], line: 1, caption: e.via ? `ไปลูก${e.via} → เรียก ${KIND_NAME[kind].toLowerCase()}(${label(e.id)}) (push เฟรม)` : `เริ่มที่ราก → เรียก ${KIND_NAME[kind].toLowerCase()}(${label(e.id)})` });
        } else if (e.type === 'init') {
          f.push({ printed: [], stack: [], queue: e.queue, line: 1, caption: `ใส่ราก ${label(T.root)} ลงคิว` });
        } else if (e.type === 'deq') {
          f.push({ cur: e.id, printed: printed.slice(), stack: [], queue: e.queue, line: 3, caption: `dequeue ได้ <b>${label(e.id)}</b> จากหัวคิว` });
        } else if (e.type === 'enq') {
          f.push({ cur: e.id, printed: printed.slice(), stack: [], queue: e.queue, line: 6, caption: `enqueue ลูกของ ${label(e.id)}: ${e.kids.map(label).join(', ')} ไว้ท้ายคิว` });
        }
      });
      f.push({ printed: printed.slice(), stack: [], queue: [], line: 0, end: true, caption: `${KIND_NAME[kind]}: <b>${printed.map(label).join(' ')}</b> เยี่ยมครบ ${printed.length} โหนด โหนดละครั้ง → O(n)` });
      S = { gv, kind, label };
      return f;
    };
    const render = (fr) => {
      const node = {}, badge = {};
      Object.keys(T.n).forEach((id) => { node[id] = ''; });
      (S.kind === 'level' ? fr.queue : fr.stack).forEach((id) => { node[id] = 'is-visit'; });
      fr.printed.forEach((id, k) => { node[id] = 'is-ok'; badge[id] = String(k + 1); });
      if (fr.cur != null) node[fr.cur] = 'is-cur';
      S.gv.set({ node, badge });
      outRow.replaceChildren(...(fr.printed.length ? fr.printed.map((id, k) => el('span', { class: 'ch tok' + (k === fr.printed.length - 1 && fr.cur === id ? ' is-cur' : ' is-ok') }, S.label(id))) : [el('span', { class: 'muted small' }, 'ยังไม่ได้พิมพ์')]));
      $('[data-side]', host).textContent = S.kind === 'level' ? 'คิว (หัวคิวอยู่บน)' : 'Call Stack (บนสุด = ทำงานอยู่)';
      const items = S.kind === 'level' ? fr.queue : fr.stack.slice().reverse();
      side.replaceChildren(...(items.length ? items.map((id, k) => el('div', { class: 'cs-frame' + (k === 0 ? ' is-top' : '') }, el('b', {}, S.kind === 'level' ? S.label(id) : `${S.kind}(${S.label(id)})`), el('span', {}, ''), el('small', {}, ''))) : [el('div', { class: 'cs-frame is-empty' }, 'ว่าง')]));
      code.set(fr.line, TRAV_CODE[S.kind]);
    };
    const st = new Stepper(host, { build, render, interval: 900 });
    selK.addEventListener('change', () => st.rebuild());
    $('#tv-rand', host).addEventListener('click', () => { T = randomBST(DSA.rand(7, 9)); st.rebuild(); });
    $('#tv-sample', host).addEventListener('click', () => { T = SAMPLE; st.rebuild(); });
  }

  /* ---------------------------------------------------------
     เกม 5.3 คลิกตามลำดับการท่อง
     --------------------------------------------------------- */
  function gameTrav() {
    const host = $('#game-trav'); if (!host) return;
    const box = $('[data-game]', host);
    const sel = el('select', { 'aria-label': 'วิธีท่อง' }, ...['pre', 'in', 'post', 'level'].map((k) => el('option', { value: k }, KIND_NAME[k])));
    const sc = el('span', { class: 'pill' });
    const msg = el('div', { class: 'gamemsg' });
    const treeBox = el('div', { class: 'game-tree' });
    const outRow = el('div', { class: 'chstrip' });
    box.append(el('div', { class: 'gamebar' },
      el('div', { class: 'scoreline' }, el('label', { class: 'small' }, 'ท่องแบบ ', sel), sc),
      el('button', { class: 'btn btn-sm btn-primary', type: 'button', onclick: () => start(true) }, 'ทรีใหม่')), treeBox, outRow, msg);
    let T, answer, step, wrong, gv, done;
    function start(newTree) {
      if (newTree || !T) T = randomBST(7);
      answer = traverse(T, sel.value).filter((e) => e.type === 'print').map((e) => e.id);
      step = 0; wrong = 0; done = false;
      const W = 460;
      const { P, h } = layoutBin(T, W);
      const g = toGraph(T, P);
      gv = graphView({ w: W, h, nodes: g.nodes, edges: g.edges, r: 20, cls: 'gv-click', label: 'ทรีสำหรับเกม' });
      gv.el.addEventListener('click', onClick);
      treeBox.replaceChildren(gv.el);
      paint();
      msg.className = 'gamemsg';
      msg.innerHTML = `คลิกโหนดตามลำดับ <b>${KIND_NAME[sel.value]}</b> เริ่มจากตัวแรกที่จะถูกพิมพ์`;
    }
    function paint(flash) {
      const node = {}, badge = {};
      answer.slice(0, step).forEach((id, k) => { node[id] = 'is-ok'; badge[id] = String(k + 1); });
      if (flash) node[flash] = 'is-cmp';
      gv.set({ node, badge });
      sc.textContent = `ถูก ${step}/${answer.length} · ผิด ${wrong}`;
      outRow.replaceChildren(...answer.slice(0, step).map((id) => el('span', { class: 'ch tok is-ok' }, T.n[id].v)));
    }
    function onClick(e) {
      if (done) return;
      const g = e.target.closest('.gv-n'); if (!g) return;
      const id = g.dataset.id;
      if (answer.slice(0, step).includes(id)) return;
      if (id === answer[step]) {
        step++;
        paint();
        if (step === answer.length) {
          done = true;
          const stars = Math.max(0, answer.length - wrong);
          DSA.progress.star('u5', 'game-trav-' + sel.value, stars, answer.length);
          msg.className = 'gamemsg ok';
          msg.innerHTML = wrong === 0 ? `<b>สมบูรณ์แบบ!</b> ไม่ผิดเลย ได้ ★ ${stars} ลองวิธีท่องแบบอื่นต่อ` : `<b>เสร็จแล้ว</b> ผิด ${wrong} ครั้ง ได้ ★ ${stars} กด "ทรีใหม่" เพื่อเล่นอีก`;
          if (!wrong) DSA.celebrate(box);
        } else { msg.className = 'gamemsg ok'; msg.textContent = `ถูกต้อง ต่อไปตัวที่ ${step + 1}`; }
      } else {
        wrong++;
        paint(id);
        msg.className = 'gamemsg bad';
        msg.innerHTML = `ยังไม่ใช่ ${T.n[id].v} · คำใบ้: ${{ pre: 'พิมพ์ตัวเองก่อน แล้วไปซ้าย แล้วไปขวา', in: 'ไปซ้ายให้สุดก่อน แล้วพิมพ์ตัวเอง แล้วค่อยไปขวา', post: 'ลูกซ้ายและลูกขวาต้องเสร็จก่อน ตัวเองพิมพ์ทีหลัง', level: 'ทีละระดับ จากซ้ายไปขวา' }[sel.value]}`;
      }
    }
    sel.addEventListener('change', () => start(false));
    start(true);
  }

  /* ---------------------------------------------------------
     5.4 ไบนารีเสิร์ชทรี
     --------------------------------------------------------- */
  function demoBST() {
    const host = $('#demo-bst'); if (!host) return;
    const selOp = $('#bst-op', host), inX = $('#bst-x', host);
    const SAMPLE_V = [50, 30, 70, 20, 40, 60, 80, 35, 65];
    const mk = (vals) => {
      const T = { root: null, n: {} };
      vals.forEach((v) => {
        const id = 'b' + v;
        if (T.n[id]) return;
        T.n[id] = { v, l: null, r: null };
        if (T.root == null) { T.root = id; return; }
        let c = T.root;
        for (;;) { const s = v < T.n[c].v ? 'l' : 'r'; if (T.n[c][s] == null) { T.n[c][s] = id; break; } c = T.n[c][s]; }
      });
      return T;
    };
    let T = mk(SAMPLE_V);
    const treeBox = el('div', { class: 'scroll-x' });
    const vars = varPanel([['n', 'จำนวนโหนด'], ['h', 'ความสูง'], ['cmp', 'เปรียบเทียบ'], ['ino', 'Inorder']]);
    const CODE = {
      insert: py('def insert(self, x):\n    if self.root is None: self.root = Node(x); return\n    cur = self.root\n    while True:\n        if x < cur.data:\n            if cur.left is None: cur.left = Node(x); return\n            cur = cur.left\n        elif x > cur.data:\n            if cur.right is None: cur.right = Node(x); return\n            cur = cur.right\n        else: return          # ค่าซ้ำ ไม่เพิ่ม'),
      search: py('def search(self, x):\n    cur = self.root\n    while cur is not None:\n        if x == cur.data: return cur\n        cur = cur.left if x < cur.data else cur.right\n    return None'),
      delete: ['<span class="c"># ลบค่า x (3 กรณี)</span>', '1) หาโหนด d ที่มีค่า x (เหมือน search)', '2) d เป็นใบ → พ่อชี้ None แทน', '3) d มีลูก 1 ตัว → พ่อชี้ลูกตัวนั้นแทน', '4) d มีลูก 2 ตัว → หา successor s', '   (เลี้ยวขวา 1 ครั้ง แล้วซ้ายจนสุด)', '   คัดลอก s.data มาใส่ d', '   ลบโหนด s (มีลูกขวาได้อย่างมาก 1 ตัว)'],
    };
    const code = codeView(CODE.insert, 'โค้ด Python');
    stageOf(host).append(el('div', { class: 'stack-v' }, treeBox, el('div', { class: 'split' }, code.el, vars.el)));
    let S;
    const inorder = (T2) => { const out = []; const w = (id) => { if (id == null) return; w(T2.n[id].l); out.push(T2.n[id].v); w(T2.n[id].r); }; w(T2.root); return out; };
    const build = () => {
      const op = selOp.value;
      const x = Math.max(1, Math.min(99, Math.floor(+inX.value || 0)));
      inX.value = x;
      const W2 = clone(T);
      const f = [];
      let cmp = 0;
      const snap = (o) => f.push({ T: clone(W2), cmp, ...o });
      if (op === 'insert') {
        if (Object.keys(W2.n).length >= 15) { snap({ line: 1, end: true, caption: 'ทรีมี 15 โหนดแล้ว (ขีดจำกัดของภาพ) ลองลบหรือกด "ล้างทรี"' }); S = { op }; return f; }
        if (W2.root == null) {
          W2.n['b' + x] = { v: x, l: null, r: null }; W2.root = 'b' + x;
          snap({ line: 2, cur: 'b' + x, cls: 'is-ok', end: true, caption: `ทรีว่าง → ${x} กลายเป็นราก` });
          S = { op }; return f;
        }
        let c = W2.root, asked = 0;
        snap({ line: 3, cur: c, caption: `เพิ่ม ${x}: เริ่มที่ราก (${W2.n[c].v})` });
        for (;;) {
          cmp++;
          const v = W2.n[c].v;
          if (x === v) { snap({ line: 11, cur: c, cls: 'is-cmp', end: true, caption: `${x} = ${v} มีค่านี้อยู่แล้ว BST ไม่เก็บค่าซ้ำ จึงไม่เพิ่ม` }); break; }
          const s = x < v ? 'l' : 'r';
          const ask = asked < 2 ? { q: `${x} เทียบกับ ${v} ต้องไปทางใด`, options: ['ซ้าย', 'ขวา'], answer: x < v ? 0 : 1, explain: x < v ? `${x} < ${v} ไปซ้าย` : `${x} > ${v} ไปขวา` } : null;
          asked++;
          if (W2.n[c][s] == null) {
            const id = 'b' + x;
            W2.n[id] = { v: x, l: null, r: null }; W2.n[c][s] = id;
            snap({ line: s === 'l' ? 6 : 9, cur: id, path: c, cls: 'is-ok', ask, end: true, caption: `${x} ${s === 'l' ? '<' : '>'} ${v} และลูก${s === 'l' ? 'ซ้าย' : 'ขวา'}ว่าง → วาง ${x} ตรงนี้ (เปรียบเทียบ ${cmp} ครั้ง = ความลึกของตำแหน่งใหม่)` });
            break;
          }
          snap({ line: s === 'l' ? 7 : 10, cur: W2.n[c][s], path: c, ask, caption: `${x} ${s === 'l' ? '<' : '>'} ${v} → ไปลูก${s === 'l' ? 'ซ้าย' : 'ขวา'} (${W2.n[W2.n[c][s]].v})` });
          c = W2.n[c][s];
        }
      } else if (op === 'search') {
        let c = W2.root;
        snap({ line: 2, cur: c, caption: `ค้นหา ${x}: เริ่มที่ราก` });
        while (c != null) {
          cmp++;
          const v = W2.n[c].v;
          if (x === v) { snap({ line: 4, cur: c, cls: 'is-ok', end: true, caption: `${x} = ${v} <b>พบแล้ว</b> เปรียบเทียบ ${cmp} ครั้ง (ไม่เกินความสูง + 1)` }); break; }
          const s = x < v ? 'l' : 'r';
          snap({ line: 5, cur: c, cls: 'is-cmp', caption: `${x} ${x < v ? '<' : '>'} ${v} → ไปทาง${s === 'l' ? 'ซ้าย' : 'ขวา'} ตัดทรีย่อยอีกข้างทิ้งทั้งหมด`, cut: W2.n[c][s === 'l' ? 'r' : 'l'] });
          c = W2.n[c][s];
        }
        if (c == null) snap({ line: 6, end: true, caption: `เจอช่องว่าง (None) → <b>ไม่พบ</b> ${x} เปรียบเทียบ ${cmp} ครั้ง` });
      } else {
        let par = null, c = W2.root;
        snap({ line: 2, cur: c, caption: `ลบ ${x}: ขั้นแรกหาโหนดก่อน` });
        while (c != null && W2.n[c].v !== x) { cmp++; par = c; c = x < W2.n[c].v ? W2.n[c].l : W2.n[c].r; if (c) snap({ line: 2, cur: c, caption: `${x} ${x < W2.n[par].v ? '<' : '>'} ${W2.n[par].v} → ไป${x < W2.n[par].v ? 'ซ้าย' : 'ขวา'}` }); }
        if (c == null) { snap({ line: 2, end: true, caption: `ไม่พบ ${x} ในทรี จึงไม่ลบอะไร` }); S = { op }; return f; }
        cmp++;
        const d = W2.n[c];
        const kids = (d.l != null) + (d.r != null);
        const setChild = (p, oldId, newId) => { if (p == null) W2.root = newId; else if (W2.n[p].l === oldId) W2.n[p].l = newId; else W2.n[p].r = newId; };
        snap({ line: kids === 0 ? 3 : kids === 1 ? 4 : 5, cur: c, cls: 'is-cmp', ask: { q: `โหนด ${x} มีลูก ${kids} ตัว ต้องใช้วิธีลบแบบใด`, options: ['ตัดทิ้งได้เลย (ใบ)', 'ให้ลูกขึ้นมาแทน', 'แทนด้วย successor'], answer: kids === 0 ? 0 : kids === 1 ? 1 : 2, explain: ['โหนดใบ ตัดออกได้ทันที', 'มีลูก 1 ตัว ให้ลูกตัวนั้นต่อกับพ่อแทน', 'มีลูก 2 ตัว ต้องหา successor มาแทน'][kids] }, caption: `พบ ${x} มีลูก ${kids} ตัว → ${['กรณีที่ 1: ใบ', 'กรณีที่ 2: มีลูก 1 ตัว', 'กรณีที่ 3: มีลูก 2 ตัว'][kids]}` });
        if (kids === 0) {
          setChild(par, c, null); delete W2.n[c];
          snap({ line: 3, end: true, caption: par ? `ให้พ่อ (${W2.n[par].v}) ชี้ None แทน โหนด ${x} หลุดออกจากทรี` : 'โหนดนี้เป็นรากและเป็นใบ ทรีจึงว่าง' });
        } else if (kids === 1) {
          const ch = d.l != null ? d.l : d.r;
          setChild(par, c, ch); delete W2.n[c];
          snap({ line: 4, cur: ch, cls: 'is-ok', end: true, caption: `ให้${par ? `พ่อ (${W2.n[par].v})` : ' root'} ชี้ลูกของ ${x} (${W2.n[ch].v}) แทน ทรีย่อยทั้งก้อนเลื่อนขึ้นมา 1 ระดับ กฎ BST ยังคงถูกต้อง` });
        } else {
          let sp = c, s = d.r;
          snap({ line: 6, cur: s, path: c, caption: `หา successor: เลี้ยวขวา 1 ครั้งไป ${W2.n[s].v}` });
          while (W2.n[s].l != null) { sp = s; s = W2.n[s].l; snap({ line: 6, cur: s, path: c, caption: `แล้วเลี้ยวซ้ายจนสุด → ${W2.n[s].v}` }); }
          const sv = W2.n[s].v;
          snap({ line: 6, cur: s, path: c, cls: 'is-ok', caption: `successor = <b>${sv}</b> ค่าที่น้อยที่สุดในทรีย่อยขวา (ตัวถัดจาก ${x} ใน Inorder)` });
          W2.n[c].v = sv;
          snap({ line: 7, cur: c, path: s, cls: 'is-ok', caption: `คัดลอก ${sv} มาใส่แทน ${x} (ตอนนี้มี ${sv} ซ้ำ 2 ที่)` });
          if (sp === c) W2.n[sp].r = W2.n[s].r; else W2.n[sp].l = W2.n[s].r;
          delete W2.n[s];
          snap({ line: 8, cur: c, cls: 'is-ok', end: true, caption: `ลบโหนด successor เดิม (ใช้กรณีที่ 1 หรือ 2 เพราะไม่มีลูกซ้าย) เสร็จ: Inorder ยังเรียงถูกต้อง` });
        }
      }
      S = { op };
      return f;
    };
    let committed = false;
    const onFrame = (fr) => { if (fr.end && !committed) { committed = true; T = clone(fr.T); } };
    const render = (fr) => {
      const n = Object.keys(fr.T.n).length;
      const W = Math.max(480, n * 46);
      const { P, h } = layoutBin(fr.T, W);
      const g = toGraph(fr.T, P);
      const gv = graphView({ w: W, h: Math.max(h, 120), nodes: g.nodes, edges: g.edges, r: 19, label: 'ไบนารีเสิร์ชทรี' });
      const node = {}, edge = {};
      if (fr.cut) { const mark = (id) => { if (id == null) return; node[id] = 'is-dim'; mark(fr.T.n[id].l); mark(fr.T.n[id].r); }; mark(fr.cut); }
      if (fr.path) { node[fr.path] = 'is-visit'; if (fr.cur) edge[fr.path + '-' + fr.cur] = 'is-cur'; }
      if (fr.cur && fr.T.n[fr.cur]) node[fr.cur] = fr.cls || 'is-cur';
      gv.set({ node, edge });
      treeBox.replaceChildren(n ? gv.el : el('p', { class: 'muted', style: { padding: '30px', textAlign: 'center' } }, 'ทรีว่าง ลองเพิ่มค่า หรือกด "ทรีตัวอย่าง"'));
      code.set(fr.line, CODE[S.op]);
      vars.set({ n, h: n ? heightOf(fr.T) : '—', cmp: fr.cmp, ino: inorder(fr.T).join(' ') || '—' }, fr.cmp ? ['cmp'] : []);
    };
    const st = new Stepper(host, { build: () => { committed = false; return build(); }, render, onFrame, interval: 1100 });
    $('#bst-run', host).addEventListener('click', () => { st.rebuild(); st.play(); });
    [selOp, inX].forEach((c) => c.addEventListener('change', () => st.rebuild()));
    $('#bst-sample', host).addEventListener('click', () => { T = mk(SAMPLE_V); st.rebuild(); });
    $('#bst-sorted', host).addEventListener('click', () => { T = mk([10, 20, 30, 40, 50, 60, 70]); selOp.value = 'search'; inX.value = 70; st.rebuild(); });
    $('#bst-clear', host).addEventListener('click', () => { T = { root: null, n: {} }; selOp.value = 'insert'; st.rebuild(); });
  }

  /* ---------------------------------------------------------
     5.5-ก ทรีนิพจน์
     --------------------------------------------------------- */
  const PREC = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 3 };
  function toPostfix(s) {
    const toks = s.match(/\d+|[A-Za-z]|[-+*/^()]|\S/g) || [];
    const out = [], ops = [];
    for (const t of toks) {
      if (/^(\d+|[A-Za-z])$/.test(t)) out.push(t);
      else if (t === '(') ops.push(t);
      else if (t === ')') { while (ops.length && ops[ops.length - 1] !== '(') out.push(ops.pop()); if (!ops.length) return null; ops.pop(); }
      else if (PREC[t]) {
        while (ops.length && ops[ops.length - 1] !== '(' && (PREC[ops[ops.length - 1]] > PREC[t] || (PREC[ops[ops.length - 1]] === PREC[t] && t !== '^'))) out.push(ops.pop());
        ops.push(t);
      } else return null;
    }
    while (ops.length) { const o = ops.pop(); if (o === '(') return null; out.push(o); }
    return out;
  }
  function demoExpr() {
    const host = $('#demo-expr'); if (!host) return;
    const inp = $('#ex-in', host);
    const treeBox = el('div');
    const toks = el('div', { class: 'chstrip' });
    const stk = el('div', { class: 'cs' });
    const trav = el('div', { class: 'formula' });
    stageOf(host).append(el('div', { class: 'stack-v' },
      el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'Postfix ที่ได้จาก Infix (อ่านทีละโทเค็น)')), toks),
      el('div', { class: 'split' }, treeBox, el('div', { class: 'stack-v' }, el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'สแตกของทรีย่อย (บนสุดอยู่บน)')), stk), trav))));
    let S;
    const build = () => {
      const P = toPostfix(inp.value);
      if (!P || !P.length) { S = { P: [], T: { root: null, n: {} } }; return [{ i: -1, st: [], T: S.T, caption: 'นิพจน์ไม่ถูกต้อง ใช้ตัวเลข ตัวแปร และ + - * / ^ ( )' }]; }
      const T = { root: null, n: {} };
      const f = [];
      const st = [];
      let id = 0, bad = false;
      const snap = (o) => f.push({ T: clone(T), st: st.slice(), val: {}, ...o });
      snap({ i: -1, phase: 1, caption: `แปลงเป็น Postfix ได้ <b>${P.join(' ')}</b> แล้วสร้างทรีด้วยสแตก: ตัวถูกดำเนินการ → สร้างใบแล้ว push · ตัวดำเนินการ → pop ขวา, pop ซ้าย แล้วรวมเป็นทรีย่อย` });
      let asked = false;
      P.forEach((t, i) => {
        if (bad) return;
        const nid = 'e' + (id++);
        if (PREC[t]) {
          if (st.length < 2) { bad = true; return; }
          const r = st.pop(), l = st.pop();
          T.n[nid] = { v: t, l, r };
          st.push(nid);
          const ask = !asked ? { q: `เจอ ${t} จะ pop ได้ทรีย่อยใดเป็น<b>ลูกขวา</b>`, options: [subText(T, r), subText(T, l)], answer: 0, explain: 'ตัวที่ pop ออกมาก่อนคือตัวที่ push ทีหลัง = ลูกขวา' } : null;
          if (ask && ask.options[0] === ask.options[1]) ask.options[1] = 'ไม่มี';
          asked = true;
          snap({ i, cur: nid, phase: 1, ask: ask && ask.options[0] !== ask.options[1] ? ask : null, caption: `<b>${t}</b> → pop ขวา = ${subText(T, r)}, pop ซ้าย = ${subText(T, l)} → สร้างโหนด ${t} แล้ว push ทรีย่อย` });
        } else {
          T.n[nid] = { v: t, l: null, r: null };
          st.push(nid);
          snap({ i, cur: nid, phase: 1, caption: `<b>${t}</b> → สร้างโหนดใบแล้ว push` });
        }
      });
      if (bad || st.length !== 1) { snap({ i: P.length, phase: 1, end: true, caption: 'นิพจน์ไม่สมบูรณ์ สร้างทรีไม่สำเร็จ' }); S = { P, T }; return f; }
      T.root = st[0];
      snap({ i: P.length, phase: 1, cur: T.root, caption: `เหลือทรีเดียวในสแตก = ราก (${T.n[T.root].v}) สร้างทรีนิพจน์เสร็จ` });
      // คำนวณด้วย postorder
      const hasVar = P.some((t) => /^[A-Za-z]$/.test(t));
      const val = {};
      if (!hasVar) {
        const ev = (nid) => {
          const x = T.n[nid];
          if (x.l == null) { val[nid] = +x.v; return val[nid]; }
          const a = ev(x.l), b = ev(x.r);
          val[nid] = { '+': a + b, '-': a - b, '*': a * b, '/': a / b, '^': a ** b }[x.v];
          f.push({ T: clone(T), st: [], val: { ...val }, cur: nid, phase: 2, i: P.length, caption: `Postorder: ลูกซ้าย = ${fmt(a)} ลูกขวา = ${fmt(b)} เสร็จแล้ว → ${fmt(a)} ${x.v} ${fmt(b)} = <b>${fmt(val[nid])}</b>` });
          return val[nid];
        };
        f.push({ T: clone(T), st: [], val: {}, phase: 2, i: P.length, caption: 'คำนวณด้วยการท่องแบบ Postorder: ต้องรู้ค่าลูกทั้งสองก่อนจึงคำนวณที่พ่อได้' });
        const res = ev(T.root);
        f.push({ T: clone(T), st: [], val: { ...val }, phase: 2, i: P.length, end: true, caption: `ผลลัพธ์ = <b>${fmt(res)}</b>` });
      } else f[f.length - 1].end = true;
      S = { P, T };
      return f;
    };
    function subText(T, nid) {
      const x = T.n[nid];
      if (x.l == null) return x.v;
      return `(${subText(T, x.l)} ${x.v} ${subText(T, x.r)})`;
    }
    const render = (fr) => {
      toks.replaceChildren(...S.P.map((t, k) => el('span', { class: 'ch tok' + (k < fr.i ? ' is-past' : '') + (k === fr.i ? ' is-cur' : '') }, t)));
      const T = fr.T;
      // วาดเฉพาะโหนดที่มีอยู่: ทรีย่อยในสแตกวางเรียงต่อกัน
      const roots = fr.T.root ? [fr.T.root] : fr.st;
      const forest = { root: null, n: T.n };
      const W = 460;
      let P = {}, offset = 0, maxH = 120;
      const total = roots.reduce((a, rid) => a + countOf(T, rid), 0) || 1;
      roots.forEach((rid) => {
        const c = countOf(T, rid);
        const w = (W * c) / total;
        const lay = layoutBin({ root: rid, n: T.n }, w, { top: 34, gap: 58 });
        for (const k in lay.P) P[k] = { x: lay.P[k].x + offset, y: lay.P[k].y };
        offset += w;
        maxH = Math.max(maxH, lay.h);
      });
      const g = toGraph(forest, P, (x, id) => x.v);
      const gv = graphView({ w: W, h: maxH, nodes: g.nodes, edges: g.edges, r: 18, label: 'ทรีนิพจน์' });
      const node = {}, sub = {};
      Object.keys(P).forEach((k) => { if (fr.val[k] != null) { node[k] = 'is-ok'; sub[k] = '= ' + fmt(fr.val[k]); } else if (T.n[k].l == null) node[k] = ''; });
      if (fr.cur) node[fr.cur] = 'is-cur';
      gv.set({ node, sub });
      treeBox.replaceChildren(gv.el);
      stk.replaceChildren(...(fr.st.length ? fr.st.slice().reverse().map((id, k) => el('div', { class: 'cs-frame' + (k === 0 ? ' is-top' : '') }, el('b', {}, subText(T, id)), el('span', {}, ''), el('small', {}, ''))) : [el('div', { class: 'cs-frame is-empty' }, fr.phase === 2 ? 'ไม่ใช้สแตกแล้ว (คำนวณด้วยการเรียกซ้ำ)' : 'ว่าง')]));
      if (fr.T.root) {
        const pre = [], ino = [], post = [];
        const w = (id) => { if (id == null) return; const x = T.n[id]; pre.push(x.v); w(x.l); ino.push(x.v); w(x.r); post.push(x.v); };
        w(fr.T.root);
        trav.replaceChildren(el('div', { class: 'fl' }, 'Preorder  → Prefix : ' + pre.join(' ')), el('div', { class: 'fl' }, 'Inorder   → Infix  : ' + subText(T, fr.T.root)), el('div', { class: 'fl on' }, 'Postorder → Postfix: ' + post.join(' ')), el('div', { class: 'fl muted small' }, '(Inorder ต้องเติมวงเล็บรอบทรีย่อยจึงจะได้ความหมายเดิม)'));
      } else trav.replaceChildren(el('div', { class: 'fl muted' }, 'สร้างทรีเสร็จแล้วจะแสดงผลการท่องทั้ง 3 แบบ'));
    };
    const countOf = (T, id) => (id == null ? 0 : 1 + countOf(T, T.n[id].l) + countOf(T, T.n[id].r));
    const st = new Stepper(host, { build, render, interval: 1100 });
    inp.addEventListener('change', () => st.rebuild());
    host.querySelectorAll('[data-ex]').forEach((b) => b.addEventListener('click', () => { inp.value = b.dataset.ex; st.rebuild(); }));
  }

  /* ---------------------------------------------------------
     5.5-ข Min-heap
     --------------------------------------------------------- */
  function demoHeap() {
    const host = $('#demo-heap'); if (!host) return;
    const inp = $('#hp-cmd', host);
    const W = 460;
    const treeBox = el('div');
    const row = el('div', { class: 'cells arr-tree' });
    const out = el('div', { class: 'chstrip' });
    stageOf(host).append(el('div', { class: 'stack-v' },
      el('div', { class: 'split' }, treeBox, el('div', { class: 'stack-v' }, el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'อาร์เรย์ของฮีป')), row), el('div', {}, el('div', { class: 'memhead' }, el('span', {}, 'ค่าที่ pop ออกมา (เรียงจากน้อยไปมาก)')), out)))));
    const pos = (i) => {
      const lv = Math.floor(Math.log2(i + 1));
      const k = i - (2 ** lv - 1);
      return { x: (k + 0.5) * (W / 2 ** lv), y: 32 + lv * 62 };
    };
    const parse = (s) => s.split(/[,;\n]+/).map((t) => t.trim().toLowerCase()).filter(Boolean).map((t) => {
      const m = t.match(/^(push|insert)\s*\(?\s*(-?\d+)\s*\)?$|^(pop|extract)\s*(\(\s*\))?$/);
      if (!m) return { bad: t };
      return m[1] ? { op: 'push', x: +m[2] } : { op: 'pop' };
    }).slice(0, 16);
    const build = () => {
      const A = [];
      const popped = [];
      const f = [];
      let asked = 0;
      const snap = (o) => f.push({ A: A.slice(), popped: popped.slice(), ...o });
      snap({ caption: 'Min-heap ว่าง กฎ: พ่อ ≤ ลูกทุกตัว ค่าน้อยที่สุดจึงอยู่ที่ราก (A[0])' });
      parse(inp.value).forEach((c) => {
        if (c.bad) { snap({ caption: `ไม่รู้จักคำสั่ง "${c.bad}" ใช้ push x หรือ pop` }); return; }
        if (c.op === 'push') {
          if (A.length >= 15) { snap({ caption: 'ฮีปเต็ม 15 ช่อง (ขีดจำกัดของภาพ)' }); return; }
          A.push(c.x);
          let i = A.length - 1;
          snap({ hl: [i], caption: `push(${c.x}): ใส่ท้ายอาร์เรย์ที่ A[${i}] (ตำแหน่งถัดไปของทรีแบบสมบูรณ์)` });
          while (i > 0) {
            const p = Math.floor((i - 1) / 2);
            const need = A[p] > A[i];
            const ask = asked < 2 ? { q: `${A[i]} กับพ่อ ${A[p]} ต้องสลับกันหรือไม่`, options: ['สลับ (ดันขึ้น)', 'ไม่สลับ หยุดได้'], answer: need ? 0 : 1, explain: need ? `${A[i]} < ${A[p]} ผิดกฎ Min-heap ต้องสลับ` : `${A[p]} ≤ ${A[i]} ถูกกฎแล้ว` } : null;
            if (ask) asked++;
            snap({ hl: [i], cmp: [p], ask, caption: `เทียบ A[${i}] = ${A[i]} กับพ่อ A[${p}] = ${A[p]} → ${need ? 'น้อยกว่าพ่อ ต้องสลับ' : 'ไม่น้อยกว่าพ่อ หยุด'}` });
            if (!need) break;
            [A[i], A[p]] = [A[p], A[i]];
            snap({ hl: [p], swap: [i, p], caption: `สลับ → ${A[p]} ขึ้นไปอยู่ A[${p}] (sift up)` });
            i = p;
          }
          snap({ ok: true, caption: `push(${c.x}) เสร็จ ฮีป = [${A.join(', ')}]` });
        } else {
          if (!A.length) { snap({ caption: 'pop() ไม่ได้: ฮีปว่าง' }); return; }
          const top = A[0];
          snap({ hl: [0], cls0: 'is-ok', caption: `pop(): ค่าน้อยสุดอยู่ที่ราก = <b>${top}</b>` });
          const last = A.pop();
          popped.push(top);
          if (!A.length) { snap({ caption: `นำ ${top} ออก ฮีปว่างแล้ว` }); return; }
          A[0] = last;
          snap({ hl: [0], caption: `ย้ายตัวสุดท้าย (${last}) ขึ้นไปไว้ที่ราก แล้วดันลง (sift down)` });
          let i = 0;
          for (;;) {
            const l = 2 * i + 1, r = 2 * i + 2;
            let m = i;
            if (l < A.length && A[l] < A[m]) m = l;
            if (r < A.length && A[r] < A[m]) m = r;
            const kids = [l, r].filter((k) => k < A.length);
            if (!kids.length) { snap({ hl: [i], caption: `A[${i}] ไม่มีลูกแล้ว หยุด` }); break; }
            snap({ hl: [i], cmp: kids, caption: `เทียบ ${A[i]} กับลูก ${kids.map((k) => A[k]).join(' และ ')} → ${m === i ? 'ไม่มากกว่าลูก หยุด' : `ลูกที่น้อยกว่าคือ ${A[m]} ต้องสลับ`}` });
            if (m === i) break;
            [A[i], A[m]] = [A[m], A[i]];
            snap({ hl: [m], swap: [i, m], caption: `สลับ → ${A[m]} ลงไปอยู่ A[${m}]` });
            i = m;
          }
          snap({ ok: true, caption: `pop() ได้ ${top} ฮีปที่เหลือ = [${A.join(', ')}] ทำงานไม่เกินความสูงของทรี → O(log n)` });
        }
      });
      f[f.length - 1].end = true;
      return f;
    };
    const render = (fr) => {
      const nodes = fr.A.map((v, i) => ({ id: i, label: v, ...pos(i) }));
      const edges = [];
      for (let i = 1; i < fr.A.length; i++) edges.push({ a: Math.floor((i - 1) / 2), b: i });
      const h = fr.A.length ? 32 + Math.floor(Math.log2(fr.A.length)) * 62 + 40 : 100;
      const gv = graphView({ w: W, h: Math.max(h, 110), nodes, edges, r: 19, label: 'ฮีปในรูปทรี' });
      const node = {}, sub = {}, edge = {};
      fr.A.forEach((_, i) => { sub[i] = '[' + i + ']'; });
      (fr.cmp || []).forEach((i) => { node[i] = 'is-cmp'; });
      (fr.hl || []).forEach((i) => { node[i] = fr.cls0 || 'is-cur'; });
      if (fr.ok) fr.A.forEach((_, i) => { node[i] = 'is-ok'; });
      if (fr.swap) { const [a, b] = fr.swap; edge[Math.min(a, b) + '-' + Math.max(a, b)] = 'is-cur'; edge[Math.floor((Math.max(a, b) - 1) / 2) + '-' + Math.max(a, b)] = 'is-cur'; }
      gv.set({ node, sub, edge });
      treeBox.replaceChildren(fr.A.length ? gv.el : el('p', { class: 'muted', style: { padding: '30px', textAlign: 'center' } }, 'ฮีปว่าง'));
      row.replaceChildren(...(fr.A.length ? fr.A.map((v, i) => el('div', { class: 'cellbox' }, el('div', { class: 'cell' + ((fr.hl || []).includes(i) ? ' is-cur' : (fr.cmp || []).includes(i) ? ' is-cmp' : fr.ok ? ' is-ok' : '') }, v), el('span', { class: 'idx' }, `[${i}]`))) : [el('span', { class: 'muted small' }, 'ว่าง')]));
      out.replaceChildren(...(fr.popped.length ? fr.popped.map((v) => el('span', { class: 'ch tok is-ok' }, v)) : [el('span', { class: 'muted small' }, 'ยังไม่มี')]));
    };
    const st = new Stepper(host, { build, render, interval: 1000 });
    $('#hp-run', host).addEventListener('click', () => { st.rebuild(); st.play(); });
    inp.addEventListener('change', () => st.rebuild());
  }

  /* ---------------------------------------------------------
     แบบทดสอบท้ายหน่วยที่ 5
     --------------------------------------------------------- */
  const QUIZ = [
    { q: 'ทรีที่มี 12 โหนด มีกิ่ง (edge) กี่เส้น', options: ['10', '11', '12', '13'], answer: 1,
      explain: 'ทรี n โหนดมี n − 1 กิ่งเสมอ เพราะทุกโหนดยกเว้นรากมีกิ่งเชื่อมกับพ่อ 1 เส้น' },
    { q: 'โหนดที่ไม่มีลูกเรียกว่าอะไร', options: ['ราก (root)', 'ใบ (leaf)', 'พ่อ (parent)', 'พี่น้อง (sibling)'], answer: 1,
      explain: 'ใบคือโหนดปลายสุดที่ไม่มีลูก' },
    { q: 'ไบนารีทรีที่มีความสูง 3 (รากสูง 3) มีโหนดได้มากที่สุดกี่โหนด', options: ['7', '8', '15', '16'], answer: 2,
      explain: '2^(h+1) − 1 = 2^4 − 1 = 15' },
    { q: 'ไบนารีทรีเก็บในอาร์เรย์ (เริ่มที่ 0) โหนดที่ดัชนี 4 มีลูกขวาที่ดัชนีใด', options: ['8', '9', '10', '5'], answer: 2,
      explain: 'ลูกขวา = 2i + 2 = 2×4 + 2 = 10' },
    { q: 'ทรีตัวอย่าง (A มีลูก B, C · B มีลูก D, E · C มีลูกขวา F) ท่องแบบ Preorder ได้ลำดับใด', options: ['A B D E C F', 'D B E A C F', 'D E B F C A', 'A B C D E F'], answer: 0,
      explain: 'V L R: A แล้วทรีซ้าย (B D E) แล้วทรีขวา (C F)' },
    { q: 'ทรีเดียวกัน ท่องแบบ Postorder ได้ลำดับใด', options: ['A B D E C F', 'D B E A C F', 'D E B F C A', 'F C E D B A'], answer: 2,
      explain: 'L R V: ลูกเสร็จก่อนจึงพิมพ์พ่อ ได้ D E B F C A' },
    { q: 'การท่องแบบใดของ BST ได้ข้อมูลเรียงจากน้อยไปมาก', options: ['Preorder', 'Inorder', 'Postorder', 'Level-order'], answer: 1,
      explain: 'Inorder เยี่ยมทรีย่อยซ้าย (ค่าน้อยกว่า) ก่อนตัวเอง แล้วจึงทรีย่อยขวา (ค่ามากกว่า)' },
    { q: 'Level-order ใช้โครงสร้างข้อมูลใดช่วย', options: ['สแตก', 'คิว', 'ฮีป', 'แฮชเทเบิล'], answer: 1,
      explain: 'ใช้คิวเก็บโหนดที่รอเยี่ยม ทำให้เยี่ยมทีละระดับ' },
    { q: 'ใส่ 50, 30, 70, 20, 40 ลงใน BST ว่าง แล้วค้นหา 40 ต้องเปรียบเทียบกี่ครั้ง', options: ['1', '2', '3', '5'], answer: 2,
      explain: '40 < 50 ไปซ้าย (30) → 40 > 30 ไปขวา (40) → เจอ รวม 3 ครั้ง' },
    { q: 'ลบโหนดที่มีลูก 2 ตัวใน BST ต้องนำค่าใดมาแทน', options: ['ลูกซ้าย', 'ค่าน้อยที่สุดในทรีย่อยขวา (successor)', 'ราก', 'ค่ามากที่สุดในทรีย่อยขวา'], answer: 1,
      explain: 'successor คือค่าถัดไปใน Inorder แทนแล้วกฎ BST ยังถูกต้อง (ใช้ค่ามากสุดในทรีย่อยซ้ายก็ได้)' },
    { q: 'ใส่ข้อมูล 1, 2, 3, 4, 5 ที่เรียงแล้วลงใน BST จะได้ทรีแบบใด และค้นหาเป็น Big-O เท่าใด', options: ['ทรีสมดุล O(log n)', 'ทรีเบ้ไปทางขวา O(n)', 'ทรีเบ้ไปทางซ้าย O(log n)', 'ฮีป O(1)'], answer: 1,
      explain: 'ทุกค่ามากกว่าตัวก่อน จึงต่อไปทางขวาเป็นสายยาวเหมือนลิงค์ลิสต์' },
    { q: 'Min-heap [5, 25, 10, 40, 30, 60] หลัง pop() หนึ่งครั้งจะได้อาร์เรย์ใด', options: ['[10, 25, 60, 40, 30]', '[25, 10, 60, 40, 30]', '[10, 25, 30, 40, 60]', '[60, 25, 10, 40, 30]'], answer: 0,
      explain: 'นำ 5 ออก ย้าย 60 ขึ้นราก แล้วสลับกับลูกที่น้อยกว่า (10) ได้ [10, 25, 60, 40, 30]' },
  ];

  demoTerms();
  demoArrTree();
  demoTrav();
  gameTrav();
  demoBST();
  demoExpr();
  demoHeap();
  DSA.quiz('#quiz-u5', QUIZ);
  DSA.initLessonNav(root.querySelector('.lessonnav-in'));
})();
