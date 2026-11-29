import type { TeamId } from './gameMode.ts';
import { pairUpPlayers } from './partnerHelpers.ts';
import { subjectIndexes } from './partnerRules.ts';
import { SUBJECT_PLACEHOLDER, fillSubject } from './questionBank.ts';

// Data minimal pemain untuk menentukan subjek dan pasangan pada ronde kuis.
export interface PartnerPlayerInfo {
  readonly id: string;
  readonly displayName: string;
  readonly team: TeamId | null;
}

// Hasil penentuan subjek dan pasangan aktif untuk pemain saat ini.
export interface ResolvedRoundSubject {
  readonly subjectId: string;
  readonly subjectName: string;
  readonly partnerId: string;
  readonly partnerName: string;
  readonly isCurrentPlayerSubject: boolean;
}

// Hasil pencarian pasangan pemain saat ini beserta timnya.
export interface ResolvedPartner {
  readonly partnerId: string;
  readonly partnerName: string;
  readonly team: TeamId;
}

// Mengganti seluruh penanda {subject} dengan kapitalisasi otomatis di awal kalimat.
export function formatSubjectText(template: string, replacement: string): string {
  if (!template.includes(SUBJECT_PLACEHOLDER)) {
    return template;
  }
  const capitalized =
    replacement.length > 0
      ? replacement.charAt(0).toUpperCase() + replacement.slice(1)
      : replacement;
  const withSentenceStart = template.replace(
    /(^|[.!?]\s+)\{subject\}/g,
    (_match, prefix: string) => `${prefix}${capitalized}`,
  );
  return fillSubject(withSentenceStart, replacement);
}

// Mengganti penanda {subject} pada teks konteks opsional, mengembalikan null bila kosong.
export function formatOptionalSubjectText(
  template: string | null | undefined,
  subjectName: string,
): string | null {
  if (!template) return null;
  return formatSubjectText(template, subjectName);
}

// Menentukan pasangan pemain saat ini untuk room 2 pemain atau 4 pemain bertim. O(n)
export function resolvePartnerForPlayer(
  players: readonly PartnerPlayerInfo[],
  currentPlayerId: string,
): ResolvedPartner | null {
  const pairs = pairUpPlayers(players);
  if (pairs.length === 0) return null;

  const byId = new Map(players.map((p) => [p.id, p]));
  const myPair = pairs.find(
    (pair) => pair.members[0].id === currentPlayerId || pair.members[1].id === currentPlayerId,
  );
  if (!myPair) return null;

  const partnerCandidate =
    myPair.members[0].id === currentPlayerId ? myPair.members[1] : myPair.members[0];
  const partner = byId.get(partnerCandidate.id);
  if (!partner) return null;

  return {
    partnerId: partner.id,
    partnerName: partner.displayName,
    team: myPair.team,
  };
}

// Menentukan subjek bergantian dan pasangan pemain saat ini pada ronde tertentu. O(n)
export function resolveRoundSubject(
  players: readonly PartnerPlayerInfo[],
  roundNo: number,
  currentPlayerId: string,
): ResolvedRoundSubject | null {
  const pairs = pairUpPlayers(players);
  if (pairs.length === 0) return null;

  const byId = new Map(players.map((p) => [p.id, p]));
  const myPair = pairs.find(
    (pair) => pair.members[0].id === currentPlayerId || pair.members[1].id === currentPlayerId,
  );
  if (!myPair) return null;

  const first = byId.get(myPair.members[0].id);
  const second = byId.get(myPair.members[1].id);
  if (!first || !second) return null;

  const [subjectIdx] = subjectIndexes('ALTERNATE', roundNo);
  const subject = subjectIdx === 0 ? first : second;
  const partner = first.id === currentPlayerId ? second : first;

  return {
    subjectId: subject.id,
    subjectName: subject.displayName,
    partnerId: partner.id,
    partnerName: partner.displayName,
    isCurrentPlayerSubject: subject.id === currentPlayerId,
  };
}
