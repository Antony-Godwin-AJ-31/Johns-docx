import React from 'react';
import type { UiCopy } from '../lib/i18n';
import { formatINR, parseINRInput } from '../lib/formatCurrency';
import { tamilNumberToWords } from '../lib/tamilNumberToWords';
import { FLOOR_OPTIONS } from '../types/rentalAgreement';
import type {
  FloorOption,
  RentalFormData,
  ValidationErrors,
} from '../types/rentalAgreement';
import { TamilTextField } from './TamilTextField';

interface PropertyAndRentProps {
  formData: RentalFormData;
  errors: ValidationErrors;
  onChange: <K extends keyof RentalFormData>(field: K, value: RentalFormData[K]) => void;
  disabled?: boolean;
  copy: UiCopy;
}

const FLOOR_LABELS: Record<FloorOption, { ta: string; en: string }> = {
  'First Floor': { ta: 'முதல் தளம்', en: '1st Floor' },
  'Second Floor': { ta: 'இரண்டாவது தளம்', en: '2nd Floor' },
  'Third Floor': { ta: 'மூன்றாவது தளம்', en: '3rd Floor' },
  'Ground Floor': { ta: 'தரைத்தளம்', en: 'Ground Floor' },
  Other: { ta: 'மற்றவை', en: 'Other' },
};

function getTamilAmountPreview(val: string): { formatted: string; words: string } | null {
  const num = parseINRInput(val);
  if (Number.isNaN(num) || num <= 0 || num > Number.MAX_SAFE_INTEGER) return null;
  try {
    return {
      formatted: formatINR(num),
      words: tamilNumberToWords(num),
    };
  } catch {
    return null;
  }
}

