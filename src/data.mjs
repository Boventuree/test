// Single source of truth for site content. Facts come from jacobandgeorge.com (Dec 2026).
export const OLD = 'https://jacobandgeorge.com';

export const firm = {
  name: 'Jacob & George',
  long: 'Jacob & George, Chartered Accountants',
  founded: 1991,
  founders: ['CA P J Jacob', 'CA George Thomas'],
  partners: 7,
  articles: '50+',
  address: ['J&G Tower, South Bazar, Kakkad Road', 'Kannur, Kerala, India 670 002'],
  hours: 'Monday to Saturday, 9:30 am – 5:30 pm',
  hoursNote: '2nd and 4th Saturdays are holidays',
  map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1952.1976311965832!2d75.37904595819559!3d11.877541322678528!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba43d3014782d57%3A0x368d654e33f9cb23!2sJacob%20and%20George%20Chartered%20accountants!5e0!3m2!1sen!2sin!4v1598077627671!5m2!1sen!2sin',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=Jacob+and+George+Chartered+Accountants+Kannur',
};

export const offices = [
  { city: 'Kannur', role: 'Head office', phones: [['0497 270 6744', '+914972706744'], ['0497 270 1413', '+914972701413']], email: 'contact@jacobandgeorge.com', address: 'J&G Tower, South Bazar, Kakkad Road, Kannur 670 002' },
  { city: 'Thalassery', role: 'Branch', phones: [['+91 99959 93689', '+919995993689']], email: 'jerald@jacobandgeorge.com' },
  { city: 'Kanhangad', role: 'Branch', phones: [['+91 94477 99731', '+919447799731']], email: 'george@jacobandgeorge.com' },
  { city: 'Ernakulam', role: 'Branch', phones: [], email: 'contact@jacobandgeorge.com' },
];

export const strengths = [
  ['Excellence', 'We ensure the highest quality possible in all our services.'],
  ['Involvement', 'We provide specialised services to our clients at every stage.'],
  ['Responsiveness', 'We respond to our clients’ needs quickly, and step in early wherever we can add value.'],
  ['Professionalism', 'Our dealings with clients, business partners and employees are held to the highest standards of propriety.'],
];

export const experience = [
  'Statutory audit, branch audit and concurrent audit of banks',
  'Statutory and internal audits of public sector undertakings',
  'Statutory audit of private limited companies',
  'Audit of societies, the Kannur Diocese, churches, trusts and business firms',
  'Income tax, service tax, KVAT, GST, project finance and company law consultancy',
];

