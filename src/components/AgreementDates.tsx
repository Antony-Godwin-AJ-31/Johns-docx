import React from 'react';
import type { UiCopy } from '../lib/i18n';
import { calculateElevenMonthEndDate } from '../lib/templateMappings';
import type {
  RentalFormData,
  UiLanguage,
  ValidationErrors,
} from '../types/rentalAgreement';
import { IndianDateInput } from './IndianDateInput';

interface AgreementDatesProps {
  formData: RentalFormData;
  errors: ValidationErrors;
  onChange: <K extends keyof RentalFormData>(field: K, value: RentalFormData[K]) => void;
  disabled?: boolean;
  uiLang: UiLanguage;
  copy: UiCopy;
}

export const AgreementDates: React.FC<AgreementDatesProps> = ({
  formData,
  errors,
  onChange,
  disabled = false,
  uiLang,
  copy,
}) => {
  const handleStartDateChange = (nextStart: string) => {
    onChange('startDate', nextStart);
    const computedEnd = calculateElevenMonthEndDate(nextStart);
    if (computedEnd) {
      onChange('endDate', computedEnd);
    }
  };

  return (
    <div className="wizard-card">
      <div className="wizard-card-header">
        <span className="step-icon" aria-hidden="true">📅</span>
        <div>
          <h2 className="section-title">{copy.datesTitle}</h2>
          <p className="section-help">{copy.datesHelp}</p>
        </div>
      </div>

      <div className="stack-lg">
        <IndianDateInput
          id="agreementDate"
          label={copy.agreementDateLabel}
          value={formData.agreementDate}
          onChange={(val) => onChange('agreementDate', val)}
          error={errors.agreementDate}
          disabled={disabled}
          uiLang={uiLang}
          copy={copy}
        />

        <IndianDateInput
          id="startDate"
          label={copy.startDateLabel}
          value={formData.startDate}
          onChange={handleStartDateChange}
          error={errors.startDate}
          disabled={disabled}
          uiLang={uiLang}
          copy={copy}
        />

        <IndianDateInput
          id="endDate"
          label={copy.endDateLabel}
          value={formData.endDate}
          onChange={(val) => onChange('endDate', val)}
          error={errors.endDate}
          hint={copy.endDateHint}
          disabled={disabled}
          uiLang={uiLang}
          copy={copy}
        />
      </div>
    </div>
  );
};
