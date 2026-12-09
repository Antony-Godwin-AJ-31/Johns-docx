import React from 'react';
import type { UiCopy } from '../lib/i18n';
import {
  ENGLISH_MONTHS_SHORT,
  TAMIL_MONTHS,
  formatTamilDate,
  parseDDMMYYYY,
} from '../lib/templateMappings';
import type { UiLanguage } from '../types/rentalAgreement';

interface IndianDateInputProps {
  id: string;
  label: string;
  value: string; // DD/MM/YYYY
  onChange: (ddmmyyyy: string) => void;
  error?: string;
  hint?: string;
  disabled?: boolean;
  uiLang: UiLanguage;
  copy: UiCopy;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function getDaysInMonth(month: number, year: number): number {
  return new Date(year, month, 0).getDate();
}

export const IndianDateInput: React.FC<IndianDateInputProps> = ({
  id,
  label,
  value,
  onChange,
  error,
  hint,
  disabled = false,
  uiLang,
  copy,
}) => {
  const now = new Date();
  const parsed = parseDDMMYYYY(value) ?? {
    day: now.getDate(),
    month: now.getMonth() + 1,
    year: now.getFullYear(),
  };

  const currentYear = now.getFullYear();
  const years = Array.from({ length: 12 }, (_, idx) => currentYear - 2 + idx);
  const maxDay = getDaysInMonth(parsed.month, parsed.year);
  const days = Array.from({ length: maxDay }, (_, idx) => idx + 1);
  const months = Array.from({ length: 12 }, (_, idx) => idx + 1);

  const emit = (d: number, m: number, y: number) => {
    const clampedDay = Math.min(d, getDaysInMonth(m, y));
    onChange(`${pad2(clampedDay)}/${pad2(m)}/${y}`);
  };

  return (
    <div className="form-group date-card">
      <label htmlFor={`${id}-day`} className="form-label">
        {label} <span className="required-star">*</span>
      </label>

      <div className="indian-date-grid" id={id}>
        <div className="date-part">
          <span className="date-sublabel">{copy.dayLabel} (DD)</span>
          <select
            id={`${id}-day`}
            className={`form-select date-select ${error ? 'input-error' : ''}`}
            value={parsed.day}
            onChange={(e) => emit(Number(e.target.value), parsed.month, parsed.year)}
            disabled={disabled}
            aria-label={`${label} Day`}
          >
            {days.map((d) => (
              <option key={d} value={d}>
                {pad2(d)}
              </option>
            ))}
          </select>
        </div>

        <div className="date-part">
          <span className="date-sublabel">{copy.monthLabel} (MM)</span>
          <select
            id={`${id}-month`}
            className={`form-select date-select ${error ? 'input-error' : ''}`}
            value={parsed.month}
            onChange={(e) => emit(parsed.day, Number(e.target.value), parsed.year)}
            disabled={disabled}
            aria-label={`${label} Month`}
          >
            {months.map((m) => (
              <option key={m} value={m}>
                {pad2(m)} — {uiLang === 'ta' ? TAMIL_MONTHS[m] : ENGLISH_MONTHS_SHORT[m]}
              </option>
            ))}
          </select>
        </div>

        <div className="date-part">
          <span className="date-sublabel">{copy.yearLabel} (YYYY)</span>
          <select
            id={`${id}-year`}
            className={`form-select date-select ${error ? 'input-error' : ''}`}
            value={parsed.year}
            onChange={(e) => emit(parsed.day, parsed.month, Number(e.target.value))}
            disabled={disabled}
            aria-label={`${label} Year`}
          >
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
      </div>

      {value && (
        <div className="date-preview-row">
          <span className="date-preview-ddmm">{value}</span>
          <span className="date-preview-sep">•</span>
          <span className="date-preview-ta">
            {copy.tamilDatePreview} <strong>{formatTamilDate(value)}</strong>
          </span>
        </div>
      )}

      {hint && <p className="field-hint">{hint}</p>}
      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};
