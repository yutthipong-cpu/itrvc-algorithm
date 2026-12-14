/* =========================================================
   หน่วยที่ 9 ต้นไม้ตัดสินใจ — เนื้อหา แอนิเมชัน เกม และแบบทดสอบ
   ========================================================= */
'use strict';

(() => {
  const { el, svg, Stepper, codeView, py } = DSA;

  const HTML = `
  <section class="wrap unit-hero">
    <p class="crumbs"><a href="#home">ภาพรวมรายวิชา</a> / หน่วยที่ 9</p>
    <p class="eyebrow">หน่วยที่ 9 · สัปดาห์ที่ 9</p>
    <h1>ต้นไม้ตัดสินใจ</h1>
    <p class="lead">เราตัดสินใจด้วยการถามคำถามทีละข้ออยู่ทุกวัน "ฝนตกไหม ถ้าตกก็เอาร่มไป" <b>ต้นไม้ตัดสินใจ (Decision Tree)</b> นำโครงสร้างทรีจากหน่วยที่ 5 มาจัดระเบียบเงื่อนไขเหล่านี้ ใช้ได้ทั้งวิเคราะห์ความต้องการของระบบ เขียนเงื่อนไขในโปรแกรมให้ครบถ้วน และสร้างจากข้อมูลโดยอัตโนมัติ ซึ่งเป็นพื้นฐานของปัญญาประดิษฐ์ (Machine Learning)</p>
    <div class="unit-meta">
      <span>5 ชั่วโมง</span><span>ทฤษฎี 1 · ปฏิบัติ 4</span><span>4 หัวข้อ · 3 แอนิเมชัน · 1 เกม</span><span>ใบงาน 4 · แบบทดสอบ 12 ข้อ</span>
    </div>
    <div class="grid-2" style="margin-top: 12px;">
      <div class="panel">
        <h3>สมรรถนะประจำหน่วย</h3>
        <p class="muted">ใช้ตารางการตัดสินใจและต้นไม้ตัดสินใจวิเคราะห์ปัญหา สร้างต้นไม้จากข้อมูลด้วย Entropy และ Information Gain และแปลงเป็นโปรแกรมได้ (สอดคล้องกับสมรรถนะรายวิชาข้อ 3)</p>
      </div>
      <div class="panel">
        <h3>จุดประสงค์เชิงพฤติกรรม</h3>
        <ol class="numlist small">
          <li><span>บอกองค์ประกอบของต้นไม้ตัดสินใจได้</span></li>
          <li><span>สร้างตารางการตัดสินใจและลดรูปกฎได้</span></li>
          <li><span>แปลงตารางการตัดสินใจเป็นต้นไม้ตัดสินใจได้</span></li>
          <li><span>คำนวณ Entropy และ Information Gain เพื่อเลือกโหนดได้</span></li>
          <li><span>แปลงต้นไม้ตัดสินใจเป็นโปรแกรม if/else ได้</span></li>
        </ol>
      </div>
    </div>
  </section>

  <nav class="lessonnav" aria-label="หัวข้อในหน่วยที่ 9">
    <div class="wrap lessonnav-in">
      <a href="#u9-1"><b>9.1</b>แนวคิดและองค์ประกอบ</a>
      <a href="#u9-2"><b>9.2</b>ตารางการตัดสินใจ</a>
      <a href="#u9-3"><b>9.3</b>สร้างจากข้อมูล</a>
      <a href="#u9-4"><b>9.4</b>แปลงเป็นโปรแกรม</a>
      <a href="#u9-lab"><b>✎</b>ใบงาน</a>
      <a href="#u9-quiz"><b>?</b>แบบทดสอบ</a>
    </div>
  </nav>

  <div class="wrap">

    <section class="lesson" id="u9-1">
      <div class="lesson-h"><span class="lesson-no">9.1</span><h2>แนวคิดและองค์ประกอบของต้นไม้ตัดสินใจ<span class="en">Decision Tree Concepts</span></h2></div>
      <dl class="cols">
        <div class="term"><dt>โหนดราก <small>Root node</small></dt><dd>คำถาม/เงื่อนไขแรกที่ต้องพิจารณา ควรเป็นเงื่อนไขที่แบ่งกรณีได้ดีที่สุด</dd></div>
        <div class="term"><dt>โหนดภายใน <small>Decision node</small></dt><dd>คำถามถัด ๆ ไป ทดสอบค่าของคุณลักษณะ (attribute) หนึ่งตัว</dd></div>
        <div class="term"><dt>กิ่ง <small>Branch</small></dt><dd>คำตอบแต่ละแบบของคำถาม เช่น ใช่/ไม่ใช่ หรือ แดดจัด/มีเมฆ/ฝนตก</dd></div>
        <div class="term"><dt>โหนดใบ <small>Leaf node</small></dt><dd>ผลการตัดสินใจ (การกระทำหรือคลาส) ไม่มีคำถามต่อ</dd></div>
        <div class="term"><dt>เส้นทาง = กฎ <small>Path = Rule</small></dt><dd>ทุกเส้นทางจากรากถึงใบคือกฎ IF … AND … THEN … หนึ่งข้อ ต้นไม้ที่มี k ใบจึงแปลงเป็นกฎได้ k ข้อ</dd></div>
        <div class="term"><dt>ข้อดี <small>Why trees?</small></dt><dd>อ่านง่าย อธิบายเหตุผลได้ ตรวจได้ว่าครบทุกกรณี และแปลงเป็นโค้ดได้ตรงตัว</dd></div>
      </dl>
    </section>

    <section class="lesson" id="u9-2">
      <div class="lesson-h"><span class="lesson-no">9.2</span><h2>ตารางการตัดสินใจและการวิเคราะห์ความต้องการ<span class="en">Decision Table → Decision Tree</span></h2></div>
      <div class="prose">
        <p>เมื่อลูกค้าบอกเงื่อนไขทางธุรกิจมาเป็นข้อความยาว ๆ นักพัฒนามักเขียนโปรแกรมตกหล่นบางกรณี <b>ตารางการตัดสินใจ (Decision Table)</b> ช่วยไล่ให้ครบทุกกรณีอย่างเป็นระบบ: แถวบนคือ<b>เงื่อนไข</b> แถวล่างคือ<b>การกระทำ</b> แต่ละคอลัมน์คือ<b>กฎ</b> 1 ข้อ ถ้ามีเงื่อนไขแบบใช่/ไม่ใช่ k ข้อ จะมีกฎ 2<sup>k</sup> ข้อ แล้วจึง<b>ลดรูป</b>กฎที่ให้ผลเหมือนกันโดยใช้ "–" (ไม่มีผล) ก่อนแปลงเป็นต้นไม้</p>
        <p class="muted small">โจทย์: ร้านค้าออนไลน์ของชมรมคอมพิวเตอร์ "สมาชิกซื้อครบ 500 บาทส่งฟรี ไม่ครบคิด 30 บาททั่วประเทศ ส่วนคนทั่วไปซื้อครบ 500 บาท ในเมืองคิด 30 ต่างจังหวัด 50 ถ้าไม่ครบ ในเมืองคิด 50 ต่างจังหวัด 80"</p>
      </div>
      <figure class="bench" id="demo-dtable">
        <figcaption class="bench-h"><span class="eyebrow">กิจกรรม 9.2</span><b>เลือกเงื่อนไข แล้วดูว่ากฎข้อใดในตาราง เส้นทางใดในต้นไม้ และโค้ดบรรทัดใดทำงาน</b></figcaption>
        <div class="bench-tools">
          <span class="small muted">เงื่อนไข:</span>
          <button class="btn btn-sm tgl" type="button" data-c="0">C1 เป็นสมาชิก: <b>ใช่</b></button>
          <button class="btn btn-sm tgl" type="button" data-c="1">C2 ยอดซื้อ ≥ 500: <b>ใช่</b></button>
          <button class="btn btn-sm tgl" type="button" data-c="2">C3 ส่งต่างจังหวัด: <b>ใช่</b></button>
          <label class="asktoggle" style="margin: 0 0 0 auto;"><input type="checkbox" id="dt-reduce"> แสดงตารางแบบลดรูป</label>
        </div>
        <div class="stage"><div class="stack-v" data-body></div></div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 9.2</h4><ul>
        <li>ตารางการตัดสินใจ: เงื่อนไข k ข้อ (ใช่/ไม่ใช่) → กฎเต็ม 2<sup>k</sup> ข้อ ช่วยตรวจว่าครบทุกกรณี</li>
        <li>ลดรูป: กฎที่ต่างกันแค่เงื่อนไขเดียวแต่ให้ผลเหมือนกัน รวมเป็นกฎเดียวและใส่ "–"</li>
        <li>เงื่อนไขที่ "–" ในหลายกฎควรอยู่ลึกในต้นไม้ ส่วนเงื่อนไขที่สำคัญทุกกรณีควรเป็นราก</li>
      </ul></div>
    </section>

    <section class="lesson" id="u9-3">
      <div class="lesson-h"><span class="lesson-no">9.3</span><h2>สร้างต้นไม้ตัดสินใจจากข้อมูล<span class="en">Entropy · Information Gain · ID3</span></h2></div>
      <div class="prose">
        <p>ถ้าไม่มีใครบอกกฎ แต่มี<b>ข้อมูลในอดีต</b> เราสร้างต้นไม้ได้เองด้วยอัลกอริทึม <b>ID3</b>: ในแต่ละโหนดเลือกคุณลักษณะที่ทำให้ข้อมูลแยกกลุ่มได้ "บริสุทธิ์" ที่สุด วัดความไม่บริสุทธิ์ด้วย <b>Entropy</b> และวัดความดีของการแบ่งด้วย <b>Information Gain</b></p>
      </div>
      <div class="cols">
        <div class="formula">
          <div class="fl">Entropy(S) = − Σ pᵢ log₂ pᵢ</div>
          <div class="fl">2 คลาส: H = −p log₂ p − q log₂ q</div>
          <div class="fl on">ข้อมูลเป็นคลาสเดียวทั้งหมด → H = 0</div>
          <div class="fl on">ครึ่งต่อครึ่ง → H = 1 (ปนกันมากที่สุด)</div>
        </div>
        <div class="formula">
          <div class="fl">Gain(S, A) = H(S) − Σ (|Sᵥ| / |S|) · H(Sᵥ)</div>
          <div class="fl">= Entropy ก่อนแบ่ง − Entropy เฉลี่ยถ่วงน้ำหนักหลังแบ่ง</div>
          <div class="fl on">เลือกคุณลักษณะที่ Gain สูงสุดเป็นโหนด</div>
          <div class="fl on">ทำซ้ำกับแต่ละกิ่ง จนกลุ่มบริสุทธิ์หรือหมดคุณลักษณะ</div>
        </div>
      </div>
      <figure class="bench" id="demo-entropy">
        <figcaption class="bench-h"><span class="eyebrow">กิจกรรม 9.3-ก</span><b>เครื่องวัด Entropy: ปรับจำนวนตัวอย่างแต่ละคลาส</b></figcaption>
        <div class="stage"><div class="ent" data-body></div></div>
      </figure>
      <figure class="bench" id="demo-id3">
        <figcaption class="bench-h"><span class="eyebrow">แอนิเมชัน 9.3-ข</span><b>ID3 ทีละขั้น: ควรนัดเตะฟุตบอลหลังเลิกเรียนไหม (ข้อมูล 14 วัน)</b></figcaption>
        <div class="legend"><span><i class="lg-ok"></i>เล่น</span><span><i class="lg-cmp"></i>ไม่เล่น</span><span><i class="lg-cur"></i>ข้อมูลที่กำลังพิจารณา</span></div>
        <div class="stage" data-stage></div>
        <div data-transport></div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 9.3</h4><ul>
        <li>Entropy วัดความปนกัน: 0 = บริสุทธิ์ · 1 = ปนครึ่งต่อครึ่ง (2 คลาส)</li>
        <li>Information Gain = Entropy ที่ลดลงหลังแบ่ง · ID3 เลือก Gain สูงสุดทีละโหนด (Greedy)</li>
        <li>ต้นไม้ที่ลึกเกินไปจะจำข้อมูลฝึกมากเกินไป (Overfitting) จึงควรจำกัดความลึกหรือตัดแต่งกิ่ง</li>
      </ul></div>
    </section>

    <section class="lesson" id="u9-4">
      <div class="lesson-h"><span class="lesson-no">9.4</span><h2>แปลงต้นไม้ตัดสินใจเป็นโปรแกรม<span class="en">Tree → if / elif / else</span></h2></div>
      <div class="prose">
        <p>โหนดภายในแต่ละโหนดคือ <code>if / elif / else</code> หนึ่งชุด กิ่งคือแต่ละเงื่อนไข และใบคือ <code>return</code> ความลึกของต้นไม้คือจำนวนชั้นของ if ที่ซ้อนกัน อีกวิธีหนึ่งคือเก็บต้นไม้เป็น<b>ข้อมูล</b> (dict ซ้อนกัน) แล้วเขียนฟังก์ชันเดินต้นไม้ ซึ่งเปลี่ยนต้นไม้ได้โดยไม่ต้องแก้โค้ด เหมือนเกมด้านล่างที่ต้นไม้เรียนรู้คำถามใหม่ได้เรื่อย ๆ</p>
      </div>
      <div class="cols">
        <div class="codeblock"><pre>def play_football(sky, humidity, wind):
    if sky == "แดดจัด":
        if humidity == "สูง":
            return "ไม่เล่น"
        else:
            return "เล่น"
    elif sky == "มีเมฆ":
        return "เล่น"
    else:                         # ฝนตก
        if wind == "แรง":
            return "ไม่เล่น"
        else:
            return "เล่น"</pre></div>
        <div class="codeblock"><pre>TREE = {"ถาม": "sky", "กิ่ง": {
    "แดดจัด": {"ถาม": "humidity", "กิ่ง": {
        "สูง": "ไม่เล่น", "ปกติ": "เล่น"}},
    "มีเมฆ": "เล่น",
    "ฝนตก": {"ถาม": "wind", "กิ่ง": {
        "แรง": "ไม่เล่น", "อ่อน": "เล่น"}},
}}

def classify(tree, sample):
    while isinstance(tree, dict):          # ยังไม่ถึงใบ
        tree = tree["กิ่ง"][sample[tree["ถาม"]]]
    return tree</pre></div>
      </div>
      <figure class="bench" id="game-animal">
        <figcaption class="bench-h"><span class="eyebrow">เกม 9.4</span><b>ทายใจสัตว์: คิดถึงสัตว์ 1 ชนิด แล้วตอบคำถาม ถ้าคอมพิวเตอร์ทายผิด จงสอนคำถามใหม่ให้ต้นไม้เติบโต</b></figcaption>
        <div class="stage"><div class="gamebox" data-game></div></div>
      </figure>
      <div class="recap"><h4>สรุปหัวข้อ 9.4</h4><ul>
        <li>โหนดภายใน = if/elif/else · กิ่ง = เงื่อนไข · ใบ = return · จำนวนใบ = จำนวนกฎ</li>
        <li>เก็บต้นไม้เป็นข้อมูล (dict ซ้อนกัน) ทำให้แก้หรือขยายต้นไม้ได้โดยไม่ต้องแก้โค้ด</li>
        <li>การเดินจากรากถึงใบใช้เวลา O(ความลึก) ต้นไม้สมดุลจึงถามน้อยข้อกว่า</li>
      </ul></div>
    </section>

    <section class="lesson" id="u9-lab">
      <div class="lesson-h"><span class="lesson-no">LAB</span><h2>ใบงานปฏิบัติ หน่วยที่ 9<span class="en">ภาษา Python · ปฏิบัติ 4 ชั่วโมง</span></h2></div>
      <div class="prose" style="margin-bottom: 18px;">
        <p>ทำใบงานเป็นกลุ่ม 2–3 คน ใบงาน 9.1 ให้เขียนตารางการตัดสินใจด้วยมือก่อนเขียนโปรแกรม ใบงาน 9.2–9.3 คำนวณ Entropy ของรากด้วยเครื่องคิดเลขก่อน แล้วตรวจกับโปรแกรม</p>
      </div>
      <div class="labs">
        <details class="lab" open>
          <summary><span class="lab-no">9.1</span><span class="lab-t">จากตารางการตัดสินใจสู่โปรแกรม<small>เขียนฟังก์ชันค่าส่งสินค้า แล้วทดสอบครบทุกกฎ</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>รันโปรแกรม ตรวจว่าผลตรงกับตารางในกิจกรรม 9.2 ทุกกฎ</li><li>ลูกค้าเพิ่มเงื่อนไข "C4 ใช้คูปอง: ลดค่าส่ง 20 บาท แต่ไม่ต่ำกว่า 0" จงเขียนตารางใหม่ (กี่กฎ) แล้วแก้ฟังก์ชัน</li><li>คำถาม: ทำไมการทดสอบครบทุกกฎในตารางจึงสำคัญกับงานจริง</li></ol>
            <div class="codeblock"><pre>from itertools import product

def shipping(member, total_500, upcountry):
    if member:
        if total_500:
            return 0
        else:
            return 30
    else:
        if total_500:
            return 50 if upcountry else 30
        else:
            return 80 if upcountry else 50

EXPECTED = {                              # จากตารางการตัดสินใจแบบเต็ม 8 กฎ
    (True, True, True): 0,   (True, True, False): 0,
    (True, False, True): 30, (True, False, False): 30,
    (False, True, True): 50, (False, True, False): 30,
    (False, False, True): 80, (False, False, False): 50,
}

yn = lambda b: "Y" if b else "N"
print("C1 C2 C3 | ค่าส่ง")
for rule in product([True, False], repeat=3):
    got = shipping(*rule)
    assert got == EXPECTED[rule], rule
    print(" ".join(f"{yn(c):2}" for c in rule), "|", got)
print("ผ่านครบ", len(EXPECTED), "กฎ")</pre></div>
          </div>
        </details>
        <details class="lab">
          <summary><span class="lab-no">9.2</span><span class="lab-t">คำนวณ Entropy และ Information Gain<small>ใช้ข้อมูลฟุตบอล 14 วันเดียวกับแอนิเมชัน 9.3-ข</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>คำนวณ Entropy(S) ด้วยมือ (9 เล่น 5 ไม่เล่น) แล้วตรวจกับโปรแกรม</li><li>รันโปรแกรม ตรวจว่า Gain ของแต่ละคุณลักษณะตรงกับแอนิเมชัน</li><li>คำถาม: ถ้าเพิ่มคุณลักษณะ "วันที่" (ไม่ซ้ำกันเลย) Gain จะสูงสุด เพราะเหตุใด และเป็นปัญหาอย่างไร</li></ol>
            <div class="codeblock"><pre>from math import log2
from collections import Counter

COLS = ["sky", "temp", "humidity", "wind", "play"]
ROWS = """แดดจัด ร้อน สูง อ่อน ไม่เล่น
แดดจัด ร้อน สูง แรง ไม่เล่น
มีเมฆ ร้อน สูง อ่อน เล่น
ฝนตก อุ่น สูง อ่อน เล่น
ฝนตก เย็น ปกติ อ่อน เล่น
ฝนตก เย็น ปกติ แรง ไม่เล่น
มีเมฆ เย็น ปกติ แรง เล่น
แดดจัด อุ่น สูง อ่อน ไม่เล่น
แดดจัด เย็น ปกติ อ่อน เล่น
ฝนตก อุ่น ปกติ อ่อน เล่น
แดดจัด อุ่น ปกติ แรง เล่น
มีเมฆ อุ่น สูง แรง เล่น
มีเมฆ ร้อน ปกติ อ่อน เล่น
ฝนตก อุ่น สูง แรง ไม่เล่น"""
DATA = [dict(zip(COLS, line.split())) for line in ROWS.splitlines()]

def entropy(rows, target="play"):
    n = len(rows)
    counts = Counter(r[target] for r in rows)
    return -sum(c / n * log2(c / n) for c in counts.values())

def gain(rows, attr, target="play"):
    n = len(rows)
    after = 0
    for v in set(r[attr] for r in rows):
        sub = [r for r in rows if r[attr] == v]
        after += len(sub) / n * entropy(sub, target)
    return entropy(rows, target) - after

print(f"Entropy(S) = {entropy(DATA):.3f}")            # 0.940
for a in ["sky", "temp", "humidity", "wind"]:
    print(f"Gain(S, {a:8}) = {gain(DATA, a):.3f}")
# sky 0.247 · temp 0.029 · humidity 0.152 · wind 0.048</pre></div>
          </div>
        </details>
        <details class="lab">
          <summary><span class="lab-no">9.3</span><span class="lab-t">สร้างต้นไม้ด้วย ID3 แบบเรียกซ้ำ<small>สร้างต้นไม้เป็น dict ซ้อนกัน พิมพ์ต้นไม้ และทำนายวันใหม่</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>ต่อจากใบงาน 9.2 (ใช้ DATA, entropy, gain เดิม) แล้วรันส่วนนี้</li><li>เปรียบเทียบต้นไม้ที่พิมพ์ได้กับแอนิเมชัน 9.3-ข</li><li>เพิ่มพารามิเตอร์ <code>max_depth</code> ถ้าถึงความลึกที่กำหนดให้ตอบคลาสที่มากที่สุดในกลุ่มนั้น</li></ol>
            <div class="codeblock"><pre>from math import log2
from collections import Counter

COLS = ["sky", "temp", "humidity", "wind", "play"]
ROWS = """แดดจัด ร้อน สูง อ่อน ไม่เล่น
แดดจัด ร้อน สูง แรง ไม่เล่น
มีเมฆ ร้อน สูง อ่อน เล่น
ฝนตก อุ่น สูง อ่อน เล่น
ฝนตก เย็น ปกติ อ่อน เล่น
ฝนตก เย็น ปกติ แรง ไม่เล่น
มีเมฆ เย็น ปกติ แรง เล่น
แดดจัด อุ่น สูง อ่อน ไม่เล่น
แดดจัด เย็น ปกติ อ่อน เล่น
ฝนตก อุ่น ปกติ อ่อน เล่น
แดดจัด อุ่น ปกติ แรง เล่น
มีเมฆ อุ่น สูง แรง เล่น
มีเมฆ ร้อน ปกติ อ่อน เล่น
ฝนตก อุ่น สูง แรง ไม่เล่น"""
DATA = [dict(zip(COLS, line.split())) for line in ROWS.splitlines()]

def entropy(rows):
    n = len(rows)
    return -sum(c / n * log2(c / n) for c in Counter(r["play"] for r in rows).values())

def gain(rows, a):
    n = len(rows)
    return entropy(rows) - sum(
        len(sub) / n * entropy(sub)
        for v in set(r[a] for r in rows)
        for sub in [[r for r in rows if r[a] == v]])

def id3(rows, attrs):
    labels = Counter(r["play"] for r in rows)
    if len(labels) == 1 or not attrs:          # บริสุทธิ์ หรือหมดคุณลักษณะ
        return labels.most_common(1)[0][0]
    best = max(attrs, key=lambda a: gain(rows, a))
    rest = [a for a in attrs if a != best]
    return {"ถาม": best, "กิ่ง": {
        v: id3([r for r in rows if r[best] == v], rest)
        for v in sorted(set(r[best] for r in rows))}}

def show(tree, indent=""):
    if not isinstance(tree, dict):
        print(indent + "→ " + tree)
        return
    for v, sub in tree["กิ่ง"].items():
        print(f"{indent}{tree['ถาม']} = {v}")
        show(sub, indent + "    ")

def classify(tree, sample):
    while isinstance(tree, dict):
        tree = tree["กิ่ง"][sample[tree["ถาม"]]]
    return tree

tree = id3(DATA, ["sky", "temp", "humidity", "wind"])
show(tree)
print(classify(tree, {"sky": "แดดจัด", "temp": "เย็น", "humidity": "สูง", "wind": "แรง"}))  # ไม่เล่น
print(classify(tree, {"sky": "ฝนตก", "temp": "อุ่น", "humidity": "สูง", "wind": "อ่อน"}))   # เล่น</pre></div>
          </div>
        </details>
        <details class="lab">
          <summary><span class="lab-no">9.4</span><span class="lab-t">งานเสริม: scikit-learn<small>สร้างต้นไม้ด้วยไลบรารีจริง (ต้องติดตั้ง: pip install scikit-learn)</small></span><span class="lab-chev">›</span></summary>
          <div class="lab-body">
            <ol><li>ติดตั้ง scikit-learn แล้วรันโปรแกรม เทียบต้นไม้กับใบงาน 9.3</li><li>ลอง <code>max_depth=1</code> แล้วดูว่าความแม่นยำบนข้อมูลฝึกลดลงเท่าใด</li><li>คำถาม: ทำไมต้นไม้ของ scikit-learn จึงถามแบบ "≤ 0.5" (แบ่ง 2 กิ่งเสมอ) ต่างจาก ID3</li></ol>
            <div class="codeblock"><pre>DATA = [
    ("แดดจัด", "สูง", "อ่อน", 0), ("แดดจัด", "สูง", "แรง", 0), ("มีเมฆ", "สูง", "อ่อน", 1),
    ("ฝนตก", "สูง", "อ่อน", 1), ("ฝนตก", "ปกติ", "อ่อน", 1), ("ฝนตก", "ปกติ", "แรง", 0),
    ("มีเมฆ", "ปกติ", "แรง", 1), ("แดดจัด", "สูง", "อ่อน", 0), ("แดดจัด", "ปกติ", "อ่อน", 1),
    ("ฝนตก", "ปกติ", "อ่อน", 1), ("แดดจัด", "ปกติ", "แรง", 1), ("มีเมฆ", "สูง", "แรง", 1),
    ("มีเมฆ", "ปกติ", "อ่อน", 1), ("ฝนตก", "สูง", "แรง", 0),
]
FEATURES = ["แดดจัด", "มีเมฆ", "ฝนตก", "ความชื้นสูง", "ลมแรง"]

def encode(sky, hum, wind):              # One-hot: แปลงข้อความเป็นตัวเลข 0/1
    return [int(sky == "แดดจัด"), int(sky == "มีเมฆ"), int(sky == "ฝนตก"),
            int(hum == "สูง"), int(wind == "แรง")]

X = [encode(*r[:3]) for r in DATA]
y = [r[3] for r in DATA]
try:
    from sklearn.tree import DecisionTreeClassifier, export_text
    clf = DecisionTreeClassifier(criterion="entropy", random_state=0).fit(X, y)
    print(export_text(clf, feature_names=FEATURES))
    print("ความแม่นยำบนข้อมูลฝึก =", clf.score(X, y))
    print("แดดจัด ความชื้นปกติ ลมแรง →", ["ไม่เล่น", "เล่น"][clf.predict([encode("แดดจัด", "ปกติ", "แรง")])[0]])
except ImportError:
    print("ยังไม่ได้ติดตั้ง scikit-learn: pip install scikit-learn")</pre></div>
          </div>
        </details>
      </div>
      <h3 style="margin: 26px 0 12px;">เกณฑ์การประเมินใบงาน</h3>
      <div class="tbl-wrap">
        <table class="t">
          <thead><tr><th>ประเด็น</th><th class="num">คะแนน</th><th>สิ่งที่ดู</th></tr></thead>
          <tbody>
            <tr><td>ความถูกต้องของโปรแกรม</td><td class="num">40</td><td>รันได้ ผลตรงตามคอมเมนต์ ส่วนที่แก้เพิ่มทำงานถูกต้อง</td></tr>
            <tr><td>ตารางและการคำนวณด้วยมือ</td><td class="num">20</td><td>ตารางการตัดสินใจครบและลดรูปถูก Entropy/Gain ของรากถูกต้อง</td></tr>
            <tr><td>การวิเคราะห์และอธิบาย</td><td class="num">20</td><td>คำตอบท้ายใบงาน เปรียบเทียบต้นไม้และอธิบาย Overfitting</td></tr>
            <tr><td>กิจนิสัย</td><td class="num">20</td><td>ความรับผิดชอบ ส่งตรงเวลา การทำงานเป็นทีม การสื่อสาร</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson" id="u9-quiz">
      <div class="lesson-h"><span class="lesson-no">QUIZ</span><h2>แบบทดสอบท้ายหน่วยที่ 9<span class="en">12 ข้อ · ตอบแล้วเห็นเฉลยทันที · เกณฑ์ผ่าน 70%</span></h2></div>
      <div id="quiz-u9"></div>
      <div class="next-unit">
        <div><p class="eyebrow">หน่วยถัดไป</p><h3>หน่วยที่ 10 บูรณาการการพัฒนาโปรแกรม</h3><p class="small muted">สัปดาห์ที่ 10 · โครงงานที่ใช้ทุกอย่างที่เรียนมา</p></div>
        <a class="btn btn-primary" href="#unit-10">เริ่มหน่วยที่ 10</a>
      </div>
    </section>
  </div>
  <footer class="wrap foot">
    <a href="#unit-8">← หน่วยที่ 8</a>
    <span>หน่วยที่ 9 · 31900-0005 โครงสร้างข้อมูลและอัลกอริทึม</span>
    <a href="#home">กลับหน้าภาพรวมรายวิชา</a>
  </footer>`;

  const root = DSA.mount('unit-9', HTML);
  if (!root) return;
  const $ = (s, r = root) => r.querySelector(s);
  const stageOf = (host) => host.querySelector('[data-stage]');
  const H2 = (p, q) => [p, q].filter((x) => x > 0).reduce((s, x) => s - x * Math.log2(x), 0);
  const ent = (counts) => { const n = counts.reduce((a, b) => a + b, 0); return n ? counts.filter((c) => c > 0).reduce((s, c) => s - (c / n) * Math.log2(c / n), 0) : 0; };
  const f3 = (x) => (Math.abs(x) < 5e-10 ? '0' : x.toFixed(3));

  /* ---------- ตัววาดต้นไม้แบบกล่องข้อความ ----------
     T = { root, n: { id: { label, tone: ''|'yes'|'no', kids: [{ label, to }] } } } */
  function drawTree(T, { hl = new Set(), cur = null, dim = new Set(), slot = 118, gap = 84 } = {}) {
    const P = {};
    let leaf = 0, maxD = 0;
    const walk = (id, d) => {
      const x = T.n[id];
      maxD = Math.max(maxD, d);
      if (!x.kids || !x.kids.length) { P[id] = { lx: leaf++, d }; return P[id].lx; }
      const xs = x.kids.map((k) => walk(k.to, d + 1));
      P[id] = { lx: (xs[0] + xs[xs.length - 1]) / 2, d };
      return P[id].lx;
    };
    if (T.root == null) return el('div', { class: 'muted small', style: { padding: '24px', textAlign: 'center' } }, 'ยังไม่มีต้นไม้');
    walk(T.root, 0);
    const W = Math.max(slot * leaf, 260), H = 40 + maxD * gap + 40;
    const s = svg('svg', { class: 'dtree', viewBox: `0 0 ${W} ${H}`, width: W, role: 'img', 'aria-label': 'ต้นไม้ตัดสินใจ' });
    const pos = (id) => ({ x: (P[id].lx + 0.5) * (W / leaf), y: 26 + P[id].d * gap });
    const gE = svg('g'), gN = svg('g');
    Object.keys(P).forEach((id) => {
      const x = T.n[id], a = pos(id);
      (x.kids || []).forEach((k) => {
        const b = pos(k.to);
        const on = hl.has(id) && hl.has(k.to);
        gE.append(svg('line', { class: 'dt-e' + (on ? ' on' : '') + (dim.has(k.to) ? ' dim' : ''), x1: a.x, y1: a.y + 15, x2: b.x, y2: b.y - 15 }));
        const mx = (a.x + b.x) / 2, my = (a.y + 15 + b.y - 15) / 2;
        const w = Math.max(30, k.label.length * 8 + 12);
        gE.append(svg('g', { class: 'dt-el' + (on ? ' on' : '') + (dim.has(k.to) ? ' dim' : '') }, svg('rect', { x: mx - w / 2, y: my - 10, width: w, height: 20, rx: 10 }), svg('text', { x: mx, y: my + 1 }, k.label)));
      });
      const w = Math.max(54, x.label.length * 9 + 22);
      gN.append(svg('g', { class: 'dt-n ' + (x.kids && x.kids.length ? 'q' : 'leaf ' + (x.tone || '')) + (hl.has(id) ? ' on' : '') + (cur === id ? ' cur' : '') + (dim.has(id) ? ' dim' : ''), 'data-id': id },
        svg('rect', { x: a.x - w / 2, y: a.y - 16, width: w, height: 32, rx: x.kids && x.kids.length ? 8 : 16 }), svg('text', { x: a.x, y: a.y + 1 }, x.label)));
    });
    s.append(gE, gN);
    return s;
  }

  /* ---------------------------------------------------------
     9.2 ตารางการตัดสินใจ ↔ ต้นไม้ ↔ โค้ด
     --------------------------------------------------------- */
  function demoDTable() {
    const host = $('#demo-dtable'); if (!host) return;
    const body = $('[data-body]', host);
    const chk = $('#dt-reduce', host);
    const C = [true, true, true];
    const cost = (m, t, u) => (m ? (t ? 0 : 30) : t ? (u ? 50 : 30) : u ? 80 : 50);
    const FULL = [];
    [true, false].forEach((a) => [true, false].forEach((b) => [true, false].forEach((c) => FULL.push({ c: [a, b, c], act: cost(a, b, c) }))));
    const RED = [
      { c: [true, true, null], act: 0 }, { c: [true, false, null], act: 30 },
      { c: [false, true, true], act: 50 }, { c: [false, true, false], act: 30 },
      { c: [false, false, true], act: 80 }, { c: [false, false, false], act: 50 },
    ];
    const T = { root: 'c1', n: {
      c1: { label: 'เป็นสมาชิก?', kids: [{ label: 'ใช่', to: 'm2' }, { label: 'ไม่ใช่', to: 'g2' }] },
      m2: { label: 'ยอด ≥ 500?', kids: [{ label: 'ใช่', to: 'a0' }, { label: 'ไม่ใช่', to: 'a30' }] },
      g2: { label: 'ยอด ≥ 500?', kids: [{ label: 'ใช่', to: 'g3y' }, { label: 'ไม่ใช่', to: 'g3n' }] },
      g3y: { label: 'ต่างจังหวัด?', kids: [{ label: 'ใช่', to: 'b50' }, { label: 'ไม่ใช่', to: 'b30' }] },
      g3n: { label: 'ต่างจังหวัด?', kids: [{ label: 'ใช่', to: 'c80' }, { label: 'ไม่ใช่', to: 'c50' }] },
      a0: { label: 'ส่งฟรี', tone: 'yes' }, a30: { label: '30 บาท' }, b50: { label: '50 บาท' }, b30: { label: '30 บาท' }, c80: { label: '80 บาท', tone: 'no' }, c50: { label: '50 บาท' },
    } };
    const CODE = py('def shipping(member, total_500, upcountry):\n    if member:\n        if total_500:\n            return 0\n        else:\n            return 30\n    else:\n        if total_500:\n            return 50 if upcountry else 30\n        else:\n            return 80 if upcountry else 50');
    const code = codeView(CODE, 'โค้ด Python ที่แปลงจากต้นไม้');
    const tblBox = el('div', { class: 'scroll-x' });
    const treeBox = el('div', { class: 'scroll-x dtree-box' });
    const out = el('div', { class: 'dt-out' });
    body.append(tblBox, el('div', { class: 'split' }, el('div', { class: 'stack-v' }, treeBox, out), code.el));
    const btns = [...host.querySelectorAll('.tgl')];
    const NAMES = ['C1 เป็นสมาชิก', 'C2 ยอดซื้อ ≥ 500', 'C3 ส่งต่างจังหวัด'];
    function draw() {
      btns.forEach((b, k) => { b.classList.toggle('on', C[k]); b.querySelector('b').textContent = C[k] ? 'ใช่' : 'ไม่ใช่'; });
      const rules = chk.checked ? RED : FULL;
      const hit = rules.findIndex((r) => r.c.every((v, k) => v == null || v === C[k]));
      const yn = (v) => (v == null ? '–' : v ? 'Y' : 'N');
      tblBox.replaceChildren(el('table', { class: 'dtab9' },
        el('thead', {}, el('tr', {}, el('th', {}, chk.checked ? `ตารางลดรูป (${rules.length} กฎ)` : `ตารางเต็ม (2³ = ${rules.length} กฎ)`), ...rules.map((_, i) => el('th', { class: i === hit ? 'hit' : '' }, 'กฎ ' + (i + 1))))),
        el('tbody', {},
          ...NAMES.map((nm, k) => el('tr', {}, el('th', {}, nm), ...rules.map((r, i) => el('td', { class: (i === hit ? 'hit ' : '') + (r.c[k] == null ? 'dc' : '') }, yn(r.c[k]))))),
          el('tr', { class: 'act' }, el('th', {}, 'การกระทำ: ค่าส่ง'), ...rules.map((r, i) => el('td', { class: i === hit ? 'hit' : '' }, r.act ? r.act + ' ฿' : 'ฟรี'))))));
      const path = ['c1'];
      if (C[0]) { path.push('m2', C[1] ? 'a0' : 'a30'); } else { path.push('g2'); if (C[1]) path.push('g3y', C[2] ? 'b50' : 'b30'); else path.push('g3n', C[2] ? 'c80' : 'c50'); }
      treeBox.replaceChildren(drawTree(T, { hl: new Set(path), cur: path[path.length - 1], slot: 104 }));
      const a = cost(...C);
      out.innerHTML = `<b>ค่าส่ง = ${a ? a + ' บาท' : 'ฟรี'}</b><span>ตรงกับกฎข้อ ${hit + 1} · ถามไป ${path.length - 1} คำถาม${C[0] ? ' (สมาชิกไม่ต้องถามเรื่องพื้นที่ จึงเป็น "–" ในตาราง)' : ''}</span>`;
      const line = C[0] ? (C[1] ? 4 : 6) : C[1] ? 9 : 11;
      code.set(line);
    }
    btns.forEach((b, k) => b.addEventListener('click', () => { C[k] = !C[k]; draw(); }));
    chk.addEventListener('change', draw);
    draw();
  }

  /* ---------------------------------------------------------
     9.3-ก เครื่องวัด Entropy
     --------------------------------------------------------- */
  function demoEntropy() {
    const host = $('#demo-entropy'); if (!host) return;
    const body = $('[data-body]', host);
    let yes = 9, no = 5;
    const W = 300, Hh = 150, pad = 26;
    const curve = (() => { const pts = []; for (let i = 0; i <= 100; i++) { const p = i / 100; pts.push(`${pad + p * (W - 2 * pad)},${Hh - pad - H2(p, 1 - p) * (Hh - 2 * pad)}`); } return pts.join(' '); })();
    const plot = el('div');
    const fx = el('div', { class: 'formula' });
    const ctl = (label, get, set, cls) => {
      const v = el('b', { class: 'ent-v ' + cls }, get());
      const mk = (d, t) => el('button', { class: 'btn btn-sm', type: 'button', onclick: () => { set(Math.max(0, Math.min(20, get() + d))); draw(); } }, t);
      return { el: el('div', { class: 'ent-ctl' }, el('span', {}, label), mk(-1, '−'), v, mk(1, '+')), v };
    };
    const cY = ctl('เล่น', () => yes, (x) => { yes = x; }, 'y');
    const cN = ctl('ไม่เล่น', () => no, (x) => { no = x; }, 'n');
    const presets = el('div', { class: 'ent-pre' }, ...[[9, 5, 'ข้อมูลทั้งหมด'], [4, 0, 'มีเมฆ'], [2, 3, 'แดดจัด'], [5, 5, 'ครึ่งต่อครึ่ง']].map(([a, b, t]) => el('button', { class: 'btn btn-sm', type: 'button', onclick: () => { yes = a; no = b; draw(); } }, `${t} (${a}/${b})`)));
    body.append(el('div', { class: 'stack-v' }, el('div', { class: 'ent-ctls' }, cY.el, cN.el), presets, fx), plot);
    function draw() {
      cY.v.textContent = yes; cN.v.textContent = no;
      const n = yes + no;
      const p = n ? yes / n : 0, q = n ? no / n : 0;
      const h = ent([yes, no]);
      const s = svg('svg', { class: 'ent-plot', viewBox: `0 0 ${W} ${Hh}`, role: 'img', 'aria-label': 'กราฟ Entropy' },
        svg('line', { class: 'ax', x1: pad, y1: Hh - pad, x2: W - pad, y2: Hh - pad }), svg('line', { class: 'ax', x1: pad, y1: pad, x2: pad, y2: Hh - pad }),
        svg('polyline', { class: 'cv', points: curve }),
        svg('text', { class: 'lb', x: pad, y: Hh - 8 }, '0'), svg('text', { class: 'lb', x: W - pad, y: Hh - 8 }, '1'), svg('text', { class: 'lb', x: W / 2, y: Hh - 8 }, 'p (สัดส่วน "เล่น")'),
        svg('text', { class: 'lb', x: pad - 12, y: pad + 4 }, '1'), svg('text', { class: 'lb', x: pad - 12, y: Hh - pad }, '0'),
        n ? svg('circle', { class: 'dot', cx: pad + p * (W - 2 * pad), cy: Hh - pad - h * (Hh - 2 * pad), r: 7 }) : null);
      plot.replaceChildren(s);
      fx.replaceChildren(
        el('div', { class: 'fl' }, `p = ${yes}/${n || 0} = ${f3(p)} · q = ${no}/${n || 0} = ${f3(q)}`),
        el('div', { class: 'fl' }, n ? `H = ${[p, q].filter((x) => x > 0).map((x) => `−${f3(x)}×log₂(${f3(x)})`).join(' ')}` : 'ไม่มีข้อมูล'),
        el('div', { class: 'fl on' }, el('span', {}, 'H = '), el('b', {}, f3(h)), el('span', {}, h === 0 ? '  บริสุทธิ์ (ทุกตัวคลาสเดียวกัน)' : h > 0.99 ? '  ปนกันมากที่สุด' : '')));
    }
    draw();
  }

  /* ---------------------------------------------------------
     9.3-ข ID3 ทีละขั้น
     --------------------------------------------------------- */
  const ATTRS = [['sky', 'ท้องฟ้า'], ['temp', 'อุณหภูมิ'], ['hum', 'ความชื้น'], ['wind', 'ลม']];
  const ANAME = Object.fromEntries(ATTRS);
  const RAW = `แดดจัด ร้อน สูง อ่อน N
แดดจัด ร้อน สูง แรง N
มีเมฆ ร้อน สูง อ่อน Y
ฝนตก อุ่น สูง อ่อน Y
ฝนตก เย็น ปกติ อ่อน Y
ฝนตก เย็น ปกติ แรง N
มีเมฆ เย็น ปกติ แรง Y
แดดจัด อุ่น สูง อ่อน N
แดดจัด เย็น ปกติ อ่อน Y
ฝนตก อุ่น ปกติ อ่อน Y
แดดจัด อุ่น ปกติ แรง Y
มีเมฆ อุ่น สูง แรง Y
มีเมฆ ร้อน ปกติ อ่อน Y
ฝนตก อุ่น สูง แรง N`;
  const DATA = RAW.split('\n').map((l, i) => { const [sky, temp, hum, wind, y] = l.trim().split(/\s+/); return { i: i + 1, sky, temp, hum, wind, y: y === 'Y' }; });
  const VALUES = { sky: ['แดดจัด', 'มีเมฆ', 'ฝนตก'], temp: ['ร้อน', 'อุ่น', 'เย็น'], hum: ['สูง', 'ปกติ'], wind: ['อ่อน', 'แรง'] };
  const yn = (rows) => [rows.filter((r) => r.y).length, rows.filter((r) => !r.y).length];
  function gainOf(rows, a) {
    const n = rows.length;
    const h = ent(yn(rows));
    const parts = VALUES[a].map((v) => { const sub = rows.filter((r) => r[a] === v); const [y, nn] = yn(sub); return { v, n: sub.length, y, no: nn, h: ent([y, nn]) }; }).filter((p) => p.n > 0);
    const after = parts.reduce((s, p) => s + (p.n / n) * p.h, 0);
    return { a, h, parts, after, g: h - after };
  }

  function demoID3() {
    const host = $('#demo-id3'); if (!host) return;
    const tbl = el('div', { class: 'scroll-x' });
    const calc = el('div', { class: 'id3-calc' });
    const treeBox = el('div', { class: 'scroll-x dtree-box' });
    stageOf(host).append(el('div', { class: 'split' }, tbl, el('div', { class: 'stack-v' }, calc, treeBox)));
    const build = () => {
      const T = { root: null, n: {} };
      const f = [];
      let nid = 0, asked = 0;
      const snapT = () => ({ root: T.root, n: JSON.parse(JSON.stringify(T.n)) });
      const grow = (rows, attrs, parent, branch, path) => {
        const id = 'n' + (nid++);
        T.n[id] = { label: '?', kids: [] };
        if (parent == null) T.root = id; else T.n[parent].kids.push({ label: branch, to: id });
        const [y, n] = yn(rows);
        const h = ent([y, n]);
        const where = path.length ? path.join(' และ ') : 'ข้อมูลทั้งหมด';
        let ask = null;
        if (asked === 0) { asked++; ask = { q: `ข้อมูลชุดนี้มี เล่น ${y} วัน ไม่เล่น ${n} วัน Entropy ประมาณเท่าใด`, options: ['0', '0.5', '0.94', '1'], answer: 2, explain: `−(9/14)log₂(9/14) − (5/14)log₂(5/14) = ${f3(h)}` }; }
        if (h === 0) {
          T.n[id] = { label: y ? 'เล่น' : 'ไม่เล่น', tone: y ? 'yes' : 'no', kids: [] };
          let ask2 = null;
          if (asked === 2) { asked++; ask2 = { q: `กลุ่ม "${where}" มีเล่น ${y} ไม่เล่น ${n} ต้องแบ่งต่อหรือไม่`, options: ['ไม่ต้อง เป็นใบได้เลย', 'ต้องแบ่งต่อ'], answer: 0, explain: 'Entropy = 0 ทุกตัวเป็นคลาสเดียวกันแล้ว' }; }
          f.push({ rows: rows.map((r) => r.i), T: snapT(), cur: id, ask: ask2, lines: [`${where}: เล่น ${y} · ไม่เล่น ${n}`, `Entropy = ${f3(h)} → บริสุทธิ์`], caption: `กลุ่ม <b>${where}</b> (${rows.length} วัน) เป็นคลาสเดียวกันหมด Entropy = 0 → สร้าง<b>ใบ "${y ? 'เล่น' : 'ไม่เล่น'}"</b>` });
          return;
        }
        f.push({ rows: rows.map((r) => r.i), T: snapT(), cur: id, ask, lines: [`${where}: เล่น ${y} · ไม่เล่น ${n}`, `H(S) = −(${y}/${rows.length})log₂(${y}/${rows.length}) − (${n}/${rows.length})log₂(${n}/${rows.length}) = ${f3(h)}`], caption: `พิจารณา <b>${where}</b> ${rows.length} วัน: Entropy = ${f3(h)} ยังปนกัน ต้องเลือกคำถามมาแบ่ง` });
        const gs = attrs.map((a) => gainOf(rows, a));
        gs.forEach((g) => {
          f.push({ rows: rows.map((r) => r.i), color: g.a, T: snapT(), cur: id, gs: gs.slice(0, gs.indexOf(g) + 1), lines: [
            `แบ่งด้วย ${ANAME[g.a]}:`,
            ...g.parts.map((p) => `  ${p.v}: เล่น ${p.y} ไม่เล่น ${p.no} → H = ${f3(p.h)}`),
            `เฉลี่ยหลังแบ่ง = ${g.parts.map((p) => `${p.n}/${rows.length}×${f3(p.h)}`).join(' + ')} = ${f3(g.after)}`,
            `Gain = ${f3(g.h)} − ${f3(g.after)} = ${f3(g.g)}`], caption: `ลองแบ่งด้วย <b>${ANAME[g.a]}</b> → Information Gain = <b>${f3(g.g)}</b>` });
        });
        const best = gs.reduce((b, g) => (g.g > b.g + 1e-12 ? g : b), gs[0]);
        let ask3 = null;
        if (asked === 1) { asked++; const opts = gs.map((g) => ANAME[g.a]); ask3 = { q: 'จาก Gain ที่คำนวณได้ ควรเลือกคุณลักษณะใดเป็นโหนดนี้', options: opts, answer: opts.indexOf(ANAME[best.a]), explain: `${ANAME[best.a]} มี Gain สูงสุด = ${f3(best.g)}` }; }
        T.n[id] = { label: ANAME[best.a] + '?', kids: [] };
        f.push({ rows: rows.map((r) => r.i), color: best.a, T: snapT(), cur: id, gs, best: best.a, ask: ask3, lines: gs.map((g) => `Gain(${ANAME[g.a]}) = ${f3(g.g)}${g === best ? '  ← สูงสุด' : ''}`), caption: `เลือก <b>${ANAME[best.a]}</b> (Gain สูงสุด ${f3(best.g)}) เป็นโหนด แล้วแตกกิ่งตามค่า: ${best.parts.map((p) => p.v).join(', ')}` });
        const rest = attrs.filter((a) => a !== best.a);
        best.parts.forEach((p) => grow(rows.filter((r) => r[best.a] === p.v), rest, id, p.v, [...path, `${ANAME[best.a]} = ${p.v}`]));
      };
      grow(DATA, ATTRS.map((a) => a[0]), null, null, []);
      const leaves = Object.values(T.n).filter((x) => !x.kids.length).length;
      f.push({ rows: [], T: snapT(), end: true, lines: ['IF ท้องฟ้า = แดดจัด AND ความชื้น = สูง THEN ไม่เล่น', 'IF ท้องฟ้า = แดดจัด AND ความชื้น = ปกติ THEN เล่น', 'IF ท้องฟ้า = มีเมฆ THEN เล่น', 'IF ท้องฟ้า = ฝนตก AND ลม = แรง THEN ไม่เล่น', 'IF ท้องฟ้า = ฝนตก AND ลม = อ่อน THEN เล่น'], caption: `ได้ต้นไม้ที่มี ${leaves} ใบ = กฎ ${leaves} ข้อ ใช้เพียง 3 คุณลักษณะ (อุณหภูมิไม่จำเป็นเลย) และจำแนกข้อมูลฝึกได้ถูกทั้ง 14 วัน` });
      return f;
    };
    const render = (fr) => {
      const set = new Set(fr.rows);
      tbl.replaceChildren(el('table', { class: 'tbl-mini id3-tab' },
        el('thead', {}, el('tr', {}, el('th', {}, 'วัน'), ...ATTRS.map(([k, t]) => el('th', { class: fr.color === k ? 'hit' : '' }, t)), el('th', {}, 'ผล'))),
        el('tbody', {}, DATA.map((r) => el('tr', { class: (set.has(r.i) ? 'in' : 'out') + (r.y ? ' y' : ' n') },
          el('td', {}, r.i), ...ATTRS.map(([k]) => el('td', { class: fr.color === k ? 'hit v' + VALUES[k].indexOf(r[k]) : '' }, r[k])), el('td', { class: 'res' }, r.y ? 'เล่น' : 'ไม่เล่น'))))));
      calc.replaceChildren(el('div', { class: 'formula' }, ...(fr.lines || []).map((t, k, a) => el('div', { class: 'fl' + (k === a.length - 1 ? ' on' : '') }, t))),
        ...(fr.gs ? [el('div', { class: 'gbars' }, fr.gs.map((g) => el('div', { class: 'gbar' + (fr.best === g.a ? ' best' : '') }, el('span', {}, ANAME[g.a]), el('i', { style: { width: Math.max(2, (g.g / Math.max(g.h, 1e-9)) * 100) + '%' } }), el('b', {}, f3(g.g)))))] : []));
      treeBox.replaceChildren(drawTree(fr.T, { cur: fr.cur, hl: new Set(fr.cur ? [fr.cur] : []), slot: 96 }));
    };
    new Stepper(host, { build, render, interval: 1500 });
  }

  /* ---------------------------------------------------------
     เกม 9.4 ทายใจสัตว์ (ต้นไม้เรียนรู้ได้)
     --------------------------------------------------------- */
  function gameAnimal() {
    const host = $('#game-animal'); if (!host) return;
    const box = $('[data-game]', host);
    const KEY = 'itrvc-dsa-animals-v1';
    const SEED = () => ({ root: 'q0', n: {
      q0: { q: 'เลี้ยงลูกด้วยนมหรือไม่', yes: 'q1', no: 'q2' },
      q1: { q: 'ตัวใหญ่กว่าคนหรือไม่', yes: 'a0', no: 'a1' },
      q2: { q: 'บินได้หรือไม่', yes: 'a2', no: 'a3' },
      a0: { a: 'ช้าง' }, a1: { a: 'แมว' }, a2: { a: 'นกแก้ว' }, a3: { a: 'ปลาทอง' },
    } });
    let T;
    try { T = JSON.parse(localStorage.getItem(KEY)) || SEED(); } catch { T = SEED(); }
    if (!T || !T.n || !T.n[T.root]) T = SEED();
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(T)); } catch { /* ignore */ } };
    let cur, path, phase;
    const ask = el('div', { class: 'an-ask' });
    const controls = el('div', { class: 'an-ctl' });
    const stats = el('span', { class: 'pill' });
    const treeBox = el('div', { class: 'scroll-x dtree-box' });
    box.append(el('div', { class: 'gamebar' }, el('div', { class: 'scoreline' }, stats), el('div', { class: 'scoreline' },
      el('button', { class: 'btn btn-sm', type: 'button', onclick: () => start() }, 'เริ่มใหม่'),
      el('button', { class: 'btn btn-sm', type: 'button', onclick: () => { if (confirm('ล้างสัตว์ที่สอนไว้ทั้งหมด กลับไปเป็นต้นไม้เริ่มต้น?')) { T = SEED(); save(); start(); } } }, 'ล้างต้นไม้'))), ask, controls, treeBox);
    const toView = () => {
      const V = { root: T.root, n: {} };
      Object.entries(T.n).forEach(([id, x]) => { V.n[id] = x.a ? { label: x.a, tone: 'yes', kids: [] } : { label: x.q.length > 16 ? x.q.slice(0, 15) + '…' : x.q, kids: [{ label: 'ใช่', to: x.yes }, { label: 'ไม่', to: x.no }] }; });
      return V;
    };
    function drawTreeView() {
      const animals = Object.values(T.n).filter((x) => x.a).length;
      const depth = (id) => (T.n[id].a ? 0 : 1 + Math.max(depth(T.n[id].yes), depth(T.n[id].no)));
      stats.textContent = `รู้จักสัตว์ ${animals} ชนิด · ถามมากสุด ${depth(T.root)} ข้อ`;
      treeBox.replaceChildren(drawTree(toView(), { hl: new Set(path), cur, slot: 112, gap: 74 }));
    }
    const btn = (t, fn, cls = '') => el('button', { class: 'btn btn-sm ' + cls, type: 'button', onclick: fn }, t);
    function start() { cur = T.root; path = [cur]; phase = 'q'; step(); }
    function step() {
      const x = T.n[cur];
      if (x.q) {
        ask.innerHTML = `<b>${x.q}?</b>`;
        controls.replaceChildren(btn('ใช่', () => go('yes'), 'btn-primary'), btn('ไม่ใช่', () => go('no')));
      } else {
        ask.innerHTML = `ฉันทายว่า… <b>${x.a}</b> ใช่ไหม?`;
        controls.replaceChildren(btn('ใช่ ถูกต้อง!', () => win(), 'btn-primary'), btn('ไม่ใช่', () => teach()));
      }
      drawTreeView();
    }
    function go(side) { cur = T.n[cur][side]; path.push(cur); step(); }
    function win() {
      ask.innerHTML = `<b>เย้! ทายถูก</b> ใช้คำถาม ${path.length - 1} ข้อ (เท่ากับความลึกของใบนี้) คิดถึงสัตว์ตัวใหม่แล้วกดเริ่มใหม่ หรือลองสัตว์ที่ฉันยังไม่รู้จัก`;
      controls.replaceChildren(btn('เล่นอีกครั้ง', () => start(), 'btn-primary'));
      DSA.celebrate(ask);
    }
    function teach() {
      const old = T.n[cur].a;
      const iName = el('input', { type: 'text', placeholder: 'เช่น เพนกวิน', maxlength: 20, 'aria-label': 'ชื่อสัตว์ที่คิดไว้' });
      const iQ = el('input', { type: 'text', placeholder: `เช่น ว่ายน้ำได้หรือไม่`, maxlength: 40, 'aria-label': 'คำถามที่แยกสัตว์สองชนิด' });
      const sel = el('select', { 'aria-label': 'คำตอบสำหรับสัตว์ของคุณ' }, el('option', { value: 'yes' }, 'ใช่'), el('option', { value: 'no' }, 'ไม่ใช่'));
      const err = el('span', { class: 'small', style: { color: 'var(--cmp)' } });
      ask.innerHTML = `ยอมแพ้! สอนฉันหน่อย คุณคิดถึงสัตว์อะไร และคำถามใช่/ไม่ใช่ข้อไหนที่แยกมันออกจาก <b>${old}</b>?`;
      controls.replaceChildren(el('div', { class: 'an-form' },
        el('label', {}, 'สัตว์ของคุณ ', iName), el('label', {}, 'คำถาม ', iQ), el('label', {}, 'สำหรับสัตว์ของคุณ คำตอบคือ ', sel),
        btn('สอนต้นไม้', () => {
          const name = iName.value.trim(), q = iQ.value.trim().replace(/[?？]+$/, '');
          if (!name || !q) { err.textContent = 'กรอกชื่อสัตว์และคำถามให้ครบ'; return; }
          if (Object.values(T.n).some((x) => x.a === name)) { err.textContent = `ต้นไม้รู้จัก ${name} แล้ว ลองตอบคำถามใหม่อีกครั้ง`; return; }
          const k = Object.keys(T.n).length + '_' + Date.now().toString(36);
          const idNew = 'a' + k, idOld = 'b' + k;
          T.n[idNew] = { a: name };
          T.n[idOld] = { a: old };
          T.n[cur] = { q, yes: sel.value === 'yes' ? idNew : idOld, no: sel.value === 'yes' ? idOld : idNew };
          save();
          path.push(idNew);
          ask.innerHTML = `ขอบคุณ! ตอนนี้โหนด "${old}" กลายเป็นคำถาม "${q}?" ที่มี ${old} กับ ${name} เป็นใบ ต้นไม้ลึกขึ้น 1 ชั้นตรงนี้`;
          controls.replaceChildren(btn('เล่นอีกครั้ง', () => start(), 'btn-primary'));
          DSA.progress.star('u9', 'game-animal', 1, 1);
          drawTreeView();
        }, 'btn-primary'), err));
      iName.focus({ preventScroll: true });
    }
    start();
  }

  /* ---------------------------------------------------------
     แบบทดสอบท้ายหน่วยที่ 9
     --------------------------------------------------------- */
  const QUIZ = [
    { q: 'ในต้นไม้ตัดสินใจ <b>โหนดใบ</b> แทนสิ่งใด', options: ['คำถามแรก', 'ผลการตัดสินใจหรือคลาส', 'คำตอบของคำถาม', 'จำนวนข้อมูล'], answer: 1,
      explain: 'ใบคือจุดสิ้นสุด บอกผลการตัดสินใจ' },
    { q: 'ตารางการตัดสินใจที่มีเงื่อนไขแบบใช่/ไม่ใช่ 4 ข้อ มีกฎแบบเต็มกี่กฎ', options: ['4', '8', '16', '32'], answer: 2,
      explain: '2⁴ = 16 กฎ' },
    { q: 'เครื่องหมาย "–" ในตารางการตัดสินใจแบบลดรูปหมายถึงอะไร', options: ['ไม่มีการกระทำ', 'เงื่อนไขนั้นไม่มีผลต่อกฎข้อนี้ (ใช่หรือไม่ใช่ก็ได้ผลเหมือนกัน)', 'ข้อมูลผิดพลาด', 'ห้ามเกิดกรณีนี้'], answer: 1,
      explain: 'เช่น สมาชิกที่ซื้อครบ 500 ส่งฟรีไม่ว่าจะอยู่ที่ใด' },
    { q: 'ต้นไม้ตัดสินใจที่มีใบ 7 ใบ แปลงเป็นกฎ IF-THEN ได้กี่กฎ', options: ['3', '6', '7', '14'], answer: 2,
      explain: 'ทุกเส้นทางจากรากถึงใบคือกฎ 1 ข้อ' },
    { q: 'ข้อมูลที่มี "เล่น" 5 ตัว และ "ไม่เล่น" 5 ตัว มี Entropy เท่าใด', options: ['0', '0.5', '1', '5'], answer: 2,
      explain: '−0.5 log₂ 0.5 − 0.5 log₂ 0.5 = 1 ปนกันมากที่สุด' },
    { q: 'ข้อมูลที่ทุกตัวเป็น "เล่น" ทั้งหมด มี Entropy เท่าใด', options: ['0', '0.5', '1', 'คำนวณไม่ได้'], answer: 0,
      explain: 'บริสุทธิ์ ไม่มีความไม่แน่นอน' },
    { q: 'Information Gain ของคุณลักษณะ A หมายถึงอะไร', options: ['จำนวนค่าของ A', 'Entropy ที่ลดลงหลังแบ่งข้อมูลด้วย A', 'ความถูกต้องของต้นไม้', 'ความลึกของต้นไม้'], answer: 1,
      explain: 'Gain = H(S) − Entropy เฉลี่ยถ่วงน้ำหนักหลังแบ่ง' },
    { q: 'ID3 เลือกคุณลักษณะใดเป็นโหนด', options: ['ตัวแรกในตาราง', 'ตัวที่มีค่าหลากหลายที่สุด', 'ตัวที่ Information Gain สูงสุด', 'ตัวที่ Entropy สูงสุด'], answer: 2,
      explain: 'Gain สูงสุดคือแบ่งแล้วกลุ่มบริสุทธิ์ขึ้นมากที่สุด' },
    { q: 'จากต้นไม้ฟุตบอล วันที่ "แดดจัด ความชื้นปกติ ลมแรง" ผลคือ', options: ['เล่น', 'ไม่เล่น', 'ต้องดูอุณหภูมิ', 'ตอบไม่ได้'], answer: 0,
      explain: 'แดดจัด → ดูความชื้น → ปกติ → เล่น (ไม่ต้องดูลม)' },
    { q: 'จากต้นไม้ฟุตบอล วันที่ "ฝนตก ความชื้นสูง ลมแรง" ผลคือ', options: ['เล่น', 'ไม่เล่น', 'ต้องดูอุณหภูมิ', 'ตอบไม่ได้'], answer: 1,
      explain: 'ฝนตก → ดูลม → แรง → ไม่เล่น' },
    { q: 'ต้นไม้ที่ลึกมากจนจำข้อมูลฝึกได้ทุกตัว แต่ทำนายข้อมูลใหม่ได้แย่ เรียกว่าอะไร', options: ['Underflow', 'Overfitting', 'Collision', 'Recursion'], answer: 1,
      explain: 'แก้ด้วยการจำกัดความลึกหรือตัดแต่งกิ่ง (Pruning)' },
    { q: 'เมื่อแปลงต้นไม้ตัดสินใจเป็นโปรแกรม โหนดภายในแต่ละโหนดตรงกับคำสั่งใด', options: ['for', 'return', 'if / elif / else', 'import'], answer: 2,
      explain: 'โหนดภายในคือการทดสอบเงื่อนไข ใบคือ return' },
  ];

  demoDTable();
  demoEntropy();
  demoID3();
  gameAnimal();
  DSA.quiz('#quiz-u9', QUIZ);
  DSA.initLessonNav(root.querySelector('.lessonnav-in'));
})();
