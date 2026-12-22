import { CONTACT_EMAIL, ARBITRATION_STATEMENT } from '../src/config.mjs';

const missing = [];
if (!CONTACT_EMAIL.trim()) missing.push('Imprint email is missing: set CONTACT_EMAIL in src/config.mjs.');
if (!ARBITRATION_STATEMENT.trim()) missing.push('Arbitration statement is missing: set ARBITRATION_STATEMENT in src/config.mjs.');
if (missing.length) {
  console.error('NOT READY FOR RELEASE\n- ' + missing.join('\n- '));
  process.exit(1);
}
console.log('Release check passed.');
