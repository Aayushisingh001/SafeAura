import test from 'node:test';import assert from 'node:assert/strict';import {scan,redact,password,upi} from './engine.mjs';test('scam indicators',()=>assert.ok(scan('urgent OTP http://example.com').length>=3));test('neutral text',()=>assert.deepEqual(scan('Hello friend'),[]));test('redaction',()=>assert.equal(redact('a@example.com 9876543210'),'[email] [phone]'));test('password',()=>assert.ok(password('123456').advice.length>=3));test('UPI',()=>assert.equal(upi('upi://pay?pa=test%40bank').recipient,'test@bank'));test('reject non UPI',()=>assert.throws(()=>upi('https://example.com')));

import {fileScreen} from './engine.mjs';
test('OTP masking',()=>assert.equal(redact('My OTP is 123456'),'My OTP is [hidden]'));
test('file screening',()=>assert.ok(fileScreen('invoice.pdf.exe',new Uint8Array([77,90])).flags.length>=2));
test('mismatch',()=>assert.ok(fileScreen('photo.png',new Uint8Array([77,90])).flags.length>=2));
test('test marker',()=>assert.ok(fileScreen('sample.txt',new TextEncoder().encode('EICAR-STANDARD-ANTIVIRUS-TEST-FILE')).flags.length));
test('reject wrong UPI action',()=>assert.throws(()=>upi('upi://other?pa=a@b')));
