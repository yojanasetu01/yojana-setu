// Canonical document dictionary with verified EN, MR, and HI explanations
export const DOC_INFO = {
  aadhaar: {
    doc_type: 'Aadhaar Card',
    en: 'Aadhaar Card (Masked/e-KYC): Primary identity and address proof (never store full number unnecessarily).',
    mr: 'आधार कार्ड: ओळख आणि पत्त्याचा प्राथमिक पुरावा (सुरक्षेसाठी पूर्ण क्रमांक साठवू नका).',
    hi: 'आधार कार्ड: पहचान और पते का प्राथमिक प्रमाण (सुरक्षा हेतु पूरा नंबर संग्रहित न करें).'
  },
  income_cert: {
    doc_type: 'Income Certificate',
    en: 'Income Certificate: Official Tehsildar/Aaple Sarkar certificate proving annual family income.',
    mr: 'उत्पन्नाचा दाखला: कुटुंबाचे वार्षिक उत्पन्न सिद्ध करणारा तहसीलदार / आपले सरकारचा अधिकृत दाखला.',
    hi: 'आय प्रमाण पत्र: वार्षिक पारिवारिक आय सिद्ध करने वाला तहसीलदार/सरकारी प्रमाण पत्र.'
  },
  caste_cert: {
    doc_type: 'Caste Certificate',
    en: 'Caste Certificate: Official certificate confirming SC/ST/OBC/VJNT/SBC/EWS category (if applicable).',
    mr: 'जातीचा दाखला: अनुसूचित जाती/जमाती/ओबीसी/विजाभज/ईडब्ल्यूएस प्रवर्ग सिद्ध करणारा अधिकृत दाखला.',
    hi: 'जाति प्रमाण पत्र: एससी/एसटी/ओबीसी/ईडब्ल्यूएस वर्ग की पुष्टि करने वाला आधिकारिक प्रमाण पत्र.'
  },
  domicile_cert: {
    doc_type: 'Domicile Certificate',
    en: 'Domicile Certificate: Proof of permanent residence in Maharashtra.',
    mr: 'अधिवास (डोमिसाईल) प्रमाणपत्र: महाराष्ट्रातील कायमस्वरूपी वास्तव्याचा पुरावा.',
    hi: 'निवास (डोमिसाइल) प्रमाण पत्र: महाराष्ट्र में स्थायी निवास का प्रमाण.'
  },
  bank_passbook: {
    doc_type: 'Bank Passbook',
    en: 'Bank Passbook / Cancelled Cheque: Aadhaar-seeded bank account details for DBT transfer.',
    mr: 'बँक पासबुक: डीबीटी द्वारे थेट लाभासाठी आधार संलग्न बँक खात्याचा तपशील.',
    hi: 'बैंक पासबुक: डीबीटी (सीधे लाभ अंतरण) के लिए आधार से जुड़े बैंक खाते का विवरण.'
  },
  ration_card: {
    doc_type: 'Ration Card',
    en: 'Ration Card: Family food security card (Yellow/Orange/White) showing family members and economic tier.',
    mr: 'रेशन कार्ड (शिधापत्रिका): कुटुंबातील सदस्य व आर्थिक स्तर दर्शवणारे पिवळे/केशरी/शुभ्र कार्ड.',
    hi: 'राशन कार्ड: परिवार के सदस्यों और आर्थिक श्रेणी को दर्शाने वाला कार्ड.'
  },
  marksheet: {
    doc_type: 'Educational Marksheet',
    en: 'Previous Year Marksheet / Bonafide Certificate: Proof of academic enrollment and performance.',
    mr: 'मागील वर्षाची गुणपत्रिका / बोनाफाईड प्रमाणपत्र: शैक्षणिक प्रवेश व निकालाचा पुरावा.',
    hi: 'पिछले वर्ष की अंकतालिका / बोनाफाइड प्रमाण पत्र: शैक्षणिक नामांकन और प्रदर्शन का प्रमाण.'
  },
  land_7_12: {
    doc_type: '7/12 Extract (Satbara)',
    en: '7/12 & 8-A Land Extract: Revenue record proving agricultural land ownership in Maharashtra.',
    mr: '७/१२ व ८-अ उतारा: महाराष्ट्रातील शेतजमिनीची मालकी सिद्ध करणारा महसूल उतारा.',
    hi: '7/12 और 8-ए भूमि उतारा: कृषि भूमि स्वामित्व सिद्ध करने वाला राजस्व अभिलेख.'
  },
  disability_cert: {
    doc_type: 'Disability Certificate (UDID)',
    en: 'UDID / Disability Certificate: Medical board certificate showing 40% or higher disability.',
    mr: 'दिव्यांग प्रमाणपत्र (UDID): ४०% किंवा त्यापेक्षा जास्त अपंगत्व सिद्ध करणारे वैद्यकीय प्रमाणपत्र.',
    hi: 'दिव्यांग प्रमाण पत्र (UDID): 40% या अधिक दिव्यांगता दर्शाने वाला चिकित्सा प्रमाण पत्र.'
  },
  birth_cert: {
    doc_type: 'Birth Certificate',
    en: 'Birth Certificate: Official municipal/gram panchayat certificate confirming date of birth.',
    mr: 'जन्म दाखला: जन्मतारीख सिद्ध करणारा महानगरपालिका / ग्रामपंचायतीचा अधिकृत दाखला.',
    hi: 'जन्म प्रमाण पत्र: जन्म तिथि की पुष्टि करने वाला आधिकारिक प्रमाण पत्र.'
  },
  bpl_cert: {
    doc_type: 'BPL / Antyodaya Card',
    en: 'BPL / SECC / Antyodaya Card: Proof of Below Poverty Line household status.',
    mr: 'दारिद्र्यरेषेखालील (BPL) दाखला / अंत्योदय कार्ड: आर्थिकदृष्ट्या दुर्बल कुटुंबाचा पुरावा.',
    hi: 'बीपीएल / अंत्योदय कार्ड: गरीबी रेखा से नीचे के परिवार का प्रमाण.'
  },
  pan_card: {
    doc_type: 'PAN Card',
    en: 'PAN Card: Permanent Account Number card for financial/entrepreneurship loan verification.',
    mr: 'पॅन कार्ड: कर्ज व आर्थिक योजना पडताळणीसाठी स्थायी खाते क्रमांक कार्ड.',
    hi: 'पैन कार्ड: वित्तीय और उद्यमिता ऋण सत्यापन के लिए स्थायी खाता संख्या कार्ड.'
  },
  shramik_card: {
    doc_type: 'Labour / e-Shram Card',
    en: 'e-Shram / BOCW Worker Registration: Proof of unorganized or construction worker registration.',
    mr: 'ई-श्रम / बांधकाम कामगार नोंदणी कार्ड: असंघटित किंवा बांधकाम कामगार नोंदणीचा पुरावा.',
    hi: 'ई-श्रम / निर्माण श्रमिक कार्ड: असंगठित या निर्माण श्रमिक पंजीकरण का प्रमाण.'
  }
};
