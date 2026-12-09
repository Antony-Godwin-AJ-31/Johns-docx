import React from 'react';
import type { UiCopy } from '../lib/i18n';
import { OWNER_SALUTATION_OPTIONS } from '../types/rentalAgreement';
import type {
  OwnerSalutationOption,
  RentalFormData,
  ValidationErrors,
} from '../types/rentalAgreement';
import { TamilTextField } from './TamilTextField';

interface OwnerDetailsProps {
  formData: RentalFormData;
  errors: ValidationErrors;
  onChange: <K extends keyof RentalFormData>(field: K, value: RentalFormData[K]) => void;
  disabled?: boolean;
  copy: UiCopy;
}

export const OwnerDetails: React.FC<OwnerDetailsProps> = ({
  formData,
  errors,
  onChange,
  disabled = false,
  copy,
}) => {
  const handleOwnerAddressChange = (val: string) => {
    onChange('ownerAddress', val);
    if (formData.sameAsOwnerAddress) {
      onChange('propertyAddress', val);
    }
  };

  const handleOwnerAddressTaChange = (taVal: string) => {
    onChange('ownerAddressTa', taVal);
    if (formData.sameAsOwnerAddress) {
      onChange('propertyAddressTa', taVal);
    }
  };

  return (
    <div className="wizard-card">
      <div className="wizard-card-header">
        <span className="step-icon" aria-hidden="true">🏠</span>
        <div>
          <h2 className="section-title">{copy.ownerTitle}</h2>
          <p className="section-help">{copy.ownerHelp}</p>
        </div>
      </div>

      <div className="stack-lg">
        {/* Owner Salutation Tap Buttons */}
        <div className="form-group">
          <span className="form-label">
            {copy.salutationLabel} <span className="required-star">*</span>
          </span>
          <div className="choice-grid choice-grid-2" role="radiogroup" aria-label={copy.salutationLabel}>
            {OWNER_SALUTATION_OPTIONS.map((sal: OwnerSalutationOption) => {
              const selected = formData.ownerSalutation === sal;
              const tamilSal = sal === 'Mr.' ? 'திரு.' : 'திருமதி.';
              return (
                <button
                  key={sal}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  className={`choice-btn ${selected ? 'choice-btn-active' : ''}`}
                  onClick={() => onChange('ownerSalutation', sal)}
                  disabled={disabled}
                >
                  <span className="choice-main">{tamilSal}</span>
                  <span className="choice-sub">{sal}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Owner Name + Age */}
        <div className="form-grid-name-age">
          <TamilTextField
            id="ownerName"
            label={copy.ownerNameLabel}
            placeholder={copy.ownerNamePlaceholder}
            value={formData.ownerName}
            tamilValue={formData.ownerNameTa}
            onChangeValue={(v) => onChange('ownerName', v)}
            onChangeTamilValue={(v) => onChange('ownerNameTa', v)}
            error={errors.ownerName}
            disabled={disabled}
            copy={copy}
          />

          <div className="form-group">
            <label htmlFor="ownerAge" className="form-label">
              {copy.ageLabel} <span className="required-star">*</span>
            </label>
            <input
              id="ownerAge"
              type="number"
              inputMode="numeric"
              min="1"
              max="120"
              className={`form-input ${errors.ownerAge ? 'input-error' : ''}`}
              placeholder={copy.agePlaceholder}
              value={formData.ownerAge}
              onChange={(e) => onChange('ownerAge', e.target.value)}
              disabled={disabled}
            />
            {errors.ownerAge && (
              <p className="error-message" role="alert">
                {errors.ownerAge}
              </p>
            )}
          </div>
        </div>

        {/* Owner Address */}
        <TamilTextField
          id="ownerAddress"
          label={copy.ownerAddressLabel}
          placeholder={copy.ownerAddressPlaceholder}
          value={formData.ownerAddress}
          tamilValue={formData.ownerAddressTa}
          onChangeValue={handleOwnerAddressChange}
          onChangeTamilValue={handleOwnerAddressTaChange}
          error={errors.ownerAddress}
          multiline
          rows={3}
          disabled={disabled}
          copy={copy}
        />
      </div>
    </div>
  );
};
