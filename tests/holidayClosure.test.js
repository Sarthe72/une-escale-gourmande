import test from 'node:test';
import assert from 'node:assert/strict';
import {availableHolidayPickups} from '../src/lib/holidayOrders.js';
const config={HOLIDAY_DEADLINE_CHRISTMAS:'2026-12-21T23:59:00+01:00',HOLIDAY_DEADLINE_NEWYEAR:'2026-12-28T23:59:00+01:00'};
test('la dernière clôture retire tous les retraits, y compris ceux de janvier',()=>{
 assert.equal(availableHolidayPickups(config,Date.parse('2026-12-21T23:58:59+01:00')).length,5);
 assert.equal(availableHolidayPickups(config,Date.parse('2026-12-21T23:59:00+01:00')).length,3);
 assert.equal(availableHolidayPickups(config,Date.parse('2026-12-28T23:58:59+01:00')).length,3);
 assert.equal(availableHolidayPickups(config,Date.parse('2026-12-28T23:59:00+01:00')).length,0);
 assert.equal(availableHolidayPickups(config,Date.parse('2027-01-01T10:00:00+01:00')).length,0);
});
