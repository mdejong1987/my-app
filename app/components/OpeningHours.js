"use client";

import { useSyncExternalStore } from "react";

// day volgt Date.getDay(): 0 = zondag, 1 = maandag, ...
const openingHours = [
  { day: 1, label: "Maandag", hours: "08:00 - 18:00", hasLunch: true },
  { day: 2, label: "Dinsdag", hours: "08:00 - 18:00", hasLunch: true },
  { day: 3, label: "Woensdag", hours: "08:00 - 18:00", hasLunch: true },
  { day: 4, label: "Donderdag", hours: "08:00 - 18:00", hasLunch: true },
  { day: 5, label: "Vrijdag", hours: "08:00 - 18:00", hasLunch: true },
  { day: 6, label: "Zaterdag", hours: "Gesloten" },
  { day: 0, label: "Zondag", hours: "Gesloten" },
];

const LUNCH_START = "12:15";
const LUNCH_END = "13:00";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const toMinutes = (time) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

// Huidige dag en tijd in Nederlandse tijd, ongeacht de tijdzone van de bezoeker.
// Geeft een string terug ("dag|lunch") zodat useSyncExternalStore
// alleen opnieuw rendert als er echt iets verandert.
function getSnapshot() {
  const parts = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone: "Europe/Amsterdam",
  }).formatToParts(new Date());
  const get = (type) => parts.find((part) => part.type === type).value;

  const day = WEEKDAYS.indexOf(get("weekday"));
  const now = Number(get("hour")) * 60 + Number(get("minute"));
  const dayHasLunch = openingHours.some((d) => d.day === day && d.hasLunch);
  const isLunch =
    dayHasLunch && now >= toMinutes(LUNCH_START) && now < toMinutes(LUNCH_END);

  return `${day}|${isLunch ? 1 : 0}`;
}

// Elke 30 seconden opnieuw kijken, zodat de lunchpauze (en de dag na
// middernacht) ook bijwerkt als de pagina open blijft staan.
function subscribe(callback) {
  const interval = setInterval(callback, 30_000);
  return () => clearInterval(interval);
}

const getServerSnapshot = () => null;

export default function OpeningHours() {
  // Op de server geen status (null), op de client de echte:
  // zo blijven server- en client-HTML gelijk bij hydratie.
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const [today, isLunch] = snapshot
    ? snapshot.split("|").map(Number)
    : [null, 0];

  return (
    <div className="is-size-5">
      <ul className="opening-hours">
        {openingHours.map(({ day, label, hours }) => {
          const isToday = day === today;
          const isLunchNow = isToday && isLunch === 1;
          return (
            <li
              key={day}
              className={`opening-hours-row${isToday ? " is-today" : ""}${
                isLunchNow ? " is-lunch" : ""
              }`}
              aria-current={isToday ? "date" : undefined}
            >
              <span className="opening-hours-day">
                {label}
                {isToday && (
                  <span className="opening-hours-badge">
                    {isLunchNow ? "Lunchpauze" : "Vandaag"}
                  </span>
                )}
              </span>
              <span className="opening-hours-time">{hours}</span>
            </li>
          );
        })}
      </ul>
      <p
        className={`opening-hours-break${isLunch === 1 ? " is-active" : ""}`}
        role="status"
      >
        <i className="bi bi-cup-hot mr-2" aria-hidden="true"></i>
        {isLunch === 1 ? (
          <>
            Nu lunchpauze, vanaf <strong>{LUNCH_END}</strong> zijn we er weer
          </>
        ) : (
          <>
            Gesloten tijdens lunchpauze:{" "}
            <strong>
              {LUNCH_START} - {LUNCH_END}
            </strong>
          </>
        )}
      </p>
    </div>
  );
}
