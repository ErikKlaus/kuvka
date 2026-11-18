import { buildInviteLink, parseInviteLink } from './routes';

test('parses a valid invite link', () => {
  expect(parseInviteLink('kuvka://r/ABC234')).toBe('ABC234');
  expect(parseInviteLink(buildInviteLink('K7P9QW'))).toBe('K7P9QW');
});

test('rejects a code that is not exactly 6 allowed characters', () => {
  expect(parseInviteLink('kuvka://r/ABC23')).toBeNull();
  expect(parseInviteLink('kuvka://r/ABC2345')).toBeNull();
  expect(parseInviteLink('kuvka://r/ABC0O1')).toBeNull();
  expect(parseInviteLink('kuvka://r/abc234')).toBeNull();
});

test('ignores links with extra parameters or another scheme', () => {
  expect(parseInviteLink('kuvka://r/ABC234?utm=x')).toBeNull();
  expect(parseInviteLink('https://r/ABC234')).toBeNull();
});
