// Offline test of the receive loop event parser: node test/parse-event-line.js
'use strict';

const assert = require('assert');
const {parseEventLine} = require('../src/vscptcp.js');

const guid = 'FF:FF:FF:FF:FF:FF:FF:FE:00:00:00:00:00:00:00:07';
const tsNs = 1796119201500000000n;  // 2026-12-01T10:00:01.5Z

// New string format: empty datetime, timestamp_ns in field 5
let ev = parseEventLine('96,10,6,0,,0x' + tsNs.toString(16) + ',' + guid + ',1,2');
assert.strictEqual(ev.timestamp_ns, tsNs);
assert.strictEqual(ev.vscpClass, 10);
assert.strictEqual(ev.vscpType, 6);
assert.deepStrictEqual(ev.data, [1, 2]);

// Legacy string format: datetime + relative timestamp in microseconds
ev = parseEventLine('96,10,6,0,2026-12-01T10:00:00Z,1500000,' + guid + ',1,2');
assert.strictEqual(ev.timestamp_ns, tsNs);

// JSON output is the VSCP JSON event schema with timestamp_ns as a string
assert.deepStrictEqual(JSON.parse(JSON.stringify(ev)), {
  head: 96, obid: 0, timestamp_ns: '0x' + tsNs.toString(16),
  class: 10, type: 6, guid: guid, data: [1, 2]
});

// Level I over Level II: the leading 16 byte GUID is removed from the data
ev = parseEventLine('96,522,6,0,,0x' + tsNs.toString(16) + ',' + guid + ',' +
                    new Array(16).fill(0).join(',') + ',1,2');
assert.deepStrictEqual(ev.data, [1, 2]);

console.log('parse-event-line: all tests passed');
