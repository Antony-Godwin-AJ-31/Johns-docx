import React, { useRef, useState } from 'react';
import type { UiCopy } from '../lib/i18n';
import {
  buildTamilTemplateData,
  downloadDocument,
  generateTamilDocument,
} from '../lib/generateDocument';
import { downloadTamilPdf } from '../lib/generatePdf';
import type { RentalFormData } from '../types/rentalAgreement';
import { PrintableDocument, TamilAgreementPages } from './PrintableDocument';

interface ReviewAndDownloadProps {
  formData: RentalFormData;
  onJumpToStep: (step: number) => void;
  copy: UiCopy;
}

export const ReviewAndDownload: React.FC<ReviewAndDownloadProps> = ({
  formData,
  onJumpToStep,
  copy,
}) => {
  const offscreenPdfRef = useRef<HTMLDivElement | null>(null);
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [isDownloadingWord, setIsDownloadingWord] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  const data = buildTamilTemplateData(formData);

  const handleDownloadPdf = async () => {
    if (isDownloadingPdf || !offscreenPdfRef.current) return;
    setDownloadError(null);
    setDownloadSuccess(null);
    setIsDownloadingPdf(true);
    try {
      const filename = await downloadTamilPdf(offscreenPdfRef.current);
      setDownloadSuccess(filename);
    } catch (err) {
      setDownloadError(
        err instanceof Error ? err.message : 'Could not create the PDF document.'
      );
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  const handleDownloadWord = async () => {
    if (isDownloadingWord) return;
    setDownloadError(null);
    setDownloadSuccess(null);
    setIsDownloadingWord(true);
    try {
      const result = await generateTamilDocument(formData);
      if (result.success && result.tamilBlob && result.tamilFilename) {
        downloadDocument(result.tamilBlob, result.tamilFilename);
        setDownloadSuccess(result.tamilFilename);
      } else {
        setDownloadError(result.error || 'Could not create the Word document.');
      }
    } catch (err) {
      setDownloadError(
        err instanceof Error ? err.message : 'Could not create the Word document.'
      );
    } finally {
      setIsDownloadingWord(false);
    }
  };

  return (
    <>
      <div className="wizard-card">
        <div className="wizard-card-header">
          <span className="step-icon" aria-hidden="true">✅</span>
          <div>
            <h2 className="section-title">{copy.reviewTitle}</h2>
            <p className="section-help">{copy.reviewHelp}</p>
          </div>
        </div>

        {/* 1-Click Direct Download Buttons */}
        <div className="final-actions-grid">
          <button
            type="button"
            className="btn-big-action btn-big-pdf"
            onClick={handleDownloadPdf}
            disabled={isDownloadingPdf}
          >
            <span className="btn-big-icon" aria-hidden="true">⬇️</span>
            <span className="btn-big-text">
              <span className="btn-big-title">
                {isDownloadingPdf ? copy.generatingPdf : copy.downloadPdfBtn}
              </span>
              <span className="btn-big-sub">{copy.downloadPdfSub}</span>
            </span>
          </button>

          <button
            type="button"
            className="btn-big-action btn-big-word"
            onClick={handleDownloadWord}
            disabled={isDownloadingWord}
          >
            <span className="btn-big-icon" aria-hidden="true">📄</span>
            <span className="btn-big-text">
              <span className="btn-big-title">
                {isDownloadingWord ? copy.generatingWord : copy.downloadWordBtn}
              </span>
              <span className="btn-big-sub">{copy.downloadWordSub}</span>
            </span>
          </button>
        </div>

        {/* Secondary Preview / Print Button */}
        <div className="preview-action-row">
          <button
            type="button"
            className="btn btn-preview-outline"
            onClick={() => setShowPrintModal(true)}
          >
            👁️ {copy.previewAgreementBtn}
          </button>
        </div>

        {downloadSuccess && (
          <div className="alert alert-success" role="status" style={{ marginBottom: '1rem' }}>
            <span className="alert-icon">✅</span>
            <p>
              {copy.downloadedSuccess}: <strong>{downloadSuccess}</strong>
            </p>
          </div>
        )}

        {downloadError && (
          <div className="alert alert-error" role="alert" style={{ marginBottom: '1rem' }}>
            <span className="alert-icon">⚠️</span>
            <p>{downloadError}</p>
          </div>
        )}

        <div className="stamp-tip-box">
          <span aria-hidden="true">ℹ️</span>
          <p>{copy.stampPaperTip}</p>
        </div>

        {/* Clean Large-Print Tamil Summary Cards */}
        <div className="review-grid">
          <div className="review-section">
            <div className="review-section-head">
              <h3>1. {copy.steps[0]}</h3>
              <button
                type="button"
                className="btn-edit-link"
                onClick={() => onJumpToStep(1)}
              >
                {copy.editBtn}
              </button>
            </div>
            <dl className="review-list">
              <div>
                <dt>{copy.agreementDateLabel}</dt>
                <dd>{data.AGREEMENT_DATE_TA} ({formData.agreementDate})</dd>
              </div>
              <div>
                <dt>{copy.startDateLabel}</dt>
                <dd>{data.START_DATE_TA} ({formData.startDate})</dd>
              </div>
              <div>
                <dt>{copy.endDateLabel}</dt>
                <dd>{data.END_DATE_TA} ({formData.endDate})</dd>
              </div>
            </dl>
          </div>

          <div className="review-section">
            <div className="review-section-head">
              <h3>2. {copy.steps[1]}</h3>
              <button
                type="button"
                className="btn-edit-link"
                onClick={() => onJumpToStep(2)}
              >
                {copy.editBtn}
              </button>
            </div>
            <dl className="review-list">
              <div>
                <dt>{copy.ownerNameLabel}</dt>
                <dd>
                  {data.OWNER_SALUTATION_TA} {data.OWNER_NAME} ({data.OWNER_AGE})
                </dd>
              </div>
              <div>
                <dt>{copy.ownerAddressLabel}</dt>
                <dd>{data.OWNER_ADDRESS}</dd>
              </div>
            </dl>
          </div>

          <div className="review-section">
            <div className="review-section-head">
              <h3>3. {copy.steps[2]}</h3>
              <button
                type="button"
                className="btn-edit-link"
                onClick={() => onJumpToStep(3)}
              >
                {copy.editBtn}
              </button>
            </div>
            <dl className="review-list">
              <div>
                <dt>{copy.renterNameLabel}</dt>
                <dd>
                  {data.RENTER_SALUTATION_TA} {data.RENTER_NAME} ({data.RENTER_AGE})
                </dd>
              </div>
              <div>
                <dt>{copy.parentNameLabel}</dt>
                <dd>
                  {data.PARENT_SALUTATION_TA} {data.PARENT_NAME} அவர்களின்{' '}
                  <strong>{data.RELATIONSHIP_TA}</strong>
                </dd>
              </div>
              <div>
                <dt>{copy.renterAddressLabel}</dt>
                <dd>{data.RENTER_ADDRESS}</dd>
              </div>
            </dl>
          </div>

          <div className="review-section">
            <div className="review-section-head">
              <h3>4. {copy.steps[3]}</h3>
              <button
                type="button"
                className="btn-edit-link"
                onClick={() => onJumpToStep(4)}
              >
                {copy.editBtn}
              </button>
            </div>
            <dl className="review-list">
              <div>
                <dt>{copy.propertyAddressLabel}</dt>
                <dd>{data.PROPERTY_ADDRESS}</dd>
              </div>
              <div>
                <dt>{copy.floorLabel}</dt>
                <dd>{data.HOUSE_FLOOR}</dd>
              </div>
              <div>
                <dt>{copy.advanceLabel}</dt>
                <dd>
                  ரூ. {data.ADVANCE_AMOUNT}/- (ரூபாய் {data.ADVANCE_WORDS} மட்டும்)
                </dd>
              </div>
              <div>
                <dt>{copy.rentLabel}</dt>
                <dd>
                  ரூ. {data.RENT_AMOUNT}/- (ரூபாய் {data.RENT_WORDS} மட்டும்)
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Off-screen exact 3-page A4 host for instant 1-click PDF generation */}
      <div
        className="pdf-offscreen-host no-print"
        aria-hidden="true"
        ref={offscreenPdfRef}
      >
        <TamilAgreementPages formData={formData} />
      </div>

      {showPrintModal && (
        <PrintableDocument
          formData={formData}
          copy={copy}
          onClose={() => setShowPrintModal(false)}
        />
      )}
    </>
  );
};
