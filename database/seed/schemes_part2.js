// Part 2: 27 Verified Government Schemes (Senior Citizens, Health, Housing, Employment, Skills, Disability, Social Welfare)
export const SCHEMES_PART_2 = [
  // SENIOR CITIZENS & PENSIONS
  {
    scheme_code: 'MH-SEN-028',
    gov_level: 'Maharashtra',
    department: 'Social Justice and Special Assistance Department, Maharashtra',
    category: 'Senior Citizens',
    target_beneficiaries: 'Senior Citizens Aged 65+ in Maharashtra',
    state_applicable: 'Maharashtra',
    min_age: 65, max_age: null, income_limit: 21000,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'All',
    residence_requirement: 'Maharashtra', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open Year-Round via Aaple Sarkar / Tehsil',
    official_apply_url: 'https://aaplesarkar.mahaonline.gov.in/',
    official_source_url: 'https://sjsa.maharashtra.gov.in/',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Shravanbal Seva Rajya Nivruttivetan Yojana',
        purpose: 'Provide monthly pension support to economically weaker senior citizens in Maharashtra.',
        description: 'Monthly pension scheme for senior citizens aged 65+ belonging to BPL or low-income families.',
        target_beneficiary_text: 'Senior citizens aged 65 years and above residing in Maharashtra for at least 15 years.',
        benefits_summary: 'Rs. 1,500 per month directly to Aadhaar-linked bank account.',
        eligibility_summary: 'Age >= 65 years, Maharashtra resident >= 15 years, annual family income <= Rs. 21,000 or BPL.',
        application_procedure: 'Apply online via Aaple Sarkar portal or Tehsildar office with age & income proof.'
      },
      mr: {
        scheme_name: 'श्रावणबाळ सेवा राज्य निवृत्तीवेतन योजना',
        purpose: 'महाराष्ट्रातील आर्थिकदृष्ट्या दुर्बल ज्येष्ठ नागरिकांना मासिक निवृत्तीवेतन देणे.',
        description: '६५ वर्षे व त्यावरील अल्प उत्पन्न गटातील किंवा बीपीएल ज्येष्ठ नागरिकांसाठी राज्य पेन्शन योजना.',
        target_beneficiary_text: 'किमान १५ वर्षे महाराष्ट्रात वास्तव्य असलेले ६५+ वयोगटातील ज्येष्ठ नागरिक.',
        benefits_summary: 'दरमहा रु. १,५०० थेट बँक खात्यात.',
        eligibility_summary: 'वय किमान ६५ वर्षे, महाराष्ट्र रहिवासी, वार्षिक उत्पन्न मर्यादा रु. २१,००० (किंवा बीपीएल).',
        application_procedure: 'आपले सरकार पोर्टल किंवा तहसीलदार कार्यालयात वय व उत्पन्नाच्या दाखल्यासह अर्ज करा.'
      },
      hi: {
        scheme_name: 'श्रवणबाल सेवा राज्य निवृत्तिवेतन योजना',
        purpose: 'महाराष्ट्र के आर्थिक रूप से कमजोर वरिष्ठ नागरिकों को मासिक पेंशन सहायता देना।',
        description: '65 वर्ष या अधिक आयु के कम आय वाले/बीपीएल वरिष्ठ नागरिकों के लिए मासिक पेंशन।',
        target_beneficiary_text: 'महाराष्ट्र में कम से कम 15 वर्षों से निवासी 65+ वर्ष के वरिष्ठ नागरिक।',
        benefits_summary: 'रु. 1,500 प्रति माह सीधे बैंक खाते में।',
        eligibility_summary: 'आयु >= 65 वर्ष, महाराष्ट्र निवासी, वार्षिक आय रु. 21,000 तक या बीपीएल।',
        application_procedure: 'आपले सरकार पोर्टल या तहसीलदार कार्यालय में आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Monthly Pension', amount_or_value: 'Rs. 1,500 / month', description_en: 'Old-age state pension', description_mr: 'मासिक वृद्धापकाळ पेन्शन', description_hi: 'मासिक वृद्धावस्था पेंशन' }],
    docs: ['aadhaar', 'income_cert', 'domicile_cert', 'bank_passbook', 'ration_card']
  },
  {
    scheme_code: 'IN-SEN-029',
    gov_level: 'Central',
    department: 'Ministry of Rural Development (NSAP)',
    category: 'Senior Citizens',
    target_beneficiaries: 'BPL Senior Citizens Aged 60+',
    state_applicable: 'All India',
    min_age: 60, max_age: null, income_limit: 50000,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'All',
    residence_requirement: 'All', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open Year-Round via Gram Panchayat / ULB',
    official_apply_url: 'https://nsap.nic.in/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/ignoaps',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Indira Gandhi National Old Age Pension Scheme (IGNOAPS)',
        purpose: 'Provide social security pension to elderly citizens belonging to Below Poverty Line households.',
        description: 'Central pension under NSAP (plus state top-up) for senior citizens aged 60+ in BPL families.',
        target_beneficiary_text: 'BPL citizens aged 60 years and above.',
        benefits_summary: 'Central share Rs. 200/month (60–79 yrs) or Rs. 500/month (80+ yrs) + Maharashtra state top-up.',
        eligibility_summary: 'Age >= 60 years, household listed in Below Poverty Line (BPL) list.',
        application_procedure: 'Apply at Gram Panchayat / Municipal Ward Office or Aaple Sarkar / UMANG.'
      },
      mr: {
        scheme_name: 'इंदिरा गांधी राष्ट्रीय वृद्धापकाळ निवृत्तीवेतन योजना (IGNOAPS)',
        purpose: 'दारिद्र्यरेषेखालील ज्येष्ठ नागरिकांना केंद्र व राज्य शासनामार्फत मासिक निवृत्तीवेतन देणे.',
        description: '६० वर्षांवरील बीपीएल ज्येष्ठ नागरिकांसाठी सामाजिक सुरक्षा पेन्शन योजना.',
        target_beneficiary_text: 'दारिद्र्यरेषेखालील (BPL) ६० वर्षांवरील ज्येष्ठ नागरिक.',
        benefits_summary: 'केंद्र हिस्सा रु. २०० (वय ६०-७९) / रु. ५०० (८०+) व राज्य शासनाचा अतिरिक्त हिस्सा.',
        eligibility_summary: 'वय किमान ६० वर्षे आणि बीपीएल (BPL) यादीत नाव.',
        application_procedure: 'ग्रामपंचायत / नगरपालिका किंवा तहसीलदार कार्यालयात बीपीएल दाखल्यासह अर्ज करा.'
      },
      hi: {
        scheme_name: 'इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन योजना (IGNOAPS)',
        purpose: 'बीपीएल परिवारों के बुजुर्ग नागरिकों को सामाजिक सुरक्षा पेंशन प्रदान करना।',
        description: 'राष्ट्रीय सामाजिक सहायता कार्यक्रम के तहत 60+ आयु के बीपीएल वरिष्ठ नागरिकों को मासिक पेंशन।',
        target_beneficiary_text: 'बीपीएल सूची में शामिल 60 वर्ष से अधिक आयु के नागरिक।',
        benefits_summary: 'केंद्रीय सहायता रु. 200/माह (60-79 वर्ष) या रु. 500/माह (80+ वर्ष) + राज्य योगदान।',
        eligibility_summary: 'न्यूनतम आयु 60 वर्ष और बीपीएल परिवार सूची में नाम।',
        application_procedure: 'ग्राम पंचायत, नगर पालिका या तहसील कार्यालय में बीपीएल प्रमाण के साथ आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Monthly Pension', amount_or_value: 'Rs. 200 - Rs. 500 Central + State Top-up', description_en: 'Social security pension', description_mr: 'केंद्र + राज्य मासिक पेन्शन', description_hi: 'केंद्र + राज्य मासिक पेंशन' }],
    docs: ['aadhaar', 'bpl_cert', 'ration_card', 'bank_passbook']
  },
  {
    scheme_code: 'IN-SEN-030',
    gov_level: 'Central',
    department: 'Ministry of Finance / PFRDA',
    category: 'Financial Assistance',
    target_beneficiaries: 'Unorganized Sector Workers Aged 18-40',
    state_applicable: 'All India',
    min_age: 18, max_age: 40, income_limit: null,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'All',
    residence_requirement: 'All', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open Year-Round via Banks / Post Offices',
    official_apply_url: 'https://www.npscra.nsdl.co.in/scheme-details.php',
    official_source_url: 'https://www.myscheme.gov.in/schemes/apy',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Atal Pension Yojana (APY)',
        purpose: 'Provide guaranteed minimum monthly pension after age 60 for unorganized sector citizens.',
        description: 'Contributory pension scheme offering guaranteed Rs. 1,000 to Rs. 5,000 monthly pension at age 60.',
        target_beneficiary_text: 'Indian citizens aged 18–40 with a savings bank account (non-income-tax payers).',
        benefits_summary: 'Guaranteed pension of Rs. 1,000, Rs. 2,000, Rs. 3,000, Rs. 4,000, or Rs. 5,000/month after age 60.',
        eligibility_summary: 'Age 18–40, savings bank account holder, not an income-tax payer.',
        application_procedure: 'Enroll through your bank branch, net banking, or Post Office savings account.'
      },
      mr: {
        scheme_name: 'अटल पेन्शन योजना (APY)',
        purpose: 'असंघटित क्षेत्रातील नागरिकांना वयाच्या ६० वर्षांनंतर खात्रीशीर मासिक निवृत्तीवेतन देणे.',
        description: 'वयाच्या ६० नंतर दरमहा रु. १,००० ते रु. ५,००० पर्यंत हमी पेन्शन देणारी योजना.',
        target_beneficiary_text: 'बचत खाते असलेले १८ ते ४० वयोगटातील नागरिक (आयकर दाते वगळून).',
        benefits_summary: 'वयाच्या ६० नंतर दरमहा रु. १,००० ते रु. ५,००० निश्चित पेन्शन.',
        eligibility_summary: 'वय १८ ते ४० वर्षे, बँक खाते आवश्यक, आयकर भरणारा नसावा.',
        application_procedure: 'तुमच्या बँकेच्या शाखेत किंवा नेटबँकिंगद्वारे APY नोंदणी फॉर्म भरा.'
      },
      hi: {
        scheme_name: 'अटल पेंशन योजना (APY)',
        purpose: 'असंगठित क्षेत्र के नागरिकों को 60 वर्ष की आयु के बाद गारंटीड मासिक पेंशन प्रदान करना।',
        description: '60 वर्ष के बाद रु. 1,000 से रु. 5,000 प्रति माह गारंटीड पेंशन योजना।',
        target_beneficiary_text: 'बचत बैंक खाता रखने वाले 18 से 40 वर्ष के भारतीय नागरिक (गैर-आयकर दाता)।',
        benefits_summary: '60 वर्ष की आयु के बाद रु. 1,000 से रु. 5,000 मासिक गारंटीड पेंशन।',
        eligibility_summary: 'आयु 18–40 वर्ष, बैंक खाताधारक, आयकर दाता न हो।',
        application_procedure: 'अपनी बैंक शाखा या इंटरनेट बैंकिंग के माध्यम से नामांकन करें।'
      }
    },
    benefits: [{ benefit_type: 'Guaranteed Pension', amount_or_value: 'Rs. 1,000 - Rs. 5,000 / month at 60', description_en: 'Lifelong pension + spouse & nominee benefit', description_mr: 'आयुष्यभर हमी पेन्शन', description_hi: 'आजीवन गारंटीड पेंशन' }],
    docs: ['aadhaar', 'bank_passbook']
  },
  {
    scheme_code: 'IN-SEN-031',
    gov_level: 'Central',
    department: 'Ministry of Social Justice and Empowerment',
    category: 'Senior Citizens',
    target_beneficiaries: 'BPL Senior Citizens with Age-Related Disabilities',
    state_applicable: 'All India',
    min_age: 60, max_age: null, income_limit: 180000,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'All',
    residence_requirement: 'All', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Camp-Based / ALIMCO Portal',
    official_apply_url: 'https://www.alimco.in/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/rvy',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Rashtriya Vayoshri Yojana (RVY)',
        purpose: 'Provide free physical aids and assisted-living devices to senior citizens from BPL/low-income households.',
        description: 'Distributes walking sticks, hearing aids, spectacles, dentures, and wheelchairs free of cost.',
        target_beneficiary_text: 'Senior citizens aged 60+ belonging to BPL category or monthly income <= Rs. 15,000.',
        benefits_summary: 'Free assistive devices (hearing aids, wheelchairs, spectacles, walkers, dentures).',
        eligibility_summary: 'Age >= 60 years, BPL or monthly income <= Rs. 15,000, suffering from age-related disability.',
        application_procedure: 'Attend district ALIMCO assessment camp or register via District Social Welfare Office.'
      },
      mr: {
        scheme_name: 'राष्ट्रीय वयोश्री योजना (RVY)',
        purpose: 'गरीब ज्येष्ठ नागरिकांना वयोमानानुसार आवश्यक सहाय्यक उपकरणे मोफत उपलब्ध करून देणे.',
        description: 'चालण्याच्या काठ्या, श्रवणयंत्र, चष्मे, व्हीलचेअर आणि कृत्रिम दात मोफत दिले जातात.',
        target_beneficiary_text: 'बीपीएल किंवा मासिक उत्पन्न रु. १५,००० पर्यंत असलेले ६०+ ज्येष्ठ नागरिक.',
        benefits_summary: 'मोफत श्रवणयंत्र, व्हीलचेअर, चष्मे, वॉकर व इतर सहाय्यक साधने.',
        eligibility_summary: 'वय ६०+, बीपीएल किंवा मासिक उत्पन्न <= रु. १५,०००.',
        application_procedure: 'जिल्हा समाजकल्याण कार्यालय किंवा ALIMCO शिबिरात आधार व उत्पन्न दाखल्यासह नोंदणी करा.'
      },
      hi: {
        scheme_name: 'राष्ट्रीय वयोश्री योजना (RVY)',
        purpose: 'बीपीएल/कम आय वाले वरिष्ठ नागरिकों को मुफ्त सहायक उपकरण प्रदान करना।',
        description: 'श्रवण यंत्र, व्हीलचेयर, चश्मा, छड़ी आदि जीवन सहायक उपकरण मुफ्त दिए जाते हैं।',
        target_beneficiary_text: '60+ वर्ष के बीपीएल या रु. 15,000 मासिक आय तक के वरिष्ठ नागरिक।',
        benefits_summary: 'मुफ्त सहायक उपकरण (व्हीलचेयर, श्रवण यंत्र, चश्मा आदि)।',
        eligibility_summary: 'आयु >= 60 वर्ष, बीपीएल या मासिक आय <= रु. 15,000।',
        application_procedure: 'जिला समाज कल्याण कार्यालय या ALIMCO शिविर में पंजीकरण कराएं।'
      }
    },
    benefits: [{ benefit_type: 'Assistive Devices', amount_or_value: 'Free Assisted-Living Equipment', description_en: 'Spectacles, hearing aids, wheelchairs', description_mr: 'मोफत सहाय्यक उपकरणे', description_hi: 'मुफ्त सहायक उपकरण' }],
    docs: ['aadhaar', 'income_cert', 'bpl_cert']
  },
  // HEALTH
  {
    scheme_code: 'MH-HLT-032',
    gov_level: 'Maharashtra',
    department: 'Public Health Department, Government of Maharashtra',
    category: 'Health',
    target_beneficiaries: 'All Families Residing in Maharashtra',
    state_applicable: 'Maharashtra',
    min_age: 0, max_age: null, income_limit: null,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'All',
    residence_requirement: 'Maharashtra', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open Year-Round (Universal Coverage in Maharashtra)',
    official_apply_url: 'https://www.jeevandayee.gov.in/',
    official_source_url: 'https://www.jeevandayee.gov.in/',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Mahatma Jyotirao Phule Jan Arogya Yojana (MJPJAY)',
        purpose: 'Provide cashless quality secondary and tertiary healthcare up to Rs. 5 lakh per family per year.',
        description: 'Integrated with PM-JAY in Maharashtra, covering all Ration Card holders (Yellow, Orange, White, Antyodaya) and domicile families.',
        target_beneficiary_text: 'All families residing in Maharashtra (expanded universal coverage up to Rs. 5 lakh/family/year).',
        benefits_summary: 'Cashless hospitalization cover up to Rs. 5,00,000 per family per year across empaneled hospitals.',
        eligibility_summary: 'Maharashtra resident family with valid Ration Card / Domicile proof.',
        application_procedure: 'Visit any MJPJAY empaneled hospital and contact Aarogyamitra with Ration Card and Aadhaar for e-card.'
      },
      mr: {
        scheme_name: 'महात्मा ज्योतिराव फुले जन आरोग्य योजना (MJPJAY)',
        purpose: 'महाराष्ट्रातील सर्व कुटुंबांना वर्षाला रु. ५ लाखापर्यंत मोफत कॅशलेस वैद्यकीय उपचार देणे.',
        description: 'पिवळे, केशरी, शुभ्र रेशनकार्ड व अधिवास प्रमाणपत्र असलेल्या सर्व महाराष्ट्र कुटुंबांसाठी आरोग्य विमा संरक्षण.',
        target_beneficiary_text: 'महाराष्ट्रातील सर्व रहिवासी कुटुंबे.',
        benefits_summary: 'प्रति कुटुंब प्रति वर्ष रु. ५,००,००० पर्यंत कॅशलेस शस्त्रक्रिया व उपचार.',
        eligibility_summary: 'महाराष्ट्रातील वास्तव्य, रेशन कार्ड आणि आधार कार्ड.',
        application_procedure: 'नोंदणीकृत रुग्णालयातील आरोग्यमित्रांकडे रेशन कार्ड व आधार देऊन कॅशलेस उपचार घ्या.'
      },
      hi: {
        scheme_name: 'महात्मा ज्योतिराव फुले जन आरोग्य योजना (MJPJAY)',
        purpose: 'महाराष्ट्र के सभी परिवारों को प्रति वर्ष रु. 5 लाख तक कैशलेस स्वास्थ्य उपचार प्रदान करना।',
        description: 'महाराष्ट्र के सभी राशन कार्डधारकों और निवासी परिवारों के लिए निःशुल्क अस्पताल उपचार।',
        target_beneficiary_text: 'महाराष्ट्र में रहने वाले सभी परिवार।',
        benefits_summary: 'प्रति परिवार प्रति वर्ष रु. 5,00,000 तक का कैशलेस इलाज।',
        eligibility_summary: 'महाराष्ट्र निवासी, वैध राशन कार्ड और आधार कार्ड।',
        application_procedure: 'सूचीबद्ध अस्पताल में आरोग्यमित्र के पास राशन कार्ड व आधार दिखाकर लाभ लें।'
      }
    },
    benefits: [{ benefit_type: 'Health Insurance', amount_or_value: 'Rs. 5,00,000 / family / year', description_en: 'Cashless surgeries & hospitalization', description_mr: 'रु. ५ लाखापर्यंत कॅशलेस उपचार', description_hi: 'रु. 5 लाख तक कैशलेस उपचार' }],
    docs: ['aadhaar', 'ration_card', 'domicile_cert']
  },
  {
    scheme_code: 'IN-HLT-033',
    gov_level: 'Central',
    department: 'National Health Authority (NHA), Ministry of Health',
    category: 'Health',
    target_beneficiaries: 'Economically Vulnerable & 70+ Senior Citizen Families',
    state_applicable: 'All India',
    min_age: 0, max_age: null, income_limit: null,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'All',
    residence_requirement: 'All', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open Year-Round',
    official_apply_url: 'https://beneficiary.nha.gov.in/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/ab-pmjay',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Ayushman Bharat - Pradhan Mantri Jan Arogya Yojana (AB-PMJAY)',
        purpose: 'Provide cashless tertiary and secondary hospitalization cover to poor families and all 70+ seniors.',
        description: 'World’s largest government-funded health assurance scheme offering Rs. 5 lakh cover per family per year.',
        target_beneficiary_text: 'SECC-listed families, Ration Card beneficiaries (state-linked), and all senior citizens aged 70+.',
        benefits_summary: 'Rs. 5,00,000/year cashless hospital treatment across India (plus Rs. 5 lakh top-up for 70+ seniors).',
        eligibility_summary: 'SECC-2011 deprived household / eligible state ration card / any citizen aged 70+.',
        application_procedure: 'Check eligibility and generate Ayushman Card at beneficiary.nha.gov.in or Ayushman App / CSC.'
      },
      mr: {
        scheme_name: 'आयुष्मान भारत - प्रधानमंत्री जन आरोग्य योजना (AB-PMJAY)',
        purpose: 'गरजू कुटुंबांना व ७० वर्षांवरील सर्व ज्येष्ठ नागरिकांना रु. ५ लाखांचे मोफत आरोग्य विमा कवच देणे.',
        description: 'देशभरातील सूचीबद्ध रुग्णालयांमध्ये मोफत उपचारासाठी आयुष्मान कार्ड योजना.',
        target_beneficiary_text: 'पात्र गरीब कुटुंबे आणि ७० वर्षांवरील सर्व ज्येष्ठ नागरिक.',
        benefits_summary: 'वार्षिक रु. ५,००,००० पर्यंत देशभरात मोफत कॅशलेस उपचार.',
        eligibility_summary: 'SECC यादीत नाव / पात्र रेशन कार्ड किंवा वय ७०+ वर्षे.',
        application_procedure: 'beneficiary.nha.gov.in पोर्टल किंवा आयुष्मान अ‍ॅपद्वारे ई-केवायसी करून आयुष्मान कार्ड काढा.'
      },
      hi: {
        scheme_name: 'आयुष्मान भारत - प्रधानमंत्री जन आरोग्य योजना (AB-PMJAY)',
        purpose: 'गरीब परिवारों और 70+ वरिष्ठ नागरिकों को प्रति वर्ष रु. 5 लाख का मुफ्त स्वास्थ्य बीमा देना।',
        description: 'देशभर के सूचीबद्ध अस्पतालों में कैशलेस द्वितीयक एवं तृतीयक उपचार कवरेज।',
        target_beneficiary_text: 'पात्र गरीब परिवार और 70 वर्ष से अधिक आयु के सभी वरिष्ठ नागरिक।',
        benefits_summary: 'प्रति परिवार प्रति वर्ष रु. 5,00,000 का कैशलेस इलाज।',
        eligibility_summary: 'SECC सूची, पात्र राशन कार्ड या 70+ वर्ष आयु।',
        application_procedure: 'beneficiary.nha.gov.in या आयुष्मान ऐप से पात्रता जांच कर आयुष्मान कार्ड बनाएं।'
      }
    },
    benefits: [{ benefit_type: 'Health Cover', amount_or_value: 'Rs. 5,00,000 / family / year', description_en: 'Pan-India cashless hospital treatment', description_mr: 'देशभर कॅशलेस रुग्णालय उपचार', description_hi: 'देशभर में कैशलेस अस्पताल उपचार' }],
    docs: ['aadhaar', 'ration_card']
  },
  {
    scheme_code: 'IN-HLT-034',
    gov_level: 'Central',
    department: 'Ministry of Health and Family Welfare',
    category: 'Health',
    target_beneficiaries: 'Pregnant Women opting for Institutional Delivery',
    state_applicable: 'All India',
    min_age: 19, max_age: 45, income_limit: 100000,
    gender_requirement: 'Female', caste_requirement: 'All', occupation_requirement: 'All',
    residence_requirement: 'All', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open Year-Round via Government Hospitals / ASHA',
    official_apply_url: 'https://nhm.gov.in/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/jsy',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Janani Suraksha Yojana (JSY)',
        purpose: 'Reduce maternal and neonatal mortality by promoting safe institutional deliveries.',
        description: 'Cash incentive for BPL/SC/ST pregnant women delivering in government or accredited private health facilities.',
        target_beneficiary_text: 'BPL, SC, and ST pregnant women.',
        benefits_summary: 'Rs. 700 (rural) / Rs. 600 (urban) in High Performing States like Maharashtra (Rs. 1,400 in LPS).',
        eligibility_summary: 'Pregnant woman belonging to BPL/SC/ST category delivering in govt/accredited hospital.',
        application_procedure: 'Register with local ASHA worker / ANM / PHC during antenatal checkups.'
      },
      mr: {
        scheme_name: 'जननी सुरक्षा योजना (JSY)',
        purpose: 'माता व नवजात बालमृत्यू कमी करण्यासाठी रुग्णालयात सुरक्षित प्रसूतीस प्रोत्साहन देणे.',
        description: 'शासकीय रुग्णालयात प्रसूती करणाऱ्या बीपीएल/एससी/एसटी मातांना रोख आर्थिक मदत.',
        target_beneficiary_text: 'बीपीएल, अनुसूचित जाती व जमातीमधील गर्भवती महिला.',
        benefits_summary: 'ग्रामीण भागात रु. ७०० व शहरी भागात रु. ६०० रोख सहाय्य (तसेच प्रसूती सेवा).',
        eligibility_summary: 'गर्भवती महिला, बीपीएल किंवा एससी/एसटी प्रवर्ग, शासकीय रुग्णालयात प्रसूती.',
        application_procedure: 'गावातील आशा वर्कर किंवा प्राथमिक आरोग्य केंद्रात (PHC) नोंदणी करा.'
      },
      hi: {
        scheme_name: 'जननी सुरक्षा योजना (JSY)',
        purpose: 'संस्थागत प्रसव को बढ़ावा देकर मातृ एवं शिशु मृत्यु दर को कम करना।',
        description: 'सरकारी अस्पताल में प्रसव कराने वाली बीपीएल/एससी/एसटी महिलाओं को नकद प्रोत्साहन।',
        target_beneficiary_text: 'बीपीएल, एससी और एसटी गर्भवती महिलाएं।',
        benefits_summary: 'ग्रामीण क्षेत्रों में रु. 700 और शहरी क्षेत्रों में रु. 600 सहायता (महाराष्ट्र सहित)।',
        eligibility_summary: 'बीपीएल/एससी/एसटी गर्भवती महिला, सरकारी/मान्यता प्राप्त अस्पताल में प्रसव।',
        application_procedure: 'आशा कार्यकर्ता या नजदीकी प्राथमिक स्वास्थ्य केंद्र में पंजीकरण कराएं।'
      }
    },
    benefits: [{ benefit_type: 'Maternity Incentive', amount_or_value: 'Rs. 600 - Rs. 1,400 Cash Assistance', description_en: 'Safe institutional delivery support', description_mr: 'सुरक्षित प्रसूतीसाठी रोख सहाय्य', description_hi: 'सुरक्षित प्रसव सहायता' }],
    docs: ['aadhaar', 'bpl_cert', 'caste_cert', 'bank_passbook']
  },
  {
    scheme_code: 'IN-HLT-035',
    gov_level: 'Central',
    department: 'Ministry of Health and Family Welfare (NTEP)',
    category: 'Health',
    target_beneficiaries: 'Diagnosed Tuberculosis (TB) Patients',
    state_applicable: 'All India',
    min_age: 0, max_age: null, income_limit: null,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'All',
    residence_requirement: 'All', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open Year-Round on Ni-kshay Portal',
    official_apply_url: 'https://nikshay.in/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/npy',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Nikshay Poshan Yojana (TB Nutrition Support)',
        purpose: 'Provide nutritional support to Tuberculosis patients during the full course of treatment.',
        description: 'Direct benefit transfer of Rs. 1,000 per month (revised from Rs. 500) to notified TB patients.',
        target_beneficiary_text: 'All TB patients notified on the Ni-kshay portal (public or private sector).',
        benefits_summary: 'Rs. 1,000 per month throughout anti-TB treatment via DBT.',
        eligibility_summary: 'Notified TB patient registered on Ni-kshay with Aadhaar-linked bank account.',
        application_procedure: 'Doctor/DOTS center registers patient on Ni-kshay portal automatically upon diagnosis.'
      },
      mr: {
        scheme_name: 'निक्षय पोषण योजना (क्षयरोग पोषण सहाय्य)',
        purpose: 'क्षयरोग (TB) रुग्णांना उपचारादरम्यान पौष्टिक आहारासाठी मासिक आर्थिक मदत देणे.',
        description: 'निक्षय पोर्टलवर नोंदणीकृत सर्व टीबी रुग्णांना दरमहा थेट पोषण भत्ता दिला जातो.',
        target_beneficiary_text: 'निक्षय पोर्टलवर नोंदणीकृत सर्व क्षयरोग (TB) रुग्ण.',
        benefits_summary: 'उपचार कालावधीत दरमहा रु. १,००० थेट बँक खात्यात.',
        eligibility_summary: 'निदान झालेला व निक्षय पोर्टलवर नोंदणीकृत टीबी रुग्ण.',
        application_procedure: 'शासकीय टीबी केंद्र (DOTS) किंवा डॉक्टरांमार्फत निक्षय पोर्टलवर नोंदणी करा.'
      },
      hi: {
        scheme_name: 'निक्षय पोषण योजना (टीबी पोषण सहायता)',
        purpose: 'टीबी (क्षयरोग) रोगियों को उपचार अवधि के दौरान पोषण हेतु आर्थिक सहायता देना।',
        description: 'निक्षय पोर्टल पर पंजीकृत सभी टीबी मरीजों को मासिक डीबीटी पोषण सहायता।',
        target_beneficiary_text: 'निक्षय पोर्टल पर अधिसूचित सभी टीबी रोगी।',
        benefits_summary: 'उपचार अवधि के दौरान रु. 1,000 प्रति माह डीबीटी द्वारा।',
        eligibility_summary: 'निक्षय पोर्टल पर पंजीकृत टीबी मरीज और बैंक खाता।',
        application_procedure: 'नजदीकी सरकारी स्वास्थ्य केंद्र या डॉट्स सेंटर के माध्यम से पंजीकरण कराएं।'
      }
    },
    benefits: [{ benefit_type: 'Nutrition Support', amount_or_value: 'Rs. 1,000 / month', description_en: 'Monthly DBT nutrition aid during TB treatment', description_mr: 'उपचारादरम्यान दरमहा रु. १,००० पोषण मदत', description_hi: 'उपचार के दौरान रु. 1,000/माह पोषण सहायता' }],
    docs: ['aadhaar', 'bank_passbook']
  },
  // HOUSING & SANITATION
  {
    scheme_code: 'IN-HSG-036',
    gov_level: 'Central',
    department: 'Ministry of Rural Development',
    category: 'Housing',
    target_beneficiaries: 'Houseless & Kutcha-House Rural Families',
    state_applicable: 'All India',
    min_age: 18, max_age: null, income_limit: 120000,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'All',
    residence_requirement: 'Rural', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Gram Sabha / Awaas+ Survey Cycles',
    official_apply_url: 'https://pmayg.nic.in/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/pmay-g',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Pradhan Mantri Awas Yojana - Gramin (PMAY-G)',
        purpose: 'Provide pucca houses with basic amenities to houseless and kutcha-house rural households.',
        description: 'Financial assistance of Rs. 1,20,000 (plain areas) + MGNREGA wage & SBM toilet support.',
        target_beneficiary_text: 'Rural houseless families or families living in 0/1/2-room kutcha houses in SECC/Awaas+ list.',
        benefits_summary: 'Rs. 1,20,000 grant (plains) / Rs. 1,30,000 (hilly) + 90–95 days MGNREGA labour wages.',
        eligibility_summary: 'Rural resident without pucca house, listed in SECC-2011 / Awaas+ survey verified by Gram Sabha.',
        application_procedure: 'Contact Gram Panchayat / Block Development Officer (BDO) for Awaas+ inclusion and sanction.'
      },
      mr: {
        scheme_name: 'प्रधानमंत्री आवास योजना - ग्रामीण (PMAY-G)',
        purpose: 'ग्रामीण भागातील बेघर व कच्च्या घरात राहणाऱ्या कुटुंबांना पक्के घर बांधण्यासाठी अनुदान देणे.',
        description: 'पात्र ग्रामीण कुटुंबांना घरकुल बांधकामासाठी टप्प्याटप्प्याने आर्थिक अनुदान व मनरेगा मजुरी.',
        target_beneficiary_text: 'बेघर किंवा कच्च्या घरात राहणारी ग्रामीण कुटुंबे.',
        benefits_summary: 'सपाट भागासाठी रु. १,२०,००० व डोंगराळ भागासाठी रु. १,३०,००० + मनरेगा मजुरी.',
        eligibility_summary: 'ग्रामीण रहिवासी, स्वतःचे पक्के घर नसावे, ग्रामसभा/आवास+ यादीत समावेश.',
        application_procedure: 'ग्रामपंचायत किंवा पंचायत समिती (BDO) कार्यालयात घरकुल यादी व अर्जासाठी संपर्क साधा.'
      },
      hi: {
        scheme_name: 'प्रधानमंत्री आवास योजना - ग्रामीण (PMAY-G)',
        purpose: 'ग्रामीण क्षेत्रों के बेघर और कच्चे मकानों में रहने वाले परिवारों को पक्का घर उपलब्ध कराना।',
        description: 'पक्के मकान निर्माण के लिए वित्तीय अनुदान और मनरेगा मजदूरी सहायता।',
        target_beneficiary_text: 'ग्रामीण बेघर या कच्चे मकान वाले पात्र परिवार।',
        benefits_summary: 'मैदानी क्षेत्र में रु. 1,20,000 (पहाड़ी में रु. 1,30,000) + मनरेगा मजदूरी।',
        eligibility_summary: 'ग्रामीण निवासी, पक्का घर न हो, SECC/आवास+ सूची में नाम।',
        application_procedure: 'ग्राम पंचायत या प्रखंड विकास कार्यालय (BDO) के माध्यम से आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Housing Grant', amount_or_value: 'Rs. 1,20,000 + MGNREGA Wages', description_en: 'Pucca rural house construction aid', description_mr: 'पक्के घरकुल बांधकाम अनुदान', description_hi: 'पक्का मकान निर्माण अनुदान' }],
    docs: ['aadhaar', 'ration_card', 'bank_passbook', 'bpl_cert']
  },
  {
    scheme_code: 'IN-HSG-037',
    gov_level: 'Central',
    department: 'Ministry of Housing and Urban Affairs',
    category: 'Housing',
    target_beneficiaries: 'Urban EWS / LIG / MIG Families without Pucca House',
    state_applicable: 'All India',
    min_age: 18, max_age: null, income_limit: 900000,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'All',
    residence_requirement: 'Urban', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open under PMAY-U 2.0 Portal',
    official_apply_url: 'https://pmaymis.gov.in/',
    official_source_url: 'https://pmay-urban.gov.in/',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Pradhan Mantri Awas Yojana - Urban (PMAY-U 2.0)',
        purpose: 'Provide all-weather pucca houses to eligible urban EWS, LIG, and MIG families.',
        description: 'Supports Beneficiary-Led Construction (BLC), Affordable Housing, and Interest Subsidy Scheme (ISS).',
        target_beneficiary_text: 'Urban families without a pucca house anywhere in India (EWS <=3L, LIG <=6L, MIG <=9L).',
        benefits_summary: 'Up to Rs. 2.50 lakh central assistance under BLC/AHP or interest subsidy on home loans.',
        eligibility_summary: 'Urban resident, no pucca house in family name, annual income within EWS/LIG/MIG limits (<= Rs. 9,00,000).',
        application_procedure: 'Apply online on pmaymis.gov.in (PMAY-U 2.0) or through Municipal Corporation / ULB.'
      },
      mr: {
        scheme_name: 'प्रधानमंत्री आवास योजना - शहरी (PMAY-U 2.0)',
        purpose: 'शहरी भागातील बेघर व अल्प उत्पन्न कुटुंबांना पक्के घरकुल किंवा गृहकर्ज व्याज अनुदान देणे.',
        description: 'शहरी EWS, LIG व MIG कुटुंबांसाठी घर बांधकाम अनुदान किंवा व्याज सबसिडी.',
        target_beneficiary_text: 'देशभरात कोठेही पक्के घर नसलेली शहरी कुटुंबे.',
        benefits_summary: 'रु. २.५० लाखापर्यंत घरकुल अनुदान किंवा गृहकर्जावर व्याज सवलत.',
        eligibility_summary: 'शहरी रहिवासी, पक्के घर नसावे, उत्पन्न मर्यादा रु. ९,००,००० पर्यंत.',
        application_procedure: 'pmaymis.gov.in पोर्टलवर किंवा महानगरपालिका/नगरपरिषदेत ऑनलाइन अर्ज करा.'
      },
      hi: {
        scheme_name: 'प्रधानमंत्री आवास योजना - शहरी (PMAY-U 2.0)',
        purpose: 'शहरी क्षेत्रों के EWS, LIG और MIG परिवारों को पक्का आवास प्रदान करना।',
        description: 'स्व-निर्माण, किफायती आवास और गृह ऋण ब्याज सब्सिडी सहायता।',
        target_beneficiary_text: 'बिना पक्के मकान वाले शहरी परिवार (आय रु. 9 लाख तक)।',
        benefits_summary: 'रु. 2.50 लाख तक केंद्रीय सहायता या गृह ऋण पर ब्याज सब्सिडी।',
        eligibility_summary: 'शहरी निवासी, परिवार के पास पक्का घर न हो, आय <= रु. 9,00,000।',
        application_procedure: 'pmaymis.gov.in पोर्टल या नगर निकाय के माध्यम से ऑनलाइन आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Housing Subsidy', amount_or_value: 'Up to Rs. 2.50 Lakh Assistance', description_en: 'Urban house construction or loan subsidy', description_mr: 'शहरी घरकुल अनुदान किंवा व्याज सवलत', description_hi: 'शहरी आवास सहायता' }],
    docs: ['aadhaar', 'income_cert', 'domicile_cert', 'bank_passbook']
  },
  {
    scheme_code: 'MH-HSG-038',
    gov_level: 'Maharashtra',
    department: 'Social Justice and Special Assistance Department, Maharashtra',
    category: 'Housing',
    target_beneficiaries: 'Rural & Urban SC / Neo-Buddhist Families',
    state_applicable: 'Maharashtra',
    min_age: 18, max_age: null, income_limit: 120000,
    gender_requirement: 'All', caste_requirement: 'SC', occupation_requirement: 'All',
    residence_requirement: 'Maharashtra', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open via Gram Panchayat / Zilla Parishad',
    official_apply_url: 'https://sjsa.maharashtra.gov.in/',
    official_source_url: 'https://sjsa.maharashtra.gov.in/',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Ramai Awas Yojana (Gharkul Yojana for SC/Neo-Buddhist)',
        purpose: 'Provide pucca houses to Scheduled Caste and Neo-Buddhist families in Maharashtra.',
        description: 'State-sponsored housing grant matching/enhancing PMAY norms for eligible SC/Neo-Buddhist families.',
        target_beneficiary_text: 'Houseless or kutcha-house SC and Neo-Buddhist families domiciled in Maharashtra.',
        benefits_summary: 'Rs. 1,20,000 (rural) to Rs. 2,50,000 (urban) housing grant + toilet & MGNREGA wages.',
        eligibility_summary: 'Maharashtra resident >= 15 years, SC/Neo-Buddhist category, no pucca house, income within limit.',
        application_procedure: 'Apply at Gram Panchayat / Panchayat Samiti or Municipal Social Welfare Office.'
      },
      mr: {
        scheme_name: 'रमाई आवास (घरकुल) योजना',
        purpose: 'महाराष्ट्रातील अनुसूचित जाती व नवबौद्ध कुटुंबांना हक्काचे पक्के घर देणे.',
        description: 'कच्च्या घरात राहणाऱ्या किंवा बेघर अनुसूचित जाती व नवबौद्ध कुटुंबांसाठी राज्य शासनाची घरकुल योजना.',
        target_beneficiary_text: 'अनुसूचित जाती व नवबौद्ध प्रवर्गातील पात्र कुटुंबे.',
        benefits_summary: 'ग्रामीण रु. १,२०,००० ते शहरी रु. २,५०,००० घरकुल अनुदान + मनरेगा मजुरी.',
        eligibility_summary: 'महाराष्ट्र रहिवासी, अनुसूचित जाती/नवबौद्ध प्रवर्ग, पक्के घर नसावे.',
        application_procedure: 'ग्रामपंचायत किंवा पंचायत समितीच्या समाजकल्याण विभागात अर्ज सादर करा.'
      },
      hi: {
        scheme_name: 'रमाई आवास (घरकुल) योजना',
        purpose: 'महाराष्ट्र के अनुसूचित जाति और नव-बौद्ध परिवारों को पक्का आवास प्रदान करना।',
        description: 'पात्र एससी और नव-बौद्ध परिवारों के लिए राज्य सरकार की आवास अनुदान योजना।',
        target_beneficiary_text: 'महाराष्ट्र के बेघर/कच्चे मकान वाले एससी व नव-बौद्ध परिवार।',
        benefits_summary: 'ग्रामीण रु. 1,20,000 से शहरी रु. 2,50,000 तक आवास अनुदान।',
        eligibility_summary: 'महाराष्ट्र निवासी, एससी/नव-बौद्ध वर्ग, पक्का घर न हो।',
        application_procedure: 'ग्राम पंचायत या जिला समाज कल्याण कार्यालय में आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Housing Grant', amount_or_value: 'Rs. 1.20 Lakh - Rs. 2.50 Lakh', description_en: 'House construction grant for SC/Neo-Buddhist', description_mr: 'एससी/नवबौद्ध कुटुंबांसाठी घरकुल अनुदान', description_hi: 'एससी/नव-बौद्ध आवास अनुदान' }],
    docs: ['aadhaar', 'caste_cert', 'income_cert', 'domicile_cert', 'ration_card', 'bank_passbook']
  },
  {
    scheme_code: 'MH-HSG-039',
    gov_level: 'Maharashtra',
    department: 'Tribal Development Department, Maharashtra',
    category: 'Housing',
    target_beneficiaries: 'Scheduled Tribe (ST) Families in Maharashtra',
    state_applicable: 'Maharashtra',
    min_age: 18, max_age: null, income_limit: 120000,
    gender_requirement: 'All', caste_requirement: 'ST', occupation_requirement: 'All',
    residence_requirement: 'Maharashtra', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open via Gram Panchayat / ITDP',
    official_apply_url: 'https://tribal.maharashtra.gov.in/',
    official_source_url: 'https://tribal.maharashtra.gov.in/',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Shabari Awas Yojana (Tribal Housing Scheme)',
        purpose: 'Provide durable housing to Scheduled Tribe families residing in rural and urban Maharashtra.',
        description: 'Financial assistance for house construction for tribal households not covered under PMAY.',
        target_beneficiary_text: 'Houseless or kutcha-house Scheduled Tribe (ST) families in Maharashtra.',
        benefits_summary: 'Rs. 1,20,000 (general rural) / Rs. 1,30,000 (Naxal/hilly) + MGNREGA & toilet support.',
        eligibility_summary: 'Maharashtra domicile >= 15 years, ST caste certificate, no existing pucca house.',
        application_procedure: 'Submit application via Gram Sabha / Panchayat Samiti / Integrated Tribal Development Project (ITDP).'
      },
      mr: {
        scheme_name: 'शबरी आदिवासी घरकुल योजना',
        purpose: 'महाराष्ट्रातील अनुसूचित जमातीच्या (आदिवासी) बेघर कुटुंबांना पक्के घर देणे.',
        description: 'पीएम आवास योजनेत समाविष्ट न झालेल्या पात्र आदिवासी कुटुंबांसाठी राज्य घरकुल अनुदान.',
        target_beneficiary_text: 'महाराष्ट्रातील अनुसूचित जमातीची (ST) बेघर/कच्च्या घरातील कुटुंबे.',
        benefits_summary: 'रु. १,२०,००० ते १,३०,००० घरकुल अनुदान + मनरेगा मजुरी.',
        eligibility_summary: 'महाराष्ट्र रहिवासी, अनुसूचित जमाती (ST) दाखला, स्वतःचे पक्के घर नसावे.',
        application_procedure: 'ग्रामसभा / पंचायत समिती किंवा एकात्मिक आदिवासी विकास प्रकल्प कार्यालयात अर्ज करा.'
      },
      hi: {
        scheme_name: 'शबरी आवास योजना (आदिवासी घरकुल)',
        purpose: 'महाराष्ट्र के अनुसूचित जनजाति (ST) परिवारों को पक्का घर प्रदान करना।',
        description: 'पीएमएवाई से वंचित पात्र आदिवासी परिवारों के लिए राज्य आवास अनुदान।',
        target_beneficiary_text: 'महाराष्ट्र के पात्र अनुसूचित जनजाति (ST) परिवार।',
        benefits_summary: 'रु. 1,20,000 से 1,30,000 आवास अनुदान + मनरेगा मजदूरी।',
        eligibility_summary: 'महाराष्ट्र निवासी, एसटी जाति प्रमाण पत्र, पक्का घर न हो।',
        application_procedure: 'ग्राम पंचायत या एकीकृत आदिवासी विकास परियोजना (ITDP) में आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Housing Grant', amount_or_value: 'Rs. 1.20 Lakh - Rs. 1.30 Lakh', description_en: 'Housing grant for ST families', description_mr: 'आदिवासी घरकुल अनुदान', description_hi: 'आदिवासी आवास अनुदान' }],
    docs: ['aadhaar', 'caste_cert', 'income_cert', 'domicile_cert', 'ration_card', 'bank_passbook']
  },
  {
    scheme_code: 'IN-HSG-040',
    gov_level: 'Central',
    department: 'Ministry of New and Renewable Energy (MNRE)',
    category: 'Housing',
    target_beneficiaries: 'Residential Electricity Consumers',
    state_applicable: 'All India',
    min_age: 18, max_age: null, income_limit: null,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'All',
    residence_requirement: 'All', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open Year-Round on National Portal',
    official_apply_url: 'https://pmsuryaghar.gov.in/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/pmsgmb',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'PM Surya Ghar: Muft Bijli Yojana',
        purpose: 'Provide up to 300 units of free electricity per month through subsidized residential rooftop solar.',
        description: 'Central subsidy up to Rs. 78,000 for installing 1 kW to 3 kW+ rooftop solar systems on residential houses.',
        target_beneficiary_text: 'Indian households with own roof and valid domestic electricity connection.',
        benefits_summary: 'Subsidy of Rs. 30,000 (1 kW), Rs. 60,000 (2 kW), Rs. 78,000 (3 kW and above) directly to bank account.',
        eligibility_summary: 'Indian citizen owning house with suitable roof and valid electricity connection; no prior solar subsidy availed.',
        application_procedure: 'Register on pmsuryaghar.gov.in with consumer number, select vendor, install system, and claim subsidy.'
      },
      mr: {
        scheme_name: 'पीएम सूर्य घर: मोफत वीज योजना',
        purpose: 'घराच्या छतावर सौर ऊर्जा प्रकल्प बसवून दरमहा ३०० युनिटपर्यंत मोफत वीज मिळवून देणे.',
        description: '१ ते ३ किलोवॅट रूफटॉप सोलर बसवण्यासाठी थेट रु. ७८,००० पर्यंत सरकारी अनुदान.',
        target_beneficiary_text: 'स्वतःचे घर व वीज जोडणी असलेली कुटुंबे.',
        benefits_summary: '१ kW साठी रु. ३०,०००, २ kW साठी रु. ६०,००० व ३ kW+ साठी रु. ७८,००० सबसिडी.',
        eligibility_summary: 'भारतीय नागरिक, स्वतःचे घर व वैध घरगुती वीज मीटर.',
        application_procedure: 'pmsuryaghar.gov.in पोर्टलवर महावितरण ग्राहक क्रमांकासह नोंदणी करा.'
      },
      hi: {
        scheme_name: 'पीएम सूर्य घर: मुफ्त बिजली योजना',
        purpose: 'रूफटॉप सोलर सब्सिडी के माध्यम से प्रति माह 300 यूनिट तक मुफ्त बिजली प्रदान करना।',
        description: '1 से 3 kW सोलर सिस्टम लगाने पर रु. 78,000 तक की सीधी सरकारी सब्सिडी।',
        target_beneficiary_text: 'वैध घरेलू बिजली कनेक्शन और छत वाले घर मालिक।',
        benefits_summary: '1 kW पर रु. 30,000, 2 kW पर रु. 60,000 और 3 kW+ पर रु. 78,000 सब्सिडी।',
        eligibility_summary: 'भारतीय नागरिक, उपयुक्त छत और वैध बिजली कनेक्शन।',
        application_procedure: 'pmsuryaghar.gov.in पोर्टल पर उपभोक्ता संख्या के साथ पंजीकरण करें।'
      }
    },
    benefits: [{ benefit_type: 'Solar Subsidy', amount_or_value: 'Up to Rs. 78,000 DBT Subsidy', description_en: 'Rooftop solar subsidy + up to 300 free units/month', description_mr: 'रु. ७८,००० पर्यंत सोलर सबसिडी', description_hi: 'रु. 78,000 तक सोलर सब्सिडी' }],
    docs: ['aadhaar', 'bank_passbook']
  },
  // EMPLOYMENT, SKILL DEVELOPMENT & ENTREPRENEURSHIP
  {
    scheme_code: 'MH-EMP-041',
    gov_level: 'Maharashtra',
    department: 'Skill, Employment, Entrepreneurship and Innovation Department, Maharashtra',
    category: 'Employment',
    target_beneficiaries: 'Unemployed Youth Aged 18-35 (12th Pass to Degree)',
    state_applicable: 'Maharashtra',
    min_age: 18, max_age: 35, income_limit: null,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'Unemployed',
    residence_requirement: 'Maharashtra', education_requirement: '12th Pass / ITI / Diploma / Graduate', disability_requirement: false,
    application_deadline: 'Open on Mahaswayam Rojgar Portal',
    official_apply_url: 'https://rojgar.mahaswayam.gov.in/',
    official_source_url: 'https://rojgar.mahaswayam.gov.in/',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Mukhyamantri Yuva Karya Prashikshan Yojana (Ladka Bhau Stipend Scheme)',
        purpose: 'Provide 6-month paid workplace internship/apprenticeship to unemployed youth in Maharashtra.',
        description: 'Monthly stipend based on educational qualification while gaining industry/government work experience.',
        target_beneficiary_text: 'Unemployed youth aged 18–35 domiciled in Maharashtra with 12th Pass, ITI, Diploma, or Degree.',
        benefits_summary: 'Monthly stipend: Rs. 6,000 (12th pass), Rs. 8,000 (ITI/Diploma), Rs. 10,000 (Graduate/PG) for 6 months.',
        eligibility_summary: 'Age 18–35, Maharashtra domicile, registered on Mahaswayam Rojgar portal, min 12th pass/ITI/Diploma/Degree.',
        application_procedure: 'Register on rojgar.mahaswayam.gov.in, complete profile, and apply to listed internship establishments.'
      },
      mr: {
        scheme_name: 'मुख्यमंत्री युवा कार्य प्रशिक्षण योजना',
        purpose: 'महाराष्ट्रातील बेरोजगार तरुणांना ६ महिन्यांच्या कार्य प्रशिक्षणासह मासिक विद्यावेतन देणे.',
        description: '१२ वी पास, आयटीआय, डिप्लोमा व पदवीधर तरुणांना उद्योगांमध्ये प्रत्यक्ष अनुभवासह स्टायपेंड.',
        target_beneficiary_text: '१८ ते ३५ वयोगटातील महाराष्ट्रातील सुशिक्षित बेरोजगार युवक-युवती.',
        benefits_summary: 'दरमहा रु. ६,००० (१२वी), रु. ८,००० (ITI/डिप्लोमा), रु. १०,००० (पदवीधर) ६ महिन्यांसाठी.',
        eligibility_summary: 'वय १८–३५, महाराष्ट्र रहिवासी, महास्वयंम पोर्टलवर रोजगार नोंदणी, किमान १२ वी उत्तीर्ण.',
        application_procedure: 'rojgar.mahaswayam.gov.in पोर्टलवर नोंदणी करून उपलब्ध प्रशिक्षण संधींसाठी अर्ज करा.'
      },
      hi: {
        scheme_name: 'मुख्यमंत्री युवा कार्य प्रशिक्षण योजना (महाराष्ट्र)',
        purpose: 'महाराष्ट्र के बेरोजगार युवाओं को 6 महीने के कार्य प्रशिक्षण के दौरान मासिक वजीफा देना।',
        description: '12वीं, आईटीआई, डिप्लोमा और स्नातक युवाओं को उद्योग/सरकारी संस्थानों में इंटर्नशिप और भत्ता।',
        target_beneficiary_text: 'महाराष्ट्र के 18 से 35 वर्ष आयु के बेरोजगार युवा।',
        benefits_summary: 'रु. 6,000 (12वीं), रु. 8,000 (डिप्लोमा/ITI), रु. 10,000 (स्नातक) प्रति माह (6 माह)।',
        eligibility_summary: 'आयु 18–35 वर्ष, महाराष्ट्र निवासी, महास्वयंम पोर्टल पर पंजीकृत।',
        application_procedure: 'rojgar.mahaswayam.gov.in पर पंजीकरण करें और इंटर्नशिप के लिए आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Internship Stipend', amount_or_value: 'Rs. 6,000 - Rs. 10,000 / month (6 months)', description_en: 'DBT stipend during work training', description_mr: 'प्रशिक्षण काळात मासिक विद्यावेतन', description_hi: 'प्रशिक्षण के दौरान मासिक स्टाइपेंड' }],
    docs: ['aadhaar', 'domicile_cert', 'marksheet', 'bank_passbook']
  },
  {
    scheme_code: 'IN-EMP-042',
    gov_level: 'Central',
    department: 'Ministry of Skill Development and Entrepreneurship',
    category: 'Skill Development',
    target_beneficiaries: 'Youth Seeking Free Vocational Skill Training',
    state_applicable: 'All India',
    min_age: 15, max_age: 45, income_limit: null,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'All',
    residence_requirement: 'All', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open Year-Round on Skill India Digital',
    official_apply_url: 'https://www.skillindiadigital.gov.in/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/pmkvy',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Pradhan Mantri Kaushal Vikas Yojana (PMKVY 4.0)',
        purpose: 'Enable Indian youth to take up industry-relevant short-term skill training and certification.',
        description: 'Free NSQF-aligned skill training, Recognition of Prior Learning (RPL), and placement assistance.',
        target_beneficiary_text: 'School/college dropouts and unemployed youth aged 15–45.',
        benefits_summary: 'Free certified skill training + accidental insurance & placement support.',
        eligibility_summary: 'Indian citizen aged 15–45 with valid Aadhaar and bank account.',
        application_procedure: 'Register on Skill India Digital (skillindiadigital.gov.in) and select nearest Training Center.'
      },
      mr: {
        scheme_name: 'प्रधानमंत्री कौशल्य विकास योजना (PMKVY 4.0)',
        purpose: 'युवकांना रोजगाराभिमुख मोफत कौशल्य प्रशिक्षण व प्रमाणपत्र देणे.',
        description: 'उद्योगांच्या गरजेनुसार मोफत तांत्रिक व व्यावसायिक प्रशिक्षण आणि नोकरीसाठी सहाय्य.',
        target_beneficiary_text: '१५ ते ४५ वयोगटातील युवक व शाळा/महाविद्यालय सोडलेले विद्यार्थी.',
        benefits_summary: 'मोफत प्रमाणित कौशल्य प्रशिक्षण व रोजगार सहाय्य.',
        eligibility_summary: 'वय १५ ते ४५ वर्षे, भारतीय नागरिक, आधार कार्ड आवश्यक.',
        application_procedure: 'skillindiadigital.gov.in पोर्टलवर नोंदणी करून जवळचे प्रशिक्षण केंद्र निवडा.'
      },
      hi: {
        scheme_name: 'प्रधानमंत्री कौशल विकास योजना (PMKVY 4.0)',
        purpose: 'युवाओं को उद्योग-प्रासंगिक मुफ्त कौशल प्रशिक्षण और प्रमाणपत्र प्रदान करना।',
        description: 'निःशुल्क लघु अवधि कौशल प्रशिक्षण और रोजगार सहायता।',
        target_beneficiary_text: '15 से 45 वर्ष के बेरोजगार युवा एवं छात्र।',
        benefits_summary: 'मुफ्त प्रमाणित कौशल प्रशिक्षण एवं प्लेसमेंट सहायता।',
        eligibility_summary: 'आयु 15–45 वर्ष, भारतीय नागरिक, आधार कार्ड।',
        application_procedure: 'skillindiadigital.gov.in पर पंजीकरण कर नजदीकी प्रशिक्षण केंद्र चुनें।'
      }
    },
    benefits: [{ benefit_type: 'Free Skill Training', amount_or_value: '100% Free Training + Certificate', description_en: 'NSQF certified training', description_mr: 'मोफत प्रमाणित कौशल्य प्रशिक्षण', description_hi: 'निःशुल्क प्रमाणित प्रशिक्षण' }],
    docs: ['aadhaar', 'bank_passbook', 'marksheet']
  },
  {
    scheme_code: 'IN-EMP-043',
    gov_level: 'Central',
    department: 'Ministry of Micro, Small & Medium Enterprises (KVIC)',
    category: 'Entrepreneurship',
    target_beneficiaries: 'Aspiring Entrepreneurs (Manufacturing & Service)',
    state_applicable: 'All India',
    min_age: 18, max_age: null, income_limit: null,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'Self-Employed / Unemployed',
    residence_requirement: 'All', education_requirement: '8th Pass (for >10L Mfg / >5L Service)', disability_requirement: false,
    application_deadline: 'Open Year-Round on KVIC PMEGP Portal',
    official_apply_url: 'https://www.kviconline.gov.in/pmegpeportal/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/pmegp',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Prime Minister Employment Generation Programme (PMEGP)',
        purpose: 'Generate self-employment opportunities through micro-enterprises with capital subsidy.',
        description: 'Credit-linked subsidy program offering 15% to 35% margin money grant on projects up to Rs. 50 lakh (Mfg) / Rs. 20 lakh (Service).',
        target_beneficiary_text: 'Individuals aged 18+, SHGs, and Cooperative Societies setting up new non-farm units.',
        benefits_summary: 'Subsidy of 25%–35% (rural) and 15%–25% (urban) on bank-financed new business project.',
        eligibility_summary: 'Age >= 18; at least 8th pass for projects > Rs. 10L (Mfg) / Rs. 5L (Service); new unit only.',
        application_procedure: 'Submit DPR and online application on kviconline.gov.in/pmegpeportal.'
      },
      mr: {
        scheme_name: 'प्रधानमंत्री रोजगार निर्मिती कार्यक्रम (PMEGP)',
        purpose: 'नवीन लघुउद्योग व व्यवसाय सुरू करण्यासाठी सरकारी अनुदानासह बँक कर्ज उपलब्ध करणे.',
        description: 'उत्पादन व्यवसायासाठी रु. ५० लाख व सेवा व्यवसायासाठी रु. २० लाखापर्यंत कर्जावर १५% ते ३५% सबसिडी.',
        target_beneficiary_text: 'नवीन उद्योग सुरू करू इच्छिणारे १८ वर्षांवरील नागरिक.',
        benefits_summary: 'ग्रामीण भागात २५%–३५% आणि शहरी भागात १५%–२५% मार्जिन मनी अनुदान (सबसिडी).',
        eligibility_summary: 'वय किमान १८ वर्षे, नवीन प्रकल्प, मोठ्या प्रकल्पासाठी किमान ८ वी उत्तीर्ण.',
        application_procedure: 'kviconline.gov.in/pmegpeportal वर प्रकल्प अहवाल (DPR) सह ऑनलाइन अर्ज करा.'
      },
      hi: {
        scheme_name: 'प्रधानमंत्री रोजगार सृजन कार्यक्रम (PMEGP)',
        purpose: 'नए सूक्ष्म उद्यम स्थापित करने के लिए पूंजी सब्सिडी युक्त ऋण प्रदान करना।',
        description: 'विनिर्माण (रु. 50 लाख तक) और सेवा (रु. 20 लाख तक) इकाइयों पर 15% से 35% सब्सिडी।',
        target_beneficiary_text: '18+ वर्ष के नए उद्यमी।',
        benefits_summary: 'ग्रामीण में 25%–35% और शहरी में 15%–25% सरकारी सब्सिडी।',
        eligibility_summary: 'न्यूनतम आयु 18 वर्ष, नया उद्यम, बड़ी परियोजना हेतु 8वीं उत्तीर्ण।',
        application_procedure: 'kviconline.gov.in/pmegpeportal पर प्रोजेक्ट रिपोर्ट के साथ ऑनलाइन आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Business Subsidy', amount_or_value: '15% - 35% Margin Money Subsidy', description_en: 'Up to Rs. 50L project cost', description_mr: '१५% ते ३५% व्यवसाय कर्ज सबसिडी', description_hi: '15% से 35% व्यवसाय सब्सिडी' }],
    docs: ['aadhaar', 'pan_card', 'caste_cert', 'domicile_cert', 'marksheet', 'bank_passbook']
  },
  {
    scheme_code: 'IN-EMP-044',
    gov_level: 'Central',
    department: 'Ministry of Finance',
    category: 'Entrepreneurship',
    target_beneficiaries: 'Small Business Owners, Artisans, Shopkeepers',
    state_applicable: 'All India',
    min_age: 18, max_age: 65, income_limit: null,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'Self-Employed / Business',
    residence_requirement: 'All', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open Year-Round via Banks / JanSamarth',
    official_apply_url: 'https://www.jansamarth.in/',
    official_source_url: 'https://www.mudra.org.in/',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Pradhan Mantri MUDRA Yojana (PMMY)',
        purpose: 'Provide collateral-free institutional credit to micro and small non-corporate enterprises.',
        description: 'Loans under Shishu (up to Rs. 50,000), Kishore (Rs. 50k–5L), Tarun (Rs. 5L–10L), and Tarun Plus (up to Rs. 20L).',
        target_beneficiary_text: 'Small shopkeepers, vendors, artisans, food processors, and service micro-enterprises.',
        benefits_summary: 'Collateral-free business loan up to Rs. 10 lakh / Rs. 20 lakh (Tarun Plus).',
        eligibility_summary: 'Indian citizen with viable non-farm income-generating business plan and clean credit record.',
        application_procedure: 'Apply online via JanSamarth portal (jansamarth.in) or visit nearest bank/NBFC.'
      },
      mr: {
        scheme_name: 'प्रधानमंत्री मुद्रा योजना (PMMY)',
        purpose: 'लघु व्यावसायिकांना विनातारण व्यवसाय कर्ज उपलब्ध करून देणे.',
        description: 'शिशु (रु. ५०,००० पर्यंत), किशोर (रु. ५ लाख), तरुण (रु. १० लाख) व तरुण प्लस (रु. २० लाख) कर्ज.',
        target_beneficiary_text: 'छोटे दुकानदार, कारागीर, विक्रेते व सेवा उद्योजक.',
        benefits_summary: 'कोणत्याही तारणाशिवाय रु. २० लाखापर्यंत व्यवसाय कर्ज.',
        eligibility_summary: 'भारतीय नागरिक, व्यवहार्य लघु व्यवसाय योजना.',
        application_procedure: 'जनसमर्थ पोर्टल (jansamarth.in) किंवा जवळच्या बँक शाखेत अर्ज करा.'
      },
      hi: {
        scheme_name: 'प्रधानमंत्री मुद्रा योजना (PMMY)',
        purpose: 'सूक्ष्म और छोटे व्यवसायों को बिना गारंटी संस्थागत ऋण प्रदान करना।',
        description: 'शिशु (रु. 50,000 तक), किशोर (रु. 5 लाख), तरुण (रु. 10 लाख) और तरुण प्लस (रु. 20 लाख) ऋण।',
        target_beneficiary_text: 'छोटे दुकानदार, कारीगर, विक्रेता और सूक्ष्म उद्यमी।',
        benefits_summary: 'बिना गारंटी रु. 20 लाख तक व्यवसाय ऋण।',
        eligibility_summary: 'व्यवसाय योजना के साथ भारतीय नागरिक।',
        application_procedure: 'जनसमर्थ पोर्टल (jansamarth.in) या नजदीकी बैंक शाखा में आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Collateral-Free Loan', amount_or_value: 'Up to Rs. 10L - Rs. 20L Loan', description_en: 'Shishu, Kishore, Tarun categories', description_mr: 'विनातारण लघु व्यवसाय कर्ज', description_hi: 'बिना गारंटी व्यवसाय ऋण' }],
    docs: ['aadhaar', 'pan_card', 'bank_passbook']
  },
  {
    scheme_code: 'IN-EMP-045',
    gov_level: 'Central',
    department: 'Ministry of Housing and Urban Affairs',
    category: 'Employment',
    target_beneficiaries: 'Urban Street Vendors',
    state_applicable: 'All India',
    min_age: 18, max_age: null, income_limit: null,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'Street Vendor / Self-Employed',
    residence_requirement: 'Urban', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open on PM SVANidhi Portal',
    official_apply_url: 'https://pmsvanidhi.mohua.gov.in/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/pm-svanidhi',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'PM Street Vendor’s AtmaNirbhar Nidhi (PM SVANidhi)',
        purpose: 'Provide collateral-free working capital loans to urban street vendors.',
        description: 'Micro-credit starting at Rs. 10,000 (then Rs. 20,000 and Rs. 50,000) with 7% interest subsidy and digital cashback.',
        target_beneficiary_text: 'Urban street vendors / hawkers with Vending Certificate or Municipal LoR.',
        benefits_summary: 'Working capital loan Rs. 10,000 / Rs. 20,000 / Rs. 50,000 + 7% interest subsidy.',
        eligibility_summary: 'Urban street vendor carrying Certificate of Vending / ID card / Letter of Recommendation.',
        application_procedure: 'Apply online at pmsvanidhi.mohua.gov.in or through nearest CSC.'
      },
      mr: {
        scheme_name: 'पीएम स्वनिधी योजना (पथविक्रेता कर्ज योजना)',
        purpose: 'शहरी भागातील हातगाडी व पथविक्रेत्यांना व्यवसायासाठी विनातारण खेळते भांडवल देणे.',
        description: 'टप्प्याटप्प्याने रु. १०,०००, रु. २०,००० आणि रु. ५०,००० कर्ज व ७% व्याज अनुदान.',
        target_beneficiary_text: 'शहरी फेरीवाले व पथविक्रेते.',
        benefits_summary: 'रु. १०,००० ते ५०,००० पर्यंत विनातारण कर्ज + ७% व्याज सवलत.',
        eligibility_summary: 'शहरी पथविक्रेता प्रमाणपत्र / ओळखपत्र / शिफारस पत्र.',
        application_procedure: 'pmsvanidhi.mohua.gov.in पोर्टलवर किंवा CSC केंद्रामार्फत अर्ज करा.'
      },
      hi: {
        scheme_name: 'पीएम स्वनिधि योजना (स्ट्रीट वेंडर ऋण)',
        purpose: 'शहरी रेहड़ी-पटरी विक्रेताओं को बिना गारंटी कार्यशील पूंजी ऋण देना।',
        description: 'रु. 10,000, 20,000 और 50,000 के चरणबद्ध ऋण और 7% ब्याज सब्सिडी।',
        target_beneficiary_text: 'शहरी स्ट्रीट वेंडर/फेरीवाले।',
        benefits_summary: 'रु. 10,000 से 50,000 तक ऋण + 7% ब्याज सब्सिडी।',
        eligibility_summary: 'वेंडिंग प्रमाण पत्र या नगर निकाय का अनुशंसा पत्र।',
        application_procedure: 'pmsvanidhi.mohua.gov.in या सीएससी केंद्र पर ऑनलाइन आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Micro-Credit', amount_or_value: 'Rs. 10,000 / 20,000 / 50,000 + 7% Subsidy', description_en: 'Working capital for street vendors', description_mr: 'पथविक्रेत्यांसाठी खेळते भांडवल', description_hi: 'पथविक्रेताओं के लिए कार्यशील पूंजी' }],
    docs: ['aadhaar', 'bank_passbook']
  },
  {
    scheme_code: 'MH-EMP-046',
    gov_level: 'Maharashtra',
    department: 'Annasaheb Patil Arthik Magas Vikas Mahamandal',
    category: 'Entrepreneurship',
    target_beneficiaries: 'Economically Backward Youth (Maratha / EWS) in Maharashtra',
    state_applicable: 'Maharashtra',
    min_age: 18, max_age: 55, income_limit: 800000,
    gender_requirement: 'All', caste_requirement: 'General,EWS,SEBC', occupation_requirement: 'Self-Employed / Unemployed',
    residence_requirement: 'Maharashtra', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open on Mahaswayam Udyog Portal',
    official_apply_url: 'https://udyog.mahaswayam.gov.in/',
    official_source_url: 'https://udyog.mahaswayam.gov.in/',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Annasaheb Patil Arthik Vikas Mahamandal Personal Loan Interest Subsidy',
        purpose: 'Promote self-employment among economically weaker Maratha/General youth via bank loan interest reimbursement.',
        description: 'Provides interest subsidy (up to 12% p.a. / max Rs. 4.5 lakh) on bank loans of Rs. 10–15 lakh.',
        target_beneficiary_text: 'Maharashtra resident youth aged 18–55 (male) / 18–60 (female) from eligible communities with income <= Rs. 8L.',
        benefits_summary: 'Interest reimbursement on business loans up to Rs. 15,00,000.',
        eligibility_summary: 'Maharashtra domicile, age 18–55/60, annual family income <= Rs. 8,00,000.',
        application_procedure: 'Register on udyog.mahaswayam.gov.in, obtain Letter of Intent (LOI), get bank loan sanctioned, and claim interest subsidy.'
      },
      mr: {
        scheme_name: 'अण्णासाहेब पाटील आर्थिक मागास विकास महामंडळ वैयक्तिक कर्ज व्याज परतावा योजना',
        purpose: 'महाराष्ट्रातील आर्थिकदृष्ट्या दुर्बल तरुणांना स्वयंरोजगारासाठी बँक कर्जावर व्याज परतावा देणे.',
        description: 'रु. १० ते १५ लाखापर्यंतच्या व्यवसाय कर्जावरील व्याजाची रक्कम महामंडळातर्फे परत केली जाते.',
        target_beneficiary_text: 'महाराष्ट्रातील १८ ते ५५ (महिला ६०) वयोगटातील पात्र बेरोजगार तरुण.',
        benefits_summary: 'रु. १५ लाखापर्यंतच्या कर्जावर व्याज परतावा (कमाल मर्यादा रु. ४.५० लाख).',
        eligibility_summary: 'महाराष्ट्र रहिवासी, कौटुंबिक वार्षिक उत्पन्न <= रु. ८,००,०००.',
        application_procedure: 'udyog.mahaswayam.gov.in पोर्टलवर नोंदणी करून पात्रता प्रमाणपत्र (LOI) घ्या.'
      },
      hi: {
        scheme_name: 'अन्नासाहेब पाटील आर्थिक विकास महामंडल ब्याज सब्सिडी योजना',
        purpose: 'महाराष्ट्र के आर्थिक रूप से पिछड़े युवाओं को स्वरोजगार हेतु ऋण ब्याज प्रतिपूर्ति देना।',
        description: 'रु. 10 से 15 लाख तक के बैंक व्यवसाय ऋण पर ब्याज की प्रतिपूर्ति।',
        target_beneficiary_text: 'महाराष्ट्र के 18–55 (महिला 60) आयु वर्ग के पात्र युवा।',
        benefits_summary: 'रु. 15 लाख तक के ऋण पर ब्याज सब्सिडी।',
        eligibility_summary: 'महाराष्ट्र निवासी, पारिवारिक आय <= रु. 8,00,000।',
        application_procedure: 'udyog.mahaswayam.gov.in पर पंजीकरण कर LOI प्राप्त करें।'
      }
    },
    benefits: [{ benefit_type: 'Interest Subsidy', amount_or_value: 'Interest Reimbursement on Loan up to Rs. 15L', description_en: 'Up to 12% interest refunded', description_mr: 'व्यवसाय कर्जावर व्याज परतावा', description_hi: 'व्यवसाय ऋण पर ब्याज प्रतिपूर्ति' }],
    docs: ['aadhaar', 'pan_card', 'income_cert', 'domicile_cert', 'bank_passbook']
  },
  {
    scheme_code: 'IN-EMP-047',
    gov_level: 'Central',
    department: 'Ministry of Rural Development',
    category: 'Skill Development',
    target_beneficiaries: 'Rural Poor Youth Aged 15-35',
    state_applicable: 'All India',
    min_age: 15, max_age: 35, income_limit: 120000,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'Unemployed',
    residence_requirement: 'Rural', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open Year-Round via State Rural Livelihood Mission',
    official_apply_url: 'https://kaushalbharat.gov.in/',
    official_source_url: 'https://ddugky.gov.in/',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Deen Dayal Upadhyaya Grameen Kaushalya Yojana (DDU-GKY)',
        purpose: 'Provide free residential/non-residential skill training and guaranteed placement to rural poor youth.',
        description: 'Placement-linked skill development program with free boarding, uniform, and post-placement support.',
        target_beneficiary_text: 'Rural youth from BPL/MGNREGA/SHG households aged 15–35 (up to 45 for SC/ST/Women/PWD).',
        benefits_summary: '100% free skill training, hostel/food support, and minimum-wage placement linkage.',
        eligibility_summary: 'Rural resident aged 15–35 from poor/BPL/SHG/MGNREGA household.',
        application_procedure: 'Register on Kaushal Bharat portal or contact District Rural Development Agency (DRDA/UMED).'
      },
      mr: {
        scheme_name: 'दीनदयाळ उपाध्याय ग्रामीण कौशल्य योजना (DDU-GKY)',
        purpose: 'ग्रामीण भागातील गरीब तरुणांना मोफत कौशल्य प्रशिक्षण व नोकरीची संधी उपलब्ध करून देणे.',
        description: 'मोफत निवास, भोजन, प्रशिक्षण व किमान वेतन नोकरीची जोडणी देणारी ग्रामीण योजना.',
        target_beneficiary_text: 'ग्रामीण गरीब / बीपीएल / बचतगट कुटुंबातील १५ ते ३५ वयोगटातील युवक.',
        benefits_summary: 'मोफत प्रशिक्षण, वसतिगृह/जेवण सुविधा आणि रोजगार जोडणी.',
        eligibility_summary: 'ग्रामीण रहिवासी, वय १५ ते ३५, बीपीएल/मनरेगा/उमेद बचत गट कुटुंब.',
        application_procedure: 'कौशल भारत पोर्टल किंवा जिल्हा ग्रामीण विकास यंत्रणा (UMED) येथे नोंदणी करा.'
      },
      hi: {
        scheme_name: 'दीनदयाल उपाध्याय ग्रामीण कौशल्य योजना (DDU-GKY)',
        purpose: 'ग्रामीण गरीब युवाओं को मुफ्त कौशल प्रशिक्षण और रोजगार प्लेसमेंट प्रदान करना।',
        description: 'निःशुल्क प्रशिक्षण, आवास, भोजन और रोजगार सहायता।',
        target_beneficiary_text: 'ग्रामीण बीपीएल/एसएचजी/मनरेगा परिवारों के 15–35 आयु वर्ग के युवा।',
        benefits_summary: '100% मुफ्त प्रशिक्षण, छात्रावास और रोजगार सहायता।',
        eligibility_summary: 'ग्रामीण निवासी, बीपीएल/गरीब परिवार, आयु 15–35 वर्ष।',
        application_procedure: 'कौशल भारत पोर्टल या जिला ग्रामीण विकास एजेंसी में पंजीकरण करें।'
      }
    },
    benefits: [{ benefit_type: 'Residential Skill Training', amount_or_value: 'Free Training + Boarding + Placement', description_en: 'Placement-linked rural skilling', description_mr: 'मोफत प्रशिक्षण व रोजगार सहाय्य', description_hi: 'निःशुल्क प्रशिक्षण एवं प्लेसमेंट' }],
    docs: ['aadhaar', 'bpl_cert', 'ration_card', 'bank_passbook']
  },
  {
    scheme_code: 'IN-EMP-048',
    gov_level: 'Central',
    department: 'Ministry of Finance (DFS)',
    category: 'Entrepreneurship',
    target_beneficiaries: 'SC/ST and Women Greenfield Entrepreneurs',
    state_applicable: 'All India',
    min_age: 18, max_age: null, income_limit: null,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'Entrepreneur',
    residence_requirement: 'All', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open Year-Round on Stand-Up India Portal',
    official_apply_url: 'https://www.standupmitra.in/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/sui',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Stand-Up India Scheme',
        purpose: 'Facilitate bank loans between Rs. 10 lakh and Rs. 1 crore to SC/ST and Women entrepreneurs.',
        description: 'Supports greenfield enterprises in manufacturing, services, agri-allied, or trading sectors.',
        target_beneficiary_text: 'At least one SC/ST borrower and one Woman borrower per bank branch (18+ years).',
        benefits_summary: 'Composite bank loan from Rs. 10 lakh to Rs. 1 crore for first-time greenfield ventures.',
        eligibility_summary: 'SC/ST or Woman entrepreneur aged >= 18 setting up a new greenfield enterprise.',
        application_procedure: 'Apply online via standupmitra.in or jansamarth.in or nearest commercial bank branch.'
      },
      mr: {
        scheme_name: 'स्टँड-अप इंडिया योजना',
        purpose: 'अनुसूचित जाती/जमाती व महिला उद्योजकांना नवीन उद्योग सुरू करण्यासाठी रु. १० लाख ते १ कोटी कर्ज देणे.',
        description: 'उत्पादन, सेवा, कृषी-पूरक किंवा व्यापार क्षेत्रातील नवीन प्रकल्पासाठी बँक कर्ज सहाय्य.',
        target_beneficiary_text: '१८ वर्षांवरील अनुसूचित जाती/जमाती किंवा महिला उद्योजक.',
        benefits_summary: 'रु. १० लाख ते रु. १ कोटीपर्यंत बँक कर्ज सुविधा.',
        eligibility_summary: 'वय १८+, एससी/एसटी प्रवर्ग किंवा महिला उद्योजक, नवीन प्रकल्प.',
        application_procedure: 'standupmitra.in किंवा jansamarth.in पोर्टलवर ऑनलाइन अर्ज करा.'
      },
      hi: {
        scheme_name: 'स्टैंड-अप इंडिया योजना',
        purpose: 'एससी/एसटी और महिला उद्यमियों को रु. 10 लाख से 1 करोड़ तक बैंक ऋण सुविधा देना।',
        description: 'विनिर्माण, सेवा, कृषि-संबद्ध या व्यापार क्षेत्र में नए उद्यम स्थापित करने हेतु ऋण।',
        target_beneficiary_text: '18+ वर्ष के एससी/एसटी या महिला उद्यमी।',
        benefits_summary: 'रु. 10 लाख से रु. 1 करोड़ तक समग्र बैंक ऋण।',
        eligibility_summary: 'आयु >= 18 वर्ष, एससी/एसटी या महिला उद्यमी, नया ग्रीनफील्ड उद्यम।',
        application_procedure: 'standupmitra.in या jansamarth.in पोर्टल पर ऑनलाइन आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Enterprise Loan', amount_or_value: 'Rs. 10 Lakh to Rs. 1 Crore Loan', description_en: 'Greenfield business finance for SC/ST & Women', description_mr: 'एससी/एसटी व महिलांसाठी मोठे उद्योग कर्ज', description_hi: 'एससी/एसटी व महिलाओं हेतु उद्यम ऋण' }],
    docs: ['aadhaar', 'pan_card', 'caste_cert', 'bank_passbook']
  },
  {
    scheme_code: 'IN-EMP-049',
    gov_level: 'Central',
    department: 'Ministry of Micro, Small & Medium Enterprises',
    category: 'Skill Development',
    target_beneficiaries: 'Traditional Artisans & Craftspeople',
    state_applicable: 'All India',
    min_age: 18, max_age: null, income_limit: null,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'Artisan / Self-Employed',
    residence_requirement: 'All', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open on PM Vishwakarma Portal',
    official_apply_url: 'https://pmvishwakarma.gov.in/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/pm-vishwakarma',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'PM Vishwakarma Scheme',
        purpose: 'Uplift traditional artisans and craftspeople (18 trades) with recognition, skilling, toolkit, and collateral-free credit.',
        description: 'Covers carpenters, blacksmiths, potters, tailors, barbers, cobblers, masons, goldsmiths, etc.',
        target_beneficiary_text: 'Self-employed traditional artisans aged 18+ working in one of 18 notified trades.',
        benefits_summary: 'Rs. 15,000 toolkit grant + Rs. 500/day training stipend + up to Rs. 3 lakh loan at 5% interest.',
        eligibility_summary: 'Age >= 18, engaged in one of 18 traditional trades, no prior PMEGP/SVANidhi/MUDRA loan in past 5 yrs.',
        application_procedure: 'Register via nearest CSC with Aadhaar biometric verification on pmvishwakarma.gov.in.'
      },
      mr: {
        scheme_name: 'पीएम विश्वकर्मा योजना',
        purpose: 'सुतार, लोहार, कुंभार, शिंपी, न्हावी, चर्मकार अशा १८ पारंपरिक कारागिरांना आर्थिक व तांत्रिक बळ देणे.',
        description: 'मोफत प्रशिक्षण, रु. १५,००० टूलकिट अनुदान व ५% व्याजदराने रु. ३ लाखापर्यंत विनातारण कर्ज.',
        target_beneficiary_text: '१८ पारंपरिक व्यवसायातील १८ वर्षांवरील कारागीर.',
        benefits_summary: 'रु. १५,००० टूलकिट मदत + दररोज रु. ५०० प्रशिक्षण भत्ता + ५% दराने रु. ३ लाख कर्ज.',
        eligibility_summary: 'वय किमान १८ वर्षे, पारंपरिक कारागीर व्यवसाय.',
        application_procedure: 'जवळच्या CSC केंद्रावर आधार बायोमेट्रिकद्वारे pmvishwakarma.gov.in वर नोंदणी करा.'
      },
      hi: {
        scheme_name: 'पीएम विश्वकर्मा योजना',
        purpose: '18 पारंपरिक कारीगर व्यवसायों (बढ़ई, लोहार, कुम्हार, दर्जी आदि) को टूलकिट, प्रशिक्षण और सस्ता ऋण देना।',
        description: 'कौशल प्रशिक्षण, रु. 15,000 टूलकिट अनुदान और 5% ब्याज पर रु. 3 लाख तक का ऋण।',
        target_beneficiary_text: '18 अधिसूचित पारंपरिक व्यवसायों में कार्यरत 18+ आयु के कारीगर।',
        benefits_summary: 'रु. 15,000 टूलकिट + रु. 500/दिन प्रशिक्षण भत्ता + रु. 3 लाख तक 5% ब्याज ऋण।',
        eligibility_summary: 'आयु >= 18 वर्ष, पारंपरिक कारीगर व्यवसाय।',
        application_procedure: 'सीएससी केंद्र के माध्यम से pmvishwakarma.gov.in पर बायोमेट्रिक पंजीकरण करें।'
      }
    },
    benefits: [{ benefit_type: 'Toolkit + Credit', amount_or_value: 'Rs. 15,000 Toolkit + Rs. 3L Loan @ 5%', description_en: 'Skill stipend, toolkit & concessional loan', description_mr: 'टूलकिट अनुदान व ५% दराने कर्ज', description_hi: 'टूलकिट अनुदान एवं 5% ब्याज ऋण' }],
    docs: ['aadhaar', 'bank_passbook', 'ration_card']
  },
  // DISABILITY & SOCIAL WELFARE
  {
    scheme_code: 'IN-DIS-050',
    gov_level: 'Central',
    department: 'Ministry of Rural Development (NSAP)',
    category: 'Disability Assistance',
    target_beneficiaries: 'BPL Citizens with Severe/Multiple Disabilities (>=80%)',
    state_applicable: 'All India',
    min_age: 18, max_age: null, income_limit: 50000,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'All',
    residence_requirement: 'All', education_requirement: 'All', disability_requirement: true,
    application_deadline: 'Open Year-Round via Tehsil / Gram Panchayat',
    official_apply_url: 'https://nsap.nic.in/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/igndps',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Indira Gandhi National Disability Pension Scheme (IGNDPS)',
        purpose: 'Provide monthly social security pension to persons with severe disabilities from BPL families.',
        description: 'Central pension under NSAP (supplemented by Maharashtra state funds) for BPL citizens with >=80% disability.',
        target_beneficiary_text: 'BPL individuals aged 18–79 with >=80% or multiple disabilities (and 80+ higher rate).',
        benefits_summary: 'Rs. 300/month central assistance (Rs. 500 for 80+) plus Maharashtra state top-up.',
        eligibility_summary: 'Age >= 18, BPL family, >=80% disability certified by medical board (UDID).',
        application_procedure: 'Apply at Tehsil / Gram Panchayat / ULB with UDID disability certificate and BPL card.'
      },
      mr: {
        scheme_name: 'इंदिरा गांधी राष्ट्रीय दिव्यांग निवृत्तीवेतन योजना (IGNDPS)',
        purpose: 'दारिद्र्यरेषेखालील गंभीर दिव्यांग नागरिकांना मासिक निवृत्तीवेतन देणे.',
        description: '८०% किंवा त्यापेक्षा जास्त अपंगत्व असलेल्या बीपीएल व्यक्तींसाठी मासिक पेन्शन योजना.',
        target_beneficiary_text: 'बीपीएल कुटुंबातील ८०%+ दिव्यांग नागरिक (वय १८+).',
        benefits_summary: 'केंद्र सरकार हिस्सा रु. ३००/५०० + राज्य शासनाचे अतिरिक्त अनुदान.',
        eligibility_summary: 'वय किमान १८ वर्षे, बीपीएल यादीत नाव, किमान ८०% दिव्यांग प्रमाणपत्र (UDID).',
        application_procedure: 'तहसीलदार कार्यालय / ग्रामपंचायतीत UDID कार्ड व बीपीएल दाखल्यासह अर्ज करा.'
      },
      hi: {
        scheme_name: 'इंदिरा गांधी राष्ट्रीय दिव्यांग पेंशन योजना (IGNDPS)',
        purpose: 'बीपीएल परिवारों के गंभीर दिव्यांग नागरिकों को मासिक पेंशन प्रदान करना।',
        description: '80% या अधिक दिव्यांगता वाले बीपीएल नागरिकों के लिए मासिक सामाजिक सुरक्षा पेंशन।',
        target_beneficiary_text: '18+ आयु के बीपीएल गंभीर दिव्यांग नागरिक।',
        benefits_summary: 'रु. 300/माह केंद्रीय सहायता + राज्य सरकार का योगदान।',
        eligibility_summary: 'आयु >= 18 वर्ष, बीपीएल परिवार, >=80% दिव्यांगता प्रमाण पत्र।',
        application_procedure: 'तहसील कार्यालय या ग्राम पंचायत में दिव्यांग प्रमाण पत्र के साथ आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Disability Pension', amount_or_value: 'Rs. 300 - Rs. 500 Central + State Top-up', description_en: 'Monthly disability pension', description_mr: 'मासिक दिव्यांग पेन्शन', description_hi: 'मासिक दिव्यांग पेंशन' }],
    docs: ['aadhaar', 'disability_cert', 'bpl_cert', 'bank_passbook']
  },
  {
    scheme_code: 'IN-DIS-051',
    gov_level: 'Central',
    department: 'Department of Empowerment of Persons with Disabilities',
    category: 'Disability Assistance',
    target_beneficiaries: 'Persons with Disabilities (>=40% Disability)',
    state_applicable: 'All India',
    min_age: 0, max_age: null, income_limit: 360000,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'All',
    residence_requirement: 'All', education_requirement: 'All', disability_requirement: true,
    application_deadline: 'Open Year-Round via ALIMCO / Swavlamban',
    official_apply_url: 'https://www.swavlambancard.gov.in/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/adip',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'ADIP Scheme (Assistance to Disabled Persons for Aids & Appliances)',
        purpose: 'Provide modern, durable assistive devices (tricycles, wheelchairs, hearing aids, prosthetics) to Persons with Disabilities.',
        description: '100% subsidy for monthly income <= Rs. 22,500; 50% subsidy for income Rs. 22,501–30,000/month.',
        target_beneficiary_text: 'Indian citizens with >=40% certified disability and monthly income up to Rs. 30,000.',
        benefits_summary: 'Free or 50% subsidized assistive aids/appliances up to prescribed cost ceiling.',
        eligibility_summary: 'Certified >=40% disability (UDID), monthly family income <= Rs. 30,000 (Rs. 3,60,000/yr).',
        application_procedure: 'Obtain UDID card at swavlambancard.gov.in and apply through ALIMCO / District Disability Welfare Office.'
      },
      mr: {
        scheme_name: 'एडीप योजना (ADIP - दिव्यांग सहाय्यक साधने व उपकरणे)',
        purpose: 'दिव्यांग व्यक्तींना तीन चाकी सायकल, व्हीलचेअर, श्रवणयंत्र व कृत्रिम अवयव मोफत/सवलतीत देणे.',
        description: 'किमान ४०% अपंगत्व व पात्र उत्पन्न असलेल्या दिव्यांग नागरिकांसाठी आधुनिक साधनांची मदत.',
        target_beneficiary_text: 'किमान ४०% दिव्यांगत्व असलेले भारतीय नागरिक.',
        benefits_summary: 'मासिक उत्पन्न रु. २२,५०० पर्यंत १००% मोफत साधने (३०,००० पर्यंत ५०% सवलत).',
        eligibility_summary: 'किमान ४०% दिव्यांगत्व (UDID), वार्षिक कौटुंबिक उत्पन्न <= रु. ३,६०,०००.',
        application_procedure: 'swavlambancard.gov.in वर UDID नोंदणी करून ALIMCO किंवा जिल्हा दिव्यांग कक्षात अर्ज करा.'
      },
      hi: {
        scheme_name: 'एडिप योजना (ADIP - दिव्यांग सहायक उपकरण योजना)',
        purpose: 'दिव्यांगजनों को ट्राइसाइकिल, व्हीलचेयर, श्रवण यंत्र और कृत्रिम अंग मुफ्त/रियायती दर पर देना।',
        description: '40% या अधिक दिव्यांगता वाले पात्र नागरिकों को आधुनिक सहायक उपकरण वितरण।',
        target_beneficiary_text: '>=40% दिव्यांगता वाले भारतीय नागरिक।',
        benefits_summary: 'रु. 22,500 मासिक आय तक 100% मुफ्त उपकरण।',
        eligibility_summary: 'न्यूनतम 40% दिव्यांगता (UDID), वार्षिक आय <= रु. 3,60,000।',
        application_procedure: 'swavlambancard.gov.in पर यूडीआईडी बनवाएं और ALIMCO शिविर में आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Assistive Appliances', amount_or_value: '100% Free or 50% Subsidized Aids', description_en: 'Wheelchairs, tricycles, hearing aids', description_mr: 'व्हीलचेअर, सायकल, श्रवणयंत्र मोफत', description_hi: 'व्हीलचेयर, ट्राइसाइकिल, श्रवण यंत्र मुफ्त' }],
    docs: ['aadhaar', 'disability_cert', 'income_cert']
  },
  {
    scheme_code: 'MH-SOC-052',
    gov_level: 'Maharashtra',
    department: 'Food, Civil Supplies and Consumer Protection Department, Maharashtra',
    category: 'Social Welfare',
    target_beneficiaries: 'Antyodaya / Priority Ration Card Families',
    state_applicable: 'Maharashtra',
    min_age: 18, max_age: null, income_limit: 59000,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'All',
    residence_requirement: 'Maharashtra', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open via Aaple Sarkar / Tehsil Ration Office',
    official_apply_url: 'https://aaplesarkar.mahaonline.gov.in/',
    official_source_url: 'https://mahafood.gov.in/',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Antyodaya Anna Yojana (AAY) & Priority Household Ration Scheme',
        purpose: 'Ensure subsidized/free food grains to the poorest households in Maharashtra.',
        description: 'Provides 35 kg foodgrains per family per month for Antyodaya (Yellow Card) and 5 kg/person for Priority Households.',
        target_beneficiary_text: 'Poorest families (income <= Rs. 44,000 rural / Rs. 59,000 urban) without regular income.',
        benefits_summary: 'Free/highly subsidized wheat & rice (35 kg/month for AAY families) under NFSA.',
        eligibility_summary: 'Maharashtra resident, annual income <= Rs. 44,000 (rural) / Rs. 59,000 (urban), valid Ration Card.',
        application_procedure: 'Apply for AAY/PHH Ration Card at Aaple Sarkar portal or Taluka Supply Office.'
      },
      mr: {
        scheme_name: 'अंत्योदय अन्न योजना (AAY) व प्राधान्य कुटुंब शिधापत्रिका योजना',
        purpose: 'राज्यातील अत्यंत गरीब कुटुंबांना मोफत / अत्यंत स्वस्त दरात अन्नधान्य पुरवणे.',
        description: 'अंत्योदय (पिवळे कार्ड) कुटुंबांना प्रतिमहा ३५ किलो व प्राधान्य कुटुंबांना प्रति व्यक्ती ५ किलो धान्य.',
        target_beneficiary_text: 'ग्रामीण रु. ४४,००० व शहरी रु. ५९,००० पर्यंत उत्पन्न असलेली गरीब कुटुंबे.',
        benefits_summary: 'दरमहा ३५ किलो मोफत/सवलतीत अन्नधान्य (गहू व तांदूळ).',
        eligibility_summary: 'महाराष्ट्र रहिवासी, उत्पन्न मर्यादेत पिवळे/केशरी शिधापत्रिका.',
        application_procedure: 'आपले सरकार पोर्टल किंवा तहसील पुरवठा कार्यालयात अर्ज करा.'
      },
      hi: {
        scheme_name: 'अंत्योदय अन्न योजना (AAY) एवं प्राथमिकता परिवार राशन योजना',
        purpose: 'महाराष्ट्र के अत्यंत गरीब परिवारों को मुफ्त/रियायती अनाज उपलब्ध कराना।',
        description: 'अंत्योदय परिवारों को 35 किग्रा प्रति माह और प्राथमिकता परिवारों को 5 किग्रा प्रति व्यक्ति अनाज।',
        target_beneficiary_text: 'निर्धन परिवार (ग्रामीण आय <= रु. 44,000 / शहरी <= रु. 59,000)।',
        benefits_summary: 'प्रति माह 35 किग्रा मुफ्त/सस्ता राशन (गेहूं व चावल)।',
        eligibility_summary: 'महाराष्ट्र निवासी, निर्धारित आय सीमा के भीतर राशन कार्ड।',
        application_procedure: 'आपले सरकार पोर्टल या तहसील खाद्य आपूर्ति कार्यालय में आवेदन करें।'
      }
    },
    benefits: [{ benefit_type: 'Food Security', amount_or_value: '35 kg Foodgrains / month (AAY)', description_en: 'Monthly NFSA ration supply', description_mr: 'मासिक मोफत/स्वस्त अन्नधान्य', description_hi: 'मासिक मुफ्त/सस्ता अनाज' }],
    docs: ['aadhaar', 'income_cert', 'ration_card', 'domicile_cert']
  },
  {
    scheme_code: 'MH-SOC-053',
    gov_level: 'Maharashtra',
    department: 'Industries, Energy & Labour Department (MBOCWWB)',
    category: 'Social Welfare',
    target_beneficiaries: 'Registered Construction Workers in Maharashtra',
    state_applicable: 'Maharashtra',
    min_age: 18, max_age: 60, income_limit: null,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'Construction Worker / Labourer',
    residence_requirement: 'Maharashtra', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Open Year-Round on MBOCWWB Portal',
    official_apply_url: 'https://mahabocw.in/',
    official_source_url: 'https://mahabocw.in/',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Maharashtra Building & Other Construction Workers Welfare Schemes (MBOCWWB)',
        purpose: 'Provide social security, safety kits, maternity aid, education scholarships, and housing/medical aid to construction workers.',
        description: 'Over 25 welfare benefits for registered construction workers working 90+ days in the previous year.',
        target_beneficiary_text: 'Construction workers aged 18–60 who worked >=90 days in Maharashtra in the last 12 months.',
        benefits_summary: 'Safety & essential kits, children’s scholarships, maternity assistance (Rs. 15k–20k), and medical/accident cover.',
        eligibility_summary: 'Age 18–60, Maharashtra resident, >=90 days construction work certificate.',
        application_procedure: 'Register online at mahabocw.in with 90-day work certificate and renew annually.'
      },
      mr: {
        scheme_name: 'महाराष्ट्र इमारत व इतर बांधकाम कामगार कल्याणकारी मंडळ योजना',
        purpose: 'नोंदणीकृत बांधकाम कामगारांना सुरक्षा संच, मुलांसाठी शिष्यवृत्ती, आरोग्य व प्रसूती मदत देणे.',
        description: 'मागील वर्षात ९० दिवसांपेक्षा जास्त काम केलेल्या बांधकाम मजुरांसाठी २५+ कल्याणकारी योजना.',
        target_beneficiary_text: 'महाराष्ट्रातील १८ ते ६० वयोगटातील नोंदणीकृत बांधकाम कामगार.',
        benefits_summary: 'मोफत सुरक्षा किट, गृहोपयोगी भांडी संच, मुलांना शिष्यवृत्ती व प्रसूती/अपघात सहाय्य.',
        eligibility_summary: 'वय १८–६० वर्षे, किमान ९० दिवस बांधकाम काम केल्याचा दाखला, महाराष्ट्र रहिवासी.',
        application_procedure: 'mahabocw.in पोर्टलवर ९० दिवसांच्या कामगार प्रमाणपत्रासह नोंदणी करा.'
      },
      hi: {
        scheme_name: 'महाराष्ट्र भवन एवं अन्य सन्निर्माण कर्मकार कल्याण बोर्ड योजना',
        purpose: 'पंजीकृत निर्माण श्रमिकों को सुरक्षा किट, छात्रवृत्ति, मातृत्व व स्वास्थ्य सहायता प्रदान करना।',
        description: 'पिछले वर्ष में 90+ दिन कार्य करने वाले निर्माण मजदूरों के लिए सामाजिक सुरक्षा लाभ।',
        target_beneficiary_text: 'महाराष्ट्र के 18–60 आयु वर्ग के निर्माण श्रमिक।',
        benefits_summary: 'सुरक्षा किट, बच्चों की छात्रवृत्ति, मातृत्व सहायता और दुर्घटना बीमा।',
        eligibility_summary: 'आयु 18–60 वर्ष, महाराष्ट्र में 90 दिन निर्माण कार्य का प्रमाण पत्र।',
        application_procedure: 'mahabocw.in पोर्टल पर 90 दिन के कार्य प्रमाण पत्र के साथ पंजीकरण करें।'
      }
    },
    benefits: [{ benefit_type: 'Worker Welfare', amount_or_value: 'Safety Kits + Scholarships + Medical Aid', description_en: 'Comprehensive labour welfare benefits', description_mr: 'कामगार सुरक्षा संच व शैक्षणिक मदत', description_hi: 'श्रमिक सुरक्षा किट व छात्रवृत्ति' }],
    docs: ['aadhaar', 'shramik_card', 'bank_passbook', 'ration_card']
  },
  {
    scheme_code: 'IN-FIN-054',
    gov_level: 'Central',
    department: 'Ministry of Finance (DFS)',
    category: 'Financial Assistance',
    target_beneficiaries: 'Citizens Aged 18-70 with Savings Bank Account',
    state_applicable: 'All India',
    min_age: 18, max_age: 70, income_limit: null,
    gender_requirement: 'All', caste_requirement: 'All', occupation_requirement: 'All',
    residence_requirement: 'All', education_requirement: 'All', disability_requirement: false,
    application_deadline: 'Annual Renewal (May) via Bank Account',
    official_apply_url: 'https://jansuraksha.gov.in/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/pmsby',
    last_verified_date: '2026-11-01', status: 'Active',
    translations: {
      en: {
        scheme_name: 'Pradhan Mantri Suraksha Bima Yojana (PMSBY) & Jeevan Jyoti (PMJJBY)',
        purpose: 'Provide ultra-low-cost accidental death/disability and life insurance cover to citizens.',
        description: 'PMSBY offers Rs. 2 lakh accidental cover at just Rs. 20/year; PMJJBY offers Rs. 2 lakh life cover at Rs. 436/year (18–50 yrs).',
        target_beneficiary_text: 'All bank account holders aged 18–70 (PMSBY) and 18–50 (PMJJBY).',
        benefits_summary: 'Rs. 2,00,000 accidental death/total disability cover for Rs. 20/year premium.',
        eligibility_summary: 'Age 18–70 years, active savings bank account with auto-debit consent.',
        application_procedure: 'Enroll at your bank branch, net banking, or BC/CSC agent with Aadhaar-linked savings account.'
      },
      mr: {
        scheme_name: 'प्रधानमंत्री सुरक्षा विमा योजना (PMSBY)',
        purpose: 'फक्त रु. २० वार्षिक हप्त्यात नागरिकांना रु. २ लाखांचा अपघात विमा संरक्षण देणे.',
        description: 'बँक खातेधारकांसाठी अतिशय कमी हप्त्यात अपघाती मृत्यू व कायमचे अपंगत्व विमा कवच.',
        target_beneficiary_text: 'बँक खाते असलेले १८ ते ७० वयोगटातील सर्व नागरिक.',
        benefits_summary: 'वार्षिक फक्त रु. २० हप्त्यात रु. २,००,००० अपघात विमा संरक्षण.',
        eligibility_summary: 'वय १८ ते ७० वर्षे, सक्रिय बचत बँक खाते.',
        application_procedure: 'तुमच्या बँक शाखेत किंवा मोबाईल बँकिंगद्वारे PMSBY नोंदणी करा.'
      },
      hi: {
        scheme_name: 'प्रधानमंत्री सुरक्षा बीमा योजना (PMSBY)',
        purpose: 'मात्र रु. 20 वार्षिक प्रीमियम पर नागरिकों को रु. 2 लाख का दुर्घटना बीमा सुरक्षा प्रदान करना।',
        description: 'बैंक खाताधारकों के लिए आकस्मिक मृत्यु और पूर्ण विकलांगता पर बीमा कवरेज।',
        target_beneficiary_text: '18 से 70 वर्ष के सभी बचत बैंक खाताधारक।',
        benefits_summary: 'रु. 20/वर्ष प्रीमियम पर रु. 2,00,000 दुर्घटना बीमा।',
        eligibility_summary: 'आयु 18–70 वर्ष, सक्रिय बचत बैंक खाता।',
        application_procedure: 'अपनी बैंक शाखा या इंटरनेट बैंकिंग के माध्यम से नामांकन करें।'
      }
    },
    benefits: [{ benefit_type: 'Accident Insurance', amount_or_value: 'Rs. 2,00,000 Cover @ Rs. 20/yr', description_en: 'Affordable accidental death/disability cover', description_mr: 'रु. २० मध्ये रु. २ लाखांचा अपघात विमा', description_hi: 'रु. 20 में रु. 2 लाख दुर्घटना बीमा' }],
    docs: ['aadhaar', 'bank_passbook']
  }
];
