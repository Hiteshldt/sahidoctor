import { describe, expect, it } from 'vitest';
import { ownBookings } from '@/lib/store';
import type { Booking } from '@/types';

const b = (id: string, patientPhone?: string): Booking => ({
  id, doctorId: 'd1', date: '2026-12-01', time: '10:00', patientName: 'X', patientPhone,
  fee: 500, platformFee: 19, total: 519, method: 'upi', status: 'confirmed', createdAt: '2026-11-30T10:00:00Z',
});

describe('patient bookings', () => {
  const all = [b('SD1', '9000000001'), b('SD2', '9000000002'), b('WK1', '9876543210'), b('SDOLD'), b('WKOLD')];

  it('shows only the signed-in patient’s own bookings', () => {
    expect(ownBookings(all, { name: 'A', phone: '9000000001' }).map((x) => x.id)).toEqual(['SD1', 'SDOLD']);
  });

  it('never shows clinic walk-ins of other people', () => {
    expect(ownBookings(all, { name: 'B', phone: '9000000002' }).map((x) => x.id)).not.toContain('WK1');
  });

  it('a walk-in made with the patient’s own number is theirs', () => {
    expect(ownBookings(all, { name: 'C', phone: '9876543210' }).map((x) => x.id)).toContain('WK1');
  });

  it('nothing when signed out', () => {
    expect(ownBookings(all, null)).toEqual([]);
  });
});
