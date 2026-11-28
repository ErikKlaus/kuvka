import type { GameMode, TeamId } from './gameMode.ts';
import { isDetailPrivate } from './partnerRules.ts';
import { fillSubject } from './questionBank.ts';

export interface PairCandidate {
  readonly id: string;
  readonly team: TeamId | null;
}

export interface PlayerPair {
  readonly team: TeamId;
  readonly members: readonly [PairCandidate, PairCandidate];
}

// Isi penanda {subject} dengan "kamu" bagi subjek dan nama pasangan bagi penebak. O(n)
export function fillSubjectForViewer(
  template: string,
  viewerId: string,
  subjectId: string,
  subjectName: string,
): string {
  const replacement = viewerId === subjectId ? 'kamu' : subjectName;
  return fillSubject(template, replacement);
}

// Pasangkan 2 atau 4 pemain manusia ke pasangan tim A (dan B) sesuai aturan bagian 4.2. O(n)
export function pairUpPlayers(players: readonly PairCandidate[]): readonly PlayerPair[] {
  if (players.length === 2) {
    const [first, second] = players;
    if (!first || !second) return [];
    return [{ team: 'A', members: [first, second] }];
  }

  if (players.length !== 4) {
    return [];
  }

  const teamA = players.filter((p) => p.team === 'A');
  const teamB = players.filter((p) => p.team === 'B');
  const unassigned = players.filter((p) => p.team === null);

  for (const p of unassigned) {
    if (teamA.length < 2) teamA.push(p);
    else if (teamB.length < 2) teamB.push(p);
  }

  const pairs: PlayerPair[] = [];
  if (teamA.length === 2 && teamA[0] && teamA[1]) {
    pairs.push({ team: 'A', members: [teamA[0], teamA[1]] });
  }
  if (teamB.length === 2 && teamB[0] && teamB[1]) {
    pairs.push({ team: 'B', members: [teamB[0], teamB[1]] });
  }
  return pairs;
}

// Periksa apakah rincian jawaban pasangan harus dirahasiakan dari tim lain. O(1)
export function shouldHidePartnerDetail(mode: GameMode, playerCount: number): boolean {
  return isDetailPrivate(mode, playerCount);
}
