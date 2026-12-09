import React from 'react';
import type { UiCopy } from '../lib/i18n';
import { getDefaultRelationshipFromSalutation } from '../lib/templateMappings';
import {
  OWNER_SALUTATION_OPTIONS,
  RENTER_SALUTATION_OPTIONS,
} from '../types/rentalAgreement';
import type {
  OwnerSalutationOption,
  RentalFormData,
  RenterSalutationOption,
  ValidationErrors,
} from '../types/rentalAgreement';
import { TamilTextField } from './TamilTextField';

interface RenterDetailsProps {
  formData: RentalFormData;
  errors: ValidationErrors;
  onChange: <K extends keyof RentalFormData>(field: K, value: RentalFormData[K]) => void;
  disabled?: boolean;
  copy: UiCopy;
}

export const RenterDetails: React.FC<RenterDetailsProps> = ({
  formData,
  errors,
  onChange,
  disabled = false,
  copy,
}) => {
  const handleRenterSalutation = (sal: RenterSalutationOption) => {
    onChange('renterSalutation', sal);
    onChange('renterRelationship', getDefaultRelationshipFromSalutation(sal));
  };

  return (
    <div className="wizard-card">
      <div className="wizard-card-header">
        <span className="step-icon" aria-hidden="true">👤</span>
        <div>
          <h2 className="section-title">{copy.renterTitle}</h2>
          <p className="section-help">{copy.renterHelp}</p>
        </div>
      </div>

      <div className="stack-lg">
        {/* Renter Salutation Tap Buttons */}
        <div className="form-group">
          <span className="form-label">
            {copy.salutationLabel} <span className="required-star">*</span>
          </span>
          <div className="choice-grid choice-grid-3" role="radiogroup" aria-label={copy.salutationLabel}>
            {RENTER_SALUTATION_OPTIONS.map((sal) => {
              const selected = formData.renterSalutation === sal;
              const tamilSal =
                sal === 'Mr.' ? 'திரு.' : sal === 'Mrs.' ? 'திருமதி.' : 'செல்வி.';
              return (
                <button
                  key={sal}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  className={`choice-btn ${selected ? 'choice-btn-active' : ''}`}
                  onClick={() => handleRenterSalutation(sal)}
                  disabled={disabled}
                >
                  <span className="choice-main">{tamilSal}</span>
                  <span className="choice-sub">{sal}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Renter Name + Age */}
        <div className="form-grid-name-age">
          <TamilTextField
            id="renterName"
            label={copy.renterNameLabel}
            placeholder={copy.renterNamePlaceholder}
            value={formData.renterName}
            tamilValue={formData.renterNameTa}
            onChangeValue={(v) => onChange('renterName', v)}
            onChangeTamilValue={(v) => onChange('renterNameTa', v)}
            error={errors.renterName}
            disabled={disabled}
            copy={copy}
          />

          <div className="form-group">
            <label htmlFor="renterAge" className="form-label">
              {copy.ageLabel} <span className="required-star">*</span>
            </label>
            <input
              id="renterAge"
              type="number"
              inputMode="numeric"
              min="1"
              max="120"
              className={`form-input ${errors.renterAge ? 'input-error' : ''}`}
              placeholder={copy.agePlaceholder}
              value={formData.renterAge}
              onChange={(e) => onChange('renterAge', e.target.value)}
              disabled={disabled}
            />
            {errors.renterAge && (
              <p className="error-message" role="alert">
                {errors.renterAge}
              </p>
            )}
          </div>
        </div>

        {/* Son / Daughter Relationship Buttons */}
        <div className="form-group">
          <span className="form-label">
            {copy.relationshipLabel} <span className="required-star">*</span>
          </span>
          <div className="choice-grid choice-grid-2" role="radiogroup" aria-label={copy.relationshipLabel}>
            <button
              type="button"
              role="radio"
              aria-checked={formData.renterRelationship === 'son'}
              className={`choice-btn ${
                formData.renterRelationship === 'son' ? 'choice-btn-active' : ''
              }`}
              onClick={() => onChange('renterRelationship', 'son')}
              disabled={disabled}
            >
              <span className="choice-main">{copy.sonOption}</span>
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={formData.renterRelationship === 'daughter'}
              className={`choice-btn ${
                formData.renterRelationship === 'daughter' ? 'choice-btn-active' : ''
              }`}
              onClick={() => onChange('renterRelationship', 'daughter')}
              disabled={disabled}
            >
              <span className="choice-main">{copy.daughterOption}</span>
            </button>
          </div>
        </div>

        {/* Parent Salutation */}
        <div className="form-group">
          <span className="form-label">
            {copy.parentSalutationLabel} <span className="required-star">*</span>
          </span>
          <div className="choice-grid choice-grid-2" role="radiogroup" aria-label={copy.parentSalutationLabel}>
            {OWNER_SALUTATION_OPTIONS.map((sal: OwnerSalutationOption) => {
              const selected = formData.parentSalutation === sal;
              const tamilSal = sal === 'Mr.' ? 'திரு.' : 'திருமதி.';
              return (
                <button
                  key={sal}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  className={`choice-btn ${selected ? 'choice-btn-active' : ''}`}
                  onClick={() => onChange('parentSalutation', sal)}
                  disabled={disabled}
                >
                  <span className="choice-main">{tamilSal}</span>
                  <span className="choice-sub">{sal}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Parent Name */}
        <TamilTextField
          id="parentName"
          label={copy.parentNameLabel}
          placeholder={copy.parentNamePlaceholder}
          value={formData.parentName}
          tamilValue={formData.parentNameTa}
          onChangeValue={(v) => onChange('parentName', v)}
          onChangeTamilValue={(v) => onChange('parentNameTa', v)}
          error={errors.parentName}
          disabled={disabled}
          copy={copy}
        />

        {/* Renter Permanent Address */}
        <TamilTextField
          id="renterAddress"
          label={copy.renterAddressLabel}
          placeholder={copy.renterAddressPlaceholder}
          value={formData.renterAddress}
          tamilValue={formData.renterAddressTa}
          onChangeValue={(v) => onChange('renterAddress', v)}
          onChangeTamilValue={(v) => onChange('renterAddressTa', v)}
          error={errors.renterAddress}
          multiline
          rows={3}
          disabled={disabled}
          copy={copy}
        />
      </div>
    </div>
  );
};