export const services = [
  { slug: 'audit-assurance', name: 'Audit & Assurance', short: 'Statutory, tax, bank and institutional audits.', img: 'accounting-img.jpg',
    intro: 'Audits that Indian regulation requires, and other audits as your organisation needs them.',
    groups: [['Range of services', ['Tax audit under income-tax law', 'Statutory audit under corporate law', 'Statutory audit under FCRA', 'Statutory and concurrent audit of banks under banking regulations', 'Statutory audit under societies and trust laws', 'Certification services', 'Information system audits']]] },
  { slug: 'tax-advisory-compliance', name: 'Tax Advisory & Compliance', short: 'Income tax, GST, FCRA and company-law work, end to end.', img: 'audit-img.jpg',
    intro: 'Comprehensive solutions across income tax, company law, GST and FCRA.',
    groups: [['Compliance', ['Preparing and filing income-tax and GST returns', 'Preparing and filing FCRA returns', 'Attending assessment proceedings', 'Preparing and filing income-tax and GST appeals', 'Attending assessment and appellate proceedings', 'Withholding-tax (TDS) services']], ['Advisory', ['Tax planning', 'Advice and opinion on direct and indirect tax issues', 'Advice and opinion under the Foreign Contribution (Regulation) Act', 'Designing tax-efficient pay packages for executives']]] },
  { slug: 'financial-corporate-advisory', name: 'Financial & Corporate Advisory', short: 'Incorporation, secretarial work, funding and FEMA.', img: 'Income-Tax-img.jpg',
    intro: 'Growth has to be matched by sound financial management and controls. We provide a broad range of financial, corporate advisory and secretarial services.',
    groups: [['Range of services', ['Secretarial compliance and allied services', 'Incorporation of companies under the Companies Act', 'Formation of partnerships under the Indian Partnership Act', 'Creation of trusts and societies under the Indian Trusts Act and Societies Registration Act', 'Incorporation of LLPs under the LLP Act', 'Feasibility studies and project reports', 'Assistance with bank and financial-institution borrowings', 'Assistance with capital investment and restructuring decisions', 'TDS compliance', 'FEMA and NRI advisory services']], ['GST implementation and compliance', ['Registration under GST', 'Filing monthly, quarterly and annual GST returns', 'Tax planning under GST']]] },
  { slug: 'management-consultancy', name: 'Management Consultancy', short: 'Internal audit, costing, systems and MIS.', img: 'payroll-img.jpg',
    intro: 'Internal audit, management services, systems design and evaluation, and cost and profit improvement plans.',
    groups: [['Range of services', ['Internal and management audit', 'Concurrent audit', 'Performance appraisal', 'Assistance in decision making', 'Activity-based costing', 'Budgetary control systems', 'Systems study, design and evaluation', 'Design and development of accounting systems', 'Costing and management information systems', 'Comprehensive services on the profitability of operations']]] },
  { slug: 'setup-administrative', name: 'Setup & Administrative', short: 'Market entry, registrations and back-office operations.', img: 'Income-Tax-img1.jpg',
    intro: 'We help enterprises enter the Indian market, set up a new entity, run their back office and train executives on Indian law.',
    groups: [['Set-up', ['Liaison, branch and project offices in India under RBI foreign-exchange regulations', 'Preparing and evaluating project reports', 'Company incorporation and related government approvals', 'Registrations such as GST and Import Export Code', 'Income-tax registrations, PAN and other prerequisites to commence business', 'Staff recruitment and training']], ['Administrative', ['Accounts, auditing and related administrative functions', 'Designing and adopting management information systems', 'Budgetary control systems', 'Payroll', 'Tax compliance, advisory, corporate, secretarial and financial services']]] },
  { slug: 'gst-implementation-compliance', name: 'Impact, Implementation & Compliance under GST', short: 'Registration, returns and planning under GST.', img: 'audit-img.jpg',
    intro: 'Getting registered under GST, staying compliant and planning tax under it.',
    groups: [['Range of services', ['Registration under GST', 'Filing monthly, quarterly and annual returns under GST', 'Tax planning under GST']]] },
  { slug: 'industrial-verticals', name: 'Industrial Verticals', short: 'The industries we serve.', img: 'hm-abt-back.jpg',
    intro: 'Business verticals: the industries we serve.',
    groups: [['Industries we serve', ['Banking and financial institutions', 'Garment designers and exporters', 'Real-estate developers and construction', 'Mining', 'Health sector', 'Wholesale and retail trade', 'Trusts and societies', 'Public sector undertakings', 'Educational institutions', 'Manufacturing']]] },
];

export const team = [
  ['CA P J Jacob', 'FCA, DISA (ICAI)', 'Founder partner'],
  ['CA George Thomas', 'FCA', 'Founder partner'],
  ['CA P J Regi', 'FCA, DISA (ICAI)', ''],
  ['CA Jerald Thomas', 'FCA, DISA (ICAI)', ''],
  ['CA Sheena Thomas', 'FCA', ''],
  ['CA Bijitha V V', 'FCA', ''],
  ['CA Liya Rose John', 'ACA', ''],
  ['CA Aswin Raj', 'ACA', ''],
  ['CA Maria Jacob', 'ACA', ''],
  ['CA Tijo Joseph', 'ACA', ''],
  ['CS Naseej', 'FCS', 'Company Secretary'],
  ['C. Madhusoodanan', 'Retired Income Tax Officer', ''],
];

// Students who completed CA from the firm, in the order the old site lists them (1..76).
const sOdd = ['CA George PJ','CA Jacob K Abraham','CA Biju Mathew','CA Biji Joseph','CA Manoharan P T','CA Shiju Jacob','CA Aneesan C','CA Sheena Thomas','CA Thomas Mathew','CA Jipson Alex','CA Nived C P','CA Rashid E L','CA Ajay Joseph','CA Jobymon Thannikkel','CA Athul J','CA Vyshakh A T','CA Haritha M','CA Ajith Joseph','CA Savitha Varghese','CA Anusree K','CA Nived N','CA Sreelakshmi C','CA Jijesh M','CA Maria Jacob','CA Athira Sunny','CA Anju Jayakumar','CA Anjali Varghese','CA Athul Sanjay','CA Niranjan Pai','CA Aleena Varghese','CA Anupama Joseph','CA Ashna Anilkumar','Sandra PT','Thresiamma Mathew','Sana Muneer','Anagha Sajeevan','Arif K','Anagha Damodaran'];
const sEven = ['CA Balachandran C P','CA Wingo Sabastian','CA P J Regi','CA Paisen N D','CA Sebastian P D','CA Mathew Vinod','CA Prince K Abraham','CA Jerald Thomas','CA Anoop M','CA Anju John','CA Muhammed Aslam N V','CA Abdul Nisar','CA Anand George','CA Bijitha V V','CA Jasmil P K','CA Sebin Mathew','CA Theertha C P','CA Aswani Ramachandran','CA Jintu Joy','CA Jisto Johnson','CA Sandra K J','CA Vimal Vinod','CA Tibin Antony','CA Aashina P P','CA Aswin Raj P','CA Aparna Selase','CA Anusree Mathew','CA Sherin Joseph','CA Afra Aksar','CA Anju Sasi','CA Anusree P','CA Reuban Samuel Sam','CA Sudheesh K','CA Usinul Mubarak','CA Mariya Mathew','CA Vineetha N','CA Anitta Jacob','CA Fathima Sahala'];
export const students = [];
for (let i = 0; i < 38; i++) { students.push(sOdd[i]); students.push(sEven[i]); }

