/**
 * Clean, plain-language UI copy in English and Tamil.
 * Designed for older Indian users — zero technical jargon.
 */

import type { UiLanguage } from '../types/rentalAgreement';

export interface UiCopy {
  appTitle: string;
  appSubtitle: string;
  privacyNote: string;
  textSizeLabel: string;
  steps: [string, string, string, string, string];
  stepOf: (current: number, total: number) => string;
  backBtn: string;
  nextBtn: string;
  startOverBtn: string;
  editBtn: string;
  // Step 1
  datesTitle: string;
  datesHelp: string;
  agreementDateLabel: string;
  startDateLabel: string;
  endDateLabel: string;
  endDateHint: string;
  dayLabel: string;
  monthLabel: string;
  yearLabel: string;
  tamilDatePreview: string;
  // Step 2
  ownerTitle: string;
  ownerHelp: string;
  salutationLabel: string;
  ownerNameLabel: string;
  ownerNamePlaceholder: string;
  ageLabel: string;
  agePlaceholder: string;
  ownerAddressLabel: string;
  ownerAddressPlaceholder: string;
  // Step 3
  renterTitle: string;
  renterHelp: string;
  renterNameLabel: string;
  renterNamePlaceholder: string;
  relationshipLabel: string;
  sonOption: string;
  daughterOption: string;
  parentSalutationLabel: string;
  parentNameLabel: string;
  parentNamePlaceholder: string;
  renterAddressLabel: string;
  renterAddressPlaceholder: string;
  // Step 4
  propertyTitle: string;
  propertyHelp: string;
  propertyAddressLabel: string;
  propertyAddressPlaceholder: string;
  sameAsOwnerLabel: string;
  floorLabel: string;
  customFloorLabel: string;
  customFloorPlaceholder: string;
  advanceLabel: string;
  advancePlaceholder: string;
  rentLabel: string;
  rentPlaceholder: string;
  rupeesWordsPrefix: string;
  rupeesWordsSuffix: string;
  // Transliteration box
  tamilPreviewLabel: string;
  tamilPreviewHint: string;
  convertingText: string;
  // Step 5
  reviewTitle: string;
  reviewHelp: string;
  downloadPdfBtn: string;
  downloadPdfSub: string;
  generatingPdf: string;
  downloadWordBtn: string;
  downloadWordSub: string;
  previewAgreementBtn: string;
  downloadedSuccess: string;
  stampPaperTip: string;
  generatingWord: string;
  printModalTitle: string;
  printModalSub: string;
  printNowBtn: string;
  closeBtn: string;
  resetConfirm: string;
  footerNote: string;
}

