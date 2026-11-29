import test from 'node:test';
import assert from 'node:assert/strict';
import { GLOSSARY_TERMS } from '../data/istilah';
import { filterGlossaryTerms } from './glossaryFilter';

test('GLOSSARY_TERMS includes 10 digital literacy terms with zero CONTOH prototype labels', () => {
  assert.equal(GLOSSARY_TERMS.length, 10);
  const names = GLOSSARY_TERMS.map((item) => item.term);
  assert.deepEqual(names, [
    'Phishing',
    'Doxing',
    'Echo Chamber',
    'Clickbait',
    'Deepfake',
    'Cyberbullying',
    'Jejak Digital',
    '2FA (Autentikasi Dua Faktor)',
    'Misinformasi vs Disinformasi',
    'Social Engineering',
  ]);

  for (const item of GLOSSARY_TERMS) {
    assert.ok(!item.term.includes('CONTOH'));
    assert.ok(!item.definition.includes('CONTOH'));
    assert.ok(!item.sampleExample.includes('CONTOH'));
    assert.ok(item.preventionTips.length > 0);
  }
});

test('filterGlossaryTerms returns all 10 items when query is empty or whitespace', () => {
  assert.equal(filterGlossaryTerms(GLOSSARY_TERMS, '').length, 10);
  assert.equal(filterGlossaryTerms(GLOSSARY_TERMS, '   ').length, 10);
});

test('filterGlossaryTerms matches case-insensitively across term, definition, and tips', () => {
  const byTerm = filterGlossaryTerms(GLOSSARY_TERMS, 'DOXING');
  assert.equal(byTerm[0]?.term, 'Doxing');
  assert.ok(byTerm.some((t) => t.term === 'Doxing'));

  const byDeepfake = filterGlossaryTerms(GLOSSARY_TERMS, 'deepfake');
  assert.deepEqual(
    byDeepfake.map((t) => t.term),
    ['Deepfake']
  );

  const by2fa = filterGlossaryTerms(GLOSSARY_TERMS, '2fa');
  assert.equal(by2fa[0]?.term, '2FA (Autentikasi Dua Faktor)');
  assert.ok(by2fa.some((t) => t.term === '2FA (Autentikasi Dua Faktor)'));

  const byPhrase = filterGlossaryTerms(GLOSSARY_TERMS, 'sudut pandang atau fakta pembanding');
  assert.deepEqual(
    byPhrase.map((t) => t.term),
    ['Echo Chamber']
  );

  const byVariant = filterGlossaryTerms(GLOSSARY_TERMS, 'smishing');
  assert.deepEqual(
    byVariant.map((t) => t.term),
    ['Phishing']
  );

  const byVishing = filterGlossaryTerms(GLOSSARY_TERMS, 'vishing');
  assert.deepEqual(
    byVishing.map((t) => t.term),
    ['Phishing']
  );
});

test('filterGlossaryTerms returns empty array when nothing matches', () => {
  assert.deepEqual(filterGlossaryTerms(GLOSSARY_TERMS, 'istilah-tidak-ada'), []);
});
