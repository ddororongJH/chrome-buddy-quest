import { describe, expect, it } from 'vitest';
import { HAR_SOURCES, buildHar, requestsFor } from './harSources';

describe('practice HAR files', () => {
  it('builds a HAR 1.2 log whose data sits where each site type sends it', () => {
    for (const source of HAR_SOURCES) {
      const har = JSON.parse(buildHar(source, requestsFor(source)));
      expect(har.log.version).toBe('1.2');
      const carrier = har.log.entries.find((e: { response: { content: { mimeType: string } } }) => e.response.content.mimeType === (source.dataIn === 'xhr' ? 'application/json' : 'text/html'));
      expect(carrier.response.content.text).toContain(source.rows[0][0]);
      if (source.dataIn === 'xhr') expect(har.log.entries[0].response.content.text).not.toContain(source.rows[0][0]);
    }
  });
  it('never writes cookie or authorization headers', () => {
    for (const source of HAR_SOURCES) expect(buildHar(source, requestsFor(source)).toLowerCase()).not.toMatch(/"name": "(cookie|set-cookie|authorization)"/);
  });
});
