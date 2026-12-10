import React, { useRef, useState } from 'react';
import type { UiCopy } from '../lib/i18n';
import { buildTamilTemplateData } from '../lib/generateDocument';
import { downloadTamilPdf } from '../lib/generatePdf';
import type { RentalFormData } from '../types/rentalAgreement';

interface TamilAgreementPagesProps {
  formData: RentalFormData;
}

/**
 * Single source of truth for the strict 3-page A4 Tamil Rental Agreement layout.
 * Used both by the 1-click PDF downloader and the on-screen Preview/Print modal.
 *
 * Layout guarantees:
 * - Strictly 3 A4 pages (zero spillover onto Page 4).
 * - Page 1: Unchanged — blank top stamp paper space + Title + Paragraphs 1, 2, 3.
 * - Page 2: ALWAYS starts with "நிபந்தனைகள்" + Clauses 1–9 (balanced, centered margins).
 * - Page 3: Clauses 10–11 + Closing recital + Signatures + "சாட்சிகள்" (1 & 2).
 */
export const TamilAgreementPages: React.FC<TamilAgreementPagesProps> = ({
  formData,
}) => {
  const data = buildTamilTemplateData(formData);

  return (
    <div className="agreement-paper tamil-doc">
      {/* =============================================================
          PAGE 1: Blank top space for Stamp Paper + Title + 3 Paragraphs
          (Kept exact & unchanged as approved)
         ============================================================= */}
      <section className="a4-page a4-page-1">
        <div className="stamp-paper-spacer" />

        <h1 className="doc-title">வாடகை ஒப்பந்தப் பத்திரம்</h1>

        <p className="doc-para">
          இன்று {data.AGREEMENT_DATE_TA} தேதி, {data.OWNER_ADDRESS} என்ற முகவரியில்
          வசித்து வரும் {data.OWNER_SALUTATION_TA} {data.OWNER_NAME}, வயது{' '}
          {data.OWNER_AGE}, இவர் முதல் தரப்பினராகவும் (வீட்டு உரிமையாளர்),
        </p>

        <p className="doc-para">
          {data.RENTER_ADDRESS} என்ற முகவரியில் வசித்து வரும்{' '}
          {data.RENTER_SALUTATION_TA} {data.RENTER_NAME}, வயது {data.RENTER_AGE},{' '}
          {data.PARENT_SALUTATION_TA} {data.PARENT_NAME} அவர்களின்{' '}
          {data.RELATIONSHIP_TA} ஆகிய இவர் இரண்டாம் தரப்பினராகவும்,
        </p>

        <p className="doc-para">
          மேற்கூறிய முதல் மற்றும் இரண்டாம் தரப்பினர் மனமொப்பி, கீழ்க்கண்ட சாட்சிகளின்
          முன்னிலையில் எழுதிக்கொண்ட வாடகை ஒப்பந்தப் பத்திரம் என்னவென்றால்,{' '}
          {data.PROPERTY_ADDRESS} என்ற முகவரியில் உள்ள {data.HOUSE_FLOOR} வீட்டை
          இரண்டாம் தரப்பினர் குடியிருப்பதற்காக வாடகைக்குக் கேட்க, அதற்கு முதல்
          தரப்பினரும் இரண்டாம் தரப்பினருக்கு வாடகைக்கு விடச் சம்மதித்து, கீழ்க்கண்ட
          நிபந்தனைகளின்படி இரு தரப்பினரும் சம்மதித்து எழுதிக்கொண்ட வாடகை ஒப்பந்தப்
          பத்திரம் இதுவாகும்.
        </p>
      </section>

      {/* =============================================================
          PAGE 2: ALWAYS starts with "நிபந்தனைகள்" + Clauses 1 to 9
          (Centered symmetric margins, airy line spacing, zero overflow)
         ============================================================= */}
      <section className="a4-page a4-page-2 a4-page-body">
        <h2 className="doc-heading-left">நிபந்தனைகள்</h2>

        <ol className="doc-clause-list" start={1}>
          <li>
            மேற்படி வீட்டிற்கு முன்பணமாக ரூ. {data.ADVANCE_AMOUNT}/- (ரூபாய்{' '}
            {data.ADVANCE_WORDS} மட்டும்) {data.AGREEMENT_DATE_TA} அன்று
            கொடுக்கப்படுகிறது. அதனை முதல் தரப்பினர் பெற்றுக்கொண்டதற்கான ரசீதாக
            இதுவே அமையும். மேற்படி தொகைக்கு வட்டி எதுவும் கிடையாது. இரண்டாம்
            தரப்பினர் மேற்படி வீட்டைக் காலி செய்து முதல் தரப்பினரிடம் ஒப்படைக்கும்
            சமயத்தில், முதல் தரப்பினரிடமிருந்து முன்பணத் தொகையைத் திரும்பப்
            பெற்றுக்கொள்ள வேண்டும்.
          </li>
          <li>
            இரண்டாம் தரப்பினர் மேற்படி வீட்டிற்கான மாத வாடகையாக ரூ.{' '}
            {data.RENT_AMOUNT}/- (ரூபாய் {data.RENT_WORDS} மட்டும்) தொகையைப்
            பிரதி மாதம் 5-ஆம் தேதிக்குள் முதல் தரப்பினரிடம் செலுத்த வேண்டும்.
            இரண்டாம் தரப்பினர் ஒவ்வொரு மாதமும் தவறாமல் வாடகை செலுத்தி வர வேண்டும்.
          </li>
          <li>
            இரண்டாம் தரப்பினர் மேற்படி வீட்டில் குடியிருப்பதற்காக மட்டுமே பயன்படுத்த
            வேண்டும். வேறு எந்தவிதமான சட்டத்திற்குப் புறம்பான நடவடிக்கைகளிலும்
            ஈடுபடக்கூடாது. மேலும், வீட்டை வேறு எவருக்கும் உள்வாடகைக்கு விடக்கூடாது.
          </li>
          <li>
            இரண்டாம் தரப்பினர் வாடகைக் காலத்தில் வீட்டிற்கு எவ்விதச் சேதமும்
            ஏற்படுத்தாமல் நல்ல முறையில் பராமரித்து வர வேண்டும். ஏதேனும் சேதம்
            ஏற்பட்டால், அதனைச் சரிசெய்வதற்கான செலவை இரண்டாம் தரப்பினரே ஏற்றுக்கொள்ள
            வேண்டும். வீட்டைக் காலி செய்யும்போது, இரண்டாம் தரப்பினர் வீட்டிற்குப்
            புதிதாகப் பெயிண்ட் அடித்துக் கொடுத்துவிட்டுச் செல்ல வேண்டும். அவ்வாறு
            செய்யாவிட்டால், அதற்கான முழுச் செலவையும் இரண்டாம் தரப்பினரே ஏற்றுக்கொள்ள
            வேண்டும்.
          </li>
          <li>
            முதல் தரப்பினருக்கு மேற்படி வீட்டைப் பார்வையிட வேண்டிய அவசியம் ஏற்படும்
            பொழுது, இரண்டாம் தரப்பினர் அதற்கு எவ்வித மறுப்பும் தெரிவிக்கக்கூடாது.
          </li>
          <li>
            இந்த ஒப்பந்தம் பதினொன்று (11) மாதங்களுக்கு மட்டுமே பொருந்தும். ஒப்பந்தக்
            காலம் {data.START_DATE_TA} முதல் {data.END_DATE_TA} வரை அமலில் இருக்கும்.
            அதன் பின்னர், இரு தரப்பினரும் சம்மதித்தால், அக்கால நிலவரப்படி வாடகைத்
            தொகையை நிர்ணயித்துக்கொண்டு புதிய ஒப்பந்தப் பத்திரம் எழுதிக்கொள்ளலாம்.
          </li>
          <li>ஒரு வீட்டிற்கு ஒரு வாகனம் மட்டுமே அனுமதிக்கப்படும்.</li>
          <li>மாதந்தோறும் ரூ.500/- பராமரிப்புக் கட்டணம் செலுத்தப்பட வேண்டும்.</li>
          <li>
            தினமும் மாலை 6:00 மணி முதல் இரவு 9:30 மணி வரை வாசல் விளக்கு எரிய
            வேண்டும்.
          </li>
        </ol>
      </section>

      {/* =============================================================
          PAGE 3: Clauses 10 to 11 + Closing + Signatures + சாட்சிகள்
          (Centered symmetric margins, spacious & cleanly contained)
         ============================================================= */}
      <section className="a4-page a4-page-3 a4-page-body">
        <ol className="doc-clause-list doc-clause-list-p3" start={10}>
          <li>
            இரண்டாம் தரப்பினர் வீட்டைக் காலி செய்ய விரும்பினாலும் அல்லது முதல்
            தரப்பினர் வீட்டைக் காலி செய்யுமாறு இரண்டாம் தரப்பினரிடம்
            கேட்டுக்கொண்டாலும், இரு தரப்பினரும் குறைந்தபட்சம் ஒரு மாதத்திற்கு முன்பாக
            எழுத்துப்பூர்வமாக அறிவிப்பு வழங்க வேண்டும். இரண்டாம் தரப்பினர் வீட்டைக்
            காலி செய்து ஒப்படைக்கும் பொழுது, அன்றைய தினமே, இரண்டாம் தரப்பினர்
            செலுத்திய முன்பணத் தொகையிலிருந்து வாடகைப் பாக்கி அல்லது மின்சாரக் கட்டணப்
            பாக்கி ஏதேனும் இருந்தால், அவற்றைப் பிடித்தம் செய்துகொண்டு மீதமுள்ள
            தொகையை முதல் தரப்பினர் இரண்டாம் தரப்பினரிடம் திருப்பிக் கொடுக்க
            வேண்டும். வீட்டில் எவ்விதச் சேதமும் இல்லாமல் வீட்டை ஒப்படைப்பது இரண்டாம்
            தரப்பினரின் முழுப் பொறுப்பாகும்.
          </li>
          <li>
            வீட்டிற்குள் மது அருந்துதல் மற்றும் சிகரெட் புகைத்தல் ஆகியவை
            அனுமதிக்கப்படாது.
          </li>
        </ol>

        <p className="doc-para-body doc-closing-para">
          இவ்வாறு முதல் மற்றும் இரண்டாம் தரப்பினர் மேற்கண்ட நிபந்தனைகளுக்கு
          மனப்பூர்வமாகச் சம்மதித்து, கீழ்க்கண்ட சாட்சிகளின் முன்னிலையில் இந்த வாடகை
          ஒப்பந்தப் பத்திரத்தை எழுதிக்கொண்டனர்.
        </p>

        <div className="signature-grid">
          <div className="sig-col">
            <div className="sig-party">முதல் தரப்பினர்</div>
            <div className="sig-role">(வீட்டு உரிமையாளர்)</div>
            <div className="sig-line-row">
              <span>கையொப்பம்:</span>
              <span className="fill-line" />
            </div>
          </div>
          <div className="sig-col">
            <div className="sig-party">இரண்டாம் தரப்பினர்</div>
            <div className="sig-role">(வீட்டு வாடகைதாரர்)</div>
            <div className="sig-line-row">
              <span>கையொப்பம்:</span>
              <span className="fill-line" />
            </div>
          </div>
        </div>

        <div className="witness-block">
          <h3 className="witness-heading">சாட்சிகள்</h3>
          <div className="witness-grid-row">
            <div className="witness-field">
              <span>1. பெயர்:</span>
              <span className="fill-line" />
            </div>
            <div className="witness-field">
              <span>கையொப்பம்:</span>
              <span className="fill-line" />
            </div>
          </div>
          <div className="witness-grid-row">
            <div className="witness-field">
              <span>2. பெயர்:</span>
              <span className="fill-line" />
            </div>
            <div className="witness-field">
              <span>கையொப்பம்:</span>
              <span className="fill-line" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

interface PrintableDocumentProps {
  formData: RentalFormData;
  copy: UiCopy;
  onClose: () => void;
}

export const PrintableDocument: React.FC<PrintableDocumentProps> = ({
  formData,
  copy,
  onClose,
}) => {
  const pagesContainerRef = useRef<HTMLDivElement | null>(null);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const handleDownloadPdf = async () => {
    if (isDownloadingPdf || !pagesContainerRef.current) return;
    setPdfError(null);
    setIsDownloadingPdf(true);
    try {
      await downloadTamilPdf(pagesContainerRef.current);
    } catch (err) {
      setPdfError(
        err instanceof Error ? err.message : 'Could not download the PDF.'
      );
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="printable-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={copy.printModalTitle}
    >
      <div className="printable-modal-container">
        <div className="printable-modal-header no-print">
          <div>
            <h3>{copy.printModalTitle}</h3>
            <p className="modal-sub">{copy.printModalSub}</p>
          </div>
          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-nav-next"
              onClick={handleDownloadPdf}
              disabled={isDownloadingPdf}
            >
              ⬇️ {isDownloadingPdf ? copy.generatingPdf : copy.downloadPdfBtn}
            </button>
            <button
              type="button"
              className="btn btn-nav-back"
              onClick={handlePrint}
            >
              🖨️ {copy.printNowBtn}
            </button>
            <button
              type="button"
              className="btn btn-nav-back"
              onClick={onClose}
            >
              ✕ {copy.closeBtn}
            </button>
          </div>
        </div>

        {pdfError && (
          <div className="alert alert-error no-print" role="alert" style={{ margin: '1rem' }}>
            <span className="alert-icon">⚠️</span>
            <p>{pdfError}</p>
          </div>
        )}

        <div className="printable-document-content" ref={pagesContainerRef}>
          <TamilAgreementPages formData={formData} />
        </div>
      </div>
    </div>
  );
};
