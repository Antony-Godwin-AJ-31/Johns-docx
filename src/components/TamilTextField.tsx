import React, { useEffect, useRef, useState } from 'react';
import type { UiCopy } from '../lib/i18n';
import {
  isPureTamilOrNonLatin,
  transliterateOffline,
  transliterateToTamil,
} from '../lib/tamilTransliterate';

interface TamilTextFieldProps {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  tamilValue: string;
  onChangeValue: (val: string) => void;
  onChangeTamilValue: (taVal: string) => void;
  error?: string;
  multiline?: boolean;
  rows?: number;
  disabled?: boolean;
  copy: UiCopy;
  headerRight?: React.ReactNode;
}

const DEBOUNCE_MS = 50;

export const TamilTextField: React.FC<TamilTextFieldProps> = ({
  id,
  label,
  placeholder,
  value,
  tamilValue,
  onChangeValue,
  onChangeTamilValue,
  error,
  multiline = false,
  rows = 3,
  disabled = false,
  copy,
  headerRight,
}) => {
  const [isConverting, setIsConverting] = useState(false);
  const userEditedTamilRef = useRef(false);
  const abortRef = useRef<AbortController | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    // Cleanup pending timers / fetches on unmount
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (abortRef.current) abortRef.current.abort();
    };
  }, []);

  const handlePrimaryChange = (nextVal: string) => {
    userEditedTamilRef.current = false;
    onChangeValue(nextVal);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    if (abortRef.current) {
      abortRef.current.abort();
    }

    const trimmed = nextVal.trim();
    if (!trimmed) {
      setIsConverting(false);
      onChangeTamilValue('');
      return;
    }

    // If user typed directly in Tamil (or only numbers/symbols), mirror immediately
    if (isPureTamilOrNonLatin(nextVal)) {
      setIsConverting(false);
      onChangeTamilValue(nextVal);
      return;
    }

    // Immediate offline preview so there is zero perceived lag
    onChangeTamilValue(transliterateOffline(nextVal));
    setIsConverting(true);

    // 50ms debounced online Google Input Tools refinement with automatic offline fallback
    timerRef.current = window.setTimeout(async () => {
      const controller = new AbortController();
      abortRef.current = controller;
      try {
        const result = await transliterateToTamil(nextVal, controller.signal);
        if (!userEditedTamilRef.current && !controller.signal.aborted) {
          onChangeTamilValue(result);
        }
      } catch {
        // Offline fallback is already displayed
      } finally {
        if (!controller.signal.aborted) {
          setIsConverting(false);
        }
      }
    }, DEBOUNCE_MS);
  };

  const handleManualTamilEdit = (nextTa: string) => {
    userEditedTamilRef.current = true;
    setIsConverting(false);
    onChangeTamilValue(nextTa);
  };

  const showTamilBox = value.trim().length > 0 && !isPureTamilOrNonLatin(value);

  return (
    <div className="form-group">
      <div className="label-row">
        <label htmlFor={id} className="form-label">
          {label} <span className="required-star">*</span>
        </label>
        {headerRight}
      </div>

      {multiline ? (
        <textarea
          id={id}
          rows={rows}
          className={`form-textarea ${error ? 'input-error' : ''}`}
          placeholder={placeholder}
          value={value}
          onChange={(e) => handlePrimaryChange(e.target.value)}
          disabled={disabled}
        />
      ) : (
        <input
          id={id}
          type="text"
          className={`form-input ${error ? 'input-error' : ''}`}
          placeholder={placeholder}
          value={value}
          onChange={(e) => handlePrimaryChange(e.target.value)}
          disabled={disabled}
        />
      )}

      {showTamilBox && (
        <div className="tamil-preview-box">
          <div className="tamil-preview-header">
            <span className="tamil-preview-label">{copy.tamilPreviewLabel}</span>
            <span className="tamil-preview-status">
              {isConverting ? copy.convertingText : copy.tamilPreviewHint}
            </span>
          </div>
          {multiline ? (
            <textarea
              id={`${id}-ta`}
              rows={2}
              className="form-textarea tamil-edit-input"
              value={tamilValue}
              onChange={(e) => handleManualTamilEdit(e.target.value)}
              disabled={disabled}
              aria-label={`${label} (Tamil)`}
            />
          ) : (
            <input
              id={`${id}-ta`}
              type="text"
              className="form-input tamil-edit-input"
              value={tamilValue}
              onChange={(e) => handleManualTamilEdit(e.target.value)}
              disabled={disabled}
              aria-label={`${label} (Tamil)`}
            />
          )}
        </div>
      )}

      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};
