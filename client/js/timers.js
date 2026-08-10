/* ==========================================================================
   LIVE TIMERS ENGINE - ADNAN JAFFARI
   Life Timer (Born 11 Aug 1997) & Time Together Counter (15/17 Feb 2025)
   ========================================================================== */

(function () {
  const BIRTH_DATE = new Date('1997-08-11T00:00:00');
  const TOGETHER_DATE = new Date('2025-02-15T00:00:00');

  function getNextBirthday(now) {
    const year = now.getFullYear();
    let next = new Date(year, 7, 11, 0, 0, 0); // August is month index 7
    if (next.getTime() <= now.getTime()) {
      next = new Date(year + 1, 7, 11, 0, 0, 0);
    }
    return next;
  }

  function updateCountdown(now) {
    const next = getNextBirthday(now);
    const diff = next.getTime() - now.getTime();

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    setElementText('countdown-days', days);
    setElementText('countdown-hours', String(hours).padStart(2, '0'));
    setElementText('countdown-minutes', String(minutes).padStart(2, '0'));
    setElementText('countdown-seconds', String(seconds).padStart(2, '0'));
  }

  function updateTimers() {
    const now = new Date();
    updateCountdown(now);

    // 1. Life Timer Calculation
    const lifeDiffMs = now.getTime() - BIRTH_DATE.getTime();

    const lifeYears = Math.floor(lifeDiffMs / (1000 * 60 * 60 * 24 * 365.25));
    const lifeDays = Math.floor(lifeDiffMs / (1000 * 60 * 60 * 24));
    const lifeHours = Math.floor(lifeDiffMs / (1000 * 60 * 60));
    const lifeMinutes = Math.floor(lifeDiffMs / (1000 * 60));
    const lifeSeconds = Math.floor(lifeDiffMs / 1000);
    const lifeMs = lifeDiffMs % 1000;

    // Update DOM elements if present
    setElementText('life-years', lifeYears);
    setElementText('life-days', lifeDays.toLocaleString());
    setElementText('life-hours', lifeHours.toLocaleString());
    setElementText('life-minutes', lifeMinutes.toLocaleString());
    setElementText('life-seconds', lifeSeconds.toLocaleString());
    setElementText('life-ms', String(lifeMs).padStart(3, '0'));

    // 2. Time Together Calculation (Since 15 Feb 2025)
    const togetherDiffMs = now.getTime() - TOGETHER_DATE.getTime();

    const togetherDays = Math.floor(togetherDiffMs / (1000 * 60 * 60 * 24));
    const togetherHours = Math.floor((togetherDiffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const togetherMinutes = Math.floor((togetherDiffMs % (1000 * 60 * 60)) / (1000 * 60));
    const togetherSeconds = Math.floor((togetherDiffMs % (1000 * 60)) / 1000);
    const togetherMs = togetherDiffMs % 1000;

    const togetherMonths = Math.floor(togetherDays / 30.4375);

    setElementText('together-months', togetherMonths);
    setElementText('together-days', togetherDays);
    setElementText('together-hours', String(togetherHours).padStart(2, '0'));
    setElementText('together-minutes', String(togetherMinutes).padStart(2, '0'));
    setElementText('together-seconds', String(togetherSeconds).padStart(2, '0'));
    setElementText('together-ms', String(togetherMs).padStart(3, '0'));

    requestAnimationFrame(updateTimers);
  }

  function setElementText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  document.addEventListener('DOMContentLoaded', () => {
    requestAnimationFrame(updateTimers);
  });
})();
