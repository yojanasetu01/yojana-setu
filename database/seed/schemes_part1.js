// Part 1: 27 Verified Government Schemes (Education, Scholarships, Farmers, Women & Child)
export const SCHEMES_PART_1 = [
  {
    scheme_code: 'MH-EDU-001',
    gov_level: 'Maharashtra',
    department: 'Social Justice and Special Assistance Department',
    category: 'Scholarships',
    target_beneficiaries: 'Students (SC)',
    state_applicable: 'Maharashtra',
    min_age: 15, max_age: 35, income_limit: 250000,
    gender_requirement: 'All', caste_requirement: 'SC', occupation_requirement: 'Student',
    residence_requirement: 'Maharashtra', education_requirement: 'Post-Matric', disability_requirement: false,
    application_deadline: 'Open Annually on MahaDBT (Verify on Portal)',
    official_apply_url: 'https://mahadbt.maharashtra.gov.in/',
    official_source_url: 'https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51A1C1655B21632C3F9',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Government of India Post-Matric Scholarship (Maharashtra SC)',
        purpose: 'Provide financial assistance to Scheduled Caste students pursuing post-matriculation education.',
        description: 'Covers tuition fees, examination fees, and maintenance allowance for SC students domiciled in Maharashtra.',
        target_beneficiary_text: 'Scheduled Caste (SC) students studying Class 11 onwards up to Ph.D.',
        benefits_summary: '100% tuition & exam fee reimbursement plus monthly maintenance allowance (Rs. 230 to Rs. 1,200/month as per hosteller/day scholar norms).',
        eligibility_summary: 'Maharashtra domicile, SC category, annual family income up to Rs. 2,50,000, minimum 75% attendance.',
        application_procedure: 'Register on MahaDBT portal, complete profile with Aadhaar e-KYC, upload income/caste/marksheet, and submit online.'
      },
      mr: {
        scheme_name: 'भारत सरकार मॅट्रिकोत्तर शिष्यवृत्ती योजना (अनुसूचित जाती - महाराष्ट्र)',
        purpose: 'अनुसूचित जातीच्या विद्यार्थ्यांना दहावीनंतरच्या उच्च शिक्षणासाठी आर्थिक सहाय्य देणे.',
        description: 'महाराष्ट्रातील अनुसूचित जातीच्या विद्यार्थ्यांसाठी शिक्षण शुल्क, परीक्षा शुल्क आणि निर्वाह भत्ता दिला जातो.',
        target_beneficiary_text: 'इयत्ता ११ वी ते पीएच.डी. पर्यंत शिकणारे अनुसूचित जातीचे विद्यार्थी.',
        benefits_summary: '१००% शिक्षण व परीक्षा शुल्क प्रतिपूर्ती तसेच वसतिगृह/गैर-वसतिगृह नियमांनुसार मासिक निर्वाह भत्ता.',
        eligibility_summary: 'महाराष्ट्राचा रहिवासी, अनुसूचित जाती प्रवर्ग, कौटुंबिक वार्षिक उत्पन्न कमाल रु. २,५०,०००.',
        application_procedure: 'महाडीबीटी (MahaDBT) पोर्टलवर नोंदणी करा, आधार ई-केवायसी पूर्ण करून आवश्यक कागदपत्रांसह ऑनलाइन अर्ज करा.'
      },
      hi: {
        scheme_name: 'भारत सरकार पोस्ट-मैट्रिक छात्रवृत्ति योजना (अनुसूचित जाति - महाराष्ट्र)',
        purpose: 'अनुसूचित जाति के छात्रों को दसवीं के बाद की उच्च शिक्षा के लिए वित्तीय सहायता प्रदान करना।',
        description: 'महाराष्ट्र के अनुसूचित जाति के छात्रों के लिए शिक्षण शुल्क, परीक्षा शुल्क और निर्वाह भत्ता कवर किया जाता है।',
        target_beneficiary_text: 'कक्षा 11 से पीएचडी तक अध्ययनरत अनुसूचित जाति के छात्र।',
        benefits_summary: '100% ट्यूशन एवं परीक्षा शुल्क प्रतिपूर्ति तथा मासिक निर्वाह भत्ता।',
        eligibility_summary: 'महाराष्ट्र निवासी, अनुसूचित जाति वर्ग, वार्षिक पारिवारिक आय अधिकतम रु. 2,50,000।',
        application_procedure: 'महाडीबीटी (MahaDBT) पोर्टल पर पंजीकरण करें, आधार ई-केवाईसी पूरा करें और दस्तावेजों के साथ ऑनलाइन आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Scholarship', amount_or_value: 'Full Tuition/Exam Fee + Maintenance Allowance', description_en: 'Fee reimbursement + monthly stipend', description_mr: 'शुल्क प्रतिपूर्ती + मासिक भत्ता', description_hi: 'शुल्क प्रतिपूर्ति + मासिक भत्ता' }],
    docs: ['aadhaar', 'income_cert', 'caste_cert', 'domicile_cert', 'marksheet', 'bank_passbook']
  },
  {
    scheme_code: 'MH-EDU-002',
    gov_level: 'Maharashtra',
    department: 'Directorate of Higher Education / Technical Education',
    category: 'Scholarships',
    target_beneficiaries: 'Students (EWS/Open/SEBC)',
    state_applicable: 'Maharashtra',
    min_age: 16, max_age: 35, income_limit: 800000,
    gender_requirement: 'All', caste_requirement: 'General,EWS,SEBC,OBC', occupation_requirement: 'Student',
    residence_requirement: 'Maharashtra', education_requirement: 'Undergraduate/Professional', disability_requirement: false,
    application_deadline: 'Open Annually on MahaDBT (Verify on Portal)',
    official_apply_url: 'https://mahadbt.maharashtra.gov.in/',
    official_source_url: 'https://mahadbt.maharashtra.gov.in/SchemeData/SchemeData?str=E9DDFA703C38E51A1C1655B21632C3F9',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Rajarshi Chhatrapati Shahu Maharaj Shikshan Shulkh Shishyavritti Yojana',
        purpose: 'Provide 50% to 100% tuition and exam fee waiver to economically weaker students in professional and higher courses.',
        description: 'State government fee reimbursement scheme for non-reserved/EWS/SEBC students admitted through CAP rounds.',
        target_beneficiary_text: 'Students admitted to recognized professional/degree courses with family income up to Rs. 8 lakh.',
        benefits_summary: '50% tuition fee and 50% exam fee reimbursement (100% for eligible female students under state policy).',
        eligibility_summary: 'Maharashtra domicile, General/EWS/SEBC category, annual family income up to Rs. 8,00,000, CAP admission.',
        application_procedure: 'Apply online through MahaDBT portal under Directorate of Higher/Technical Education.'
      },
      mr: {
        scheme_name: 'राजर्षी छत्रपती शाहू महाराज शिक्षण शुल्क शिष्यवृत्ती योजना',
        purpose: 'आर्थिकदृष्ट्या दुर्बल घटकातील विद्यार्थ्यांना उच्च व व्यावसायिक शिक्षणासाठी शिक्षण शुल्कात सवलत देणे.',
        description: 'कॅप (CAP) फेरीद्वारे प्रवेश घेतलेल्या आर्थिकदृष्ट्या दुर्बल विद्यार्थ्यांसाठी राज्य शासनाची शुल्क प्रतिपूर्ती योजना.',
        target_beneficiary_text: 'वार्षिक उत्पन्न रु. ८ लाखापर्यंत असलेले पदवी व व्यावसायिक अभ्यासक्रमांचे विद्यार्थी.',
        benefits_summary: '५०% शिक्षण शुल्क व ५०% परीक्षा शुल्क प्रतिपूर्ती (पात्र विद्यार्थिनींसाठी १००% लाभ).',
        eligibility_summary: 'महाराष्ट्राचा रहिवासी, खुला/ईडब्ल्यूएस/एसईबीसी प्रवर्ग, कौटुंबिक उत्पन्न मर्यादा रु. ८,००,०००.',
        application_procedure: 'महाडीबीटी पोर्टलवर उच्च/तंत्र शिक्षण संचालनालयाअंतर्गत ऑनलाइन अर्ज करा.'
      },
      hi: {
        scheme_name: 'राजर्षि छत्रपति शाहू महाराज शिक्षण शुल्क छात्रवृत्ति योजना',
        purpose: 'आर्थिक रूप से कमजोर वर्ग के छात्रों को उच्च और व्यावसायिक शिक्षा के शुल्क में छूट प्रदान करना।',
        description: 'CAP राउंड के माध्यम से प्रवेश पाने वाले छात्रों के लिए महाराष्ट्र सरकार की शुल्क प्रतिपूर्ति योजना।',
        target_beneficiary_text: 'रु. 8 लाख तक की पारिवारिक आय वाले स्नातक और व्यावसायिक पाठ्यक्रमों के छात्र।',
        benefits_summary: '50% ट्यूशन शुल्क और 50% परीक्षा शुल्क प्रतिपूर्ति।',
        eligibility_summary: 'महाराष्ट्र निवासी, सामान्य/ईडब्ल्यूएस/एसईबीसी वर्ग, वार्षिक आय सीमा रु. 8,00,000।',
        application_procedure: 'महाडीबीटी पोर्टल पर उच्च/तकनीकी शिक्षा निदेशालय के अंतर्गत ऑनलाइन आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Fee Reimbursement', amount_or_value: '50% to 100% Tuition & Exam Fee', description_en: 'Reimbursement directly to college/student account', description_mr: 'महाविद्यालय/विद्यार्थी खात्यात शुल्क प्रतिपूर्ती', description_hi: 'कॉलेज/छात्र खाते में शुल्क प्रतिपूर्ति' }],
    docs: ['aadhaar', 'income_cert', 'domicile_cert', 'marksheet', 'bank_passbook', 'ration_card']
  },
  {
    scheme_code: 'MH-EDU-003',
    gov_level: 'Maharashtra',
    department: 'Directorate of Technical Education / Higher Education',
    category: 'Scholarships',
    target_beneficiaries: 'Students from Farmer/Labour Families',
    state_applicable: 'Maharashtra',
    min_age: 16, max_age: 30, income_limit: 800000,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'Student',
    residence_requirement: 'Maharashtra', education_requirement: 'Higher/Technical', disability_requirement: false,
    application_deadline: 'Open Annually on MahaDBT (Verify on Portal)',
    official_apply_url: 'https://mahadbt.maharashtra.gov.in/',
    official_source_url: 'https://mahadbt.maharashtra.gov.in/',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Dr. Panjabrao Deshmukh Vasatigruh Nirvah Bhatta Yojana',
        purpose: 'Provide hostel maintenance allowance to children of registered labourers and small/marginal farmers studying away from home.',
        description: 'Supports living expenses for students staying in hostels or rented rooms for higher/technical education.',
        target_beneficiary_text: 'Students whose parents are registered construction workers or Alpabhudharak farmers.',
        benefits_summary: 'Up to Rs. 30,000 per year (major cities) or Rs. 20,000 per year (other districts) for hostel/living allowance.',
        eligibility_summary: 'Maharashtra domicile, family income up to Rs. 8,00,000, parent must be marginal farmer or registered labourer.',
        application_procedure: 'Apply on MahaDBT portal with hostel certificate and parent Alpabhudharak/labour certificate.'
      },
      mr: {
        scheme_name: 'डॉ. पंजाबराव देशमुख वसतिगृह निर्वाह भत्ता योजना',
        purpose: 'अल्पभूधारक शेतकरी व नोंदणीकृत मजुरांच्या मुलांना उच्च शिक्षणासाठी वसतिगृह निर्वाह भत्ता देणे.',
        description: 'घरापासून दूर राहून शिक्षण घेणाऱ्या विद्यार्थ्यांच्या राहण्या-जेवणाचा खर्च भागवण्यासाठी वार्षिक मदत.',
        target_beneficiary_text: 'अल्पभूधारक शेतकरी किंवा नोंदणीकृत कामगारांचे पाल्य असलेले विद्यार्थी.',
        benefits_summary: 'महानगरांसाठी वार्षिक रु. ३०,००० व इतर जिल्ह्यांसाठी रु. २०,००० पर्यंत निर्वाह भत्ता.',
        eligibility_summary: 'महाराष्ट्राचा रहिवासी, उत्पन्न मर्यादा रु. ८,००,०००, पालक अल्पभूधारक शेतकरी किंवा कामगार.',
        application_procedure: 'महाडीबीटी पोर्टलवर वसतिगृह प्रमाणपत्र व अल्पभूधारक/कामगार दाखल्यासह अर्ज करा.'
      },
      hi: {
        scheme_name: 'डॉ. पंजाबराव देशमुख छात्रावास निर्वाह भत्ता योजना',
        purpose: 'सीमांत किसानों और पंजीकृत मजदूरों के बच्चों को उच्च शिक्षा के लिए छात्रावास भत्ता प्रदान करना।',
        description: 'घर से दूर रहकर पढ़ने वाले छात्रों के रहने और भोजन के खर्च के लिए वित्तीय सहायता।',
        target_beneficiary_text: 'पंजीकृत श्रमिक या सीमांत किसान माता-पिता के छात्र।',
        benefits_summary: 'प्रमुख शहरों में रु. 30,000 प्रति वर्ष और अन्य जिलों में रु. 20,000 प्रति वर्ष तक सहायता।',
        eligibility_summary: 'महाराष्ट्र निवासी, आय सीमा रु. 8,00,000, माता-पिता सीमांत किसान या पंजीकृत श्रमिक।',
        application_procedure: 'महाडीबीटी पोर्टल पर छात्रावास प्रमाण पत्र और किसान/श्रमिक प्रमाण के साथ आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Hostel Allowance', amount_or_value: 'Up to Rs. 30,000 / year', description_en: 'Annual hostel & food allowance', description_mr: 'वार्षिक वसतिगृह निर्वाह भत्ता', description_hi: 'वार्षिक छात्रावास निर्वाह भत्ता' }],
    docs: ['aadhaar', 'income_cert', 'domicile_cert', 'marksheet', 'bank_passbook', 'land_7_12']
  },
  {
    scheme_code: 'MH-EDU-004',
    gov_level: 'Maharashtra',
    department: 'VJNT, OBC and SBC Welfare Department',
    category: 'Scholarships',
    target_beneficiaries: 'Students (OBC/VJNT/SBC)',
    state_applicable: 'Maharashtra',
    min_age: 15, max_age: 35, income_limit: 150000,
    gender_requirement: 'All', caste_requirement: 'OBC,VJNT,SBC', occupation_requirement: 'Student',
    residence_requirement: 'Maharashtra', education_requirement: 'Post-Matric', disability_requirement: false,
    application_deadline: 'Open Annually on MahaDBT (Verify on Portal)',
    official_apply_url: 'https://mahadbt.maharashtra.gov.in/',
    official_source_url: 'https://mahadbt.maharashtra.gov.in/',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Post-Matric Scholarship to OBC / VJNT / SBC Students (Maharashtra)',
        purpose: 'Support OBC, VJNT, and SBC students in completing post-matriculation studies.',
        description: 'Reimburses tuition fees, exam fees, and maintenance allowance for eligible OBC/VJNT/SBC students.',
        target_beneficiary_text: 'OBC, VJNT, and SBC students enrolled in Class 11 to postgraduate courses.',
        benefits_summary: 'Tuition fee & exam fee reimbursement plus maintenance allowance.',
        eligibility_summary: 'Maharashtra domicile, OBC/VJNT/SBC category, annual family income up to Rs. 1,50,000.',
        application_procedure: 'Register and apply online via MahaDBT portal.'
      },
      mr: {
        scheme_name: 'ओबीसी / विजाभज / विमाप्र विद्यार्थ्यांसाठी मॅट्रिकोत्तर शिष्यवृत्ती योजना',
        purpose: 'इतर मागासवर्गीय, भटक्या विमुक्त व विशेष मागास प्रवर्गातील विद्यार्थ्यांना उच्च शिक्षणासाठी मदत.',
        description: 'पात्र विद्यार्थ्यांना शिक्षण शुल्क, परीक्षा शुल्क आणि निर्वाह भत्ता दिला जातो.',
        target_beneficiary_text: 'इयत्ता ११ वी ते पदव्युत्तर शिक्षणातील ओबीसी/विजाभज/विमाप्र विद्यार्थी.',
        benefits_summary: 'शिक्षण व परीक्षा शुल्क प्रतिपूर्ती आणि मासिक निर्वाह भत्ता.',
        eligibility_summary: 'महाराष्ट्राचा रहिवासी, ओबीसी/विजाभज/विमाप्र प्रवर्ग, वार्षिक उत्पन्न मर्यादा रु. १,५०,०००.',
        application_procedure: 'महाडीबीटी पोर्टलवर ऑनलाइन अर्ज सादर करा.'
      },
      hi: {
        scheme_name: 'ओबीसी / विजेएनटी / एसबीसी छात्रों के लिए पोस्ट-मैट्रिक छात्रवृत्ति (महाराष्ट्र)',
        purpose: 'ओबीसी, विजेएनटी और एसबीसी छात्रों को उच्च शिक्षा पूरी करने के लिए सहायता प्रदान करना।',
        description: 'पात्र छात्रों को ट्यूशन शुल्क, परीक्षा शुल्क और निर्वाह भत्ता प्रदान किया जाता है।',
        target_beneficiary_text: 'कक्षा 11 से स्नातकोत्तर तक अध्ययनरत ओबीसी/विजेएनटी/एसबीसी छात्र।',
        benefits_summary: 'ट्यूशन और परीक्षा शुल्क प्रतिपूर्ति तथा मासिक भत्ता।',
        eligibility_summary: 'महाराष्ट्र निवासी, ओबीसी/विजेएनटी/एसबीसी वर्ग, वार्षिक आय सीमा रु. 1,50,000।',
        application_procedure: 'महाडीबीटी पोर्टल के माध्यम से ऑनलाइन आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Scholarship', amount_or_value: 'Fee Waiver + Maintenance Allowance', description_en: 'Covers tuition/exam fee', description_mr: 'शिक्षण व परीक्षा शुल्क सवलत', description_hi: 'शिक्षण एवं परीक्षा शुल्क छूट' }],
    docs: ['aadhaar', 'income_cert', 'caste_cert', 'domicile_cert', 'marksheet', 'bank_passbook']
  },
  {
    scheme_code: 'MH-EDU-005',
    gov_level: 'Maharashtra',
    department: 'Tribal Development Department',
    category: 'Scholarships',
    target_beneficiaries: 'Students (ST)',
    state_applicable: 'Maharashtra',
    min_age: 15, max_age: 35, income_limit: 250000,
    gender_requirement: 'All', caste_requirement: 'ST', occupation_requirement: 'Student',
    residence_requirement: 'Maharashtra', education_requirement: 'Post-Matric', disability_requirement: false,
    application_deadline: 'Open Annually on MahaDBT (Verify on Portal)',
    official_apply_url: 'https://mahadbt.maharashtra.gov.in/',
    official_source_url: 'https://tribal.maharashtra.gov.in/',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Post-Matric Scholarship Scheme (Government of India) - ST (Maharashtra)',
        purpose: 'Provide financial assistance to Scheduled Tribe students for post-matric studies.',
        description: 'Covers compulsory fees and maintenance allowance for ST students.',
        target_beneficiary_text: 'Scheduled Tribe (ST) students studying Class 11 onwards.',
        benefits_summary: 'Full compulsory fee reimbursement + monthly maintenance allowance.',
        eligibility_summary: 'Maharashtra domicile, ST category, annual family income up to Rs. 2,50,000.',
        application_procedure: 'Apply online through MahaDBT Tribal Development section.'
      },
      mr: {
        scheme_name: 'आदिवासी विद्यार्थ्यांसाठी मॅट्रिकोत्तर शिष्यवृत्ती योजना (अनुसूचित जमाती)',
        purpose: 'अनुसूचित जमातीच्या विद्यार्थ्यांना उच्च शिक्षणासाठी आर्थिक सहाय्य देणे.',
        description: 'अकरावी पुढील शिक्षणासाठी अनिवार्य शुल्क प्रतिपूर्ती व निर्वाह भत्ता दिला जातो.',
        target_beneficiary_text: 'इयत्ता ११ वी पुढील अनुसूचित जमातीचे (ST) विद्यार्थी.',
        benefits_summary: 'संपूर्ण अनिवार्य शुल्क प्रतिपूर्ती + मासिक निर्वाह भत्ता.',
        eligibility_summary: 'महाराष्ट्र रहिवासी, अनुसूचित जमाती प्रवर्ग, वार्षिक उत्पन्न मर्यादा रु. २,५०,०००.',
        application_procedure: 'महाडीबीटी पोर्टलवरील आदिवासी विकास विभागांतर्गत अर्ज करा.'
      },
      hi: {
        scheme_name: 'अनुसूचित जनजाति (ST) पोस्ट-मैट्रिक छात्रवृत्ति योजना (महाराष्ट्र)',
        purpose: 'अनुसूचित जनजाति के छात्रों को उच्च शिक्षा के लिए वित्तीय सहायता प्रदान करना।',
        description: 'कक्षा 11 के बाद की शिक्षा के लिए अनिवार्य शुल्क प्रतिपूर्ति और भत्ता।',
        target_beneficiary_text: 'अनुसूचित जनजाति (ST) के विद्यार्थी।',
        benefits_summary: 'पूर्ण अनिवार्य शुल्क प्रतिपूर्ति + मासिक निर्वाह भत्ता।',
        eligibility_summary: 'महाराष्ट्र निवासी, एसटी वर्ग, वार्षिक आय सीमा रु. 2,50,000।',
        application_procedure: 'महाडीबीटी पोर्टल के जनजातीय विकास अनुभाग से आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Scholarship', amount_or_value: 'Full Compulsory Fees + Stipend', description_en: 'DBT fee & stipend support', description_mr: 'शुल्क प्रतिपूर्ती व निर्वाह भत्ता', description_hi: 'शुल्क प्रतिपूर्ति एवं निर्वाह भत्ता' }],
    docs: ['aadhaar', 'income_cert', 'caste_cert', 'domicile_cert', 'marksheet', 'bank_passbook']
  },
  {
    scheme_code: 'MH-EDU-006',
    gov_level: 'Maharashtra',
    department: 'Social Justice and Special Assistance Department',
    category: 'Education',
    target_beneficiaries: 'Girl Students (SC)',
    state_applicable: 'Maharashtra',
    min_age: 13, max_age: 17, income_limit: null,
    gender_requirement: 'Female', caste_requirement: 'SC', occupation_requirement: 'Student',
    residence_requirement: 'Maharashtra', education_requirement: 'Class 8-10', disability_requirement: false,
    application_deadline: 'Through School / MahaDBT (Verify on Portal)',
    official_apply_url: 'https://mahadbt.maharashtra.gov.in/',
    official_source_url: 'https://sjsa.maharashtra.gov.in/',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Savitribai Phule Scholarship for Girls (Class 8 to 10)',
        purpose: 'Reduce school dropout rate among Scheduled Caste girl students in Classes 8 to 10.',
        description: 'Direct financial incentive to SC girl students without any income limit.',
        target_beneficiary_text: 'SC girl students studying in Class 8, 9, or 10 in recognized schools.',
        benefits_summary: 'Rs. 100 per month for 10 months (Rs. 1,000/year).',
        eligibility_summary: 'Female student, SC category, Maharashtra resident, studying in Class 8–10 (no income limit).',
        application_procedure: 'Apply through school headmaster via MahaDBT / Social Welfare portal.'
      },
      mr: {
        scheme_name: 'सावित्रीबाई फुले शिष्यवृत्ती योजना (इयत्ता ८ वी ते १० वी विद्यार्थिनी)',
        purpose: 'अनुसूचित जातीच्या विद्यार्थिनींची माध्यमिक शाळेतील गळती थांबवणे.',
        description: 'कोणत्याही उत्पन्नाच्या अटीशिवाय इयत्ता ८ वी ते १० वी मधील विद्यार्थिनींना आर्थिक प्रोत्साहन.',
        target_beneficiary_text: 'मान्यताप्राप्त शाळेत इयत्ता ८ वी ते १० वी मध्ये शिकणाऱ्या अनुसूचित जातीच्या मुली.',
        benefits_summary: '१० महिन्यांसाठी दरमहा रु. १०० (वार्षिक रु. १,०००).',
        eligibility_summary: 'मुलगी, अनुसूचित जाती, इयत्ता ८ वी ते १० वी मध्ये शिक्षण (उत्पन्नाची अट नाही).',
        application_procedure: 'शाळेच्या मुख्याध्यापकांमार्फत महाडीबीटी पोर्टलवर अर्ज करा.'
      },
      hi: {
        scheme_name: 'सावित्रीबाई फुले बालिका छात्रवृत्ति योजना (कक्षा 8 से 10)',
        purpose: 'अनुसूचित जाति की छात्राओं में माध्यमिक विद्यालय छोड़ने की दर को कम करना।',
        description: 'बिना किसी आय सीमा के कक्षा 8 से 10 तक की अनुसूचित जाति की छात्राओं को वित्तीय प्रोत्साहन।',
        target_beneficiary_text: 'कक्षा 8, 9 और 10 में पढ़ने वाली अनुसूचित जाति की छात्राएं।',
        benefits_summary: '10 महीनों के लिए रु. 100 प्रति माह (रु. 1,000 प्रति वर्ष)।',
        eligibility_summary: 'छात्रा, अनुसूचित जाति, महाराष्ट्र निवासी, कक्षा 8-10 (आय सीमा नहीं)।',
        application_procedure: 'विद्यालय के प्रधानाचार्य के माध्यम से महाडीबीटी पर आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Scholarship', amount_or_value: 'Rs. 1,000 / year', description_en: 'Rs. 100/month for 10 months', description_mr: '१० महिन्यांसाठी रु. १००/माह', description_hi: '10 माह हेतु रु. 100/माह' }],
    docs: ['aadhaar', 'caste_cert', 'domicile_cert', 'marksheet', 'bank_passbook']
  },
  {
    scheme_code: 'IN-EDU-007',
    gov_level: 'Central',
    department: 'Department of School Education & Literacy, Ministry of Education',
    category: 'Scholarships',
    target_beneficiaries: 'Economically Weaker Meritorious Students',
    state_applicable: 'All India',
    min_age: 13, max_age: 19, income_limit: 350000,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'Student',
    residence_requirement: 'All', education_requirement: 'Class 9-12', disability_requirement: false,
    application_deadline: 'Annual NSP Cycle (Verify on scholarships.gov.in)',
    official_apply_url: 'https://scholarships.gov.in/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/nmmss',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'National Means-cum-Merit Scholarship Scheme (NMMSS)',
        purpose: 'Award scholarships to meritorious students of economically weaker sections to prevent dropout after Class 8.',
        description: 'Central sector scholarship for Class 9–12 students selected via state-level NMMS examination.',
        target_beneficiary_text: 'Students studying in Class 9 to 12 in Government/aided schools who passed NMMS exam.',
        benefits_summary: 'Rs. 12,000 per annum (Rs. 1,000 per month) directly via DBT.',
        eligibility_summary: 'Parental annual income up to Rs. 3,50,000; minimum 55% in Class 7/8 (50% for SC/ST); qualified NMMS exam.',
        application_procedure: 'Qualify state NMMS test and register/renew annually on National Scholarship Portal (NSP).'
      },
      mr: {
        scheme_name: 'राष्ट्रीय आर्थिक दुर्बल घटक विद्यार्थ्यांसाठी शिष्यवृत्ती योजना (NMMSS)',
        purpose: 'आर्थिकदृष्ट्या दुर्बल गुणवान विद्यार्थ्यांची आठवीनंतरची शाळा गळती रोखणे.',
        description: 'इयत्ता ९ वी ते १२ वी मधील एनएमएमएस परीक्षा उत्तीर्ण विद्यार्थ्यांना केंद्र सरकारची शिष्यवृत्ती.',
        target_beneficiary_text: 'शासकीय/अनुदानित शाळेतील एनएमएमएस पात्र विद्यार्थी.',
        benefits_summary: 'वार्षिक रु. १२,००० (दरमहा रु. १,०००) थेट बँक खात्यात.',
        eligibility_summary: 'पालकांचे वार्षिक उत्पन्न कमाल रु. ३,५०,०००; एनएमएमएस परीक्षा उत्तीर्ण.',
        application_procedure: 'राज्यस्तरीय एनएमएमएस परीक्षा उत्तीर्ण होऊन नॅशनल स्कॉलरशिप पोर्टल (NSP) वर अर्ज करा.'
      },
      hi: {
        scheme_name: 'राष्ट्रीय आय एवं योग्यता आधारित छात्रवृत्ति योजना (NMMSS)',
        purpose: 'आर्थिक रूप से कमजोर मेधावी छात्रों को कक्षा 8 के बाद पढ़ाई छोड़ने से रोकना।',
        description: 'एनएमएमएस परीक्षा उत्तीर्ण कक्षा 9 से 12 के छात्रों के लिए केंद्रीय छात्रवृत्ति।',
        target_beneficiary_text: 'सरकारी/अनुदानित विद्यालयों के एनएमएमएस पात्र छात्र।',
        benefits_summary: 'रु. 12,000 प्रति वर्ष (रु. 1,000 प्रति माह) डीबीटी के माध्यम से।',
        eligibility_summary: 'वार्षिक पारिवारिक आय अधिकतम रु. 3,50,000; एनएमएमएस परीक्षा उत्तीर्ण।',
        application_procedure: 'एनएमएमएस परीक्षा उत्तीर्ण करने के बाद राष्ट्रीय छात्रवृत्ति पोर्टल (NSP) पर आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Scholarship', amount_or_value: 'Rs. 12,000 / year', description_en: 'DBT monthly scholarship for Class 9-12', description_mr: 'इयत्ता ९ वी ते १२ वी साठी वार्षिक रु. १२,०००', description_hi: 'कक्षा 9-12 के लिए रु. 12,000 वार्षिक' }],
    docs: ['aadhaar', 'income_cert', 'marksheet', 'bank_passbook']
  },
  {
    scheme_code: 'IN-EDU-008',
    gov_level: 'Central',
    department: 'AICTE (Ministry of Education)',
    category: 'Scholarships',
    target_beneficiaries: 'Girl Students in Technical Education',
    state_applicable: 'All India',
    min_age: 16, max_age: 28, income_limit: 800000,
    gender_requirement: 'Female', caste_requirement: 'All', occupation_requirement: 'Student',
    residence_requirement: 'All', education_requirement: 'Technical Diploma/Degree', disability_requirement: false,
    application_deadline: 'Annual NSP Cycle (Verify on scholarships.gov.in)',
    official_apply_url: 'https://scholarships.gov.in/',
    official_source_url: 'https://www.aicte-india.org/schemes/students-development-schemes/Pragati',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'AICTE Pragati Scholarship Scheme for Girl Students',
        purpose: 'Empower young women to pursue technical diploma and degree education.',
        description: 'Provides Rs. 50,000 per year to girl students admitted to AICTE-approved technical institutions.',
        target_beneficiary_text: 'Girl students in 1st year of AICTE-approved Technical Diploma or Degree programs (up to 2 girls per family).',
        benefits_summary: 'Rs. 50,000 per annum for every year of study (tuition, books, equipment).',
        eligibility_summary: 'Female student, admitted to 1st year Diploma/Degree in AICTE college, family income up to Rs. 8,00,000.',
        application_procedure: 'Apply online via National Scholarship Portal (NSP) under AICTE schemes.'
      },
      mr: {
        scheme_name: 'एआयसीटीई प्रगती शिष्यवृत्ती योजना (तांत्रिक शिक्षण विद्यार्थिनींसाठी)',
        purpose: 'मुलींना अभियांत्रिकी व तंत्रनिकेतन शिक्षणासाठी प्रोत्साहन देणे.',
        description: 'एआयसीटीई मान्यताप्राप्त डिप्लोमा किंवा पदवीच्या विद्यार्थिनींना वार्षिक आर्थिक सहाय्य.',
        target_beneficiary_text: 'तांत्रिक डिप्लोमा/डिग्री प्रथम वर्षातील विद्यार्थिनी (कुटुंबातील कमाल दोन मुली).',
        benefits_summary: 'शिक्षण कालावधीसाठी प्रतिवर्षी रु. ५०,००० शिष्यवृत्ती.',
        eligibility_summary: 'विद्यार्थिनी, एआयसीटीई मान्यताप्राप्त प्रवेश, कौटुंबिक उत्पन्न मर्यादा रु. ८,००,०००.',
        application_procedure: 'नॅशनल स्कॉलरशिप पोर्टल (NSP) वर एआयसीटीई प्रगती योजनेअंतर्गत अर्ज करा.'
      },
      hi: {
        scheme_name: 'एआईसीटीई प्रगति छात्रवृत्ति योजना (छात्राओं के लिए)',
        purpose: 'बालिकाओं को तकनीकी डिप्लोमा और डिग्री शिक्षा प्राप्त करने के लिए सशक्त बनाना।',
        description: 'एआईसीटीई अनुमोदित तकनीकी संस्थानों में प्रवेशित छात्राओं को वार्षिक वित्तीय सहायता।',
        target_beneficiary_text: 'तकनीकी डिप्लोमा/डिग्री के प्रथम वर्ष की छात्राएं।',
        benefits_summary: 'प्रति वर्ष रु. 50,000 की छात्रवृत्ति।',
        eligibility_summary: 'छात्रा, एआईसीटीई संस्थान में प्रवेश, पारिवारिक आय सीमा रु. 8,00,000।',
        application_procedure: 'राष्ट्रीय छात्रवृत्ति पोर्टल (NSP) के माध्यम से आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Scholarship', amount_or_value: 'Rs. 50,000 / year', description_en: 'Covers tuition and academic incidentals', description_mr: 'शिक्षण व शैक्षणिक खर्चासाठी रु. ५०,०००/वर्ष', description_hi: 'शिक्षण एवं पुस्तक खर्च हेतु रु. 50,000/वर्ष' }],
    docs: ['aadhaar', 'income_cert', 'marksheet', 'bank_passbook']
  },
  {
    scheme_code: 'IN-EDU-009',
    gov_level: 'Central',
    department: 'AICTE (Ministry of Education)',
    category: 'Disability Assistance',
    target_beneficiaries: 'Differently Abled Students in Technical Education',
    state_applicable: 'All India',
    min_age: 16, max_age: 32, income_limit: 800000,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'Student',
    residence_requirement: 'All', education_requirement: 'Technical Diploma/Degree', disability_requirement: true,
    application_deadline: 'Annual NSP Cycle (Verify on scholarships.gov.in)',
    official_apply_url: 'https://scholarships.gov.in/',
    official_source_url: 'https://www.aicte-india.org/schemes/students-development-schemes/Saksham',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'AICTE Saksham Scholarship Scheme for Specially Abled Students',
        purpose: 'Support students with >=40% disability to pursue AICTE-approved technical courses.',
        description: 'Offers Rs. 50,000 per year to all eligible differently-abled technical students.',
        target_beneficiary_text: 'Students with at least 40% disability admitted to 1st year Diploma/Degree.',
        benefits_summary: 'Rs. 50,000 per annum as lump-sum assistance for tuition & assistive devices.',
        eligibility_summary: 'Disability >=40%, AICTE-approved technical admission, family income up to Rs. 8,00,000.',
        application_procedure: 'Submit application with UDID/Disability Certificate on National Scholarship Portal.'
      },
      mr: {
        scheme_name: 'एआयसीटीई सक्षम शिष्यवृत्ती योजना (दिव्यांग विद्यार्थ्यांसाठी)',
        purpose: '४०% किंवा अधिक अपंगत्व असलेल्या विद्यार्थ्यांना तांत्रिक शिक्षणासाठी आर्थिक मदत.',
        description: 'तांत्रिक डिप्लोमा/डिग्री अभ्यासक्रमातील पात्र दिव्यांग विद्यार्थ्यांना वार्षिक शिष्यवृत्ती.',
        target_beneficiary_text: 'किमान ४०% दिव्यांगत्व असलेले तांत्रिक शिक्षण घेणारे विद्यार्थी.',
        benefits_summary: 'वार्षिक रु. ५०,००० आर्थिक सहाय्य.',
        eligibility_summary: 'किमान ४०% दिव्यांगत्व, एआयसीटीई प्रवेश, कौटुंबिक उत्पन्न मर्यादा रु. ८,००,०००.',
        application_procedure: 'नॅशनल स्कॉलरशिप पोर्टल (NSP) वर दिव्यांग प्रमाणपत्रासह अर्ज करा.'
      },
      hi: {
        scheme_name: 'एआईसीटीई सक्षम छात्रवृत्ति योजना (दिव्यांग छात्रों के लिए)',
        purpose: '40% या अधिक दिव्यांगता वाले छात्रों को तकनीकी शिक्षा हेतु सहायता प्रदान करना।',
        description: 'एआईसीटीई अनुमोदित पाठ्यक्रमों में प्रवेशित दिव्यांग छात्रों के लिए वार्षिक छात्रवृत्ति।',
        target_beneficiary_text: 'कम से कम 40% दिव्यांगता वाले तकनीकी छात्र।',
        benefits_summary: 'रु. 50,000 प्रति वर्ष की छात्रवृत्ति।',
        eligibility_summary: 'न्यूनतम 40% दिव्यांगता, एआईसीटीई प्रवेश, पारिवारिक आय सीमा रु. 8,00,000।',
        application_procedure: 'दिव्यांग प्रमाण पत्र के साथ राष्ट्रीय छात्रवृत्ति पोर्टल पर आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Scholarship', amount_or_value: 'Rs. 50,000 / year', description_en: 'Annual assistance for specially abled students', description_mr: 'दिव्यांग विद्यार्थ्यांना वार्षिक रु. ५०,०००', description_hi: 'दिव्यांग छात्रों को रु. 50,000 वार्षिक' }],
    docs: ['aadhaar', 'income_cert', 'disability_cert', 'marksheet', 'bank_passbook']
  },
  {
    scheme_code: 'IN-EDU-010',
    gov_level: 'Central',
    department: 'Ministry of Minority Affairs',
    category: 'Scholarships',
    target_beneficiaries: 'Minority Community Students',
    state_applicable: 'All India',
    min_age: 15, max_age: 35, income_limit: 200000,
    gender_requirement: 'All', caste_requirement: 'Minority', occupation_requirement: 'Student',
    residence_requirement: 'All', education_requirement: 'Post-Matric', disability_requirement: false,
    application_deadline: 'Annual NSP Cycle (Verify on scholarships.gov.in)',
    official_apply_url: 'https://scholarships.gov.in/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/pmss-moma',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Post-Matric Scholarship Scheme for Minorities',
        purpose: 'Provide financial assistance to meritorious students from notified minority communities.',
        description: 'Supports students from Muslim, Christian, Sikh, Buddhist, Jain, and Parsi communities for Class 11 to Ph.D.',
        target_beneficiary_text: 'Students belonging to notified minority communities with minimum 50% in previous exam.',
        benefits_summary: 'Admission, tuition fee reimbursement & monthly maintenance allowance.',
        eligibility_summary: 'Notified minority community, >=50% marks in previous exam, family income up to Rs. 2,00,000.',
        application_procedure: 'Register and apply online via National Scholarship Portal (NSP).'
      },
      mr: {
        scheme_name: 'अल्पसंख्याक विद्यार्थ्यांसाठी मॅट्रिकोत्तर शिष्यवृत्ती योजना',
        purpose: 'अल्पसंख्याक समुदायातील गुणवान विद्यार्थ्यांना उच्च शिक्षणासाठी आर्थिक सहाय्य.',
        description: 'मुस्लिम, ख्रिश्चन, शीख, बौद्ध, जैन व पारशी समुदायातील विद्यार्थ्यांसाठी शिष्यवृत्ती.',
        target_beneficiary_text: 'अल्पसंख्याक समुदायातील इयत्ता ११ वी ते पीएच.डी. चे विद्यार्थी.',
        benefits_summary: 'प्रवेश व शिक्षण शुल्क प्रतिपूर्ती आणि मासिक निर्वाह भत्ता.',
        eligibility_summary: 'अल्पसंख्याक प्रवर्ग, मागील परीक्षेत किमान ५०% गुण, उत्पन्न मर्यादा रु. २,००,०००.',
        application_procedure: 'नॅशनल स्कॉलरशिप पोर्टल (NSP) वर ऑनलाइन अर्ज करा.'
      },
      hi: {
        scheme_name: 'अल्पसंख्यक छात्रों के लिए पोस्ट-मैट्रिक छात्रवृत्ति योजना',
        purpose: 'अधिसूचित अल्पसंख्यक समुदायों के मेधावी छात्रों को उच्च शिक्षा हेतु सहायता देना।',
        description: 'मुस्लिम, ईसाई, सिख, बौद्ध, जैन और पारसी छात्रों के लिए छात्रवृत्ति।',
        target_beneficiary_text: 'अल्पसंख्यक समुदाय के कक्षा 11 से पीएचडी तक के छात्र।',
        benefits_summary: 'प्रवेश व ट्यूशन शुल्क प्रतिपूर्ति तथा मासिक भत्ता।',
        eligibility_summary: 'अल्पसंख्यक समुदाय, पिछली परीक्षा में न्यूनतम 50% अंक, आय सीमा रु. 2,00,000।',
        application_procedure: 'राष्ट्रीय छात्रवृत्ति पोर्टल (NSP) पर ऑनलाइन आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Scholarship', amount_or_value: 'Fee Reimbursement + Maintenance', description_en: 'Tuition + maintenance allowance', description_mr: 'शुल्क प्रतिपूर्ती व निर्वाह भत्ता', description_hi: 'शुल्क प्रतिपूर्ति एवं भत्ता' }],
    docs: ['aadhaar', 'income_cert', 'domicile_cert', 'marksheet', 'bank_passbook']
  },
  // FARMERS & AGRICULTURE
  {
    scheme_code: 'IN-AGR-011',
    gov_level: 'Central',
    department: 'Ministry of Agriculture & Farmers Welfare',
    category: 'Farmers',
    target_beneficiaries: 'Landholding Farmer Families',
    state_applicable: 'All India',
    min_age: 18, max_age: null, income_limit: null,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'Farmer',
    residence_requirement: 'All', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open Year-Round (Verify on pmkisan.gov.in)',
    official_apply_url: 'https://pmkisan.gov.in/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/pm-kisan',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
        purpose: 'Supplement financial needs of landholding farmer families for agricultural inputs and domestic needs.',
        description: 'Provides Rs. 6,000 per year in three equal installments directly to Aadhaar-linked bank accounts.',
        target_beneficiary_text: 'Cultivable landholding farmer families across India (subject to exclusion criteria).',
        benefits_summary: 'Rs. 6,000 per year (Rs. 2,000 every 4 months) via DBT.',
        eligibility_summary: 'Farmer owning cultivable land in 7/12 record, Aadhaar & e-KYC linked bank account (excludes income-tax payers/govt officers).',
        application_procedure: 'Register via PM-KISAN portal (New Farmer Registration) or nearest CSC/Talathi office with 7/12 extract.'
      },
      mr: {
        scheme_name: 'प्रधानमंत्री किसान सन्मान निधी योजना (PM-KISAN)',
        purpose: 'शेतकरी कुटुंबांना शेतीची कामे व कौटुंबिक गरजांसाठी आर्थिक मदत देणे.',
        description: 'पात्र शेतकरी कुटुंबांना दरवर्षी तीन हप्त्यांत रु. ६,००० थेट बँक खात्यात दिले जातात.',
        target_beneficiary_text: 'स्वत:च्या नावावर शेतजमीन असलेली शेतकरी कुटुंबे.',
        benefits_summary: 'वार्षिक रु. ६,००० (दर चार महिन्यांनी रु. २,०००) थेट खात्यात.',
        eligibility_summary: 'शेतजमिनीचा ७/१२ उतारा नावावर असणे, आधार ई-केवायसी व बँक खाते संलग्न (करदाते अपात्र).',
        application_procedure: 'पीएम-किसान पोर्टलवर किंवा नजीकच्या CSC केंद्र / तलाठी कार्यालयात ७/१२ सह नोंदणी करा.'
      },
      hi: {
        scheme_name: 'प्रधानमंत्री किसान सम्मान निधि योजना (PM-KISAN)',
        purpose: 'भूमिधारक किसान परिवारों को कृषि निवेश और घरेलू जरूरतों के लिए आय सहायता प्रदान करना।',
        description: 'पात्र किसान परिवारों को तीन समान किस्तों में प्रति वर्ष रु. 6,000 सीधे बैंक खाते में दिए जाते हैं।',
        target_beneficiary_text: 'कृषि योग्य भूमि वाले किसान परिवार।',
        benefits_summary: 'रु. 6,000 प्रति वर्ष (हर 4 महीने में रु. 2,000) डीबीटी द्वारा।',
        eligibility_summary: 'कृषि भूमि रिकॉर्ड, आधार ई-केवाईसी और बैंक खाता लिंक (आयकर दाता अपात्र)।',
        application_procedure: 'पीएम-किसान पोर्टल या नजदीकी सीएससी केंद्र के माध्यम से ऑनलाइन पंजीकरण करें।'
      }
    },
    benefits: [{ benefit_type: 'Income Support', amount_or_value: 'Rs. 6,000 / year', description_en: '3 installments of Rs. 2,000 each', description_mr: 'रु. २,००० चे तीन हप्ते', description_hi: 'रु. 2,000 की 3 किस्तें' }],
    docs: ['aadhaar', 'land_7_12', 'bank_passbook', 'ration_card']
  },
  {
    scheme_code: 'MH-AGR-012',
    gov_level: 'Maharashtra',
    department: 'Department of Agriculture, Government of Maharashtra',
    category: 'Farmers',
    target_beneficiaries: 'PM-KISAN Registered Farmers in Maharashtra',
    state_applicable: 'Maharashtra',
    min_age: 18, max_age: null, income_limit: null,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'Farmer',
    residence_requirement: 'Maharashtra', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Linked to PM-KISAN Enrollment (Verify on Portal)',
    official_apply_url: 'https://pmkisan.gov.in/',
    official_source_url: 'https://krishi.maharashtra.gov.in/',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Namo Shetkari Mahasanman Nidhi Yojana',
        purpose: 'Provide additional annual financial support from Maharashtra Government to PM-KISAN beneficiaries.',
        description: 'State top-up of Rs. 6,000/year over and above PM-KISAN, giving farmers a combined Rs. 12,000/year.',
        target_beneficiary_text: 'Maharashtra farmers actively enrolled and verified under PM-KISAN.',
        benefits_summary: 'Additional Rs. 6,000 per year (3 installments of Rs. 2,000) directly into bank account.',
        eligibility_summary: 'Resident farmer of Maharashtra, approved PM-KISAN beneficiary with completed e-KYC and Aadhaar-seeded bank account.',
        application_procedure: 'No separate application required if already approved under PM-KISAN; ensure e-KYC and land seeding on MahaDBT/PM-KISAN.'
      },
      mr: {
        scheme_name: 'नमो शेतकरी महासन्मान निधी योजना',
        purpose: 'महाराष्ट्रातील पीएम-किसान लाभार्थी शेतकऱ्यांना राज्य शासनाकडून अतिरिक्त आर्थिक मदत देणे.',
        description: 'पीएम-किसानच्या रु. ६,००० व्यतिरिक्त राज्य सरकारकडून रु. ६,००० वार्षिक मदत (एकूण रु. १२,०००/वर्ष).',
        target_beneficiary_text: 'पीएम-किसान योजनेत पात्र महाराष्ट्रातील शेतकरी.',
        benefits_summary: 'अतिरिक्त वार्षिक रु. ६,००० (तीन हप्त्यांत रु. २,००० प्रमाणे).',
        eligibility_summary: 'महाराष्ट्राचा रहिवासी शेतकरी, पीएम-किसान पात्रता व ई-केवायसी पूर्ण.',
        application_procedure: 'पीएम-किसान नोंदणी पूर्ण असल्यास स्वतंत्र अर्जाची आवश्यकता नाही; ई-केवायसी व भूमी अभिलेख अद्ययावत ठेवा.'
      },
      hi: {
        scheme_name: 'नमो शेतकरी महासम्मान निधि योजना',
        purpose: 'महाराष्ट्र के पीएम-किसान लाभार्थी किसानों को राज्य सरकार से अतिरिक्त वित्तीय सहायता प्रदान करना।',
        description: 'पीएम-किसान के अतिरिक्त राज्य सरकार द्वारा रु. 6,000 प्रति वर्ष की सहायता (कुल रु. 12,000/वर्ष)।',
        target_beneficiary_text: 'महाराष्ट्र के सक्रिय पीएम-किसान लाभार्थी किसान।',
        benefits_summary: 'अतिरिक्त रु. 6,000 प्रति वर्ष (3 किस्तों में रु. 2,000)।',
        eligibility_summary: 'महाराष्ट्र निवासी किसान, पीएम-किसान में स्वीकृत एवं ई-केवाईसी पूर्ण।',
        application_procedure: 'पीएम-किसान में पंजीकृत होने पर अलग आवेदन की आवश्यकता नहीं; ई-केवाईसी पूर्ण रखें।'
      }
    },
    benefits: [{ benefit_type: 'Income Support', amount_or_value: 'Rs. 6,000 / year (State Top-up)', description_en: 'Combined Rs. 12,000/year with PM-KISAN', description_mr: 'पीएम-किसानसह एकूण रु. १२,०००/वर्ष', description_hi: 'पीएम-किसान सहित कुल रु. 12,000/वर्ष' }],
    docs: ['aadhaar', 'land_7_12', 'bank_passbook']
  },
  {
    scheme_code: 'IN-AGR-013',
    gov_level: 'Central',
    department: 'Ministry of Agriculture & Farmers Welfare',
    category: 'Farmers',
    target_beneficiaries: 'Crop Cultivating Farmers (Loanee & Non-Loanee)',
    state_applicable: 'All India',
    min_age: 18, max_age: null, income_limit: null,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'Farmer',
    residence_requirement: 'All', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Seasonal Kharif/Rabi Cut-off (Verify on pmfby.gov.in)',
    official_apply_url: 'https://pmfby.gov.in/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/pmfby',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
        purpose: 'Provide comprehensive crop insurance against natural calamities, pests, and diseases.',
        description: 'Protects farmers against crop failure from pre-sowing to post-harvest losses at subsidized premium.',
        target_beneficiary_text: 'All farmers including sharecroppers and tenant farmers growing notified crops.',
        benefits_summary: 'Full insured sum for crop loss; farmer premium capped at 2% (Kharif), 1.5% (Rabi), 5% (Commercial/Horticulture).',
        eligibility_summary: 'Cultivating notified crops in notified areas with valid 7/12 or tenancy proof.',
        application_procedure: 'Enroll via PMFBY portal, bank branch, or CSC center before seasonal cut-off date.'
      },
      mr: {
        scheme_name: 'प्रधानमंत्री पीक विमा योजना (PMFBY)',
        purpose: 'नैसर्गिक आपत्ती, कीड व रोगांमुळे होणाऱ्या पीक नुकसानीपासून शेतकऱ्यांना विमा संरक्षण देणे.',
        description: 'खरीप व रब्बी हंगामातील पिकांसाठी अत्यंत कमी विमा हप्त्यात संपूर्ण नुकसान भरपाई संरक्षण.',
        target_beneficiary_text: 'अधिसूचित क्षेत्रातील सर्व खातेदार व कुळ/भाडेपट्टी शेतकरी.',
        benefits_summary: 'पिकाच्या नुकसानीस विमा संरक्षित रक्कम; नाममात्र विमा हप्ता.',
        eligibility_summary: 'अधिसूचित पिकांची लागवड, ७/१२ उतारा किंवा भाडेकरार व पीक पेरा नोंद.',
        application_procedure: 'PMFBY पोर्टल, बँक किंवा CSC केंद्राद्वारे हंगामी मुदतीपूर्वी पीक विमा भरा.'
      },
      hi: {
        scheme_name: 'प्रधानमंत्री फसल बीमा योजना (PMFBY)',
        purpose: 'प्राकृतिक आपदाओं, कीटों और रोगों से फसल नुकसान के विरुद्ध किसानों को बीमा सुरक्षा देना।',
        description: 'रियायती प्रीमियम दरों पर बुवाई से कटाई के बाद तक फसल जोखिम कवरेज।',
        target_beneficiary_text: 'अधिसूचित फसलें उगाने वाले सभी किसान (बटाईदार सहित)।',
        benefits_summary: 'फसल क्षति पर पूर्ण बीमित राशि; खरीफ 2%, रबी 1.5% प्रीमियम।',
        eligibility_summary: 'अधिसूचित क्षेत्र में फसल खेती और 7/12 या पट्टा दस्तावेज।',
        application_procedure: 'सीजन की अंतिम तिथि से पहले PMFBY पोर्टल, बैंक या सीएससी से पंजीकरण करें।'
      }
    },
    benefits: [{ benefit_type: 'Crop Insurance', amount_or_value: 'As per Scale of Finance', description_en: 'Covers prevented sowing, standing crop, post-harvest loss', description_mr: 'नैसर्गिक आपत्तीत पीक नुकसान भरपाई', description_hi: 'प्राकृतिक आपदा में फसल क्षति मुआवजा' }],
    docs: ['aadhaar', 'land_7_12', 'bank_passbook']
  },
  {
    scheme_code: 'IN-AGR-014',
    gov_level: 'Central',
    department: 'Department of Financial Services / Ministry of Agriculture',
    category: 'Farmers',
    target_beneficiaries: 'Farmers, Dairy & Fisheries Farmers',
    state_applicable: 'All India',
    min_age: 18, max_age: 75, income_limit: null,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'Farmer',
    residence_requirement: 'All', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open Year-Round via Banks',
    official_apply_url: 'https://pmkisan.gov.in/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/kcc',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Kisan Credit Card (KCC)',
        purpose: 'Provide timely and adequate short-term credit to farmers for cultivation and allied activities.',
        description: 'Revolving credit limit with interest subvention (effective 4% p.a. on prompt repayment up to Rs. 3 lakh).',
        target_beneficiary_text: 'Individual/joint farmers, tenant farmers, SHGs, and animal husbandry/fisheries farmers.',
        benefits_summary: 'Crop loan up to Rs. 3 lakh at subsidized 4% effective interest rate on timely repayment.',
        eligibility_summary: 'Active farmer with cultivable land or allied farming activity.',
        application_procedure: 'Submit KCC application form at nearest cooperative/commercial bank or via CSC.'
      },
      mr: {
        scheme_name: 'किसान क्रेडिट कार्ड (KCC) योजना',
        purpose: 'शेतकऱ्यांना शेती व पूरक व्यवसायांसाठी कमी व्याजदरात वेळेवर कर्ज उपलब्ध करून देणे.',
        description: 'रु. ३ लाखापर्यंतच्या पीक कर्जावर वेळेवर परतफेड केल्यास प्रभावी ४% व्याजदर.',
        target_beneficiary_text: 'शेतकरी, पशुपालन व मत्स्यपालन करणारे व्यावसायिक.',
        benefits_summary: 'वेळेवर परतफेडीवर ४% प्रभावी व्याजदरात रु. ३ लाखापर्यंत कर्ज सुविधा.',
        eligibility_summary: 'शेती किंवा पशुपालन/मत्स्यपालन व्यवसाय करणारा नागरिक.',
        application_procedure: 'जवळच्या राष्ट्रीयीकृत किंवा सहकारी बँकेत ७/१२ व आधारसह अर्ज करा.'
      },
      hi: {
        scheme_name: 'किसान क्रेडिट कार्ड (KCC) योजना',
        purpose: 'किसानों को खेती और संबद्ध गतिविधियों के लिए समय पर सस्ता ऋण उपलब्ध कराना।',
        description: 'समय पर भुगतान करने पर रु. 3 लाख तक के ऋण पर प्रभावी 4% वार्षिक ब्याज दर।',
        target_beneficiary_text: 'किसान, पशुपालक और मत्स्य पालक।',
        benefits_summary: '4% प्रभावी ब्याज दर पर रु. 3 लाख तक का कृषि ऋण।',
        eligibility_summary: 'सक्रिय किसान या संबद्ध कृषि गतिविधि।',
        application_procedure: 'नजदीकी बैंक शाखा या सीएससी के माध्यम से केसीसी फॉर्म जमा करें।'
      }
    },
    benefits: [{ benefit_type: 'Subsidized Credit', amount_or_value: '4% Effective Interest (up to Rs. 3 Lakh)', description_en: 'Short-term agricultural credit', description_mr: 'सवलतीच्या व्याजदरात पीक कर्ज', description_hi: 'रियायती ब्याज दर पर फसल ऋण' }],
    docs: ['aadhaar', 'land_7_12', 'bank_passbook', 'pan_card']
  },
  {
    scheme_code: 'MH-AGR-015',
    gov_level: 'Maharashtra',
    department: 'Department of Agriculture, Maharashtra',
    category: 'Farmers',
    target_beneficiaries: 'Farmers needing Water Conservation / Irrigation',
    state_applicable: 'Maharashtra',
    min_age: 18, max_age: null, income_limit: null,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'Farmer',
    residence_requirement: 'Maharashtra', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open on MahaDBT Farmer Portal',
    official_apply_url: 'https://mahadbt.maharashtra.gov.in/Farmer/Login/Login',
    official_source_url: 'https://mahadbt.maharashtra.gov.in/Farmer/SchemeData/SchemeData',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Magel Tyala Shettale (Farm Pond on Demand) / Krishi Sinchai Subsidy',
        purpose: 'Enable farmers to construct farm ponds and micro-irrigation for drought resilience.',
        description: 'Provides financial subsidy for farm pond construction and drip/sprinkler irrigation via MahaDBT.',
        target_beneficiary_text: 'Maharashtra farmers holding minimum 0.60 hectare cultivable land.',
        benefits_summary: 'Subsidy up to Rs. 50,000–75,000 for farm pond (and 45%–55% for micro-irrigation).',
        eligibility_summary: 'Maharashtra resident farmer with 7/12 extract and minimum required agricultural land.',
        application_procedure: 'Apply online via MahaDBT Farmer Portal -> Sinchai Sadhane / Shettale.'
      },
      mr: {
        scheme_name: 'मागेल त्याला शेततळे व सूक्ष्म सिंचन अनुदान योजना',
        purpose: 'शेतकऱ्यांना पावसाचे पाणी साठवण्यासाठी व ठिबक/तुषार सिंचनासाठी अनुदान देणे.',
        description: 'महाडीबीटी शेतकरी पोर्टलद्वारे शेततळे खोदकाम व सूक्ष्म सिंचनासाठी थेट अनुदान.',
        target_beneficiary_text: 'किमान ०.६० हेक्टर शेतजमीन असलेले महाराष्ट्रातील शेतकरी.',
        benefits_summary: 'शेततळ्यासाठी रु. ५०,००० ते ७५,००० पर्यंत अनुदान व ठिबक सिंचनासाठी ४५%–५५% अनुदान.',
        eligibility_summary: 'महाराष्ट्राचा रहिवासी शेतकरी, ७/१२ व ८-अ उतारा.',
        application_procedure: 'MahaDBT शेतकरी पोर्टलवर ऑनलाइन अर्ज करून लॉटरीद्वारे पूर्वसंमती मिळवा.'
      },
      hi: {
        scheme_name: 'मागेल त्याला शेततले (फार्म पॉन्ड) एवं सूक्ष्म सिंचाई अनुदान योजना',
        purpose: 'किसानों को जल संरक्षण और ड्रिप/स्प्रिंकलर सिंचाई के लिए सब्सिडी प्रदान करना।',
        description: 'महाडीबीटी किसान पोर्टल के माध्यम से खेत तालाब निर्माण और सिंचाई उपकरणों पर अनुदान।',
        target_beneficiary_text: 'न्यूनतम 0.60 हेक्टेयर कृषि भूमि वाले महाराष्ट्र के किसान।',
        benefits_summary: 'फार्म पॉन्ड पर रु. 50,000–75,000 तक और सूक्ष्म सिंचाई पर 45%–55% सब्सिडी।',
        eligibility_summary: 'महाराष्ट्र निवासी किसान, वैध 7/12 एवं 8-ए भूमि रिकॉर्ड।',
        application_procedure: 'महाडीबीटी किसान पोर्टल पर ऑनलाइन आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Agricultural Subsidy', amount_or_value: 'Up to Rs. 75,000 / 55% Subsidy', description_en: 'DBT subsidy after work verification', description_mr: 'काम पूर्ण झाल्यावर थेट अनुदान', description_hi: 'कार्य सत्यापन के बाद डीबीटी अनुदान' }],
    docs: ['aadhaar', 'land_7_12', 'bank_passbook']
  },
  {
    scheme_code: 'IN-AGR-016',
    gov_level: 'Central',
    department: 'Ministry of New and Renewable Energy (MNRE)',
    category: 'Farmers',
    target_beneficiaries: 'Farmers needing Solar Agricultural Pumps',
    state_applicable: 'All India',
    min_age: 18, max_age: null, income_limit: null,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'Farmer',
    residence_requirement: 'All', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'State Portal Slots (Verify on mahadiscom.in)',
    official_apply_url: 'https://pmkusum.mnre.gov.in/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/pm-kusum',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'PM-KUSUM (Solar Agricultural Pump Subsidy)',
        purpose: 'Provide daytime reliable solar irrigation to farmers and reduce diesel/grid dependency.',
        description: '60% subsidy (30% Central + 30% State) + 30% bank loan option for standalone solar pumps (3HP to 7.5HP).',
        target_beneficiary_text: 'Individual farmers, water user associations, and FPOs.',
        benefits_summary: 'Up to 60%–90% subsidy (varies by state/category) on solar water pumps.',
        eligibility_summary: 'Farmer with agricultural land & water source; 7/12 extract required.',
        application_procedure: 'Apply on Maharashtra MSEDCL/MEDA Kusum portal or national PM-KUSUM portal.'
      },
      mr: {
        scheme_name: 'पीएम-कुसुम सौर कृषी पंप योजना',
        purpose: 'शेतकऱ्यांना दिवसा खात्रीशीर सिंचनासाठी सौर पंप अनुदानावर देणे.',
        description: '३ ते ७.५ अश्वशक्तीचे सौर कृषी पंप बसवण्यासाठी भरघोस सरकारी अनुदान.',
        target_beneficiary_text: 'सिंचन स्त्रोत व शेतजमीन असलेले शेतकरी.',
        benefits_summary: 'सौर कृषी पंपावर ६०% ते ९०% (प्रवर्गानुसार) अनुदान.',
        eligibility_summary: 'शेतकऱ्याकडे ७/१२ उतारा व पाण्याचा स्त्रोत असणे आवश्यक.',
        application_procedure: 'महावितरण (MSEDCL) / पीएम-कुसुम पोर्टलवर ऑनलाइन अर्ज करा.'
      },
      hi: {
        scheme_name: 'पीएम-कुसुम (सौर कृषि पंप योजना)',
        purpose: 'किसानों को दिन में सिंचाई के लिए सब्सिडी पर सौर पंप उपलब्ध कराना।',
        description: '3 से 7.5 एचपी सौर पंपों की स्थापना पर 60% से अधिक सरकारी सब्सिडी।',
        target_beneficiary_text: 'कृषि भूमि और जल स्रोत वाले किसान।',
        benefits_summary: 'सौर कृषि पंप पर 60% से 90% तक सब्सिडी।',
        eligibility_summary: 'भूमि रिकॉर्ड और सिंचाई जल स्रोत की उपलब्धता।',
        application_procedure: 'राज्य बिजली वितरण पोर्टल या पीएम-कुसुम पोर्टल पर ऑनलाइन आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Equipment Subsidy', amount_or_value: '60% - 90% Pump Subsidy', description_en: 'Subsidized solar pump installation', description_mr: 'सौर कृषी पंपावर अनुदान', description_hi: 'सौर पंप स्थापना पर सब्सिडी' }],
    docs: ['aadhaar', 'land_7_12', 'bank_passbook']
  },
  {
    scheme_code: 'IN-AGR-017',
    gov_level: 'Central',
    department: 'Ministry of Agriculture & Farmers Welfare',
    category: 'Farmers',
    target_beneficiaries: 'All Farmers',
    state_applicable: 'All India',
    min_age: 18, max_age: null, income_limit: null,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'Farmer',
    residence_requirement: 'All', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open Year-Round',
    official_apply_url: 'https://soilhealth.dac.gov.in/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/shc',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Soil Health Card Scheme',
        purpose: 'Assess soil nutrient status and recommend balanced fertilizer dosage to reduce farming costs.',
        description: 'Free soil testing and crop-wise nutrient recommendation card issued every 2 years.',
        target_beneficiary_text: 'All farmers cultivating agricultural land.',
        benefits_summary: 'Free soil testing of 12 parameters and customized fertilizer recommendation.',
        eligibility_summary: 'Any landholding or cultivating farmer.',
        application_procedure: 'Submit soil sample through Gram Panchayat / Krishi Sahayak or download card at soilhealth.dac.gov.in.'
      },
      mr: {
        scheme_name: 'मृदा आरोग्य पत्रिका (Soil Health Card) योजना',
        purpose: 'शेतजमिनीतील पोषक तत्वांची तपासणी करून योग्य खत व्यवस्थापनाचा सल्ला देणे.',
        description: 'दर २ वर्षांनी मोफत माती परीक्षण व पीकनिहाय खत वापराची शिफारस दिली जाते.',
        target_beneficiary_text: 'सर्व शेतकरी.',
        benefits_summary: '१२ घटकांचे मोफत माती परीक्षण व खत बचत मार्गदर्शन.',
        eligibility_summary: 'सर्व शेतकरी पात्र.',
        application_procedure: 'कृषी सहाय्यक किंवा ग्रामपंचायतीमार्फत माती नमुना तपासणीसाठी द्या.'
      },
      hi: {
        scheme_name: 'मृदा स्वास्थ्य कार्ड योजना',
        purpose: 'मिट्टी के पोषक तत्वों की जांच कर संतुलित उर्वरक उपयोग की सलाह देना।',
        description: 'हर 2 वर्ष में 12 मानकों पर मुफ्त मिट्टी जांच और फसल-वार उर्वरक सिफारिश।',
        target_beneficiary_text: 'सभी कृषि भूमि वाले किसान।',
        benefits_summary: 'मुफ्त मिट्टी परीक्षण और उर्वरक सलाह कार्ड।',
        eligibility_summary: 'सभी किसान पात्र हैं।',
        application_procedure: 'कृषि विभाग या मृदा स्वास्थ्य पोर्टल के माध्यम से मिट्टी का नमूना दें।'
      }
    },
    benefits: [{ benefit_type: 'Advisory & Testing', amount_or_value: 'Free Soil Testing', description_en: '12-parameter laboratory soil test', description_mr: 'मोफत माती परीक्षण व कार्ड', description_hi: 'मुफ्त मिट्टी परीक्षण एवं कार्ड' }],
    docs: ['aadhaar', 'land_7_12']
  },
  {
    scheme_code: 'MH-AGR-018',
    gov_level: 'Maharashtra',
    department: 'Department of Agriculture, Maharashtra',
    category: 'Farmers',
    target_beneficiaries: 'Farmers for Farm Mechanization',
    state_applicable: 'Maharashtra',
    min_age: 18, max_age: null, income_limit: null,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'Farmer',
    residence_requirement: 'Maharashtra', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open on MahaDBT Farmer Portal',
    official_apply_url: 'https://mahadbt.maharashtra.gov.in/Farmer/Login/Login',
    official_source_url: 'https://mahadbt.maharashtra.gov.in/Farmer/SchemeData/SchemeData',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Sub-Mission on Agricultural Mechanization (SMAM) - Maharashtra',
        purpose: 'Promote farm mechanization through subsidies on tractors, power tillers, rotavators, and harvesters.',
        description: 'Provides 40% to 50% subsidy (higher for SC/ST/women/small farmers) on approved agricultural machinery.',
        target_beneficiary_text: 'Small, marginal, women, SC/ST, and general farmers in Maharashtra.',
        benefits_summary: '40%–50% subsidy on tractors, power tillers, sprayers, and implements.',
        eligibility_summary: 'Maharashtra farmer with 7/12 & 8-A extract and Aadhaar-linked bank account.',
        application_procedure: 'Apply under Krishi Yantrikikaran on MahaDBT Farmer portal.'
      },
      mr: {
        scheme_name: 'कृषी यांत्रिकीकरण उप-अभियान (SMAM) - ट्रॅक्टर व अवजारे अनुदान',
        purpose: 'शेतकऱ्यांना ट्रॅक्टर, पॉवर टिलर, रोटाव्हेटर व शेती अवजारे खरेदीसाठी अनुदान देणे.',
        description: 'अल्पभूधारक, महिला व अनुसूचित जाती-जमातीच्या शेतकऱ्यांना ५०% व इतरांना ४०% पर्यंत अनुदान.',
        target_beneficiary_text: 'महाराष्ट्रातील सर्व शेतकरी.',
        benefits_summary: 'कृषी यंत्रे व अवजारे खरेदीवर ४०% ते ५०% अनुदान.',
        eligibility_summary: 'महाराष्ट्राचा रहिवासी शेतकरी, ७/१२ व ८-अ उतारा आवश्यक.',
        application_procedure: 'MahaDBT शेतकरी पोर्टलवर कृषी यांत्रिकीकरण अंतर्गत अर्ज करा.'
      },
      hi: {
        scheme_name: 'कृषि यंत्रीकरण उप-मिशन (SMAM) - महाराष्ट्र',
        purpose: 'ट्रैक्टर, पावर टिलर और कृषि उपकरणों की खरीद पर किसानों को सब्सिडी प्रदान करना।',
        description: 'छोटे, सीमांत, महिला और एससी/एसटी किसानों को 50% तक और अन्य को 40% सब्सिडी।',
        target_beneficiary_text: 'महाराष्ट्र के किसान।',
        benefits_summary: 'कृषि यंत्रों पर 40% से 50% तक अनुदान।',
        eligibility_summary: 'महाराष्ट्र किसान, 7/12 एवं 8-ए भूमि अभिलेख।',
        application_procedure: 'महाडीबीटी किसान पोर्टल पर कृषि यंत्रीकरण अनुभाग में आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Machinery Subsidy', amount_or_value: '40% to 50% Subsidy', description_en: 'Subsidy on farm machinery', description_mr: 'कृषी अवजारांवर अनुदान', description_hi: 'कृषि यंत्रों पर सब्सिडी' }],
    docs: ['aadhaar', 'land_7_12', 'caste_cert', 'bank_passbook']
  },
  // WOMEN & CHILD WELFARE
  {
    scheme_code: 'MH-WOM-019',
    gov_level: 'Maharashtra',
    department: 'Women and Child Development Department, Maharashtra',
    category: 'Women',
    target_beneficiaries: 'Women Aged 21-65 in Maharashtra',
    state_applicable: 'Maharashtra',
    min_age: 21, max_age: 65, income_limit: 250000,
    gender_requirement: 'Female', caste_requirement: 'All', occupation_requirement: 'All',
    residence_requirement: 'Maharashtra', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Verify Current Status on Official Portal',
    official_apply_url: 'https://ladakibahin.maharashtra.gov.in/',
    official_source_url: 'https://ladakibahin.maharashtra.gov.in/',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Mukhyamantri Majhi Ladki Bahin Yojana',
        purpose: 'Promote economic independence, health, and nutrition of women in Maharashtra.',
        description: 'Provides monthly financial assistance of Rs. 1,500 via DBT to eligible married, widowed, divorced, abandoned, or one unmarried woman in a family.',
        target_beneficiary_text: 'Women domiciled in Maharashtra aged 21–65 with family income up to Rs. 2.50 lakh.',
        benefits_summary: 'Rs. 1,500 per month directly transferred to Aadhaar-seeded bank account.',
        eligibility_summary: 'Female, age 21–65, Maharashtra resident, annual family income <= Rs. 2,50,000, not a government employee or income-tax payer.',
        application_procedure: 'Apply via Nari Shakti Doot app / official portal or Anganwadi Sevika / Setu Suvidha Kendra.'
      },
      mr: {
        scheme_name: 'मुख्यमंत्री माझी लाडकी बहीण योजना',
        purpose: 'राज्यातील महिलांच्या आर्थिक स्वातंत्र्यासाठी, आरोग्य व पोषण सुधारणेसाठी आर्थिक मदत देणे.',
        description: '२१ ते ६५ वयोगटातील पात्र महिलांच्या आधार संलग्न बँक खात्यात दरमहा रु. १,५०० जमा केले जातात.',
        target_beneficiary_text: 'महाराष्ट्रातील २१ ते ६५ वर्षे वयोगटातील पात्र महिला.',
        benefits_summary: 'दरमहा रु. १,५०० थेट बँक खात्यात (DBT).',
        eligibility_summary: 'महिला, वय २१ ते ६५ वर्षे, महाराष्ट्र रहिवासी, वार्षिक कौटुंबिक उत्पन्न मर्यादा रु. २,५०,०००.',
        application_procedure: 'अधिकृत पोर्टल, नारीशक्ती दूत अ‍ॅप किंवा अंगणवाडी सेविका / सेतू केंद्राद्वारे अर्ज करा.'
      },
      hi: {
        scheme_name: 'मुख्यमंत्री माझी लाडकी बहीण योजना',
        purpose: 'महाराष्ट्र की महिलाओं की आर्थिक स्वतंत्रता, स्वास्थ्य और पोषण स्तर को सशक्त बनाना।',
        description: '21 से 65 वर्ष की पात्र महिलाओं को डीबीटी के माध्यम से रु. 1,500 प्रति माह सहायता।',
        target_beneficiary_text: 'महाराष्ट्र की 21 से 65 वर्ष आयु वर्ग की पात्र महिलाएं।',
        benefits_summary: 'रु. 1,500 प्रति माह सीधे आधार-लिंक्ड बैंक खाते में।',
        eligibility_summary: 'महिला, आयु 21–65 वर्ष, महाराष्ट्र निवासी, पारिवारिक आय सीमा रु. 2,50,000।',
        application_procedure: 'आधिकारिक पोर्टल, नारी शक्ति दूत ऐप या आंगनवाड़ी केंद्र के माध्यम से आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Monthly Financial Assistance', amount_or_value: 'Rs. 1,500 / month', description_en: 'DBT transfer to Aadhaar-linked account', description_mr: 'दरमहा रु. १,५०० डीबीटी', description_hi: 'रु. 1,500 प्रति माह डीबीटी' }],
    docs: ['aadhaar', 'income_cert', 'domicile_cert', 'bank_passbook', 'ration_card']
  },
  {
    scheme_code: 'MH-WOM-020',
    gov_level: 'Maharashtra',
    department: 'Women and Child Development Department, Maharashtra',
    category: 'Children',
    target_beneficiaries: 'Girl Child in Yellow/Orange Ration Card Families',
    state_applicable: 'Maharashtra',
    min_age: 0, max_age: 18, income_limit: 100000,
    gender_requirement: 'Female', caste_requirement: 'All', occupation_requirement: 'All',
    residence_requirement: 'Maharashtra', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open Year-Round via Anganwadi',
    official_apply_url: 'https://womenchild.maharashtra.gov.in/',
    official_source_url: 'https://womenchild.maharashtra.gov.in/',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Lek Ladki Yojana (Maharashtra)',
        purpose: 'Encourage birth and education of girl children and prevent child marriage.',
        description: 'Provides stage-wise financial assistance totalling Rs. 1,01,000 from birth until the girl turns 18.',
        target_beneficiary_text: 'Girl child born on or after 1 April 2023 in Yellow/Orange Ration Card families.',
        benefits_summary: 'Total Rs. 1,01,000 in 5 stages (Birth: 5,000; Class 1: 6,000; Class 6: 7,000; Class 11: 8,000; Age 18: 75,000).',
        eligibility_summary: 'Maharashtra domicile, Yellow or Orange Ration Card, family income <= Rs. 1,00,000.',
        application_procedure: 'Submit application with birth certificate and ration card at local Anganwadi center.'
      },
      mr: {
        scheme_name: 'लेक लाडकी योजना (महाराष्ट्र)',
        purpose: 'मुलींचा जन्मदर वाढवणे, शिक्षणास प्रोत्साहन देणे व बालविवाह रोखणे.',
        description: 'पिवळ्या व केशरी रेशनकार्डधारक कुटुंबातील मुलीस जन्मापासून वयाच्या १८ व्या वर्षापर्यंत टप्प्याटप्प्याने रु. १,०१,००० मदत.',
        target_beneficiary_text: '१ एप्रिल २०२३ नंतर जन्मलेली पिवळ्या/केशरी रेशनकार्ड कुटुंबातील मुलगी.',
        benefits_summary: 'एकूण रु. १,०१,००० (जन्म: ५,०००; १ली: ६,०००; ६वी: ७,०००; ११वी: ८,०००; वय १८: ७५,०००).',
        eligibility_summary: 'महाराष्ट्र रहिवासी, पिवळे/केशरी रेशन कार्ड, वार्षिक उत्पन्न रु. १,००,००० पर्यंत.',
        application_procedure: 'नजीकच्या अंगणवाडी केंद्रात जन्म दाखला व रेशन कार्डसह अर्ज जमा करा.'
      },
      hi: {
        scheme_name: 'लेक लाडकी योजना (महाराष्ट्र)',
        purpose: 'बालिका जन्म एवं शिक्षा को प्रोत्साहित करना और बाल विवाह रोकना।',
        description: 'पीले/नारंगी राशन कार्ड वाले परिवारों में बेटी के जन्म से 18 वर्ष तक कुल रु. 1,01,000 की सहायता।',
        target_beneficiary_text: '1 अप्रैल 2023 के बाद जन्मी पीले/नारंगी राशन कार्ड परिवार की बालिका।',
        benefits_summary: '5 चरणों में कुल रु. 1,01,000 की वित्तीय सहायता।',
        eligibility_summary: 'महाराष्ट्र निवासी, पीला/नारंगी राशन कार्ड, वार्षिक आय रु. 1,00,000 तक।',
        application_procedure: 'नजदीकी आंगनवाड़ी केंद्र में जन्म प्रमाण पत्र व राशन कार्ड के साथ आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Stage-wise Grant', amount_or_value: 'Rs. 1,01,000 Total', description_en: '5 installments from birth to age 18', description_mr: '५ टप्प्यांत एकूण रु. १,०१,०००', description_hi: '5 चरणों में कुल रु. 1,01,000' }],
    docs: ['aadhaar', 'birth_cert', 'ration_card', 'income_cert', 'domicile_cert', 'bank_passbook']
  },
  {
    scheme_code: 'IN-WOM-021',
    gov_level: 'Central',
    department: 'Ministry of Finance / Ministry of Women & Child Development',
    category: 'Children',
    target_beneficiaries: 'Girl Child Below 10 Years',
    state_applicable: 'All India',
    min_age: 0, max_age: 10, income_limit: null,
    gender_requirement: 'Female', caste_requirement: 'All', occupation_requirement: 'All',
    residence_requirement: 'All', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open Year-Round at Post Office / Banks',
    official_apply_url: 'https://www.nsiindia.gov.in/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/ssy',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Sukanya Samriddhi Yojana (SSY)',
        purpose: 'Build a long-term savings corpus for a girl child’s higher education and marriage.',
        description: 'Government-backed small savings scheme offering high tax-free interest (currently notified quarterly by Govt of India).',
        target_beneficiary_text: 'Parents/guardians of a girl child below 10 years of age (max 2 accounts per family).',
        benefits_summary: 'High sovereign-backed interest rate (8.2% p.a. subject to govt revision) + Section 80C tax benefit.',
        eligibility_summary: 'Girl child under 10 years of age, Indian resident.',
        application_procedure: 'Open account at any Post Office or authorized bank with girl child birth certificate and guardian KYC.'
      },
      mr: {
        scheme_name: 'सुकन्या समृद्धी योजना (SSY)',
        purpose: 'मुलीच्या उच्च शिक्षणासाठी व भविष्यासाठी सुरक्षित दीर्घकालीन बचत निधी तयार करणे.',
        description: 'भारत सरकारची करमुक्त व सर्वाधिक व्याजदर देणारी अल्पबचत योजना.',
        target_beneficiary_text: '१० वर्षांखालील मुलीचे पालक (कुटुंबातील कमाल २ मुलींसाठी).',
        benefits_summary: 'आकर्षक सरकारी व्याजदर (सध्या ८.२% प्रतिवर्ष) आणि आयकर कलम 80C सवलत.',
        eligibility_summary: 'मुलीचे वय १० वर्षांपेक्षा कमी, भारतीय रहिवासी.',
        application_procedure: 'जवळच्या पोस्ट ऑफिस किंवा अधिकृत बँकेत मुलीचा जन्म दाखला व पालकांचे आधार/पॅन देऊन खाते उघडा.'
      },
      hi: {
        scheme_name: 'सुकन्या समृद्धि योजना (SSY)',
        purpose: 'बालिका की उच्च शिक्षा और भविष्य के लिए दीर्घकालिक बचत कोष बनाना।',
        description: 'भारत सरकार समर्थित कर-मुक्त उच्च ब्याज वाली लघु बचत योजना।',
        target_beneficiary_text: '10 वर्ष से कम आयु की बालिका के माता-पिता/अभिभावक।',
        benefits_summary: 'उच्च सरकारी ब्याज दर (8.2% वार्षिक, सरकार द्वारा संशोधित) एवं 80C कर लाभ।',
        eligibility_summary: 'बालिका की आयु 10 वर्ष से कम, भारतीय निवासी।',
        application_procedure: 'डाकघर या अधिकृत बैंक में जन्म प्रमाण पत्र और केवाईसी के साथ खाता खोलें।'
      }
    },
    benefits: [{ benefit_type: 'Savings & Interest', amount_or_value: 'Tax-Free Sovereign Interest (8.2% p.a.)', description_en: 'Min deposit Rs. 250/yr, Max Rs. 1.5 Lakh/yr', description_mr: 'किमान रु. २५० वार्षिक गुंतवणूक', description_hi: 'न्यूनतम रु. 250 वार्षिक जमा' }],
    docs: ['birth_cert', 'aadhaar', 'pan_card']
  },
  {
    scheme_code: 'IN-WOM-022',
    gov_level: 'Central',
    department: 'Ministry of Women and Child Development',
    category: 'Women',
    target_beneficiaries: 'Pregnant Women & Lactating Mothers',
    state_applicable: 'All India',
    min_age: 19, max_age: 45, income_limit: null,
    gender_requirement: 'Female', caste_requirement: 'All', occupation_requirement: 'All',
    residence_requirement: 'All', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open Year-Round via Anganwadi / Portal',
    official_apply_url: 'https://pmmvy.wcd.gov.in/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/pmmvy',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Pradhan Mantri Matru Vandana Yojana (PMMVY)',
        purpose: 'Provide partial wage compensation and nutrition support to pregnant and lactating mothers.',
        description: 'Maternity benefit for first child (Rs. 5,000) and second child if girl (Rs. 6,000) under Mission Shakti.',
        target_beneficiary_text: 'Pregnant women and lactating mothers aged 19+ from socially/economically disadvantaged sections.',
        benefits_summary: 'Rs. 5,000 in installments for 1st child; Rs. 6,000 if 2nd child is a girl.',
        eligibility_summary: 'Female aged >=19, registered pregnancy at Anganwadi/health center, not in regular paid government employment.',
        application_procedure: 'Register at nearest Anganwadi Center / ASHA worker or online via PMMVY portal.'
      },
      mr: {
        scheme_name: 'प्रधानमंत्री मातृ वंदना योजना (PMMVY)',
        purpose: 'गर्भवती व स्तनदा मातांना पोषण व मजुरीच्या नुकसानीची भरपाई देणे.',
        description: 'पहिल्या अपत्यासाठी रु. ५,००० व दुसरे अपत्य मुलगी असल्यास रु. ६,००० थेट मदत.',
        target_beneficiary_text: '१९ वर्षे व त्यावरील गर्भवती व स्तनदा माता (शासकीय नोकरदार वगळून).',
        benefits_summary: 'पहिल्या बाळासाठी रु. ५,००० व दुसरी मुलगी झाल्यास रु. ६,०००.',
        eligibility_summary: 'महिला, वय किमान १९ वर्षे, अंगणवाडी किंवा शासकीय आरोग्य केंद्रात गर्भधारणा नोंदणी.',
        application_procedure: 'जवळच्या अंगणवाडी केंद्र, आशा वर्कर किंवा PMMVY पोर्टलवर अर्ज करा.'
      },
      hi: {
        scheme_name: 'प्रधानमंत्री मातृ वंदना योजना (PMMVY)',
        purpose: 'गर्भवती और स्तनपान कराने वाली माताओं को पोषण व आंशिक वेतन क्षतिपूर्ति सहायता देना।',
        description: 'पहले बच्चे पर रु. 5,000 और दूसरे बच्चे (बालिका होने पर) रु. 6,000 की मातृत्व सहायता।',
        target_beneficiary_text: '19 वर्ष या उससे अधिक आयु की गर्भवती एवं धात्री माताएं।',
        benefits_summary: 'पहले बच्चे के लिए रु. 5,000; दूसरी संतान बालिका होने पर रु. 6,000।',
        eligibility_summary: 'महिला, न्यूनतम आयु 19 वर्ष, आंगनवाड़ी में पंजीकृत गर्भावस्था।',
        application_procedure: 'आंगनवाड़ी केंद्र, आशा कार्यकर्ता या PMMVY पोर्टल के माध्यम से पंजीकरण करें।'
      }
    },
    benefits: [{ benefit_type: 'Maternity Grant', amount_or_value: 'Rs. 5,000 / Rs. 6,000', description_en: 'DBT maternity nutrition support', description_mr: 'मातृत्व व पोषण आर्थिक मदत', description_hi: 'मातृत्व एवं पोषण सहायता' }],
    docs: ['aadhaar', 'bank_passbook', 'ration_card']
  },
  {
    scheme_code: 'IN-WOM-023',
    gov_level: 'Central',
    department: 'Ministry of Petroleum & Natural Gas',
    category: 'Women',
    target_beneficiaries: 'Adult Women of BPL/Poor Households',
    state_applicable: 'All India',
    min_age: 18, max_age: null, income_limit: 100000,
    gender_requirement: 'Female', caste_requirement: 'All', occupation_requirement: 'All',
    residence_requirement: 'All', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open Year-Round (Verify on pmuy.gov.in)',
    official_apply_url: 'https://www.pmuy.gov.in/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/pmuy',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Pradhan Mantri Ujjwala Yojana (PMUY 2.0)',
        purpose: 'Provide clean cooking fuel (LPG) connections to women of low-income households.',
        description: 'Deposit-free LPG connection along with first refill and stove assistance for eligible poor households.',
        target_beneficiary_text: 'Adult woman of BPL/SC/ST/PMAY/AAY household without an existing LPG connection.',
        benefits_summary: 'Free LPG connection (Rs. 1,600 support) + subsidized cylinder refills.',
        eligibility_summary: 'Adult woman (>=18), eligible poor/BPL/SC/ST/AAY category, no existing LPG connection in household.',
        application_procedure: 'Apply online at pmuy.gov.in or visit nearest LPG distributor (Indane/HP/BharatGas) with KYC.'
      },
      mr: {
        scheme_name: 'प्रधानमंत्री उज्ज्वला योजना (PMUY 2.0)',
        purpose: 'गरीब व ग्रामीण कुटुंबातील महिलांना धुरापासून मुक्तीसाठी मोफत गॅस जोडणी देणे.',
        description: 'अनामत शुल्काशिवाय एलपीजी गॅस कनेक्शन व अनुदानित सिलेंडर सुविधा.',
        target_beneficiary_text: 'बीपीएल / अंत्योदय / अनुसूचित जाती-जमाती कुटुंबातील १८ वर्षांवरील महिला.',
        benefits_summary: 'मोफत एलपीजी गॅस कनेक्शन व अनुदान.',
        eligibility_summary: 'वय किमान १८ वर्षे, महिला, कुटुंबात आधी गॅस कनेक्शन नसावे, पात्र गरीब प्रवर्ग.',
        application_procedure: 'pmuy.gov.in वर किंवा जवळच्या गॅस एजन्सीमध्ये रेशन कार्ड व आधारसह अर्ज करा.'
      },
      hi: {
        scheme_name: 'प्रधानमंत्री उज्ज्वला योजना (PMUY 2.0)',
        purpose: 'गरीब परिवारों की महिलाओं को स्वच्छ रसोई ईंधन (एलपीजी) कनेक्शन उपलब्ध कराना।',
        description: 'पात्र गरीब परिवारों को बिना जमानत राशि के मुफ्त एलपीजी गैस कनेक्शन।',
        target_beneficiary_text: 'बीपीएल/अंत्योदय/एससी/एसटी परिवार की 18 वर्ष से अधिक आयु की महिला।',
        benefits_summary: 'मुफ्त एलपीजी कनेक्शन और सब्सिडी युक्त रिफिल।',
        eligibility_summary: 'महिला (18+ वर्ष), पात्र गरीब श्रेणी, घर में पहले से एलपीजी कनेक्शन न हो।',
        application_procedure: 'pmuy.gov.in पर ऑनलाइन या नजदीकी गैस एजेंसी पर केवाईसी जमा कर आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'LPG Connection', amount_or_value: 'Deposit-Free Connection + Subsidy', description_en: 'Clean fuel access for women', description_mr: 'मोफत एलपीजी गॅस जोडणी', description_hi: 'मुफ्त एलपीजी कनेक्शन' }],
    docs: ['aadhaar', 'ration_card', 'bpl_cert', 'bank_passbook']
  },
  {
    scheme_code: 'MH-WOM-024',
    gov_level: 'Maharashtra',
    department: 'Women and Child Development Department, Maharashtra',
    category: 'Women',
    target_beneficiaries: 'BPL / Low Income Families with Girl Children',
    state_applicable: 'Maharashtra',
    min_age: 0, max_age: 18, income_limit: 100000,
    gender_requirement: 'Female', caste_requirement: 'All', occupation_requirement: 'All',
    residence_requirement: 'Maharashtra', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Check Status with WCD Maharashtra',
    official_apply_url: 'https://womenchild.maharashtra.gov.in/',
    official_source_url: 'https://womenchild.maharashtra.gov.in/',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Majhi Kanya Bhagyashree Scheme (Maharashtra)',
        purpose: 'Improve girl child sex ratio and encourage education after family planning.',
        description: 'Fixed deposit in the name of the girl child for families opting for sterilization after 1 or 2 girl children.',
        target_beneficiary_text: 'Maharashtra families with annual income up to Rs. 7.5 lakh (or BPL) following family planning norms.',
        benefits_summary: 'Rs. 50,000 deposit (for 1 girl) or Rs. 25,000 each (for 2 girls) matured at age 18.',
        eligibility_summary: 'Maharashtra domicile, girl child, parent sterilization certificate after 1 or 2 daughters.',
        application_procedure: 'Apply through Gram Panchayat / Municipal Corporation / Anganwadi with birth & sterilization certificates.'
      },
      mr: {
        scheme_name: 'माझी कन्या भाग्यश्री योजना (महाराष्ट्र)',
        purpose: 'मुलींच्या जन्माचे स्वागत करणे व कुटुंब नियोजनास प्रोत्साहन देणे.',
        description: 'एक किंवा दोन मुलींनंतर कुटुंब नियोजन शस्त्रक्रिया करणाऱ्या मातांच्या मुलीच्या नावे मुदत ठेव.',
        target_beneficiary_text: 'महाराष्ट्रातील एक किंवा दोन मुली असलेली पात्र कुटुंबे.',
        benefits_summary: '१ मुलीसाठी रु. ५०,००० किंवा २ मुलींसाठी प्रत्येकी रु. २५,००० ची मुदत ठेव.',
        eligibility_summary: 'महाराष्ट्र रहिवासी, मुलगी, कुटुंब नियोजन शस्त्रक्रिया प्रमाणपत्र.',
        application_procedure: 'अंगणवाडी किंवा ग्रामपंचायत कार्यालयात जन्म दाखला व प्रमाणपत्रासह अर्ज करा.'
      },
      hi: {
        scheme_name: 'माझी कन्या भाग्यश्री योजना (महाराष्ट्र)',
        purpose: 'बालिका लिंगानुपात सुधारना और बालिका शिक्षा को बढ़ावा देना।',
        description: '1 या 2 बेटियों के बाद परिवार नियोजन अपनाने पर बालिका के नाम सावधि जमा।',
        target_beneficiary_text: 'महाराष्ट्र के पात्र परिवार।',
        benefits_summary: '1 बेटी पर रु. 50,000 या 2 बेटियों पर प्रत्येक को रु. 25,000 की जमा राशि।',
        eligibility_summary: 'महाराष्ट्र निवासी, बालिका, परिवार नियोजन प्रमाण पत्र।',
        application_procedure: 'आंगनवाड़ी या ग्राम पंचायत कार्यालय के माध्यम से आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Fixed Deposit', amount_or_value: 'Rs. 25,000 - Rs. 50,000 FD', description_en: 'Matures when girl turns 18', description_mr: 'मुलीच्या वयाच्या १८ व्या वर्षी मुदतपूर्ती', description_hi: '18 वर्ष की आयु पर परिपक्वता' }],
    docs: ['aadhaar', 'birth_cert', 'domicile_cert', 'income_cert', 'bank_passbook']
  },
  {
    scheme_code: 'MH-WOM-025',
    gov_level: 'Maharashtra',
    department: 'Social Justice / WCD Department, Maharashtra',
    category: 'Women',
    target_beneficiaries: 'Widows, Abandoned Women & Destitute Women',
    state_applicable: 'Maharashtra',
    min_age: 18, max_age: 65, income_limit: 21000,
    gender_requirement: 'Female', caste_requirement: 'All', occupation_requirement: 'All',
    residence_requirement: 'Maharashtra', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open Year-Round at Tehsil / Aaple Sarkar',
    official_apply_url: 'https://aaplesarkar.mahaonline.gov.in/',
    official_source_url: 'https://sjsa.maharashtra.gov.in/',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Sanjay Gandhi Niradhar Anudan Yojana (Destitute/Widow Support)',
        purpose: 'Provide monthly financial assistance to destitute persons, widows, orphans, and disabled persons.',
        description: 'State social security pension for vulnerable Maharashtra citizens without steady income.',
        target_beneficiary_text: 'Destitute individuals, widows below poverty line, orphans, and severely ill/disabled persons.',
        benefits_summary: 'Rs. 1,500 per month (as revised by Maharashtra Govt) directly to bank account.',
        eligibility_summary: 'Maharashtra resident >=15 years, annual family income <= Rs. 21,000 (or BPL listed).',
        application_procedure: 'Apply online via Aaple Sarkar portal or submit application to Tehsildar / Talathi office.'
      },
      mr: {
        scheme_name: 'संजय गांधी निराधार अनुदान योजना',
        purpose: 'निराधार व्यक्ती, विधवा महिला, अनाथ व दिव्यांग नागरिकांना मासिक आर्थिक आधार देणे.',
        description: 'कमावते कोणी नसलेल्या गरीब व निराधार नागरिकांसाठी राज्य शासनाची मासिक पेन्शन योजना.',
        target_beneficiary_text: 'निराधार, विधवा, परित्यक्ता महिला, अनाथ व दिव्यांग व्यक्ती.',
        benefits_summary: 'दरमहा रु. १,५०० थेट बँक खात्यात.',
        eligibility_summary: 'महाराष्ट्रात किमान १५ वर्षे वास्तव्य, वार्षिक उत्पन्न मर्यादा रु. २१,००० (किंवा बीपीएल).',
        application_procedure: 'आपले सरकार पोर्टलवरून ऑनलाइन किंवा तहसीलदार कार्यालयात अर्ज सादर करा.'
      },
      hi: {
        scheme_name: 'संजय गांधी निराधार अनुदान योजना',
        purpose: 'निराश्रित व्यक्तियों, विधवाओं, अनाथों और दिव्यांगजनों को मासिक वित्तीय सहायता देना।',
        description: 'महाराष्ट्र सरकार की सामाजिक सुरक्षा पेंशन योजना।',
        target_beneficiary_text: 'निराश्रित, विधवा, परित्यक्ता महिलाएं और दिव्यांग नागरिक।',
        benefits_summary: 'रु. 1,500 प्रति माह सीधे बैंक खाते में।',
        eligibility_summary: 'महाराष्ट्र में 15 वर्ष का निवास, वार्षिक आय रु. 21,000 तक।',
        application_procedure: 'आपले सरकार पोर्टल या तहसील कार्यालय में आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Monthly Pension', amount_or_value: 'Rs. 1,500 / month', description_en: 'Social security pension', description_mr: 'मासिक निराधार पेन्शन', description_hi: 'मासिक सामाजिक सुरक्षा पेंशन' }],
    docs: ['aadhaar', 'income_cert', 'domicile_cert', 'bank_passbook', 'ration_card']
  },
  {
    scheme_code: 'IN-WOM-026',
    gov_level: 'Central',
    department: 'Ministry of Finance',
    category: 'Women',
    target_beneficiaries: 'Women & Girl Investors',
    state_applicable: 'All India',
    min_age: 0, max_age: null, income_limit: null,
    gender_requirement: 'Female', caste_requirement: 'All', occupation_requirement: 'All',
    residence_requirement: 'All', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Verify Latest Validity on Post Office Portal',
    official_apply_url: 'https://www.indiapost.gov.in/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/mssc',
    last_verified_date: '2026-11-01', status: 'Verification Required',
    translations: {
      en: {
        scheme_name: 'Mahila Samman Savings Certificate (MSSC)',
        purpose: 'Provide safe, high-yield short-term savings instrument exclusively for women and girls.',
        description: '2-year fixed deposit scheme at 7.5% interest with partial withdrawal facility (Verify current extension status at Post Office).',
        target_beneficiary_text: 'Women and minor girls (via guardian).',
        benefits_summary: '7.5% p.a. compounded quarterly on deposits up to Rs. 2 lakh for 2 years.',
        eligibility_summary: 'Female resident of India (Check post office for active subscription window).',
        application_procedure: 'Visit nearest Post Office or authorized public sector bank with KYC.'
      },
      mr: {
        scheme_name: 'महिला सन्मान बचत प्रमाणपत्र (MSSC)',
        purpose: 'महिला व मुलींसाठी सुरक्षित अल्पकालीन बचत गुंतवणूक उपलब्ध करणे.',
        description: '२ वर्षांच्या मुदतीवर ७.५% व्याजदर देणारी पोस्ट ऑफिसची महिला विशेष बचत योजना (सध्याची मुदत तपासा).',
        target_beneficiary_text: 'महिला व मुली.',
        benefits_summary: 'रु. २ लाखापर्यंतच्या ठेवीवर ७.५% वार्षिक व्याज.',
        eligibility_summary: 'भारतीय महिला नागरिक (पोस्ट ऑफिसमध्ये चालू कालावधीची खात्री करा).',
        application_procedure: 'जवळच्या पोस्ट ऑफिस किंवा अधिकृत बँकेत केवायसी कागदपत्रांसह खाते उघडा.'
      },
      hi: {
        scheme_name: 'महिला सम्मान बचत प्रमाणपत्र (MSSC)',
        purpose: 'महिलाओं और बालिकाओं के लिए सुरक्षित अल्पकालिक बचत योजना उपलब्ध कराना।',
        description: '2 वर्ष की अवधि के लिए 7.5% ब्याज दर वाली बचत योजना (डाकघर में वर्तमान वैधता सत्यापित करें)।',
        target_beneficiary_text: 'महिलाएं एवं बालिकाएं।',
        benefits_summary: 'रु. 2 लाख तक की जमा पर 7.5% वार्षिक ब्याज।',
        eligibility_summary: 'भारतीय महिला निवासी (अंतिम तिथि की पुष्टि पोर्टल पर करें)।',
        application_procedure: 'नजदीकी डाकघर या अधिकृत बैंक में केवाईसी के साथ आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Savings Return', amount_or_value: '7.5% p.a. (2-Year Term)', description_en: 'Safe government small savings', description_mr: 'सुरक्षित सरकारी बचत योजना', description_hi: 'सुरक्षित सरकारी बचत योजना' }],
    docs: ['aadhaar', 'pan_card']
  },
  {
    scheme_code: 'IN-CHI-027',
    gov_level: 'Central',
    department: 'Ministry of Women and Child Development',
    category: 'Children',
    target_beneficiaries: 'Children (0-6 yrs), Pregnant & Lactating Women',
    state_applicable: 'All India',
    min_age: 0, max_age: 6, income_limit: null,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'All',
    residence_requirement: 'All', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open Year-Round at Anganwadi Centers',
    official_apply_url: 'https://poshantracker.in/',
    official_source_url: 'https://wcd.nic.in/',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Saksham Anganwadi & POSHAN 2.0 (ICDS)',
        purpose: 'Combat malnutrition in children under 6, adolescent girls, and pregnant/lactating mothers.',
        description: 'Provides supplementary nutrition, growth monitoring, immunization support, and pre-school non-formal education.',
        target_beneficiary_text: 'Children aged 0–6 years, pregnant women, and lactating mothers.',
        benefits_summary: 'Free supplementary hot cooked meals / Take Home Ration, immunization, and early childhood care.',
        eligibility_summary: 'Child aged 0–6 years or pregnant/lactating woman registered at local Anganwadi.',
        application_procedure: 'Visit the nearest Anganwadi Center in your village/ward to register on Poshan Tracker.'
      },
      mr: {
        scheme_name: 'सक्षम अंगणवाडी व पोषण २.० (ICDS)',
        purpose: '० ते ६ वर्षे वयोगटातील बालकांमधील कुपोषण दूर करणे व पूर्व-प्राथमिक शिक्षण देणे.',
        description: 'अंगणवाडी केंद्रांमार्फत पूरक पोषण आहार, लसीकरण आणि आरोग्य तपासणी सेवा मोफत दिली जाते.',
        target_beneficiary_text: '० ते ६ वर्षे वयोगटातील मुले, गर्भवती व स्तनदा माता.',
        benefits_summary: 'मोफत पूरक पोषण आहार, वजन-उंची तपासणी व बालशिक्षण.',
        eligibility_summary: '० ते ६ वयोगटातील बालके किंवा गर्भवती महिला.',
        application_procedure: 'गावातील किंवा वॉर्डातील जवळच्या अंगणवाडी केंद्रात नाव नोंदणी करा.'
      },
      hi: {
        scheme_name: 'सक्षम आंगनवाड़ी एवं पोषण 2.0 (ICDS)',
        purpose: '0 से 6 वर्ष के बच्चों में कुपोषण समाप्त करना और प्रारंभिक बाल शिक्षा प्रदान करना।',
        description: 'आंगनवाड़ी केंद्रों के माध्यम से मुफ्त पूरक पोषण आहार, टीकाकरण और स्वास्थ्य जांच।',
        target_beneficiary_text: '0 से 6 वर्ष के बच्चे, गर्भवती एवं धात्री माताएं।',
        benefits_summary: 'मुफ्त पूरक पोषण, टेक-होम राशन और प्री-स्कूल शिक्षा।',
        eligibility_summary: '0-6 वर्ष के बच्चे या पंजीकृत गर्भवती महिलाएं।',
        application_procedure: 'नजदीकी आंगनवाड़ी केंद्र में पंजीकरण कराएं।'
      }
    },
    benefits: [{ benefit_type: 'Nutrition & Healthcare', amount_or_value: 'Free Supplementary Nutrition & Pre-School', description_en: 'Daily nutrition & growth monitoring', description_mr: 'मोफत पोषण आहार व आरोग्य तपासणी', description_hi: 'मुफ्त पोषण आहार एवं स्वास्थ्य जांच' }],
    docs: ['birth_cert', 'aadhaar', 'ration_card']
  }
];
