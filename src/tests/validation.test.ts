import { describe, it, expect } from 'vitest';
import { validateForm, validateStep, isFormValid } from '../lib/validation';
import type { RentalFormData } from '../types/rentalAgreement';

describe('validation', () => {
  const validData: RentalFormData = {
    agreementDate: '09/12/2026',
    startDate: '01/01/2027',
    endDate: '30/11/2027',
    ownerSalutation: 'Mr.',
    ownerName: 'S. Ramanathan',
    ownerNameTa: 'எஸ். ராமநாதன்',
    ownerAge: '58',
    ownerAddress: 'No. 12, 1st Cross, Anna Nagar, Chennai - 600040',
    ownerAddressTa: 'எண். 12, 1வது குறுக்குத் தெரு, அண்ணா நகர், சென்னை - 600040',
    renterSalutation: 'Mr.',
    renterName: 'மு. கார்த்திக்',
    renterNameTa: 'மு. கார்த்திக்',
    renterAge: '30',
    renterRelationship: 'son',
    parentSalutation: 'Mr.',
    parentName: 'கே. முருகன்',
    parentNameTa: 'கே. முருகன்',
    renterAddress: 'No. 45, Gandhi Street, Madurai - 625001',
    renterAddressTa: 'எண். 45, காந்தி தெரு, மதுரை - 625001',
    propertyAddress: 'No. 12, 1st Cross, Anna Nagar, Chennai - 600040',
    propertyAddressTa: 'எண். 12, 1வது குறுக்குத் தெரு, அண்ணா நகர், சென்னை - 600040',
    sameAsOwnerAddress: true,
    houseFloor: 'First Floor',
    customFloor: '',
    customFloorTa: '',
    advanceAmount: '50000',
    rentAmount: '12000',
  };

  it('passes full validation with valid DD/MM/YYYY data', () => {
    const errors = validateForm(validData);
    expect(isFormValid(errors)).toBe(true);
  });

  it('rejects invalid DD/MM/YYYY dates in Step 1', () => {
    expect(validateStep(1, { ...validData, agreementDate: '31/02/2026' }).agreementDate).toBeDefined();
    expect(validateStep(1, { ...validData, startDate: '2026-12-09' }).startDate).toBeDefined();
    expect(validateStep(1, { ...validData, endDate: '' }).endDate).toBeDefined();
  });

  it('validates Step 2 owner details', () => {
    expect(validateStep(2, { ...validData, ownerName: '', ownerNameTa: '' }).ownerName).toBeDefined();
    expect(validateStep(2, { ...validData, ownerAge: '0' }).ownerAge).toBeDefined();
    expect(validateStep(2, { ...validData, ownerAge: '150' }).ownerAge).toBeDefined();
    expect(validateStep(2, { ...validData, ownerAddress: '', ownerAddressTa: '' }).ownerAddress).toBeDefined();
  });

  it('validates Step 3 renter details', () => {
    expect(validateStep(3, { ...validData, renterName: '', renterNameTa: '' }).renterName).toBeDefined();
    expect(validateStep(3, { ...validData, parentName: '', parentNameTa: '' }).parentName).toBeDefined();
    expect(validateStep(3, { ...validData, renterAge: '-4' }).renterAge).toBeDefined();
    expect(validateStep(3, { ...validData, renterAddress: '', renterAddressTa: '' }).renterAddress).toBeDefined();
  });

  it('validates Step 4 property, floor, and currency amounts', () => {
    expect(validateStep(4, { ...validData, houseFloor: '' }).houseFloor).toBeDefined();
    expect(
      validateStep(4, { ...validData, houseFloor: 'Other', customFloor: '', customFloorTa: '' }).customFloor
    ).toBeDefined();
    expect(
      validateStep(4, { ...validData, houseFloor: 'Other', customFloor: 'Fourth Floor' }).customFloor
    ).toBeUndefined();

    expect(validateStep(4, { ...validData, advanceAmount: '0' }).advanceAmount).toBeDefined();
    expect(validateStep(4, { ...validData, rentAmount: 'abc' }).rentAmount).toBeDefined();
    expect(validateStep(4, { ...validData, advanceAmount: '50,000' }).advanceAmount).toBeUndefined();
  });

  it('returns Tamil error messages when UI language is ta', () => {
    const errs = validateStep(2, { ...validData, ownerName: '', ownerNameTa: '' }, 'ta');
    expect(errs.ownerName).toContain('பெயரை');
  });
});
