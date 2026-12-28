// Compact Sepsis reference, approved for this page on 28 December 2569.
export const SEPSIS_THAI_GUIDE = {
  "title": "Sepsis ICD-10-TM: A41.9, R65.1, R57.2 ใช้เมื่อไร?",
  "description": "ตารางรหัส Sepsis, Severe sepsis และ Septic shock พร้อมเกณฑ์ทบทวน ICD-10-TM ฉบับ 2017 และหลักฐาน Audit ไทย 2569 สำหรับแพทย์",
  "subtitle": "คู่มือทบทวนรหัสสำหรับแพทย์ • ผู้ป่วยผู้ใหญ่",
  "notice": "เกณฑ์ลงรหัสไทยอ้าง SCG 2017 และคู่มือ Audit 2569; ต้องตรวจฉบับที่ประกาศใช้จริง เพราะยังไม่ยืนยันข้อแก้ไขเฉพาะโรคหลังปี 2017",
  "rows": [
    {
      "code": "A40–A41",
      "name": "Sepsis ระบุเชื้อ",
      "evidence": "แพทย์ยืนยัน Sepsis และมีผลเพาะเลือดสนับสนุนเชื้อที่ระบุ ใน SCG 2017 ใช้ SIRS ≥2 ข้อร่วมกับเชื้อในเลือด [1]",
      "coding": "หากทราบตำแหน่งติดเชื้อและเชื้อในเลือด ตัวอย่างไทยให้โรคที่ตำแหน่งนั้นเป็น Pdx และ Sepsis ตามเชื้อเป็น Sdx [2]"
    },
    {
      "code": "A41.9",
      "name": "Sepsis, unspecified",
      "evidence": "แพทย์ยืนยัน Sepsis แต่ไม่ทราบเชื้อ; SCG 2017 ยกกรณี culture-negative เฉพาะผู้ติดเชื้อง่าย เช่น ตับแข็ง เบาหวานคุมไม่ได้ หรือภูมิคุ้มกันบกพร่อง พร้อมการตอบสนองต่อการรักษาที่เหมาะสม [1–2]",
      "coding": "ไม่ใช้จาก SIRS/ไข้ลำพัง หากไม่ทราบแหล่งติดเชื้อ ผลเพาะเลือดลบ และไม่มี organ failure คู่มือ 2017 ระบุให้ทบทวน R50.9 โดยพิจารณาข้อยกเว้นข้างต้น [2]"
    },
    {
      "code": "R65.1",
      "name": "Severe sepsis / MODS",
      "evidence": "มีคำวินิจฉัยแพทย์และหลักฐาน organ failure ที่เกี่ยวข้องกับการติดเชื้อ (คำศัพท์ตามคู่มือไทย 2017) [2]",
      "coding": "พิจารณารหัสอวัยวะที่ล้มเหลวตามที่แพทย์ยืนยันและหลักเกณฑ์เฉพาะอวัยวะด้วย เช่น AKI ที่เข้าเกณฑ์; ไม่สรุปจาก lab ผิดปกติเพียงค่าเดียว"
    },
    {
      "code": "R57.2",
      "name": "Septic shock",
      "evidence": "แพทย์วินิจฉัย shock จาก Sepsis; ทบทวนภาวะไหลเวียนผิดปกติหลังให้สารน้ำและการใช้ vasopressor รวมถึง lactate ตามบริบท [1,4]",
      "coding": "WHO ระบุรหัสเสริมได้ในกลุ่ม A40–A41; ตรวจเงื่อนไขไทยก่อนลง ไม่เพิ่มเพียงเพราะใช้ vasopressor โดยไม่มีคำวินิจฉัย [5]"
    }
  ],
  "sirsTitle": "เกณฑ์ SIRS ใน SCG 2017: ≥2 ข้อ [1]",
  "sirs": [
    [
      "Temperature",
      ">38°C หรือ <36°C"
    ],
    [
      "HR",
      ">90/min"
    ],
    [
      "RR",
      ">24/min หรือ PaCO₂ <32 mmHg"
    ],
    [
      "WBC",
      ">12,000 หรือ <4,000/mm³ หรือ band >10%"
    ]
  ],
  "clinical": "Sepsis-3 (เกณฑ์ทางคลินิกผู้ใหญ่): การติดเชื้อร่วมกับ organ dysfunction (SOFA เพิ่ม ≥2); septic shock ต้องใช้ vasopressor เพื่อคง MAP ≥65 mmHg และ lactate >2 mmol/L หลังแก้ภาวะพร่องสารน้ำ [4] ไม่ใช่กฎส่งเคลมไทย และ SIRS อย่างเดียวไม่ยืนยัน Sepsis.",
  "checklist": [
    "คำวินิจฉัยสุดท้ายและประเภท Pdx/Sdx/Complication",
    "แหล่งติดเชื้อ ผล culture และหลักฐาน organ dysfunction",
    "การดูแลจริงใน admission/progress note และแพทย์รับรอง discharge summary [3]"
  ],
  "examples": [
    [
      "ติดเชื้อที่ทราบแหล่งและเชื้อ",
      "สมมติแพทย์ยืนยัน E. coli acute pyelonephritis และ E. coli Sepsis จากผลเพาะเลือด → ทบทวน N10 เป็น Pdx, A41.5/B96.2 ตามตัวอย่าง SCG 2017 หน้า 27 [2]"
    ],
    [
      "สงสัยแต่ไม่ยืนยัน",
      "แรกรับ R/O Sepsis แต่ผลสรุปไม่ยืนยัน → ทบทวนคำวินิจฉัยสุดท้าย ไม่เติม A41.9 หรือสลับ Pdx อัตโนมัติ"
    ]
  ],
  "sources": [
    {
      "label": "[1] Thai Standard Coding Guidelines 2017 • หน้า 25 — Sepsis, SIRS, septic shock, culture-negative",
      "href": "https://mid.nmd.go.th/wp-content/uploads/2022/02/Guideline-2017.pdf#page=31"
    },
    {
      "label": "[2] Thai Standard Coding Guidelines 2017 • หน้า 27 — หลักเกณฑ์และตัวอย่างลงรหัส",
      "href": "https://mid.nmd.go.th/wp-content/uploads/2022/02/Guideline-2017.pdf#page=33"
    },
    {
      "label": "[3] คู่มือตรวจสอบเอกสารหลักฐาน 3 กองทุน ปี 2569 • หน้า 31–37 (ก.พ. 2569)",
      "href": "https://www.uckkpho.com/wp-content/uploads/2026/02/หนังสือแนวทางการตรวจสอบเอกสารฯ-3-กองทุน-ปี-.pdf#page=33"
    },
    {
      "label": "[4] Sepsis-3 consensus (JAMA 2016); เกณฑ์ทางคลินิก",
      "href": "https://pubmed.ncbi.nlm.nih.gov/26903338/"
    },
    {
      "label": "[5] WHO ICD-10 2019 • A41, หมายเหตุรหัสเสริม septic shock",
      "href": "https://icd.who.int/browse10/2019/en/GetConcept?ConceptId=A41"
    },
    {
      "label": "ตรวจคู่มือ/ประกาศฉบับใช้จริง • สปสช. Auditonline",
      "href": "https://audit.nhso.go.th/auditonline/index-download"
    }
  ],
  "cta": [
    {
      "label": "ลองเดโมด้วยเคสสมมติ",
      "href": "/app/guest?tutorial=1"
    },
    {
      "label": "ทดลองฟรี 5 เคส / 14 วัน · สูงสุด 2 เคส/วัน",
      "href": "/login"
    }
  ],
  "disclaimer": "ตรวจทาน 28 ธ.ค. 2569 • ไม่ใช้แทนการวินิจฉัยโดยแพทย์ ไม่รับประกันผลเบิกจ่าย"
} as const;