const EN_COPY: UiCopy = {
  appTitle: 'Tamil Rental Agreement',
  appSubtitle:
    'Fill in simple details in English or Tamil to get your ready-to-print 3-page Tamil Rental Agreement.',
  privacyNote: 'Safe & Private — Your details stay only on your device',
  textSizeLabel: 'Text Size',
  steps: ['Dates', 'House Owner', 'Tenant', 'House & Rent', 'Print / Save'],
  stepOf: (c, t) => `Step ${c} of ${t}`,
  backBtn: '← Back',
  nextBtn: 'Next →',
  startOverBtn: 'Start Fresh',
  editBtn: 'Change',
  datesTitle: 'Agreement Dates',
  datesHelp:
    'Choose the dates in DD / MM / YYYY format. The 11-month end date is filled automatically.',
  agreementDateLabel: 'Today’s / Agreement Date',
  startDateLabel: 'Rental Start Date',
  endDateLabel: 'Rental End Date (11 Months)',
  endDateHint: 'Automatically set to 11 months from the start date. You may change it if needed.',
  dayLabel: 'Day',
  monthLabel: 'Month',
  yearLabel: 'Year',
  tamilDatePreview: 'In document:',
  ownerTitle: 'House Owner Details',
  ownerHelp: 'Enter the House Owner’s details. You can type in English — it converts to Tamil automatically.',
  salutationLabel: 'Title (திரு. / திருமதி.)',
  ownerNameLabel: 'House Owner Name',
  ownerNamePlaceholder: 'Example: S. Ramanathan',
  ageLabel: 'Age (Years)',
  agePlaceholder: 'Example: 58',
  ownerAddressLabel: 'House Owner Address',
  ownerAddressPlaceholder: 'Example: No. 12, 2nd Cross Street, Anna Nagar, Chennai - 600040',
  renterTitle: 'Tenant (Renter) Details',
  renterHelp: 'Enter the Tenant’s details and their father’s or mother’s name.',
  renterNameLabel: 'Tenant Name',
  renterNamePlaceholder: 'Example: M. Karthik',
  relationshipLabel: 'Son or Daughter of Parent',
  sonOption: 'மகன் (Son)',
  daughterOption: 'மகள் (Daughter)',
  parentSalutationLabel: 'Parent Title',
  parentNameLabel: 'Father / Mother Name',
  parentNamePlaceholder: 'Example: K. Murugan',
  renterAddressLabel: 'Tenant Permanent Address',
  renterAddressPlaceholder: 'Example: No. 45, Gandhi Street, Madurai - 625001',
  propertyTitle: 'Rented House & Rent Amount',
  propertyHelp: 'Select the floor and enter the advance and monthly rent amounts.',
  propertyAddressLabel: 'Address of House Being Rented',
  propertyAddressPlaceholder: 'Enter the address of the rental house',
  sameAsOwnerLabel: 'Same as House Owner’s Address',
  floorLabel: 'Which Floor?',
  customFloorLabel: 'Enter Floor Name',
  customFloorPlaceholder: 'Example: Fourth Floor',
  advanceLabel: 'Advance / Security Deposit (₹)',
  advancePlaceholder: 'Example: 50000',
  rentLabel: 'Monthly Rent (₹)',
  rentPlaceholder: 'Example: 12000',
  rupeesWordsPrefix: 'ரூபாய்',
  rupeesWordsSuffix: 'மட்டும்',
  tamilPreviewLabel: 'Tamil in document (you can edit if needed):',
  tamilPreviewHint: 'Auto-converted to Tamil',
  convertingText: 'Converting to Tamil...',
  reviewTitle: 'Check Details & Save Agreement',
  reviewHelp:
    'Please check all Tamil details below. Everything is formatted cleanly into 3 pages with stamp paper space on Page 1.',
  downloadPdfBtn: 'Download PDF (.pdf)',
  downloadPdfSub: '1-click download — exact 3-page layout with stamp paper top space',
  generatingPdf: 'Creating 3-page PDF...',
  downloadWordBtn: 'Download Word File (.docx)',
  downloadWordSub: 'Editable Microsoft Word Tamil document',
  previewAgreementBtn: 'Preview 3-Page Agreement / Print',
  downloadedSuccess: 'Downloaded successfully',
  stampPaperTip:
    'Printing Tip: Page 1 leaves blank space at the top for Stamp Paper. Page 2 always begins with "நிபந்தனைகள்".',
  generatingWord: 'Preparing Word file...',
  printModalTitle: '3-Page Tamil Rental Agreement Preview',
  printModalSub: 'Download as PDF directly or print on A4 / Stamp Paper.',
  printNowBtn: 'Print',
  closeBtn: 'Close',
  resetConfirm: 'Clear all entered details and start a new agreement?',
  footerNote: 'Tamil Rental Agreement Helper • Private & Free • Stays on your device',
};