// Compliance calendar (from the old site's Important Dates ticker). ISO dates.
export const dueDates = [
  ['2026-12-15', 'ESI', 'Payment of ESI for November.'],
  ['2026-12-15', 'PF', 'E-payment of PF for November.'],
  ['2026-12-15', 'Income tax', 'Third instalment of advance tax (75% cumulative) for Tax Year 2026-27, for all assessees other than presumptive-taxation cases (old sec. 44AD/44ADA), who pay the whole by 15 March.'],
  ['2026-12-15', 'TDS', 'Issue of TDS certificates for TDS deducted u/s 393(1) [Table Sl. No. 2(i), 3(i), 6(ii) & 8(vi)] in October: purchase of property, rent above ₹50,000 pm by certain individuals/HUF where the lease has ended, certain other payments by individuals/HUF, and virtual digital assets.'],
  ['2026-12-15', 'TDS', 'Details of TDS/TCS deposited for November by book entry by a government office.'],
  ['2026-12-20', 'GST', 'Monthly return by persons outside India providing online information and database access or retrieval services for November, also by registered persons providing online money gaming from outside India. (20 Dec is a Sunday.)'],
  ['2026-12-20', 'GST', 'Add or amend particulars (other than GSTIN) in GSTR-1 for November; can be filed after GSTR-1 but before the corresponding GSTR-3B. (20 Dec is a Sunday.)'],
  ['2026-12-20', 'GST', 'GSTR-3B summary return and payment for November by monthly filers (other than QRMP), including RCM on used cooking oil, plastic, tyre and e-waste scrap bought from unregistered suppliers (Not. 04/2026-CT (Rate)).'],
  ['2026-12-25', 'GST', 'Deposit of GST under the QRMP scheme for November.'],
  ['2026-12-28', 'GST', 'Return for November by UIN holders such as embassies, to claim GST refunds on goods and services purchased.'],
  ['2026-12-28', 'Labour', 'VISHWAS 2026: reduced-rate settlement window for pending 14B damages disputes under sec. 128 of the Code on Social Security, open for six months from 29.06.2026.'],
  ['2026-12-30', 'TDS', 'Deposit of TDS u/s 393(1) [Table Sl. No. 2(i), 3(i), 6(ii) & 8(vi)] for November: rent above ₹50,000 pm by an individual/HUF (not liable to tax audit) where the lease has ended, purchase of property, certain payments by individuals/HUF to contractors/professionals, and transfer of VDA.'],
  ['2026-12-31', 'ROC', 'Filing of financial statements for FY 2025-26 with the ROC without additional fees (MCA General Circular 05/2026 dated 24-10-2026). After this date, additional fees count from the original due date. Not an AGM extension.'],
  ['2026-12-31', 'ROC', 'CSR report for FY 2025-26 by every company covered u/s 135, filed with AOC-4 on MCA21 V3 within the relaxed AOC-4 date.'],
  ['2026-12-31', 'ROC', 'Quarter 3 board meeting of all companies.'],
  ['2026-12-31', 'RBI', 'Statutory auditor certificate for NBFCs with assets above ₹100 crore.'],
  ['2026-12-31', 'FEMA', 'Annual Performance Report for each foreign entity by every Indian entity with overseas direct investment, based on the last audited financial statements.'],
  ['2026-12-31', 'FCRA', 'Annual return for FY 2025-26 by FCRA-registered persons and associations, with income-expenditure, receipts-payments and balance sheet.'],
  ['2026-12-31', 'GST', 'GST annual return for FY 2025-26: mandatory above ₹2 crore aggregate turnover, optional up to ₹2 crore.'],
  ['2026-12-31', 'GST', 'GST reconciliation statement (self-certified) for FY 2025-26: mandatory above ₹5 crore aggregate turnover.'],
  ['2026-12-31', 'ICAI', 'Complete CPE hours for calendar year 2026; update unstructured CPE hours at cpeapp.icai.org.'],
  ['2026-12-31', 'Income tax', 'Belated income-tax return u/s 139(4) of the IT Act 1961 for AY 2026-27 (FY 2025-26), if the assessment is not complete. Late fee u/s 234F applies.'],
  ['2026-12-31', 'Income tax', 'Revised return u/s 139(5) for AY 2026-27 without fee. Revised returns can be filed until 31-03-2027 (Finance Act 2026) with a fee of ₹1,000 (income up to ₹5 lakh) or ₹5,000 (above).'],
  ['2026-12-31', 'Income tax', 'Last date to declare undisclosed foreign assets or income under the Foreign Assets of Small Taxpayers Disclosure Scheme, 2026 (Chapter IV, Finance Act 2026; CBDT Not. 114/2026).'],
  ['2026-12-31', 'ROC', 'Cost audit report (XBRL) for FY 2025-26 without additional fees (MCA General Circular 06/2026 dated 27-10-2026).'],
];

