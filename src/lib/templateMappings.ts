/**
 * Template Mappings, Indian DD/MM/YYYY Date Helpers & Tamil Localization.
 */

import type {
  FloorOption,
  OwnerSalutationOption,
  RelationshipOption,
  RentalFormData,
  RenterSalutationOption,
} from '../types/rentalAgreement';

export const TAMIL_MONTHS: Record<number, string> = {
  1: 'ஜனவரி',
  2: 'பிப்ரவரி',
  3: 'மார்ச்',
  4: 'ஏப்ரல்',
  5: 'மே',
  6: 'ஜூன்',
  7: 'ஜூலை',
  8: 'ஆகஸ்ட்',
  9: 'செப்டம்பர்',
  10: 'அக்டோபர்',
  11: 'நவம்பர்',
  12: 'டிசம்பர்',
};

export const ENGLISH_MONTHS_SHORT: Record<number, string> = {
  1: 'Jan',
  2: 'Feb',
  3: 'Mar',
  4: 'Apr',
  5: 'May',
  6: 'Jun',
  7: 'Jul',
  8: 'Aug',
  9: 'Sep',
  10: 'Oct',
  11: 'Nov',
  12: 'Dec',
};

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/**
 * Get today's date in DD/MM/YYYY format.
 */
export function getTodayDDMMYYYY(): string {
  const now = new Date();
  return `${pad2(now.getDate())}/${pad2(now.getMonth() + 1)}/${now.getFullYear()}`;
}

/**
 * Parse a DD/MM/YYYY string into { day, month, year } or null if invalid.
 */
export function parseDDMMYYYY(
  dateStr: string
): { day: number; month: number; year: number } | null {
  if (!dateStr) return null;
  const match = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(dateStr.trim());
  if (!match) return null;

  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);

  if (month < 1 || month > 12 || year < 1900 || year > 2100) return null;

  const check = new Date(year, month - 1, day);
  if (
    check.getFullYear() !== year ||
    check.getMonth() !== month - 1 ||
    check.getDate() !== day
  ) {
    return null;
  }

  return { day, month, year };
}

/**
 * Calculate the 11-month agreement end date (+11 months minus 1 day) from a DD/MM/YYYY start date.
 */
export function calculateElevenMonthEndDate(startDateStr: string): string {
  const parsed = parseDDMMYYYY(startDateStr);
  if (!parsed) return '';

  const d = new Date(parsed.year, parsed.month - 1, parsed.day);
  d.setMonth(d.getMonth() + 11);
  d.setDate(d.getDate() - 1);

  return `${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}/${d.getFullYear()}`;
}

/**
 * Create initial form state with today's DD/MM/YYYY dates and auto-calculated 11-month end date.
 */
export function createInitialFormData(): RentalFormData {
  const today = getTodayDDMMYYYY();
  return {
    agreementDate: today,
    startDate: today,
    endDate: calculateElevenMonthEndDate(today),
    ownerSalutation: 'Mr.',
    ownerName: '',
    ownerNameTa: '',
    ownerAge: '',
    ownerAddress: '',
    ownerAddressTa: '',
    renterSalutation: 'Mr.',
    renterName: '',
    renterNameTa: '',
    renterAge: '',
    renterRelationship: 'son',
    parentSalutation: 'Mr.',
    parentName: '',
    parentNameTa: '',
    renterAddress: '',
    renterAddressTa: '',
    propertyAddress: '',
    propertyAddressTa: '',
    sameAsOwnerAddress: false,
    houseFloor: '',
    customFloor: '',
    customFloorTa: '',
    advanceAmount: '',
    rentAmount: '',
  };
}

/**
 * Format a DD/MM/YYYY date into Tamil legal month text: "09 டிசம்பர் 2026"
 */
export function formatTamilDate(dateStr: string): string {
  const parsed = parseDDMMYYYY(dateStr);
  if (!parsed) return dateStr;
  const monthName = TAMIL_MONTHS[parsed.month] || '';
  return `${pad2(parsed.day)} ${monthName} ${parsed.year}`;
}

/**
 * Resolve floor description in exact Tamil wording matching the template PDF:
 * முதல் தளம் / இரண்டாவது தளம் / மூன்றாவது தளம் / தரைத்தளம்
 */
export function getEffectiveFloorTamil(
  houseFloor: FloorOption | '',
  customFloor: string,
  customFloorTa?: string
): string {
  if (houseFloor === 'Other') {
    return (customFloorTa?.trim() || customFloor.trim());
  }

  switch (houseFloor) {
    case 'First Floor':
      return 'முதல் தளம்';
    case 'Second Floor':
      return 'இரண்டாவது தளம்';
    case 'Third Floor':
      return 'மூன்றாவது தளம்';
    case 'Ground Floor':
      return 'தரைத்தளம்';
    default:
      return houseFloor;
  }
}

/**
 * Resolve salutation in Tamil.
 */
export function getTamilSalutation(
  salutation: OwnerSalutationOption | RenterSalutationOption
): string {
  switch (salutation) {
    case 'Mr.':
      return 'திரு.';
    case 'Mrs.':
      return 'திருமதி.';
    case 'Ms.':
      return 'செல்வி.';
    default:
      return salutation;
  }
}

/**
 * Resolve renter relationship in Tamil (மகன் / மகள்).
 */
export function getTamilRelationship(relationship: RelationshipOption): string {
  return relationship === 'son' ? 'மகன்' : 'மகள்';
}

/**
 * Derive default relationship from renter salutation.
 */
export function getDefaultRelationshipFromSalutation(
  renterSalutation: RenterSalutationOption
): RelationshipOption {
  return renterSalutation === 'Mr.' ? 'son' : 'daughter';
}
