import { resolveReconnectRoute } from './reconnectRoute';

describe('resolveReconnectRoute', () => {
  it('memilih rute aktif yang sesuai dengan status snapshot room setelah sambung ulang', () => {
    expect(resolveReconnectRoute(null)).toBe('/');
    expect(resolveReconnectRoute({ code: 'ABC234', status: 'LOBBY' })).toBe('/lobby/ABC234');
    expect(resolveReconnectRoute({ code: 'ABC234', status: 'COUNTDOWN' })).toBe(
      '/game/ABC234/countdown',
    );
    expect(resolveReconnectRoute({ code: 'ABC234', status: 'QUESTION' })).toBe(
      '/game/ABC234/question',
    );
    expect(resolveReconnectRoute({ code: 'ABC234', status: 'REVEAL' })).toBe(
      '/game/ABC234/round-result',
    );
    expect(resolveReconnectRoute({ code: 'ABC234', status: 'FINISHED' })).toBe(
      '/game/ABC234/final-result',
    );
  });
});
