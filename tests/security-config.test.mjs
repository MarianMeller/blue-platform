import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const workflow = readFileSync(new URL('../.github/workflows/security.yml', import.meta.url), 'utf8');
const secretJob = workflow.split('\n  secrets:\n')[1] || '';

test('TruffleHog uses event-aware commit ranges and has full history available', () => {
  assert.ok(secretJob.includes('fetch-depth: 0'), 'full Git history must be fetched');
  assert.ok(secretJob.includes('uses: trufflesecurity/trufflehog@'), 'TruffleHog action must be configured');
  assert.ok(secretJob.includes('extra_args: --results=verified,unknown'), 'verified and unknown findings must be reported');
  assert.ok(!/^\s*(base|head):/m.test(secretJob), 'do not override the action event-aware base/head selection');
  assert.ok(workflow.includes('    - cron:'), 'scheduled scans must remain enabled for full-history review');
});