export const PropertyDetails: React.FC<PropertyAndRentProps> = ({
  formData,
  errors,
  onChange,
  disabled = false,
  copy,
}) => {
  const handleToggleSameAsOwner = () => {
    const next = !formData.sameAsOwnerAddress;
    onChange('sameAsOwnerAddress', next);
    if (next) {
      onChange('propertyAddress', formData.ownerAddress);
      onChange('propertyAddressTa', formData.ownerAddressTa);
    }
  };

  const advancePreview = getTamilAmountPreview(formData.advanceAmount);
  const rentPreview = getTamilAmountPreview(formData.rentAmount);

  return (
    <div className="wizard-card">
      <div className="wizard-card-header">
        <span className="step-icon" aria-hidden="true">🔑</span>
        <div>
          <h2 className="section-title">{copy.propertyTitle}</h2>
          <p className="section-help">{copy.propertyHelp}</p>
        </div>
      </div>

      <div className="stack-lg">
        {/* Same as Owner Address Big Toggle Button */}
        {(formData.ownerAddress.trim() || formData.ownerAddressTa.trim()) && (
          <button
            type="button"
            className={`same-address-btn ${
              formData.sameAsOwnerAddress ? 'same-address-btn-active' : ''
            }`}
            onClick={handleToggleSameAsOwner}
            disabled={disabled}
            aria-pressed={formData.sameAsOwnerAddress}
          >
            <span className="check-circle" aria-hidden="true">
              {formData.sameAsOwnerAddress ? '✓' : ''}
            </span>
            <span>{copy.sameAsOwnerLabel}</span>
          </button>
        )}

        {/* Property Address */}
        <TamilTextField
          id="propertyAddress"
          label={copy.propertyAddressLabel}
          placeholder={copy.propertyAddressPlaceholder}
          value={formData.propertyAddress}
          tamilValue={formData.propertyAddressTa}
          onChangeValue={(v) => {
            onChange('sameAsOwnerAddress', false);
            onChange('propertyAddress', v);
          }}
          onChangeTamilValue={(v) => {
            onChange('sameAsOwnerAddress', false);
            onChange('propertyAddressTa', v);
          }}
          error={errors.propertyAddress}
          multiline
          rows={3}
          disabled={disabled}
          copy={copy}
        />

        {/* Floor Big Tap Cards */}
        <div className="form-group">
          <span className="form-label" id="houseFloor">
            {copy.floorLabel} <span className="required-star">*</span>
          </span>
          <div className="choice-grid choice-grid-floor" role="radiogroup" aria-labelledby="houseFloor">
            {FLOOR_OPTIONS.map((floor) => {
              const selected = formData.houseFloor === floor;
              const lbl = FLOOR_LABELS[floor];
              return (
                <button
                  key={floor}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  className={`choice-btn ${selected ? 'choice-btn-active' : ''}`}
                  onClick={() => {
                    onChange('houseFloor', floor);
                    if (floor !== 'Other') {
                      onChange('customFloor', '');
                      onChange('customFloorTa', '');
                    }
                  }}
                  disabled={disabled}
                >
                  <span className="choice-main">{lbl.ta}</span>
                  <span className="choice-sub">{lbl.en}</span>
                </button>
              );
            })}
          </div>
          {errors.houseFloor && (
            <p className="error-message" role="alert">
              {errors.houseFloor}
            </p>
          )}
        </div>

        {/* Custom Floor Input when Other selected */}
        {formData.houseFloor === 'Other' && (
          <TamilTextField
            id="customFloor"
            label={copy.customFloorLabel}
            placeholder={copy.customFloorPlaceholder}
            value={formData.customFloor}
            tamilValue={formData.customFloorTa}
            onChangeValue={(v) => onChange('customFloor', v)}
            onChangeTamilValue={(v) => onChange('customFloorTa', v)}
            error={errors.customFloor}
            disabled={disabled}
            copy={copy}
          />
        )}

        {/* Financial Amounts */}
        <div className="form-grid-2">
          <div className="form-group">
            <label htmlFor="advanceAmount" className="form-label">
              {copy.advanceLabel} <span className="required-star">*</span>
            </label>
            <div className="currency-input-wrapper">
              <span className="currency-prefix">₹</span>
              <input
                id="advanceAmount"
                type="text"
                inputMode="numeric"
                className={`form-input currency-input ${
                  errors.advanceAmount ? 'input-error' : ''
                }`}
                placeholder={copy.advancePlaceholder}
                value={formData.advanceAmount}
                onChange={(e) => {
                  const raw = e.target.value.replace(/[^0-9,]/g, '');
                  onChange('advanceAmount', raw);
                }}
                disabled={disabled}
              />
            </div>

            {advancePreview && (
              <div className="money-confirm-box">
                <div className="money-confirm-num">{advancePreview.formatted}/-</div>
                <div className="money-confirm-words">
                  {copy.rupeesWordsPrefix} {advancePreview.words} {copy.rupeesWordsSuffix}
                </div>
              </div>
            )}

            {errors.advanceAmount && (
              <p className="error-message" role="alert">
                {errors.advanceAmount}
              </p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="rentAmount" className="form-label">
              {copy.rentLabel} <span className="required-star">*</span>
            </label>
            <div className="currency-input-wrapper">
              <span className="currency-prefix">₹</span>
              <input
                id="rentAmount"
                type="text"
                inputMode="numeric"
                className={`form-input currency-input ${
                  errors.rentAmount ? 'input-error' : ''
                }`}
                placeholder={copy.rentPlaceholder}
                value={formData.rentAmount}
                onChange={(e) => {
                  const raw = e.target.value.replace(/[^0-9,]/g, '');
                  onChange('rentAmount', raw);
                }}
                disabled={disabled}
              />
            </div>

            {rentPreview && (
              <div className="money-confirm-box">
                <div className="money-confirm-num">{rentPreview.formatted}/-</div>
                <div className="money-confirm-words">
                  {copy.rupeesWordsPrefix} {rentPreview.words} {copy.rupeesWordsSuffix}
                </div>
              </div>
            )}

            {errors.rentAmount && (
              <p className="error-message" role="alert">
                {errors.rentAmount}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
