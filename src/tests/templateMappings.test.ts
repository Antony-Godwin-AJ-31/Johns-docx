import { describe, it, expect } from 'vitest';
import {
  calculateElevenMonthEndDate,
  formatTamilDate,
  getDefaultRelationshipFromSalutation,
  getEffectiveFloorTamil,
  getTamilRelationship,
  getTamilSalutation,
  parseDDMMYYYY,
} from '../lib/templateMappings';

describe('templateMappings and Tamil localization', () => {
  describe('DD/MM/YYYY date parsing & Tamil month formatting', () => {
    it('parses valid DD/MM/YYYY dates and rejects invalid ones', () => {
      expect(parseDDMMYYYY('09/12/2026')).toEqual({ day: 9, month: 12, year: 2026 });
      expect(parseDDMMYYYY('29/02/2024')).toEqual({ day: 29, month: 2, year: 2024 });
      expect(parseDDMMYYYY('31/02/2026')).toBeNull();
      expect(parseDDMMYYYY('2026-12-09')).toBeNull();
    });

    it('formats DD/MM/YYYY dates into Tamil month text', () => {
      expect(formatTamilDate('09/12/2026')).toBe('09 டிசம்பர் 2026');
      expect(formatTamilDate('01/01/2027')).toBe('01 ஜனவரி 2027');
      expect(formatTamilDate('17/10/2026')).toBe('17 அக்டோபர் 2026');
    });

    it('auto-calculates 11-month end date in DD/MM/YYYY', () => {
      expect(calculateElevenMonthEndDate('01/01/2027')).toBe('30/11/2027');
      expect(calculateElevenMonthEndDate('09/12/2026')).toBe('08/11/2027');
    });
  });

  describe('floor Tamil wording matching updated template PDF', () => {
    it('maps standard floors to exact template Tamil strings', () => {
      expect(getEffectiveFloorTamil('First Floor', '')).toBe('முதல் தளம்');
      expect(getEffectiveFloorTamil('Second Floor', '')).toBe('இரண்டாவது தளம்');
      expect(getEffectiveFloorTamil('Third Floor', '')).toBe('மூன்றாவது தளம்');
      expect(getEffectiveFloorTamil('Ground Floor', '')).toBe('தரைத்தளம்');
    });

    it('uses Tamil custom floor when Other is selected', () => {
      expect(getEffectiveFloorTamil('Other', 'Fourth Floor', 'நான்காவது தளம்')).toBe(
        'நான்காவது தளம்'
      );
    });
  });

  describe('salutation & relationship helpers', () => {
    it('maps salutations to Tamil', () => {
      expect(getTamilSalutation('Mr.')).toBe('திரு.');
      expect(getTamilSalutation('Mrs.')).toBe('திருமதி.');
      expect(getTamilSalutation('Ms.')).toBe('செல்வி.');
    });

    it('maps renter salutation to default relationship and Tamil wording', () => {
      expect(getDefaultRelationshipFromSalutation('Mr.')).toBe('son');
      expect(getDefaultRelationshipFromSalutation('Mrs.')).toBe('daughter');
      expect(getDefaultRelationshipFromSalutation('Ms.')).toBe('daughter');
      expect(getTamilRelationship('son')).toBe('மகன்');
      expect(getTamilRelationship('daughter')).toBe('மகள்');
    });
  });
});
