import { fireEvent, render, screen } from '@testing-library/react-native';

import { COPY } from '@copy/copy';
import { QuestionScreen } from './QuestionScreen';

const CHOICES = [
  { id: 'c1', text: 'Merkurius' },
  { id: 'c2', text: 'Venus' },
  { id: 'c3', text: 'Mars' },
  { id: 'c4', text: 'Bumi' },
];

describe('QuestionScreen', () => {
  it('locks the card instantly on tap and shows a plain pink-100 box when image fails', async () => {
    const onSelect = jest.fn();
    const now = Date.now();
    await render(
      <QuestionScreen
        roundNo={1}
        totalRounds={10}
        text="Planet terdekat dari Matahari?"
        choices={CHOICES}
        imageUrl="https://assets.example/flags/jp.svg"
        answersOpenMs={now}
        deadlineMs={now + 10000}
        durationMs={10000}
        onSelectChoice={onSelect}
      />,
    );

    expect(screen.queryByTestId('mascot-kuvi')).toBeNull();

    await fireEvent.press(screen.getByTestId('answer-card-A'));
    await fireEvent.press(screen.getByTestId('answer-card-B'));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith('c1');

    await fireEvent(screen.getByTestId('question-image'), 'error');
    expect(screen.getByTestId('question-image-fallback')).toBeTruthy();
  });

  it('renders M1 score pill, category pill, Locked in footer, and M2 Survival players list', async () => {
    const now = Date.now();
    const players = [
      { id: 'p1', displayName: 'Sari', isBot: false, score: 340, lives: 3 },
      { id: 'p2', displayName: 'Mochi', isBot: true, score: 210, lives: 1 },
    ];
    const { rerender } = await render(
      <QuestionScreen
        mode="SPEED_BATTLE"
        modeLabel="Speed Battle"
        categoryLabel="General Knowledge"
        roundNo={3}
        totalRounds={10}
        myScore={340}
        currentPlayerId="p1"
        players={players}
        text="Candi Borobudur ada di provinsi mana?"
        choices={CHOICES}
        answersOpenMs={now}
        deadlineMs={now + 10000}
        durationMs={10000}
        onSelectChoice={jest.fn()}
      />,
    );

    expect(screen.getByTestId('question-score-pill')).toBeTruthy();
    expect(screen.getByTestId('question-category-pill')).toBeTruthy();
    expect(screen.getByTestId('question-locked-footer')).toBeTruthy();

    await rerender(
      <QuestionScreen
        mode="SPEED_BATTLE"
        modeLabel="Speed Battle"
        categoryLabel="General Knowledge"
        roundNo={3}
        totalRounds={10}
        myScore={340}
        currentPlayerId="p1"
        players={players}
        lockedPlayerIds={['p1', 'p2']}
        text="Candi Borobudur ada di provinsi mana?"
        choices={CHOICES}
        answersOpenMs={now}
        deadlineMs={now + 10000}
        durationMs={10000}
        onSelectChoice={jest.fn()}
      />,
    );
    expect(screen.getByTestId('question-locked-count').props.children).toBe(
      '2 dari 2 pemain udah jawab',
    );

    await rerender(
      <QuestionScreen
        mode="SURVIVAL"
        modeLabel="Survival"
        categoryLabel="Guess the Country"
        roundNo={6}
        totalRounds={15}
        myLives={2}
        maxLives={3}
        currentPlayerId="p1"
        players={players}
        text="Ibu kota Jepang?"
        choices={CHOICES}
        answersOpenMs={now}
        deadlineMs={now + 10000}
        durationMs={10000}
        onSelectChoice={jest.fn()}
      />,
    );

    expect(screen.getByTestId('question-lives-pill')).toBeTruthy();
    expect(screen.getByTestId('survival-players-list')).toBeTruthy();
  });

  it('blocks taps during Study Case read time and shows Time Up banner', async () => {
    const onSelect = jest.fn();
    const now = Date.now();
    await render(
      <QuestionScreen
        roundNo={2}
        totalRounds={10}
        isStudyCase
        context="Cerita situasi pendek yang butuh waktu baca 6 detik sebelum opsi terbuka."
        text="Langkah paling aman?"
        choices={CHOICES}
        answersOpenMs={now + 6000}
        deadlineMs={now + 36000}
        durationMs={30000}
        onSelectChoice={onSelect}
      />,
    );

    await fireEvent.press(screen.getByTestId('answer-card-A'));
    expect(onSelect).not.toHaveBeenCalled();

    await render(
      <QuestionScreen
        roundNo={2}
        totalRounds={10}
        text="Ibu kota Jepang?"
        choices={CHOICES}
        answersOpenMs={now}
        deadlineMs={now}
        durationMs={10000}
        isTimeUp
        onSelectChoice={onSelect}
      />,
    );
    expect(screen.getByText(COPY.timeUp.banner)).toBeTruthy();
  });

  it('renders ThisOrThatView for THIS_OR_THAT, HeartToHeartView for HEART_TO_HEART, and KnowYourPartnerView for KNOW_YOUR_PARTNER', async () => {
    const onSelect = jest.fn();
    const onSubmitDualAnswers = jest.fn();
    const now = Date.now();
    const { rerender } = await render(
      <QuestionScreen
        mode="THIS_OR_THAT"
        modeLabel="This or That"
        categoryLabel="Daily Vibes"
        roundNo={1}
        totalRounds={10}
        text="Pantai atau gunung?"
        choices={[
          { id: 'o1', text: 'Pantai' },
          { id: 'o2', text: 'Gunung' },
        ]}
        answersOpenMs={now}
        deadlineMs={now + 10000}
        durationMs={10000}
        onSelectChoice={onSelect}
      />,
    );

    expect(screen.getByTestId('this-or-that-view')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('this-or-that-first'));
    expect(onSelect).toHaveBeenCalledWith('o1');

    onSelect.mockClear();
    await rerender(
      <QuestionScreen
        mode="HEART_TO_HEART"
        modeLabel="Heart to Heart"
        categoryLabel="Relationship"
        heartToHeartStep={1}
        heartToHeartSelectedId={null}
        roundNo={1}
        totalRounds={10}
        text="Kalau lagi kangen, kamu biasanya ngapain?"
        choices={CHOICES}
        answersOpenMs={now}
        deadlineMs={now + 30000}
        durationMs={30000}
        onSelectChoice={onSelect}
      />,
    );

    expect(screen.getByTestId('heart-to-heart-view')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('answer-card-B'));
    expect(onSelect).toHaveBeenCalledWith('c2');

    await rerender(
      <QuestionScreen
        mode="KNOW_YOUR_PARTNER"
        modeLabel="Know Your Partner"
        categoryLabel="Relationship"
        partnerName="Sari"
        partnerQuestionText="Kalau lagi bad mood, Sari paling butuh apa?"
        context="Kalian baru pulang kerja dan lagi capek banget."
        currentPlayerId="p1"
        players={[
          { id: 'p1', displayName: 'Budi', isBot: false, score: 100, lives: 3 },
          { id: 'p2', displayName: 'Sari', isBot: false, score: 100, lives: 3 },
        ]}
        roundNo={1}
        totalRounds={10}
        text="Kalau lagi bad mood, kamu paling butuh apa?"
        choices={CHOICES}
        answersOpenMs={now}
        deadlineMs={now + 15000}
        durationMs={15000}
        onSelectChoice={onSelect}
        onSubmitDualAnswers={onSubmitDualAnswers}
      />,
    );

    expect(screen.getByTestId('know-your-partner-view')).toBeTruthy();
    expect(screen.getByText('Kalian baru pulang kerja dan lagi capek banget.')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('kyp-my-card-A'));
    await fireEvent.press(screen.getByTestId('kyp-guess-card-D'));
    await fireEvent.press(screen.getByTestId('kyp-submit-btn'));
    expect(onSubmitDualAnswers).toHaveBeenCalledWith('c1', 'c4');

    await rerender(
      <QuestionScreen
        mode="KNOW_YOUR_PARTNER"
        modeLabel="Know Your Partner"
        categoryLabel="Relationship"
        partnerName="Sari"
        partnerQuestionText="Kalau lagi bad mood, Sari paling butuh apa?"
        isDualLocked
        currentPlayerId="p1"
        players={[
          { id: 'p1', displayName: 'Budi', isBot: false, score: 100, lives: 3 },
          { id: 'p2', displayName: 'Sari', isBot: false, score: 100, lives: 3 },
        ]}
        roundNo={1}
        totalRounds={10}
        text="Kalau lagi bad mood, kamu paling butuh apa?"
        choices={CHOICES}
        answersOpenMs={now}
        deadlineMs={now + 15000}
        durationMs={15000}
        onSelectChoice={onSelect}
        onSubmitDualAnswers={onSubmitDualAnswers}
      />,
    );

    expect(screen.getByTestId('question-locked-count').props.children).toBe(
      '1 dari 2 pemain udah jawab',
    );
  });

  it('hides TimerBar and suppresses untimed, Study Case, and Mixed labels in-game for KNOW_YOUR_PARTNER and HEART_TO_HEART', async () => {
    const onExpire = jest.fn();
    const now = Date.now();
    const { rerender } = await render(
      <QuestionScreen
        mode="KNOW_YOUR_PARTNER"
        modeLabel="Know Your Partner"
        categoryLabel="Mixed"
        isStudyCase
        partnerName="Sari"
        partnerQuestionText="Kalau lagi bad mood, Sari paling butuh apa?"
        roundNo={1}
        totalRounds={10}
        text="Kalau lagi bad mood, kamu paling butuh apa?"
        choices={CHOICES}
        answersOpenMs={now}
        deadlineMs={null}
        durationMs={null}
        onSelectChoice={jest.fn()}
        onSubmitDualAnswers={jest.fn()}
        onExpire={onExpire}
      />,
    );

    expect(screen.queryByTestId('timer-bar')).toBeNull();
    expect(screen.queryByTestId('read-time-banner')).toBeNull();
    expect(screen.queryByTestId('question-untimed-badge')).toBeNull();
    expect(screen.queryByTestId('question-category-pill')).toBeNull();
    expect(screen.queryByText('Tanpa timer · Jawab santai')).toBeNull();
    expect(screen.queryByText(COPY.studyCase.chip)).toBeNull();
    expect(screen.queryByText('Mixed')).toBeNull();
    expect(onExpire).not.toHaveBeenCalled();

    await rerender(
      <QuestionScreen
        mode="HEART_TO_HEART"
        modeLabel="Heart to Heart"
        categoryLabel="Mixed"
        heartToHeartStep={1}
        heartToHeartSelectedId={null}
        isStudyCase
        roundNo={1}
        totalRounds={10}
        text="Kalau lagi kangen, kamu biasanya ngapain?"
        choices={CHOICES}
        answersOpenMs={now}
        deadlineMs={null}
        durationMs={null}
        onSelectChoice={jest.fn()}
        onExpire={onExpire}
      />,
    );

    expect(screen.queryByTestId('timer-bar')).toBeNull();
    expect(screen.queryByTestId('read-time-banner')).toBeNull();
    expect(screen.queryByTestId('question-untimed-badge')).toBeNull();
    expect(screen.queryByTestId('question-category-pill')).toBeNull();
    expect(screen.queryByText(COPY.studyCase.chip)).toBeNull();
    expect(screen.queryByText('Mixed')).toBeNull();
    expect(onExpire).not.toHaveBeenCalled();
  });
});
