import React, { createContext, useContext, useState, ReactNode } from 'react';

type Lang = 'en' | 'hi';

const translations: Record<string, Record<Lang, string>> = {
  // Nav
  'nav.home': { en: 'Home', hi: 'होम' },
  'nav.login': { en: 'Login', hi: 'लॉगिन' },
  'nav.logout': { en: 'Logout', hi: 'लॉगआउट' },
  'nav.dashboard': { en: 'Dashboard', hi: 'डैशबोर्ड' },
  'nav.application': { en: 'Application', hi: 'आवेदन' },

  // Home
  'home.hero': { en: 'Empowering Financial Inclusion', hi: 'वित्तीय समावेशन को सशक्त बनाना' },
  'home.sub': { en: 'Get credit scored using utility bills, mobile payments & banking activity — no traditional credit history needed.', hi: 'उपयोगिता बिल, मोबाइल भुगतान और बैंकिंग गतिविधि का उपयोग करके क्रेडिट स्कोर प्राप्त करें — पारंपरिक क्रेडिट इतिहास की आवश्यकता नहीं।' },
  'home.tagline': { en: 'Real Income · Real Trust · Real Credit', hi: 'असली आय · असली विश्वास · असली क्रेडिट' },
  'home.apply': { en: 'Apply Now', hi: 'अभी आवेदन करें' },
  'home.login': { en: 'Login', hi: 'लॉगिन करें' },
  'home.features': { en: 'Why Choose Us', hi: 'हमें क्यों चुनें' },
  'home.feat1.title': { en: 'No Credit History Required', hi: 'क्रेडिट इतिहास की आवश्यकता नहीं' },
  'home.feat1.desc': { en: 'We use alternative data sources to evaluate your creditworthiness.', hi: 'हम आपकी क्रेडिट योग्यता का मूल्यांकन करने के लिए वैकल्पिक डेटा स्रोतों का उपयोग करते हैं।' },
  'home.feat2.title': { en: 'Utility Bill Evaluation', hi: 'उपयोगिता बिल मूल्यांकन' },
  'home.feat2.desc': { en: 'Your electricity, water, and mobile payment history matters.', hi: 'आपका बिजली, पानी और मोबाइल भुगतान इतिहास मायने रखता है।' },
  'home.feat3.title': { en: 'Fast Approval Process', hi: 'तेज़ अनुमोदन प्रक्रिया' },
  'home.feat3.desc': { en: 'Get your credit score and loan eligibility within minutes.', hi: 'मिनटों में अपना क्रेडिट स्कोर और ऋण पात्रता प्राप्त करें।' },
  'home.feat4.title': { en: 'Secure & Trusted', hi: 'सुरक्षित और विश्वसनीय' },
  'home.feat4.desc': { en: 'Bank-grade security protects your personal information.', hi: 'बैंक-ग्रेड सुरक्षा आपकी व्यक्तिगत जानकारी की रक्षा करती है।' },

  // Login
  'login.title': { en: 'Welcome Back', hi: 'वापसी पर स्वागत है' },
  'login.email': { en: 'Email or Mobile Number', hi: 'ईमेल या मोबाइल नंबर' },
  'login.password': { en: 'Password', hi: 'पासवर्ड' },
  'login.submit': { en: 'Login', hi: 'लॉगिन करें' },
  'login.forgot': { en: 'Forgot Password?', hi: 'पासवर्ड भूल गए?' },
  'login.noAccount': { en: "Don't have an account?", hi: 'खाता नहीं है?' },
  'login.createAccount': { en: 'Create Account', hi: 'खाता बनाएं' },

  // Signup
  'signup.title': { en: 'Create Account', hi: 'खाता बनाएं' },
  'signup.firstName': { en: 'First Name', hi: 'पहला नाम' },
  'signup.lastName': { en: 'Last Name', hi: 'उपनाम' },
  'signup.optional': { en: 'optional', hi: 'वैकल्पिक' },
  'signup.dob': { en: 'Date of Birth', hi: 'जन्म तिथि' },
  'signup.mobile': { en: 'Mobile Number', hi: 'मोबाइल नंबर' },
  'signup.aadhaar': { en: 'Aadhaar Card Number', hi: 'आधार कार्ड नंबर' },
  'signup.submit': { en: 'Sign Up', hi: 'साइन अप करें' },
  'signup.error': { en: 'Please fill all required fields', hi: 'कृपया सभी आवश्यक फ़ील्ड भरें' },
  'signup.aadhaarError': { en: 'Please enter a valid 12-digit Aadhaar number', hi: 'कृपया वैध 12-अंकीय आधार नंबर दर्ज करें' },
  'signup.success': { en: 'Account created successfully! Please login.', hi: 'खाता सफलतापूर्वक बनाया गया! कृपया लॉगिन करें।' },
  'signup.hasAccount': { en: 'Already have an account?', hi: 'पहले से खाता है?' },
  'signup.loginLink': { en: 'Login', hi: 'लॉगिन करें' },
  'nav.signup': { en: 'Sign Up', hi: 'साइन अप' },

  // OTP
  'otp.title': { en: 'Verify OTP', hi: 'OTP सत्यापित करें' },
  'otp.sent': { en: 'We sent a 6-digit code to your device', hi: 'हमने आपके डिवाइस पर 6-अंकीय कोड भेजा है' },
  'otp.verify': { en: 'Verify', hi: 'सत्यापित करें' },
  'otp.resend': { en: 'Resend OTP', hi: 'OTP पुनः भेजें' },
  'otp.timer': { en: 'Resend in', hi: 'पुनः भेजें' },

  // Steps
  'step.personal': { en: 'Personal Details', hi: 'व्यक्तिगत विवरण' },
  'step.income': { en: 'Income & Employment', hi: 'आय और रोजगार' },
  'step.utility': { en: 'Utility Bills', hi: 'उपयोगिता बिल' },
  'step.banking': { en: 'Banking & Debt', hi: 'बैंकिंग और ऋण' },
  'step.next': { en: 'Next', hi: 'अगला' },
  'step.back': { en: 'Back', hi: 'पीछे' },
  'step.submit': { en: 'Calculate Score', hi: 'स्कोर की गणना करें' },

  // Personal
  'form.fullname': { en: 'Full Name', hi: 'पूरा नाम' },
  'form.age': { en: 'Age', hi: 'आयु' },
  'form.address': { en: 'Address', hi: 'पता' },
  'form.aadhaar': { en: 'Aadhaar Number', hi: 'आधार नंबर' },
  'form.mobile': { en: 'Mobile Number', hi: 'मोबाइल नंबर' },

  // Income
  'form.income': { en: 'Annual Income Range', hi: 'वार्षिक आय सीमा' },
  'form.employment': { en: 'Employment Status', hi: 'रोजगार स्थिति' },
  'form.experience': { en: 'Work Experience (years)', hi: 'कार्य अनुभव (वर्ष)' },
  'emp.unemployed': { en: 'Unemployed', hi: 'बेरोजगार' },
  'emp.daily': { en: 'Daily Wage', hi: 'दैनिक मजदूरी' },
  'emp.student': { en: 'Student', hi: 'छात्र' },
  'emp.self': { en: 'Self-employed', hi: 'स्व-रोजगार' },
  'emp.private': { en: 'Private Job', hi: 'निजी नौकरी' },
  'emp.other': { en: 'Other', hi: 'अन्य' },
  'emp.other.specify': { en: 'Specify Employment', hi: 'रोजगार निर्दिष्ट करें' },
  'emp.other.placeholder': { en: 'Enter your employment status', hi: 'अपनी रोजगार स्थिति दर्ज करें' },

  // Utility
  'form.electricity': { en: 'Electricity Bill Payment', hi: 'बिजली बिल भुगतान' },
  'form.water': { en: 'Water/Gas Bill Status', hi: 'पानी/गैस बिल स्थिति' },
  'form.recharge': { en: 'Mobile Recharge Consistency', hi: 'मोबाइल रिचार्ज निरंतरता' },
  'form.upload': { en: 'Upload Bill', hi: 'बिल अपलोड करें' },
  'form.upload.helper': { en: 'Upload the bills of the past 6 months', hi: 'पिछले 6 महीनों के बिल अपलोड करें' },
  'pay.regular': { en: 'Regular', hi: 'नियमित' },
  'pay.irregular': { en: 'Irregular', hi: 'अनियमित' },
  'pay.none': { en: 'No Bills', hi: 'कोई बिल नहीं' },

  // Banking
  'form.savings': { en: 'Do you have a savings account?', hi: 'क्या आपका बचत खाता है?' },
  'form.bankyears': { en: 'Years with bank', hi: 'बैंक के साथ वर्ष' },
  'form.loans': { en: 'Existing loans?', hi: 'मौजूदा ऋण?' },
  'form.emi': { en: 'Monthly EMI Range', hi: 'मासिक EMI सीमा' },
  'yes': { en: 'Yes', hi: 'हाँ' },
  'no': { en: 'No', hi: 'नहीं' },

  // Dashboard
  'dash.title': { en: 'Your Credit Score', hi: 'आपका क्रेडिट स्कोर' },
  'dash.income': { en: 'Income Score', hi: 'आय स्कोर' },
  'dash.employment': { en: 'Employment Score', hi: 'रोजगार स्कोर' },
  'dash.utility': { en: 'Utility Score', hi: 'उपयोगिता स्कोर' },
  'dash.banking': { en: 'Banking Activity', hi: 'बैंकिंग गतिविधि' },
  'dash.review': { en: 'Under Review', hi: 'समीक्षाधीन' },
  'dash.approved': { en: 'Approved', hi: 'स्वीकृत' },
  'dash.conditional': { en: 'Conditional Approval', hi: 'सशर्त स्वीकृति' },
  'dash.rejected': { en: 'Not Eligible', hi: 'अस्वीकृत' },
  'dash.risk': { en: 'Risk Level', hi: 'जोखिम स्तर' },
  'dash.low': { en: 'Low Risk', hi: 'कम जोखिम' },
  'dash.medium': { en: 'Medium Risk', hi: 'मध्यम जोखिम' },
  'dash.high': { en: 'High Risk', hi: 'उच्च जोखिम' },
  'dash.loan': { en: 'Suggested Loan Amount', hi: 'सुझाया गया ऋण राशि' },
  'dash.download': { en: 'Download Summary', hi: 'सारांश डाउनलोड करें' },
  'dash.breakdown': { en: 'Score Breakdown', hi: 'स्कोर विश्लेषण' },
  'dash.newapp': { en: 'New Application', hi: 'नया आवेदन' },
  'dash.schemes': { en: 'Recommended Schemes Based on Your Score', hi: 'आपके स्कोर के आधार पर अनुशंसित योजनाएं' },
  'dash.viewSchemes': { en: 'View All Schemes', hi: 'सभी योजनाएं देखें' },

  // Schemes
  'home.schemes': { en: 'Schemes', hi: 'योजनाएं' },
  'schemes.title': { en: 'All Government Schemes', hi: 'सभी सरकारी योजनाएं' },
  'home.creditDash': { en: 'Credit Calculation Dashboard', hi: 'क्रेडिट गणना डैशबोर्ड' },
  'home.creditDash.sub': { en: 'Schemes recommended based on Real Income, Real Trust, and Real Credit.', hi: 'असली आय, असली विश्वास और असली क्रेडिट के आधार पर अनुशंसित योजनाएं।' },

  // Existing schemes
  'scheme.pmmy.name': { en: 'PM Mudra Yojana', hi: 'पीएम मुद्रा योजना' },
  'scheme.pmmy.desc': { en: 'For micro/small entrepreneurs needing loans up to ₹10 lakh without collateral. Provides financial support to grow small businesses. Recommended for users with steady income and low risk profile.', hi: 'बिना गारंटी ₹10 लाख तक ऋण। छोटे व्यवसायों को बढ़ाने के लिए। स्थिर आय और कम जोखिम वाले उपयोगकर्ताओं के लिए अनुशंसित।' },
  'scheme.pmmy.detail': { en: 'PM Mudra Yojana offers collateral-free loans up to ₹10 lakh for micro and small enterprises.\nIt covers three categories: Shishu (up to ₹50K), Kishore (₹50K–₹5L), and Tarun (₹5L–₹10L).\nCredit score determines the category and loan amount offered.\nHigh-score applicants qualify for Tarun with fast-track processing.\nMedium-score applicants may receive Kishore loans with standard verification.\nLow-score applicants are limited to Shishu category with conditions.', hi: 'पीएम मुद्रा योजना सूक्ष्म और लघु उद्यमों के लिए ₹10 लाख तक बिना गारंटी ऋण प्रदान करती है।\nइसमें तीन श्रेणियां हैं: शिशु (₹50K तक), किशोर (₹50K–₹5L), और तरुण (₹5L–₹10L)।\nक्रेडिट स्कोर श्रेणी और ऋण राशि निर्धारित करता है।' },

  'scheme.pmjdy.name': { en: 'PM Jan Dhan Yojana', hi: 'पीएम जन धन योजना' },
  'scheme.pmjdy.desc': { en: 'For unbanked individuals seeking zero-balance savings accounts with insurance cover. Helps build formal financial identity. Ideal for first-time banking users with no credit history.', hi: 'शून्य-शेष बचत खाता बीमा कवर के साथ। औपचारिक वित्तीय पहचान बनाने में मदद। बिना क्रेडिट इतिहास वालों के लिए।' },
  'scheme.pmjdy.detail': { en: 'PM Jan Dhan Yojana provides zero-balance bank accounts to every Indian citizen.\nIt includes accidental insurance of ₹2 lakh and life cover of ₹30,000.\nOverdraft facility of ₹10,000 is available for eligible account holders.\nThis scheme is the foundation for building a formal financial identity.\nAll credit score levels are eligible for basic account opening.\nHigher credit scores unlock overdraft and additional banking benefits.', hi: 'पीएम जन धन योजना हर भारतीय नागरिक को शून्य-शेष बैंक खाता प्रदान करती है।\nइसमें ₹2 लाख का दुर्घटना बीमा और ₹30,000 का जीवन कवर शामिल है।\nसभी क्रेडिट स्कोर स्तर बुनियादी खाता खोलने के लिए पात्र हैं।' },

  'scheme.mudra.name': { en: 'MUDRA Shishu Loan', hi: 'मुद्रा शिशु ऋण' },
  'scheme.mudra.desc': { en: 'For small vendors and micro-entrepreneurs needing loans up to ₹50,000. Low-interest loan to kickstart small ventures. Suitable for daily wage earners looking to start a business.', hi: '₹50,000 तक कम ब्याज ऋण। छोटे विक्रेताओं के लिए। दैनिक मजदूरी कमाने वालों के लिए उपयुक्त।' },
  'scheme.mudra.detail': { en: 'MUDRA Shishu Loan provides up to ₹50,000 for micro-entrepreneurs and small vendors.\nIt targets individuals starting their first business with minimal capital.\nThe interest rate is subsidized and repayment terms are flexible.\nCredit score helps determine approval speed and interest rates.\nHigher scores get instant approval; lower scores may need guarantors.\nThe scheme encourages transition from informal to formal economy.', hi: 'मुद्रा शिशु ऋण सूक्ष्म उद्यमियों और छोटे विक्रेताओं के लिए ₹50,000 तक प्रदान करता है।\nयह न्यूनतम पूंजी के साथ पहला व्यवसाय शुरू करने वालों को लक्षित करता है।' },

  'scheme.standup.name': { en: 'Stand-Up India', hi: 'स्टैंड-अप इंडिया' },
  'scheme.standup.desc': { en: 'For SC/ST and women entrepreneurs seeking ₹10 lakh–₹1 crore loans. Government-backed guarantee for manufacturing or services. Best for conditional approval profiles with growth potential.', hi: 'SC/ST और महिला उद्यमियों के लिए ₹10 लाख–₹1 करोड़ ऋण। सशर्त मंजूरी प्रोफाइल के लिए सर्वोत्तम।' },
  'scheme.standup.detail': { en: 'Stand-Up India facilitates bank loans between ₹10 lakh and ₹1 crore.\nIt targets SC/ST and women entrepreneurs for greenfield enterprises.\nThe scheme covers manufacturing, services, and trading sectors.\nCredit score determines loan amount and guarantee coverage.\nApproved profiles receive maximum loan amounts with credit guarantees.\nConditional profiles may receive reduced amounts with additional requirements.', hi: 'स्टैंड-अप इंडिया ₹10 लाख से ₹1 करोड़ तक बैंक ऋण की सुविधा प्रदान करता है।\nयह SC/ST और महिला उद्यमियों को लक्षित करता है।' },

  'scheme.pmegp.name': { en: 'PMEGP', hi: 'पीएमईजीपी' },
  'scheme.pmegp.desc': { en: 'For unemployed youth and artisans seeking subsidy-linked credit for micro-enterprises. Up to 35% subsidy on project cost. Recommended for self-employed users with verified utility payments.', hi: 'बेरोजगार युवाओं के लिए सब्सिडी-लिंक्ड क्रेडिट। परियोजना लागत पर 35% तक सब्सिडी। स्व-रोजगार उपयोगकर्ताओं के लिए।' },
  'scheme.pmegp.detail': { en: 'PMEGP provides margin money subsidy for setting up micro-enterprises.\nSubsidy ranges from 15% to 35% depending on category and location.\nMaximum project cost is ₹50 lakh for manufacturing and ₹20 lakh for services.\nCredit score influences the subsidy percentage and approval speed.\nHigh-score applicants receive maximum subsidy with fast processing.\nThe scheme promotes self-employment and reduces unemployment.', hi: 'PMEGP सूक्ष्म उद्यम स्थापित करने के लिए मार्जिन मनी सब्सिडी प्रदान करता है।\nसब्सिडी श्रेणी और स्थान के आधार पर 15% से 35% तक होती है।' },

  'scheme.daysrlm.name': { en: 'DAY-NRLM', hi: 'डीएवाय-एनआरएलएम' },
  'scheme.daysrlm.desc': { en: 'For rural women in self-help groups seeking revolving fund support. Provides community-based financial access. Suited for users in rural areas with irregular income but active mobile usage.', hi: 'स्व-सहायता समूहों में ग्रामीण महिलाओं के लिए। समुदाय-आधारित वित्तीय पहुंच। अनियमित आय वाले ग्रामीण उपयोगकर्ताओं के लिए।' },
  'scheme.daysrlm.detail': { en: 'DAY-NRLM supports rural women through Self Help Groups (SHGs).\nIt provides revolving fund of ₹10,000–₹15,000 per SHG.\nCommunity Investment Fund of up to ₹2.5 lakh is available.\nCredit score of group members influences fund allocation.\nHigher collective scores unlock larger community investment funds.\nThe scheme builds financial discipline through group lending.', hi: 'DAY-NRLM स्व-सहायता समूहों के माध्यम से ग्रामीण महिलाओं का समर्थन करता है।\nयह प्रति SHG ₹10,000–₹15,000 का रिवॉल्विंग फंड प्रदान करता है।' },

  'scheme.pmay.name': { en: 'PM Awas Yojana', hi: 'पीएम आवास योजना' },
  'scheme.pmay.desc': { en: 'For economically weaker sections seeking affordable housing subsidy. Interest subsidy up to 6.5% on home loans. Recommended for users with regular utility payments and moderate credit score.', hi: 'आर्थिक रूप से कमजोर वर्गों के लिए किफायती आवास सब्सिडी। होम लोन पर 6.5% तक ब्याज सब्सिडी।' },
  'scheme.pmay.detail': { en: 'PM Awas Yojana provides interest subsidy on home loans for affordable housing.\nSubsidy of up to 6.5% for EWS/LIG categories on loans up to ₹6 lakh.\nMIG-I and MIG-II categories receive 4% and 3% subsidy respectively.\nCredit score determines loan approval and subsidy eligibility.\nHigh-score applicants get maximum subsidy with preferred interest rates.\nThe scheme aims to provide "Housing for All" by 2024.', hi: 'पीएम आवास योजना किफायती आवास के लिए होम लोन पर ब्याज सब्सिडी प्रदान करती है।\nEWS/LIG श्रेणियों के लिए ₹6 लाख तक के ऋण पर 6.5% तक सब्सिडी।' },

  'scheme.kcc.name': { en: 'Kisan Credit Card', hi: 'किसान क्रेडिट कार्ड' },
  'scheme.kcc.desc': { en: 'For farmers needing short-term credit for agricultural needs at low interest. Flexible withdrawal with insurance cover. Ideal for self-employed agricultural users with consistent income.', hi: 'किसानों के लिए कम ब्याज पर अल्पकालिक कृषि ऋण। बीमा कवर के साथ लचीली निकासी।' },
  'scheme.kcc.detail': { en: 'Kisan Credit Card provides short-term credit for crop production and allied activities.\nCredit limit is based on land holding, cropping pattern, and scale of finance.\nInterest rate is 4% per annum with prompt repayment incentive.\nCrop insurance under PMFBY is included.\nCredit score affects the credit limit and renewal terms.\nHigh-score farmers get enhanced limits and instant renewals.', hi: 'किसान क्रेडिट कार्ड फसल उत्पादन और संबद्ध गतिविधियों के लिए अल्पकालिक ऋण प्रदान करता है।\nक्रेडिट सीमा भूमि, फसल पैटर्न पर आधारित है।' },

  // New schemes
  'scheme.edu_nbcfdc.name': { en: 'Educational Loans – NBCFDC', hi: 'शैक्षिक ऋण – NBCFDC' },
  'scheme.edu_nbcfdc.desc': { en: 'Education loans for backward communities at concessional rates. Supports higher education in India and abroad. Credit score determines loan amount and approval conditions.', hi: 'पिछड़े समुदायों के लिए रियायती दरों पर शैक्षिक ऋण। भारत और विदेश में उच्च शिक्षा का समर्थन।' },
  'scheme.edu_nbcfdc.detail': { en: 'This scheme provides education loans to students belonging to backward and disadvantaged communities.\nIt supports higher education in India and abroad, including professional and technical courses.\nLoans are offered at concessional interest rates to reduce the financial burden on families.\nThe objective is to ensure that lack of money does not stop meritorious students from studying further.\nEligibility is based on income limits and academic admission confirmation.\nCredit score is used to assess the repayment capacity of the beneficiary.\nStudents with better credit history are eligible for higher loan amounts.\nLower credit scores may attract conditional approval with safeguards.\nThe scheme promotes financial responsibility among students.\nIt helps build long-term credit discipline while supporting education.', hi: 'यह योजना पिछड़े और वंचित समुदायों के छात्रों को शैक्षिक ऋण प्रदान करती है।\nयह भारत और विदेश में उच्च शिक्षा का समर्थन करती है।\nऋण रियायती ब्याज दरों पर दिए जाते हैं।\nक्रेडिट स्कोर पुनर्भुगतान क्षमता का आकलन करने के लिए उपयोग किया जाता है।\nबेहतर क्रेडिट इतिहास वाले छात्र उच्च ऋण राशि के लिए पात्र हैं।' },

  'scheme.ambedkar.name': { en: 'Dr. Ambedkar Interest Subsidy Scheme', hi: 'डॉ. अम्बेडकर ब्याज सब्सिडी योजना' },
  'scheme.ambedkar.desc': { en: 'Interest subsidy for OBC/EBC students on overseas education loans. Government pays interest during study period. Reduces financial pressure on students and families.', hi: 'विदेशी शिक्षा ऋण पर OBC/EBC छात्रों के लिए ब्याज सब्सिडी। सरकार अध्ययन अवधि के दौरान ब्याज का भुगतान करती है।' },
  'scheme.ambedkar.detail': { en: 'This scheme is designed to help OBC and EBC students pursue higher education abroad.\nUnder this scheme, the government pays the interest on the education loan during the study period.\nIt significantly reduces the financial pressure on students and their families.\nThe subsidy applies only to loans taken from approved financial institutions.\nThe scheme encourages global exposure and skill development among beneficiaries.\nCredit score helps evaluate the loan risk and borrower reliability.\nStudents with good credit profiles face fewer approval hurdles.\nConditional approvals may apply for medium-risk applicants.\nThe scheme ensures fair access to international education opportunities.\nIt supports social and economic upliftment through global education.', hi: 'यह योजना OBC और EBC छात्रों को विदेश में उच्च शिक्षा प्राप्त करने में मदद करती है।\nसरकार अध्ययन अवधि के दौरान शैक्षिक ऋण पर ब्याज का भुगतान करती है।\nक्रेडिट स्कोर ऋण जोखिम और उधारकर्ता विश्वसनीयता का मूल्यांकन करने में मदद करता है।' },

  'scheme.cegs_sc.name': { en: 'Credit Enhancement Guarantee – SC', hi: 'क्रेडिट गारंटी योजना – SC' },
  'scheme.cegs_sc.desc': { en: 'Credit guarantee to banks for lending to Scheduled Caste beneficiaries. Reduces collateral requirements and encourages larger loans. Credit score determines guarantee coverage.', hi: 'अनुसूचित जाति लाभार्थियों को ऋण देने के लिए बैंकों को क्रेडिट गारंटी। जमानत आवश्यकताओं को कम करता है।' },
  'scheme.cegs_sc.detail': { en: 'This scheme provides a credit guarantee to banks and financial institutions.\nIt reduces the risk involved in lending to Scheduled Caste beneficiaries.\nThe guarantee encourages institutions to provide loans without heavy collateral.\nIt helps SC entrepreneurs and students access larger loan amounts.\nThe scheme strengthens trust between lenders and borrowers.\nCredit score is used to assess the beneficiary\'s risk category.\nLow-risk applicants receive stronger credit support.\nMedium-risk applicants may receive partial guarantees.\nHigh-risk applicants may require additional safeguards.\nThe scheme promotes inclusive growth and financial confidence.\nIt plays a key role in expanding formal credit access.', hi: 'यह योजना बैंकों और वित्तीय संस्थानों को क्रेडिट गारंटी प्रदान करती है।\nयह अनुसूचित जाति लाभार्थियों को ऋण देने में जोखिम कम करती है।\nक्रेडिट स्कोर लाभार्थी की जोखिम श्रेणी का आकलन करने के लिए उपयोग किया जाता है।' },

  'scheme.entre_nbcfdc.name': { en: 'Entrepreneurial Schemes – NBCFDC', hi: 'उद्यमिता योजनाएं – NBCFDC' },
  'scheme.entre_nbcfdc.desc': { en: 'Financial assistance for self-employment and entrepreneurship. Supports retail, services, manufacturing, and trades. Credit score enables access to higher business capital.', hi: 'स्व-रोजगार और उद्यमिता के लिए वित्तीय सहायता। खुदरा, सेवाओं, विनिर्माण और व्यापार का समर्थन।' },
  'scheme.entre_nbcfdc.detail': { en: 'This scheme promotes self-employment and entrepreneurship among eligible beneficiaries.\nIt provides financial assistance to start or expand small businesses.\nThe scheme supports activities like retail, services, manufacturing, and trades.\nLoans are offered at affordable interest rates with flexible repayment options.\nThe main goal is income generation and economic independence.\nCredit score is used to evaluate financial discipline and risk.\nHigher credit scores enable access to higher business capital.\nMedium scores may receive conditional funding with limits.\nLow scores may receive micro-loans or phased funding.\nThe scheme helps beneficiaries become job creators.\nIt strengthens grassroots entrepreneurship in underserved communities.', hi: 'यह योजना पात्र लाभार्थियों के बीच स्व-रोजगार और उद्यमिता को बढ़ावा देती है।\nयह छोटे व्यवसायों को शुरू करने या विस्तार करने के लिए वित्तीय सहायता प्रदान करती है।\nक्रेडिट स्कोर वित्तीय अनुशासन और जोखिम का मूल्यांकन करने के लिए उपयोग किया जाता है।' },

  'scheme.nsfdc.name': { en: 'NSFDC – SC Finance Corporation', hi: 'NSFDC – अनुसूचित जाति वित्त निगम' },
  'scheme.nsfdc.desc': { en: 'Concessional financial assistance for Scheduled Caste beneficiaries. Supports education, self-employment, and skill development. Credit score helps assess repayment capability.', hi: 'अनुसूचित जाति लाभार्थियों के लिए रियायती वित्तीय सहायता। शिक्षा, स्व-रोजगार और कौशल विकास का समर्थन।' },
  'scheme.nsfdc.detail': { en: 'NSFDC provides concessional financial assistance to Scheduled Caste beneficiaries.\nIt supports education, self-employment, entrepreneurship, and skill development.\nThe scheme aims to improve the socio-economic status of SC communities.\nLoans are designed to be affordable and repayment-friendly.\nNSFDC works through state agencies and financial institutions.\nCredit score helps assess repayment capability and loan suitability.\nLow-risk beneficiaries get easier access to finance.\nMedium-risk beneficiaries may receive conditional approval.\nHigh-risk applicants may be redirected to support-based schemes.\nThe scheme promotes long-term financial inclusion.\nIt encourages responsible borrowing and economic stability.', hi: 'NSFDC अनुसूचित जाति लाभार्थियों को रियायती वित्तीय सहायता प्रदान करता है।\nयह शिक्षा, स्व-रोजगार, उद्यमिता और कौशल विकास का समर्थन करता है।\nक्रेडिट स्कोर पुनर्भुगतान क्षमता और ऋण उपयुक्तता का आकलन करने में मदद करता है।' },

  'scheme.nskfdc.name': { en: 'NSKFDC – Safai Karamcharis Finance', hi: 'NSKFDC – सफाई कर्मचारी वित्त निगम' },
  'scheme.nskfdc.desc': { en: 'Financial assistance for Safai Karamcharis and dependents. Supports livelihood, education, and self-employment. Concessional loans with government backing.', hi: 'सफाई कर्मचारियों और आश्रितों के लिए वित्तीय सहायता। आजीविका, शिक्षा और स्व-रोजगार का समर्थन।' },
  'scheme.nskfdc.detail': { en: 'This scheme provides financial assistance to Safai Karamcharis and their dependents.\nIt supports livelihood activities, education, and self-employment initiatives.\nLoans are provided at concessional rates with government backing.\nThe objective is to improve living standards and reduce financial vulnerability.\nIt encourages beneficiaries to shift towards sustainable income sources.\nCredit score helps determine eligibility and loan conditions.\nHigher scores result in better loan terms.\nMedium scores may receive limited or conditional support.\nLow scores may be offered micro-credit or skill-based assistance.\nThe scheme promotes dignity of labour and economic security.\nIt plays a vital role in social and financial empowerment.', hi: 'यह योजना सफाई कर्मचारियों और उनके आश्रितों को वित्तीय सहायता प्रदान करती है।\nयह आजीविका गतिविधियों, शिक्षा और स्व-रोजगार पहलों का समर्थन करती है।\nक्रेडिट स्कोर पात्रता और ऋण शर्तों को निर्धारित करने में मदद करता है।' },

  // Document upload step
  'step.documents': { en: 'Documents', hi: 'दस्तावेज़' },
  'docs.utility.title': { en: 'Utility Payment Records', hi: 'उपयोगिता भुगतान रिकॉर्ड' },
  'docs.utility.purpose': { en: 'Evaluate payment consistency and financial behaviour.', hi: 'भुगतान निरंतरता और वित्तीय व्यवहार का मूल्यांकन करें।' },
  'docs.electricity': { en: 'Electricity Bill Upload', hi: 'बिजली बिल अपलोड' },
  'docs.water': { en: 'Water Bill Upload', hi: 'पानी बिल अपलोड' },
  'docs.recharge': { en: 'Mobile Recharge / Bill Upload', hi: 'मोबाइल रिचार्ज / बिल अपलोड' },
  'docs.condition.years': { en: 'Minimum 6 months of payment records must be uploaded for accurate credit behaviour analysis.', hi: 'सटीक क्रेडिट व्यवहार विश्लेषण के लिए न्यूनतम 6 महीने के भुगतान रिकॉर्ड अपलोड किए जाने चाहिए।' },
  'docs.utility.note': { en: 'These documents are used to analyse long-term bill payment behaviour and financial discipline.', hi: 'इन दस्तावेजों का उपयोग दीर्घकालिक बिल भुगतान व्यवहार और वित्तीय अनुशासन का विश्लेषण करने के लिए किया जाता है।' },
  'docs.income.title': { en: 'Income & Employment Verification', hi: 'आय और रोजगार सत्यापन' },
  'docs.income.purpose': { en: 'Verify income stability and employment status.', hi: 'आय स्थिरता और रोजगार स्थिति सत्यापित करें।' },
  'docs.salary': { en: 'Payment Slip / Salary Slip Upload', hi: 'वेतन पर्ची अपलोड' },
  'docs.condition.salary': { en: 'Upload recent salary slips or payment proof to verify income stability and employment status.', hi: 'आय स्थिरता और रोजगार स्थिति सत्यापित करने के लिए हाल की वेतन पर्ची या भुगतान प्रमाण अपलोड करें।' },
  'docs.income.note': { en: 'This data evaluates income reliability, loan repayment capability, and financial eligibility for schemes.', hi: 'यह डेटा आय विश्वसनीयता, ऋण चुकौती क्षमता और योजनाओं के लिए वित्तीय पात्रता का मूल्यांकन करता है।' },

  // Footer
  'footer.desc': { en: 'AI-powered credit scoring for the underbanked. Verify income, assess risk, and unlock financial access using alternative data.', hi: 'कम बैंकिंग वाले लोगों के लिए AI-संचालित क्रेडिट स्कोरिंग। वैकल्पिक डेटा का उपयोग करके आय सत्यापित करें, जोखिम का आकलन करें और वित्तीय पहुंच अनलॉक करें।' },
  'footer.product': { en: 'Product', hi: 'उत्पाद' },
  'footer.company': { en: 'Company', hi: 'कंपनी' },
  'footer.newsletter': { en: 'Stay Updated', hi: 'अपडेट रहें' },
  'footer.newsletter.desc': { en: 'Get the latest on AI credit scoring and financial inclusion.', hi: 'AI क्रेडिट स्कोरिंग और वित्तीय समावेशन पर नवीनतम जानकारी प्राप्त करें।' },
  'footer.subscribe': { en: 'Subscribe', hi: 'सदस्यता लें' },
};

interface LanguageContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  setLang: () => {},
  t: (key) => key,
});

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>('en');

  const t = (key: string): string => {
    return translations[key]?.[lang] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
