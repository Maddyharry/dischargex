// Compact Heart failure guide approved for publication 28 Dec 2026.
export const HEART_FAILURE_THAI_GUIDE = {
  "title": "Heart failure ICD-10-TM: I50.0, I50.1, I50.9 และ J81 ใช้เมื่อไร?",
  "description": "ตารางรหัส Heart failure และ pulmonary oedema แยกชนิดตาม Thai Standard Coding Guidelines 2017 พร้อมหลักฐาน Audit ไทย 2569 สำหรับแพทย์",
  "subtitle": "คู่มือทบทวนรหัสสำหรับแพทย์ • ภาวะหัวใจล้มเหลวในผู้ใหญ่",
  "notice": "เกณฑ์ลงรหัสไทยอ้าง SCG 2017 และคู่มือ Audit 2569; ต้องตรวจฉบับที่ประกาศใช้จริง เพราะยังไม่ยืนยันข้อแก้ไขเฉพาะโรคหลังปี 2017",
  "rows": [
    {
      "code": "I50.0",
      "name": "Congestive heart failure",
      "evidence": "แพทย์ระบุ right ventricular failure, biventricular failure หรือ RV failure จาก LV failure; ทบทวนภาวะคั่งเลือด เช่น ขาบวมและ JVP สูง ร่วมกับหลักฐานการทำงานหัวใจ [1,4]",
      "coding": "SCG 2017 ให้ I50.0 สำหรับชนิดดังกล่าว ไม่เลือกจากขาบวมอย่างเดียว [1]"
    },
    {
      "code": "I50.1",
      "name": "Left ventricular failure",
      "evidence": "แพทย์ระบุ LV failure หรือ acute cardiogenic pulmonary oedema; ทบทวนหอบ นอนราบไม่ได้ เสียง crackles และผล CXR/หลักฐานสาเหตุจากหัวใจ [1,4]",
      "coding": "SCG 2017 ให้ I50.1 เมื่อปอดบวมน้ำเกิดจากหัวใจ ไม่เพิ่ม J81 สำหรับภาวะเดียวกันโดยอัตโนมัติ [1]"
    },
    {
      "code": "I50.9",
      "name": "Heart failure, unspecified",
      "evidence": "แพทย์ยืนยัน heart failure แต่ไม่ระบุชนิด; มีอาการ/อาการแสดงและหลักฐานสนับสนุนความผิดปกติของหัวใจหรือภาวะคั่งน้ำ [1,4]",
      "coding": "ใช้เป็นรหัสไม่ระบุชนิดตาม SCG 2017 เมื่อไม่สามารถระบุให้จำเพาะได้ ไม่ใช้กับอาการหอบที่ยังไม่ทราบสาเหตุ [1]"
    },
    {
      "code": "J81",
      "name": "Pulmonary oedema",
      "evidence": "แพทย์วินิจฉัย acute non-cardiogenic pulmonary oedema ภายหลังประเมินสาเหตุ เช่น จากยาหรือเหตุอื่นที่ไม่ใช่หัวใจ; CXR และบริบททางคลินิกสนับสนุน [1]",
      "coding": "SCG 2017 ยก J81 ในกรณีไม่ใช่ cardiogenic oedema ต้องตรวจข้อยกเว้นและรหัสสาเหตุจำเพาะก่อนลง [1]"
    }
  ],
  "evidenceTitle": "หลักฐานทางคลินิกที่ควรทบทวน [4]",
  "evidence": [
    [
      "อาการ",
      "Dyspnoea, orthopnoea"
    ],
    [
      "อาการแสดง",
      "JVP, oedema, crackles"
    ],
    [
      "ภาพตรวจ",
      "CXR/echo ตามบริบท"
    ],
    [
      "Lab สนับสนุน",
      "BNP/NT-proBNP"
    ]
  ],
  "clinical": "ภาวะ Heart failure ทางคลินิกอาศัยอาการหรืออาการแสดงที่สัมพันธ์กับความผิดปกติของหัวใจ และหลักฐานคั่งน้ำหรือ natriuretic peptide สนับสนุน [4] ไม่มีผลตรวจเดี่ยวที่ใช้แทนการประเมินโดยแพทย์; LVEF ปกติไม่ตัด HFpEF.",
  "caution": "ข้อควรระวัง: หากแพทย์ยืนยัน hypertensive heart disease with heart failure คู่มือ SCG 2017 หน้า 185 ยก I11.0 [2] ไม่สรุปความสัมพันธ์จาก HT + HF เอง และตรวจรหัสรวม/ข้อยกเว้นก่อนเพิ่มรหัส I50.-.",
  "checklist": [
    "คำวินิจฉัยสุดท้าย ชนิดของ HF และประเภท Pdx/Sdx/Complication",
    "หลักฐานอาการ ผลตรวจ สาเหตุ และการดูแลรักษาที่เกิดขึ้นจริง",
    "Admission/progress note และ discharge summary ให้แพทย์รับรอง [3]"
  ],
  "examples": [
    [
      "Cardiogenic pulmonary oedema",
      "สมมติแพทย์สรุป acute cardiogenic pulmonary oedema → ทบทวน I50.1 ตาม SCG 2017 หน้า 193 ไม่เพิ่ม J81 อัตโนมัติ"
    ],
    [
      "ยังไม่ยืนยัน Heart failure",
      "ผู้ป่วยหอบและขาบวม แต่ยังไม่มีคำวินิจฉัยยืนยัน HF → ไม่เติม I50.0/I50.9 จากอาการลำพัง ให้แพทย์ทบทวน"
    ]
  ],
  "sources": [
    {
      "label": "[1] Thai Standard Coding Guidelines 2017 • หน้า 193 — Heart failure และ pulmonary oedema",
      "href": "https://mid.nmd.go.th/wp-content/uploads/2022/02/Guideline-2017.pdf#page=199"
    },
    {
      "label": "[2] Thai Standard Coding Guidelines 2017 • หน้า 185 — Hypertensive heart and renal disease",
      "href": "https://mid.nmd.go.th/wp-content/uploads/2022/02/Guideline-2017.pdf#page=191"
    },
    {
      "label": "[3] คู่มือตรวจสอบเอกสารหลักฐาน 3 กองทุน ปี 2569 • หน้า 31–37 (ก.พ. 2569)",
      "href": "https://www.uckkpho.com/wp-content/uploads/2026/02/หนังสือแนวทางการตรวจสอบเอกสารฯ-3-กองทุน-ปี-.pdf#page=33"
    },
    {
      "label": "[4] Universal Definition and Classification of Heart Failure (2021), HFSA/HFA-ESC/JHFS — เกณฑ์ทางคลินิก",
      "href": "https://esc365.escardio.org/journal/98772"
    },
    {
      "label": "WHO ICD-10 2019 • I50 Heart failure",
      "href": "https://icd.who.int/browse10/2019/en/GetConcept?ConceptId=I50"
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

