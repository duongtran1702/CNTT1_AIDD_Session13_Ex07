import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {filterBookingsByStatus} from '../src/booking-filter.js';

describe('filterBookingsByStatus', () => {
  it('filters all, booked, and cancelled bookings accurately', () => {
    const sample = [
      {id: 1, title: 'Lịch A', status: 'booked'},
      {id: 2, title: 'Lịch B', status: 'cancelled'},
      {id: 3, title: 'Lịch C', status: 'booked'},
    ];

    assert.deepEqual(filterBookingsByStatus(sample, 'all').map((b) => b.id), [1, 2, 3]);
    assert.deepEqual(filterBookingsByStatus(sample, 'booked').map((b) => b.id), [1, 3]);
    assert.deepEqual(filterBookingsByStatus(sample, 'cancelled').map((b) => b.id), [2]);
  });

  it('reflects status change immediately after a booking is cancelled', () => {
    const beforeCancel = [
      {id: 1, title: 'Họp nhóm tuần', status: 'booked'},
      {id: 2, title: 'Demo cho khách', status: 'booked'},
    ];
    assert.deepEqual(filterBookingsByStatus(beforeCancel, 'booked').map((b) => b.id), [1, 2]);

    const afterCancel = beforeCancel.map((b) => (b.id === 1 ? {...b, status: 'cancelled'} : b));
    assert.deepEqual(filterBookingsByStatus(afterCancel, 'booked').map((b) => b.id), [2]);
    assert.deepEqual(filterBookingsByStatus(afterCancel, 'cancelled').map((b) => b.id), [1]);
  });
});
