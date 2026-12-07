import React, { useState, useEffect, useRef } from 'react';
import '../styles/CountdownTimer.css';

/**
 * parseWeddingDate
 *
 * Safely parses an ISO 8601 date string with explicit offset.
 * Returns a Date object or null if invalid/missing.
 *
 * We rely on the config supplying a string like "2027-02-14T10:30:00+05:30"
 * which all modern browsers parse unambiguously.
 */
function parseWeddingDate(isoString) {
  if (!isoString) return null;
  const d = new Date(isoString);
  if (isNaN(d.getTime())) return null;
  return d;
}

/**
 * calculateTimeLeft
 *
 * Returns an object with { days, hours, minutes, seconds }
 * representing time remaining until `targetDate`.
 * Returns null if the target date has already passed or is invalid.
 */
function calculateTimeLeft(targetDate) {
  if (!targetDate) return null;
  const now = Date.now();
  const diff = targetDate.getTime() - now;
  if (diff <= 0) return null;

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds };
}

/**
 * pad — zero-pad a number to 2 digits
 */
function pad(n) {
  return String(n).padStart(2, '0');
}

/**
 * CountdownTimer
 *
 * Real-time countdown to the wedding ceremony date.
 * - Reads dateTimeISO from ceremony config (must be ISO 8601 with explicit offset).
 * - Updates every second.
 * - Shows a placeholder when date is not configured.
 * - Shows a "The special day is here!" message when the date has passed.
 * - Cleans up the interval on unmount.
 *
 * Props:
 *   config — the full weddingConfig object
 */
export default function CountdownTimer({ config }) {
  const targetDate = parseWeddingDate(config.ceremony.dateTimeISO);
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(targetDate));
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!targetDate) return; // No date configured — no interval needed

    // Initial calculation
    setTimeLeft(calculateTimeLeft(targetDate));

    intervalRef.current = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);

    return () => {
      clearInterval(intervalRef.current);
    };
  }, [config.ceremony.dateTimeISO]);

  const isComplete = targetDate && timeLeft === null;
  const isPending = !targetDate;

  return (
    <section className="countdown" aria-label="Wedding countdown timer">
      <div className="container countdown__inner">
        <span className="countdown__eyebrow">Counting Down</span>
        <p className="countdown__title">
          {isPending
            ? 'Save the Date'
            : isComplete
              ? 'The Special Day Is Here'
              : `Until ${config.groom.name} & ${config.bride.name} say "I Do"`}
        </p>

        {isPending && (
          <div className="countdown__placeholder" role="status" aria-live="polite">
            <p className="countdown__placeholder-text">Date to be announced</p>
            <p className="countdown__placeholder-sub">
              The countdown will begin once the date is confirmed
            </p>
          </div>
        )}

        {isComplete && (
          <p className="countdown__complete" role="status" aria-live="polite">
            🎉 The special day is here!
          </p>
        )}

        {!isPending && !isComplete && timeLeft && (
          <div
            className="countdown__timer"
            role="timer"
            aria-live="off"
            aria-label={`${timeLeft.days} days, ${timeLeft.hours} hours, ${timeLeft.minutes} minutes, ${timeLeft.seconds} seconds remaining`}
          >
            <div className="countdown__unit">
              <span className="countdown__number">{pad(timeLeft.days)}</span>
              <span className="countdown__label">Days</span>
            </div>

            <span className="countdown__separator" aria-hidden="true">:</span>

            <div className="countdown__unit">
              <span className="countdown__number">{pad(timeLeft.hours)}</span>
              <span className="countdown__label">Hours</span>
            </div>

            <span className="countdown__separator" aria-hidden="true">:</span>

            <div className="countdown__unit">
              <span className="countdown__number">{pad(timeLeft.minutes)}</span>
              <span className="countdown__label">Minutes</span>
            </div>

            <span className="countdown__separator" aria-hidden="true">:</span>

            <div className="countdown__unit">
              <span className="countdown__number">{pad(timeLeft.seconds)}</span>
              <span className="countdown__label">Seconds</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