// One-line summaries per date for the home-page slip.
export const dueSummary = [
  ['2026-12-15', 'Advance tax, 3rd instalment (75%) · ESI & PF for November · TDS certificates'],
  ['2026-12-20', 'GSTR-3B for November, monthly filers · GSTR-1 amendments'],
  ['2026-12-25', 'GST deposit under QRMP for November'],
  ['2026-12-28', 'UIN refund returns · VISHWAS 2026 settlement window'],
  ['2026-12-30', 'TDS deposit on rent, property and VDA for November'],
  ['2026-12-31', 'GST annual return · ROC financial statements · Belated and revised ITR'],
];

export const calculators = [
  { slug: 'income-tax', name: 'Income Tax Calculator', group: 'Tax', blurb: 'New vs old regime, Tax Year 2026-27.' },
  { slug: 'tds', name: 'TDS Calculator', group: 'Tax', blurb: 'TDS on common payments, with and without PAN.' },
  { slug: 'hra', name: 'HRA Exemption', group: 'Tax', blurb: 'Exempt and taxable house rent allowance.' },
  { slug: 'gst', name: 'GST Calculator', group: 'GST', blurb: 'Add or remove GST; CGST, SGST and IGST split.' },
  { slug: 'gst-mrp', name: 'GST MRP Calculator', group: 'GST', blurb: 'Back out taxable value and GST from an MRP.' },
  { slug: 'gst-rate', name: 'GST Rate Calculator', group: 'GST', blurb: 'Find the GST rate from two known values.' },
  { slug: 'net-profit', name: 'Net Profit', group: 'Business', blurb: 'From revenue and expenses to net profit and margin.' },
  { slug: 'net-worth', name: 'Net Worth', group: 'Business', blurb: 'Paid-up capital plus reserves, less losses and adjustments.' },
  { slug: 'effective-capital', name: 'Effective Capital', group: 'Business', blurb: 'Effective capital for managerial remuneration (Schedule V).' },
  { slug: 'nsc', name: 'NSC Interest', group: 'Savings', blurb: 'Year-by-year accrued interest on NSC.' },
  { slug: 'emi', name: 'EMI Calculator', group: 'Loans', blurb: 'Monthly instalment, interest and schedule.' },
  { slug: 'auto-loan', name: 'Auto Loan', group: 'Loans', blurb: 'Vehicle loan after down payment.' },
  { slug: 'home-loan', name: 'Home Loan', group: 'Loans', blurb: 'Home loan EMI with amortisation by year.' },
  { slug: 'instalments', name: 'Number of Instalments', group: 'Loans', blurb: 'How many EMIs to repay a loan.' },
  { slug: 'rera-developer', name: 'RERA Developer', group: 'RERA', blurb: 'The 70% designated-account deposit and withdrawal limit.' },
  { slug: 'rera-delay-interest', name: 'Home Buyer Delay Interest', group: 'RERA', blurb: 'Interest owed for delayed possession.' },
  { slug: 'rera-refund', name: 'Home Buyer Refund', group: 'RERA', blurb: 'Refund with interest on withdrawal.' },
];

const L = (name, path) => ({ name, url: path.startsWith('http') ? path : OLD + path });

