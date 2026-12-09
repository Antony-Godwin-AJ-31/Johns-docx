import React, { useState } from 'react';
import type { UiCopy } from '../lib/i18n';
import { createInitialFormData } from '../lib/templateMappings';
import { isFormValid, validateForm, validateStep } from '../lib/validation';
import type {
  RentalFormData,
  UiLanguage,
  ValidationErrors,
} from '../types/rentalAgreement';
import { AgreementDates } from './AgreementDates';
import { OwnerDetails } from './OwnerDetails';
import { PropertyDetails } from './PropertyDetails';
import { RenterDetails } from './RenterDetails';
import { ReviewAndDownload } from './ReviewAndDownload';

interface RentalFormProps {
  uiLang: UiLanguage;
  copy: UiCopy;
}

const TOTAL_STEPS = 5;

export const RentalForm: React.FC<RentalFormProps> = ({ uiLang, copy }) => {
  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState<RentalFormData>(() =>
    createInitialFormData()
  );
  const [errors, setErrors] = useState<ValidationErrors>({});

  const handleFieldChange = <K extends keyof RentalFormData>(
    field: K,
    value: RentalFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNext = () => {
    if (step >= TOTAL_STEPS) return;

    const stepErrors = validateStep(step, formData, uiLang);
    if (!isFormValid(stepErrors)) {
      setErrors(stepErrors);
      const firstKey = Object.keys(stepErrors)[0];
      const el = document.getElementById(firstKey);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.focus();
      }
      return;
    }

    setErrors({});
    setStep((prev) => Math.min(TOTAL_STEPS, prev + 1));
    scrollToTop();
  };

  const handleBack = () => {
    setErrors({});
    setStep((prev) => Math.max(1, prev - 1));
    scrollToTop();
  };

  const handleStepClick = (targetStep: number) => {
    if (targetStep === step) return;
    // Allow going back freely; validate intermediate steps if jumping forward
    if (targetStep < step) {
      setErrors({});
      setStep(targetStep);
      scrollToTop();
      return;
    }

    for (let s = step; s < targetStep; s += 1) {
      const sErrors = validateStep(s, formData, uiLang);
      if (!isFormValid(sErrors)) {
        setStep(s);
        setErrors(sErrors);
        return;
      }
    }

    if (targetStep === TOTAL_STEPS) {
      const allErrors = validateForm(formData, uiLang);
      if (!isFormValid(allErrors)) {
        setErrors(allErrors);
        return;
      }
    }

    setErrors({});
    setStep(targetStep);
    scrollToTop();
  };

  const handleReset = () => {
    const hasData =
      Boolean(formData.ownerName.trim()) ||
      Boolean(formData.renterName.trim()) ||
      Boolean(formData.advanceAmount.trim());

    if (hasData && !window.confirm(copy.resetConfirm)) {
      return;
    }

    setFormData(createInitialFormData());
    setErrors({});
    setStep(1);
    scrollToTop();
  };

  return (
    <div className="wizard-shell">
      {/* 5-Step Visual Progress Bar */}
      <nav className="stepper-nav" aria-label="Form steps">
        <div className="stepper-meta">
          <span className="stepper-count">{copy.stepOf(step, TOTAL_STEPS)}</span>
          <button type="button" className="btn-reset-link" onClick={handleReset}>
            ↺ {copy.startOverBtn}
          </button>
        </div>

        <ol className="stepper-list">
          {copy.steps.map((label, idx) => {
            const stepNum = idx + 1;
            const isActive = stepNum === step;
            const isDone = stepNum < step;
            return (
              <li key={label} className="stepper-item">
                <button
                  type="button"
                  className={`stepper-btn ${isActive ? 'is-active' : ''} ${
                    isDone ? 'is-done' : ''
                  }`}
                  onClick={() => handleStepClick(stepNum)}
                  aria-current={isActive ? 'step' : undefined}
                >
                  <span className="stepper-circle">
                    {isDone ? '✓' : stepNum}
                  </span>
                  <span className="stepper-label">{label}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Active Step Content */}
      <div className="wizard-body">
        {step === 1 && (
          <AgreementDates
            formData={formData}
            errors={errors}
            onChange={handleFieldChange}
            uiLang={uiLang}
            copy={copy}
          />
        )}

        {step === 2 && (
          <OwnerDetails
            formData={formData}
            errors={errors}
            onChange={handleFieldChange}
            copy={copy}
          />
        )}

        {step === 3 && (
          <RenterDetails
            formData={formData}
            errors={errors}
            onChange={handleFieldChange}
            copy={copy}
          />
        )}

        {step === 4 && (
          <PropertyDetails
            formData={formData}
            errors={errors}
            onChange={handleFieldChange}
            copy={copy}
          />
        )}

        {step === 5 && (
          <ReviewAndDownload
            formData={formData}
            onJumpToStep={(target) => {
              setErrors({});
              setStep(target);
              scrollToTop();
            }}
            copy={copy}
          />
        )}
      </div>

      {/* Bottom Wizard Navigation Bar (Sticky on mobile) */}
      <div className="wizard-footer-nav">
        {step > 1 ? (
          <button
            type="button"
            className="btn btn-nav-back"
            onClick={handleBack}
          >
            {copy.backBtn}
          </button>
        ) : (
          <div />
        )}

        {step < TOTAL_STEPS && (
          <button
            type="button"
            className="btn btn-nav-next"
            onClick={handleNext}
          >
            {copy.nextBtn}
          </button>
        )}
      </div>
    </div>
  );
};
