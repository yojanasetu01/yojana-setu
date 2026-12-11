import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { evaluateSchemeEligibility } from '../src/services/eligibilityEngine.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const schemes = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, '../../ml-service/data/verified_schemes.json'), 'utf-8')
);

const ladkiBahin = schemes.find((s) => s.scheme_code === 'MH-WOM-019');
const pmkisan = schemes.find((s) => s.scheme_code === 'IN-AGR-011');
const scScholarship = schemes.find((s) => s.scheme_code === 'MH-EDU-001');

test('ELIGIBLE: Adult Maharashtra woman within income limit qualifies for Ladki Bahin', () => {
  const res = evaluateSchemeEligibility(
    {
      age: 30,
      gender: 'Female',
      annual_family_income: 180000,
      state: 'Maharashtra'
    },
    ladkiBahin
  );
  assert.equal(res.status, 'ELIGIBLE');
  assert.equal(res.failed_conditions.length, 0);
  assert.equal(res.missing_fields.length, 0);
});

test('NOT_ELIGIBLE: Boundary income exceeded (2,50,001 > 2,50,000)', () => {
  const res = evaluateSchemeEligibility(
    {
      age: 30,
      gender: 'Female',
      annual_family_income: 250001,
      state: 'Maharashtra'
    },
    ladkiBahin
  );
  assert.equal(res.status, 'NOT_ELIGIBLE');
  assert.ok(res.failed_conditions.length >= 1);
});

test('ELIGIBLE: Boundary age exact minimum (21) and exact income limit (2,50,000)', () => {
  const res = evaluateSchemeEligibility(
    {
      age: 21,
      gender: 'Female',
      annual_family_income: 250000,
      state: 'Maharashtra'
    },
    ladkiBahin
  );
  assert.equal(res.status, 'ELIGIBLE');
});

test('NOT_ELIGIBLE: Boundary age 20 (< 21) fails Ladki Bahin', () => {
  const res = evaluateSchemeEligibility(
    {
      age: 20,
      gender: 'Female',
      annual_family_income: 120000,
      state: 'Maharashtra'
    },
    ladkiBahin
  );
  assert.equal(res.status, 'NOT_ELIGIBLE');
});

test('NEED_MORE_INFO: Missing income does NOT assume user is ineligible', () => {
  const res = evaluateSchemeEligibility(
    {
      age: 28,
      gender: 'Female',
      state: 'Maharashtra'
    },
    ladkiBahin
  );
  assert.equal(res.status, 'NEED_MORE_INFO');
  assert.ok(res.missing_fields.includes('annual_family_income'));
  assert.equal(res.failed_conditions.length, 0);
});

test('NOT_ELIGIBLE: Gender mismatch overrides even if income missing', () => {
  const res = evaluateSchemeEligibility(
    {
      age: 28,
      gender: 'Male',
      state: 'Maharashtra'
    },
    ladkiBahin
  );
  assert.equal(res.status, 'NOT_ELIGIBLE');
});

test('ELIGIBLE: Farmer qualifies for PM-KISAN', () => {
  const res = evaluateSchemeEligibility(
    {
      age: 45,
      occupation: 'Farmer',
      state: 'Maharashtra'
    },
    pmkisan
  );
  assert.equal(res.status, 'ELIGIBLE');
});

test('ELIGIBLE: SC Student within income limit in Maharashtra qualifies for Post-Matric SC Scholarship', () => {
  const res = evaluateSchemeEligibility(
    {
      age: 19,
      caste_category: 'SC',
      occupation: 'Student',
      annual_family_income: 200000,
      state: 'Maharashtra'
    },
    scScholarship
  );
  assert.equal(res.status, 'ELIGIBLE');
});