export const library = {
  bulletins: { title: 'Bulletins', blurb: 'Notifications, circulars and updates across tax and corporate law.', groups: [
    ['General', [L('RBI SEBI','/resources/Bulletins/RBISEBI/RBISEBI.aspx'),L('Notification','/notificationsearch/Bulletins/Notification/BullNotification/Notification.aspx'),L('Circular','/notificationsearch/Bulletins/Circular/BullNotification/Circular.aspx'),L('Income Tax','/resources/Bulletins/Income_Tax/Income_Tax.aspx'),L('Service Tax','/resources/Bulletins/Service_Tax/Service_Tax.aspx'),L('Central Sales Tax','/resources/Bulletins/Central_Sales_Tax/Central_Sales_Tax.aspx'),L('Excise Matters','/resources/Bulletins/Excise_Matters/Excise_Matters.aspx'),L('Customs','/resources/Bulletins/Customs/Customs.aspx'),L('Company Law','/resources/Bulletins/Corporate_Matters/Corporate_Matters.aspx'),L('Labour Laws','/resources/Bulletins/Labour_Laws/Labour_Laws.aspx'),L('FEMA','/resources/Bulletins/F_E_M_A/F_E_M_A.aspx'),L('The LLP Act 2008','/resources/Bulletins/News_on_LLP/News_on_LLP.aspx'),L('Accounting Standards (Ind AS)','/resources/Bulletins/Accounting_Standards_INDAS/.aspx'),L('Others','/resources/Bulletins/Other/Other.aspx')]],
    ['GST', [L('GST','/resources/Bulletins/GST/GST.aspx'),L('IGST','/resources/Bulletins/IGST/.aspx'),L('UTGST','/resources/Bulletins/UTGST/.aspx'),L('Compensation Cess','/resources/Bulletins/Compensation_Cess/.aspx'),L('IBC Regulation','/resources/Bulletins/IBC_Regulation/.aspx')]],
    ['VAT', [L('Delhi VAT','/resources/Bulletins/Delhi_VAT/Delhi_VAT.aspx'),L('Maharashtra VAT','/resources/Bulletins/Mumbai_VAT/.aspx'),L('Gujarat VAT','/resources/Bulletins/Gujarat_VAT/.aspx'),L('Telangana VAT','/resources/Bulletins/Telangana_VAT/.aspx'),L('Tamil Nadu VAT','/resources/Bulletins/TamilNadu_VAT/.aspx')]],
  ]},
  utilities: { title: 'Utilities', blurb: 'Rate tables, indices and reference codes.', groups: [
    ['Rates & tables', [L('Rates of TDS','/resources/Utilities/Rates_of_TDS/Rates_of_TDS.aspx'),L('TDS rates for non-residents (sec. 195)','/resources/Utilities/TDS_Rates_for_NRI_us_195/.aspx'),L('Rates of Income Tax','/resources/Utilities/Rates_of_Income_Tax/Rates_of_Income_Tax.aspx'),L('Depreciation rates: Companies Act','/resources/Utilities/RATES_OF_DEPRECIATION/RATES_OF_DEPRECIATION.aspx'),L('Depreciation rates: Income Tax Act','/resources/Utilities/RATES_OF_DEPRECIATION_2/RATES_OF_DEPRECIATION_2.aspx'),L('Cost Inflation Index','/resources/Utilities/COST_INFLATION_INDEX/COST_INFLATION_INDEX.aspx'),L('Rates of NSC interest','/resources/Utilities/CALCULATION_OF_INTEREST_ON_NSC/CALCULATION_OF_INTEREST_ON_NSC.aspx'),L('Gold and silver rates','/resources/Utilities/Gold_Silver_Rates/Gold_Silver_Rates.aspx'),L('Rates of stamp duty','/resources/Utilities/Rates_of_stamp_duty/Rates_of_stamp_duty.aspx'),L('HSN rate list','/resources/Utilities/HSN_RATE_LIST/HSN_RATE_LIST.aspx'),L('Deduction u/s 80TTA vs 80TTB','/resources/Utilities/Comparison_of_Deduction_Under_Section_80TTA_and_80TTB/Comparison_of_Deduction_Under_Section_80TTA_and_80TTB.aspx')]],
    ['Fees', [L('ROC filing fees (Cos Act, 2013)','/resources/Utilities/Filingfees/Filingfees.aspx'),L('ROC fee structure (Cos Act, 2013)','/resources/Utilities/Penalty_for_Late_Filing_in_ROC/Penalty_for_Late_Filing_in_ROC.aspx'),L('LLP fees','/resources/Utilities/Limited_Liability_Partnership_Fees/Limited_Liability_Partnership_Fees.aspx')]],
    ['Codes', [L('IFSC codes','/resources/Utilities/IFSC_Codes/IFSC_Codes.aspx'),L('MICR codes','/resources/Utilities/MICR_Codes/MICR_Codes.aspx'),L('National Industries Classification','/resources/Utilities/NIC/NIC.aspx')]],
  ]},
  links: { title: 'Links', blurb: 'Government portals and useful sites.', groups: [
    ['Links', [L('Quick links','/resources/Links/Quick_Link/Quick_Link.aspx'),L('Important links','/resources/Links/important_links/important_links.aspx'),L('GST/VAT links','/resources/Links/Vat_Links/Vat_Links.aspx'),L('Ease of doing business','/resources/Links/EASE_OF_DOING_BUSINESS/EASE_OF_DOING_BUSINESS.aspx')]],
  ]},
  acts: { title: 'Acts', blurb: 'Bare acts: direct and indirect tax, corporate, GST, VAT and other statutes.', groups: [
    ['Direct tax', [L('Income Tax Act','/laws/-26/Income_Tax_Act.aspx'),L('Income Tax Act, 2025','/laws/-260/Income_tax_2025.aspx'),L('Wealth Tax Act','/laws/-75/Wealth_Tax_Act.aspx'),L('Income Declaration Scheme 2016','/laws/-157/Income_Declaration_Scheme_2016.aspx')]],
    ['Indirect tax', [L('Service Tax (Finance Act, 1994)','/laws/-30/Service_Tax_Act.aspx'),L('Central Sales Tax Act, 1956','/laws/-36/Central_Sales_Tax_Act,_1956.aspx'),L('The Central Excise Act, 1944','/laws/-40/The_Central_Excise_Act,_1944.aspx'),L('Customs Act, 1962','/laws/-53/Customs_Act,_1962.aspx'),L('Entry Tax Act','/laws/-102/Entry_Tax_Act.aspx')]],
    ['GST laws', [L('IGST Act, 2017','/laws/-162/IGST_Act_2017.aspx'),L('CGST Act, 2017','/laws/-164/Central_Goods_and_Services_Tax_Act_2017.aspx'),L('UTGST Act, 2017','/laws/-186/Union_Territory_Goods_and_Services_Tax_Act_2017.aspx'),L('GST (Compensation to States) Act','/laws/-187/GST_Compensation_to_States_Act_2017.aspx')]],
    ['Corporate laws', [L('Companies Act, 2013','/laws/-103/Companies_Act_2013.aspx'),L('Companies Act, 1956','/laws/-42/Companies_Act,_1956.aspx'),L('LLP Act, 2008','/laws/-48/The_Limited_Liability_Partnership_ACT,_2008.aspx'),L('SEBI Act, 1992','/laws/-59/The_Securities_and_Exchange_Board_of_India_Act,_1992.aspx')]],
    ['VAT laws', [L('Delhi VAT Act, 2004','/laws/-32/Delhi_Value_Added_Tax_Act,_2004.aspx'),L('MVAT Act, 2002','/laws/-39/Maharashtra_Value_Added_Tax_Act_(2002).aspx'),L('West Bengal VAT Act, 2003','/laws/-49/West_Bengal_Value_Added_Tax_Act,_2003.aspx'),L('Tamil Nadu VAT Act, 2006','/laws/-152/Tamilnadu_VAT_ACT_2006.aspx'),L('Karnataka VAT Act, 2003','/laws/-89/Karnataka_Value_Added_Tax_Act,_2003.aspx'),L('Gujarat VAT Act, 2003','/laws/-150/Gujarat_Value_Added_Tax_Act_2003.aspx'),L('UP VAT Act, 2008','/laws/-46/The_Uttar_Pradesh_Value_Added_Tax_Act_2008.aspx'),L('Rajasthan VAT Act, 2003','/laws/-94/Rajasthan_Value_Added_Tax_Act,_2003.aspx'),L('Punjab VAT Act','/laws/-65/Punjab_Value_Added_Tax_Act.aspx'),L('Haryana VAT Act','/laws/-68/Haryana_Value_Added_Tax_Act.aspx'),L('Telangana VAT Act, 2005','/laws/-148/Telangana_VAT_Act_2005.aspx'),L('Andhra Pradesh VAT Act, 2005','/laws/-81/Andhra_Pradesh_Value_Added_Tax_Act,_2005.aspx'),L('Bihar VAT Act, 2005','/laws/-91/Bihar_Value_Added_Tax_Act,_2005.aspx')]],
    ['Other statutes', [L('ESI Act, 1948','/laws/-57/The_Employees_State_Insurance_Act,_1948.aspx'),L('PF Act, 1952','/laws/-58/The_Employees_Provident_Funds_and_Miscellaneous_Provisions_Act,_1952.aspx'),L('Profession Tax Act','/laws/-98/Profession_Tax_Act.aspx'),L('Indian Partnership Act, 1932','/laws/-114/The_Indian_Partnership_Act_1932.aspx'),L('Societies Registration Act, 1860','/laws/-116/Societies_Registration_Act_1860.aspx'),L('Competition Act, 2002','/laws/-118/Competition_Act_2002.aspx'),L('Reserve Bank of India Act, 1934','/laws/-119/Reserve_Bank_of_India_Act_1934.aspx'),L('MRTP Act, 1969','/laws/-120/Monopolies_and_Restrictive_Trade_Practices_Act_1969.aspx'),L('Equalisation Levy Act, 2016','/laws/-154/Equalisation_Levy_Act_2016.aspx'),L('Right to Information Act, 2005','/laws/-33/Right_To_Information_Act,_2005.aspx'),L('FEMA, 1999','/laws/-101/Foreign_Exchange_Management_Act_1999.aspx'),L('Maharashtra RERA','/laws/-210/Maharashtra_Real_Estate_Regulatory_Authority_and_Rules.aspx'),L('RERA, 2016','/laws/-214/THE_REAL_ESTATE_REGULATION_AND_DEVELOPMENT_ACT_2016.aspx'),L('Insolvency & Bankruptcy Code, 2016','/laws/-220/The_Insolvency_and_Bankruptcy_Code_2016.aspx'),L('Benami Property Act, 1988','/laws/-244/Prohibition_Of_Benami_Property_Transaction_Act_1988.aspx')]],
  ]},
  rules: { title: 'Rules', blurb: 'Rules framed under tax, corporate, GST, VAT and other statutes.', groups: [
    ['Direct tax rules', [L('Income Tax Rules','/laws/-29/Income_Tax_Rules.aspx'),L('Wealth Tax Rules, 1957','/laws/-76/Wealth_Tax_Rules_1957.aspx'),L('Income Declaration Scheme Rules, 2016','/laws/-155/Income_Declaration_Scheme_Rules_2016.aspx')]],
    ['Indirect tax rules', [L('GST Valuation Rules, 2016','/laws/-163/GST_Valuation_Rules_2016.aspx'),L('Service Tax Rules','/laws/-31/Service_Tax_Rules.aspx'),L('CST (Delhi) Rules, 2005','/laws/-37/Central_Sales_Tax_(Delhi)_Rules,_2005.aspx'),L('CST (Maharashtra) Rules','/laws/-41/Central_Sales_Tax_(Maharashtra)_Rules.aspx'),L('Customs Valuation Rules','/laws/-55/Customs_Valuation_Rules.aspx'),L('Cenvat Credit Rules, 2017','/laws/-133/Cenvat_Credit_Rules_2017.aspx'),L('Entry Tax Rules','/laws/-96/Entry_Tax_Rules.aspx')]],
    ['GST rules', [L('CGST Rules, 2017','/laws/-193/Central_Goods_and_Services_Tax_rule_2017.aspx'),L('IGST Rules, 2017','/laws/-246/IGST_Rules_2017.aspx')]],
    ['Corporate law rules', [L('Companies Rules, 2014','/laws/-104/Companies_Rules_2014.aspx'),L('LLP Rules, 2009','/laws/-84/Limited_Liability_Partnership_Rules,_2009.aspx'),L('LLP Winding-up Rules, 2012','/laws/-111/LLP_Winding_up_Rules_2012.aspx'),L('Companies Unpaid Dividend Rules, 1978','/laws/-115/The_Companies_Unpaid_Dividend_Rules_1978.aspx')]],
    ['VAT rules', [L('Delhi VAT Rules, 2005','/laws/-35/Delhi_Value_Added_Tax_Rules,_2005.aspx'),L('Maharashtra VAT Rules, 2005','/laws/-38/Maharashtra_Value_Added_Tax_Rules,_2005.aspx'),L('West Bengal VAT Rules, 2005','/laws/-50/The_West_Bengal_Value_Added_Tax_Rules,_2005.aspx'),L('Tamil Nadu VAT Rules, 2007','/laws/-153/Tamilnadu_VAT_Rules_2007.aspx'),L('Karnataka VAT Rules, 2005','/laws/-88/Karnataka_Value_Added_Tax_Rules,_2005.aspx'),L('Gujarat VAT Rules, 2006','/laws/-151/Gujarat_Value_Added_Tax_Rules_2006.aspx'),L('Uttar Pradesh VAT Rules, 2008','/laws/-56/The_Uttar_Pradesh_Value_Added_Tax_Rules,_2008.aspx'),L('Rajasthan VAT Rules, 2006','/laws/-95/Rajasthan_Value_Added_Tax_Rules,_2006.aspx'),L('Punjab VAT Rules','/laws/-66/Punjab_Value_Added_Tax_Rules.aspx'),L('Haryana VAT Rules, 2003','/laws/-83/Haryana_Value_Added_Tax_Rules,_2003.aspx'),L('Telangana VAT Rules, 2005','/laws/-149/Telangna_VAT_Rules_2005.aspx'),L('Andhra Pradesh VAT Rules, 2005','/laws/-82/Andhra_Pradesh_Value_Added_Tax_Rules,_2005.aspx'),L('Bihar VAT Rules, 2005','/laws/-90/Bihar_Value_Added_Tax_Rules,_2005.aspx')]],
    ['Other statutes', [L('Profession Tax Rules','/laws/-100/Profession_Tax_Rules.aspx'),L('NBFC Deposits Directions, 1998','/laws/-126/NBFC_Acceptance_of_Public_Deposits_Reserve_Bank_Directions_1998.aspx'),L('NBFC & Misc NBC (Advt) Rules, 1977','/laws/-127/NBFC_and_Miscellaneous_Non-Banking_Companies_Advertisement_Rules_1977.aspx'),L('NBFC Auditor’s Report Directions, 2008','/laws/-128/Non-Banking_Financial_Companies_Auditors_Report_Reserve_Bank_Directions_2008.aspx'),L('Delhi Labour Welfare Fund Rules, 1997','/laws/-129/Delhi_Labour_Welfare_Fund_Rules_1997.aspx'),L('Cost Records and Audit Rules, 2014','/laws/-130/Cost_records_and_audit_Rules_2014.aspx'),L('Baggage Rules, 2016','/laws/-54/Baggage_Amendment_Rules_2016.aspx'),L('Equalisation Levy Rules, 2016','/laws/-156/Equalisation_Levy_Rules_2016.aspx'),L('NCLT and NCLAT Rules','/laws/-216/NCLT_And_NCLAT_Rules.aspx'),L('Insolvency & Bankruptcy Rules','/laws/-243/The_Insolvency_and_Bankruptcy_of_India_Rules.aspx'),L('Benami Property Rules, 2016','/laws/-245/Prohibition_Of_Benami_Property_Rules_Transaction_Rules_2016.aspx')]],
  ]},
  forms: { title: 'Forms', blurb: 'Statutory forms for income tax, ROC, LLP, FEMA, NBFC and GST.', groups: [
    ['Forms', [L('Income Tax forms','/resources/Forms/Income_Tax_Forms/Income_Tax_Forms.aspx'),L('ROC forms (Cos Act, 2013)','/resources/Forms/ROC_Forms_As_per_Companies_Act_2013/ROC_Forms_As_per_Companies_Act_2013.aspx'),L('ROC forms (Cos Act, 1956)','/resources/Forms/ROC_Forms_1956/ROC_Forms_1956.aspx'),L('Income Declaration forms','/resources/Forms/income_declaration_form/income_declaration_form.aspx'),L('Wealth Tax forms','/resources/Forms/Wealth_Tax_Forms/Wealth_Tax_Forms.aspx'),L('Service Tax forms','/resources/Forms/Service_Tax_Forms/Service_Tax_Forms.aspx'),L('Companies Unpaid Dividend forms','/resources/Forms/Companies_Unpaid_Dividend_Forms/Companies_Unpaid_Dividend_Forms.aspx'),L('NBFC forms','/resources/Forms/NBFC_Forms/NBFC_Forms.aspx'),L('LLP winding-up forms','/resources/Forms/LLP_winding_up_forms/LLP_winding_up_forms.aspx'),L('FEMA forms','/resources/Forms/FEMA/FEMA.aspx'),L('LLP forms','/resources/Forms/LLP_Forms/LLP_Forms.aspx')]],
    ['CGST forms', [L('Accounts and records','/resources/Forms/CGST_Forms/Accounts_and_Records/Accounts_and_Records.aspx'),L('GST forms','/resources/Forms/CGST_Forms/GST_Forms/GST_Forms.aspx'),L('Advance ruling','/resources/Forms/CGST_Forms/Advance_Rulling/Advance_Rulling.aspx'),L('Appeals and revision','/resources/Forms/CGST_Forms/Appeals_and_Revision/Appeals_and_Revision.aspx'),L('Assessment and audit','/resources/Forms/CGST_Forms/Assessment_and_Audit/Assessment_and_Audit.aspx'),L('Composition','/resources/Forms/CGST_Forms/Composition_Forms/Composition_Forms.aspx'),L('Demands and recovery','/resources/Forms/CGST_Forms/Demands_and_recovery/Demands_and_recovery.aspx'),L('Input tax credit','/resources/Forms/CGST_Forms/Input_Tax_Credit_Forms/Input_Tax_Credit_Forms.aspx'),L('Inspection, search and seizure','/resources/Forms/CGST_Forms/Inspection_Search_and_Seizure/Inspection_Search_and_Seizure.aspx'),L('Offences and penalties','/resources/Forms/CGST_Forms/Offences_and_Penalties/Offences_and_Penalties.aspx'),L('Payment of tax','/resources/Forms/CGST_Forms/Payment_of_Tax/Payment_of_Tax.aspx'),L('Refund','/resources/Forms/CGST_Forms/Refund/Refund.aspx'),L('Registration','/resources/Forms/CGST_Forms/Registration_Forms/Registration_Forms.aspx'),L('Returns','/resources/Forms/CGST_Forms/Returns/Returns.aspx'),L('Transitional provisions','/resources/Forms/CGST_Forms/Transitional_Provisions/Transitional_Provisions.aspx')]],
  ]},
};

export const querySubjects = ['Income Tax','Audit','Service Tax','Company Law','Excise Duty','Customs','Wealth Tax','Sales Tax / Value Added Tax','FEMA','RBI','Labour Law','GST','Others'];
