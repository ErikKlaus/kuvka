import { COPY } from '@copy/copy';
import { AppError, toAppError } from './appError';

describe('AppError and toAppError', () => {
  it('maps a Supabase error to a coded AppError', () => {
    const err = toAppError({ code: 'ROOM_FULL', message: 'ROOM_FULL' });
    expect(err).toBeInstanceOf(AppError);
    expect(err.code).toBe('ROOM_FULL');
    expect(err.userMessage).toBe(COPY.errorCodeToCopy.ROOM_FULL);

    const locked = toAppError({ message: 'RPC failed: ROOM_LOCKED' });
    expect(locked.code).toBe('ROOM_LOCKED');

    const rateLimited = toAppError({ code: 'RATE_LIMITED' });
    expect(rateLimited.code).toBe('RATE_LIMITED');
  });

  it('unknown code falls back to SERVER_ERROR', () => {
    const err = toAppError({ code: 'UNKNOWN_XYZ', message: 'something broke' });
    expect(err.code).toBe('SERVER_ERROR');
    expect(err.userMessage).toBe(COPY.errorCodeToCopy.SERVER_ERROR);
  });
});