const TA_COPY: UiCopy = {
  appTitle: 'தமிழ் வாடகை ஒப்பந்தம்',
  appSubtitle:
    'எளிய விவரங்களை ஆங்கிலம் அல்லது தமிழில் உள்ளிட்டு, 3 பக்க தமிழ் வாடகை ஒப்பந்தத்தை உடனடியாகப் பெறுங்கள்.',
  privacyNote: 'பாதுகாப்பானது — உங்கள் விவரங்கள் எங்கும் சேமிக்கப்படாது',
  textSizeLabel: 'எழுத்து அளவு',
  steps: ['தேதிகள்', 'உரிமையாளர்', 'வாடகைதாரர்', 'வீடு & வாடகை', 'பதிவிறக்கம்'],
  stepOf: (c, t) => `படி ${c} / ${t}`,
  backBtn: '← முந்தையது',
  nextBtn: 'அடுத்தது →',
  startOverBtn: 'புதிதாகத் தொடங்கு',
  editBtn: 'மாற்று',
  datesTitle: 'ஒப்பந்தத் தேதிகள்',
  datesHelp:
    'நாள் / மாதம் / ஆண்டு (DD/MM/YYYY) முறையில் தேதியைத் தேர்ந்தெடுக்கவும். 11 மாத முடிவுத் தேதி தானாகவே கணக்கிடப்படும்.',
  agreementDateLabel: 'இன்றைய / ஒப்பந்தத் தேதி',
  startDateLabel: 'ஒப்பந்தம் தொடங்கும் தேதி',
  endDateLabel: 'ஒப்பந்தம் முடிவடையும் தேதி (11 மாதங்கள்)',
  endDateHint: 'தொடங்கும் தேதியிலிருந்து 11 மாதங்களுக்கு தானாக அமைக்கப்பட்டுள்ளது.',
  dayLabel: 'நாள்',
  monthLabel: 'மாதம்',
  yearLabel: 'ஆண்டு',
  tamilDatePreview: 'பத்திரத்தில்:',
  ownerTitle: 'வீட்டு உரிமையாளர் விவரங்கள்',
  ownerHelp: 'ஆங்கிலத்தில் தட்டச்சு செய்தாலும் தானாகவே தமிழில் மாறிவிடும்.',
  salutationLabel: 'மரியாதைச் சொல்',
  ownerNameLabel: 'வீட்டு உரிமையாளர் பெயர்',
  ownerNamePlaceholder: 'உதாரணம்: S. Ramanathan',
  ageLabel: 'வயது',
  agePlaceholder: 'உதாரணம்: 58',
  ownerAddressLabel: 'வீட்டு உரிமையாளர் முகவரி',
  ownerAddressPlaceholder: 'உதாரணம்: No. 12, 2nd Cross Street, Anna Nagar, Chennai - 600040',
  renterTitle: 'வாடகைதாரர் விவரங்கள்',
  renterHelp: 'வாடகைதாரர் மற்றும் பெற்றோர் விவரங்களை உள்ளிடவும்.',
  renterNameLabel: 'வாடகைதாரர் பெயர்',
  renterNamePlaceholder: 'உதாரணம்: M. Karthik',
  relationshipLabel: 'மகன் / மகள்',
  sonOption: 'மகன்',
  daughterOption: 'மகள்',
  parentSalutationLabel: 'பெற்றோர் மரியாதைச் சொல்',
  parentNameLabel: 'தந்தை / தாய் பெயர்',
  parentNamePlaceholder: 'உதாரணம்: K. Murugan',
  renterAddressLabel: 'வாடகைதாரரின் நிரந்தர முகவரி',
  renterAddressPlaceholder: 'உதாரணம்: No. 45, Gandhi Street, Madurai - 625001',
  propertyTitle: 'வாடகை வீடு & தொகை விவரங்கள்',
  propertyHelp: 'வீட்டின் தளம், முன்பணம் மற்றும் மாத வாடகையை உள்ளிடவும்.',
  propertyAddressLabel: 'வாடகைக்கு விடப்படும் வீட்டின் முகவரி',
  propertyAddressPlaceholder: 'வாடகை வீட்டின் முழு முகவரியை உள்ளிடவும்',
  sameAsOwnerLabel: 'வீட்டு உரிமையாளர் முகவரியே',
  floorLabel: 'வீட்டின் தளம் எது?',
  customFloorLabel: 'தளத்தின் பெயரை உள்ளிடவும்',
  customFloorPlaceholder: 'உதாரணம்: நான்காவது தளம்',
  advanceLabel: 'முன்பணத் தொகை (₹)',
  advancePlaceholder: 'உதாரணம்: 50000',
  rentLabel: 'மாத வாடகைத் தொகை (₹)',
  rentPlaceholder: 'உதாரணம்: 12000',
  rupeesWordsPrefix: 'ரூபாய்',
  rupeesWordsSuffix: 'மட்டும்',
  tamilPreviewLabel: 'பத்திரத்தில் வரும் தமிழ் (தேவைப்பட்டால் திருத்தலாம்):',
  tamilPreviewHint: 'தானாகத் தமிழில் மாற்றப்பட்டது',
  convertingText: 'தமிழில் மாற்றப்படுகிறது...',
  reviewTitle: 'விவரங்களைச் சரிபார்த்து பதிவிறக்கவும்',
  reviewHelp:
    'கீழே உள்ள தமிழ் விவரங்களைச் சரிபார்க்கவும். முத்திரைத் தாள் இடைவெளியுடன் சரியாக 3 பக்கங்களில் அமைக்கப்பட்டுள்ளது.',
  downloadPdfBtn: 'PDF பதிவிறக்கு (.pdf)',
  downloadPdfSub: 'ஒரே கிளிக்கில் 3 பக்க PDF — முத்திரைத் தாள் இடைவெளியுடன்',
  generatingPdf: '3 பக்க PDF தயாராகிறது...',
  downloadWordBtn: 'Word கோப்பைப் பதிவிறக்கு (.docx)',
  downloadWordSub: 'திருத்தக்கூடிய தமிழ் Word ஆவணம்',
  previewAgreementBtn: '3 பக்க ஒப்பந்தத்தைப் பார்வையிடு / அச்சிடு',
  downloadedSuccess: 'வெற்றிகரமாகப் பதிவிறக்கப்பட்டது',
  stampPaperTip:
    'குறிப்பு: முதல் பக்கத்தின் மேல் பகுதி முத்திரைத் தாளுக்காக காலியாக விடப்பட்டுள்ளது. இரண்டாம் பக்கம் எப்போதும் "நிபந்தனைகள்" எனத் தொடங்கும்.',
  generatingWord: 'Word கோப்பு தயாராகிறது...',
  printModalTitle: '3 பக்க தமிழ் வாடகை ஒப்பந்த முன்னோட்டம்',
  printModalSub: 'PDF ஆக நேரடியாகப் பதிவிறக்கவும் அல்லது அச்சிடவும்.',
  printNowBtn: 'அச்சிடு',
  closeBtn: 'மூடு',
  resetConfirm: 'உள்ளிட்ட அனைத்து விவரங்களையும் அழித்து புதிதாகத் தொடங்கவா?',
  footerNote: 'தமிழ் வாடகை ஒப்பந்த உதவி • பாதுகாப்பானது • உங்கள் சாதனத்திலேயே செயல்படும்',
};

export function getUiCopy(lang: UiLanguage): UiCopy {
  return lang === 'ta' ? TA_COPY : EN_COPY;
}
