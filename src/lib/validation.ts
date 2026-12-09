/**
 * Form validation for the Tamil Rental Agreement Generator.
 * Supports both per-step validation (for the 5-step guided wizard)
 * and full-form validation before document generation.
 */

import type { RentalFormData, UiLanguage, ValidationErrors } from '../types/rentalAgreement';
import { parseDDMMYYYY } from './templateMappings';

function isNonEmpty(value: string): boolean {
  return typeof value === 'string' && value.trim().length > 0;
}

function isPositiveInteger(value: string): boolean {
  if (!value.trim()) return false;
  const num = Number(value);
  return Number.isInteger(num) && num > 0 && num <= Number.MAX_SAFE_INTEGER;
}

function isValidAge(value: string): boolean {
  if (!isPositiveInteger(value)) return false;
  const num = Number(value);
  return num >= 1 && num <= 120;
}

function isValidAmount(value: string): boolean {
  const cleaned = value.replace(/[₹,\s]/g, '');
  if (!cleaned || !/^\d+$/.test(cleaned)) return false;
  const num = parseInt(cleaned, 10);
  return num > 0 && num <= Number.MAX_SAFE_INTEGER;
}

export function parseAmount(value: string): number {
  const cleaned = value.replace(/[₹,\s]/g, '');
  if (!cleaned || !/^\d+$/.test(cleaned)) return 0;
  return parseInt(cleaned, 10);
}

/**
 * Validate a specific wizard step (1 to 4).
 */
export function validateStep(
  step: number,
  data: RentalFormData,
  lang: UiLanguage = 'en'
): ValidationErrors {
  const errors: ValidationErrors = {};
  const ta = lang === 'ta';

  if (step === 1) {
    if (!parseDDMMYYYY(data.agreementDate)) {
      errors.agreementDate = ta
        ? 'சரியான ஒப்பந்தத் தேதியைத் தேர்ந்தெடுக்கவும் (DD/MM/YYYY).'
        : 'Please select a valid Agreement Date (DD/MM/YYYY).';
    }
    if (!parseDDMMYYYY(data.startDate)) {
      errors.startDate = ta
        ? 'சரியான தொடங்கும் தேதியைத் தேர்ந்தெடுக்கவும் (DD/MM/YYYY).'
        : 'Please select a valid Start Date (DD/MM/YYYY).';
    }
    if (!parseDDMMYYYY(data.endDate)) {
      errors.endDate = ta
        ? 'சரியான முடிவடையும் தேதியைத் தேர்ந்தெடுக்கவும் (DD/MM/YYYY).'
        : 'Please select a valid End Date (DD/MM/YYYY).';
    }
  }

  if (step === 2) {
    if (!isNonEmpty(data.ownerName) && !isNonEmpty(data.ownerNameTa)) {
      errors.ownerName = ta
        ? 'வீட்டு உரிமையாளர் பெயரை உள்ளிடவும்.'
        : 'Please enter the House Owner name.';
    }
    if (!isNonEmpty(data.ownerAge)) {
      errors.ownerAge = ta
        ? 'வீட்டு உரிமையாளர் வயதை உள்ளிடவும்.'
        : 'Please enter the House Owner age.';
    } else if (!isValidAge(data.ownerAge)) {
      errors.ownerAge = ta
        ? 'வயது 1 முதல் 120-க்குள் உள்ள முழு எண்ணாக இருக்க வேண்டும்.'
        : 'Age must be a whole number between 1 and 120.';
    }
    if (!isNonEmpty(data.ownerAddress) && !isNonEmpty(data.ownerAddressTa)) {
      errors.ownerAddress = ta
        ? 'வீட்டு உரிமையாளர் முகவரியை உள்ளிடவும்.'
        : 'Please enter the House Owner address.';
    }
  }

  if (step === 3) {
    if (!isNonEmpty(data.renterName) && !isNonEmpty(data.renterNameTa)) {
      errors.renterName = ta
        ? 'வாடகைதாரர் பெயரை உள்ளிடவும்.'
        : 'Please enter the Tenant name.';
    }
    if (!isNonEmpty(data.renterAge)) {
      errors.renterAge = ta
        ? 'வாடகைதாரர் வயதை உள்ளிடவும்.'
        : 'Please enter the Tenant age.';
    } else if (!isValidAge(data.renterAge)) {
      errors.renterAge = ta
        ? 'வயது 1 முதல் 120-க்குள் உள்ள முழு எண்ணாக இருக்க வேண்டும்.'
        : 'Age must be a whole number between 1 and 120.';
    }
    if (!isNonEmpty(data.parentName) && !isNonEmpty(data.parentNameTa)) {
      errors.parentName = ta
        ? 'தந்தை அல்லது தாய் பெயரை உள்ளிடவும்.'
        : 'Please enter Father or Mother name.';
    }
    if (!isNonEmpty(data.renterAddress) && !isNonEmpty(data.renterAddressTa)) {
      errors.renterAddress = ta
        ? 'வாடகைதாரரின் நிரந்தர முகவரியை உள்ளிடவும்.'
        : 'Please enter the Tenant permanent address.';
    }
  }

  if (step === 4) {
    if (!isNonEmpty(data.propertyAddress) && !isNonEmpty(data.propertyAddressTa)) {
      errors.propertyAddress = ta
        ? 'வாடகைக்கு விடப்படும் வீட்டின் முகவரியை உள்ளிடவும்.'
        : 'Please enter the Rented House address.';
    }
    if (!data.houseFloor) {
      errors.houseFloor = ta
        ? 'வீட்டின் தளத்தைத் தேர்ந்தெடுக்கவும்.'
        : 'Please choose the floor of the house.';
    } else if (
      data.houseFloor === 'Other' &&
      !isNonEmpty(data.customFloor) &&
      !isNonEmpty(data.customFloorTa)
    ) {
      errors.customFloor = ta
        ? 'தளத்தின் பெயரை உள்ளிடவும்.'
        : 'Please enter the floor name.';
    }
    if (!isNonEmpty(data.advanceAmount)) {
      errors.advanceAmount = ta
        ? 'முன்பணத் தொகையை உள்ளிடவும்.'
        : 'Please enter the Advance / Deposit amount.';
    } else if (!isValidAmount(data.advanceAmount)) {
      errors.advanceAmount = ta
        ? 'சரியான முழு ரூபாய் தொகையை உள்ளிடவும்.'
        : 'Please enter a valid whole Rupee amount.';
    }
    if (!isNonEmpty(data.rentAmount)) {
      errors.rentAmount = ta
        ? 'மாத வாடகைத் தொகையை உள்ளிடவும்.'
        : 'Please enter the Monthly Rent amount.';
    } else if (!isValidAmount(data.rentAmount)) {
      errors.rentAmount = ta
        ? 'சரியான முழு ரூபாய் தொகையை உள்ளிடவும்.'
        : 'Please enter a valid whole Rupee amount.';
    }
  }

  return errors;
}

/**
 * Validate the entire form across all steps.
 */
export function validateForm(
  data: RentalFormData,
  lang: UiLanguage = 'en'
): ValidationErrors {
  return {
    ...validateStep(1, data, lang),
    ...validateStep(2, data, lang),
    ...validateStep(3, data, lang),
    ...validateStep(4, data, lang),
  };
}

export function isFormValid(errors: ValidationErrors): boolean {
  return Object.keys(errors).length === 0;
}
