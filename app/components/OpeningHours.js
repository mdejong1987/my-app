"use client";

import { useSyncExternalStore } from "react";
import Icon from "@/app/components/Icon";

// day volgt Date.getDay(): 0 = zondag, 1 = maandag, ...
// Dagen zonder open/close zijn de hele dag gesloten.
const openingHours = [
  { day: 1, label: "Maandag", open: "08:00", close: "18:00", hasLunch: true },
  { day: 2, label: "Dinsdag", open: "08:00", close: "18:00", hasLunch: true },
  { day: 3, label: "Woensdag", open: "08:00", close: "18:00", hasLunch: true },
  { day: 4, label: "Donderdag", open: "08:00", close: "18:00", hasLunch: true },
  { day: 5, label: "Vrijdag", open: "08:00", close: "18:00", hasLunch: true },
  { day: 6, label: "Zaterdag" },
  { day: 0, label: "Zondag" },
];

const LUNCH_START = "12:15";
const LUNCH_END = "13:00";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const toMinutes = (time) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};
const findDay = (day) => openingHours.find((d) => d.day === day);

// Wanneer gaan we weer open? Geeft bv. "vandaag om 08:00", "morgen om 08:00"
// of "maandag om 08:00" terug.
function getNextOpening(day, now) {
  const today = findDay(day);
  if (today.open && now < toMinutes(today.open)) {
    return `vandaag om ${today.open}`;
  }
  for (let offset = 1; offset <= 7; offset++) {
    const next = findDay((day + offset) % 7);
    if (next.open) {
      const when = offset === 1 ? "morgen" : next.label.toLowerCase();
      return `${when} om ${next.open}`;
    }
  }
  return "";
}

// Huidige dag en status in Nederlandse tijd, ongeacht de tijdzone van de
// bezoeker. Geeft een string terug ("dag|status|heropening") zodat
// useSyncExternalStore alleen opnieuw rendert als er echt iets verandert.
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
  const today = findDay(day);

  let status = "closed";
  if (today.open && now >= toMinutes(today.open) && now < toMinutes(today.close)) {
    const isLunch =
      today.hasLunch &&
      now >= toMinutes(LUNCH_START) &&
      now < toMinutes(LUNCH_END);
    status = isLunch ? "lunch" : "open";
  }

  const nextOpening = status === "closed" ? getNextOpening(day, now) : "";
  return `${day}|${status}|${nextOpening}`;
}

// Elke 30 seconden opnieuw kijken, zodat de status (en de dag na
// middernacht) ook bijwerkt als de pagina open blijft staan.
function subscribe(callback) {
  const interval = setInterval(callback, 30_000);
  return () => clearInterval(interval);
}

const getServerSnapshot = () => null;

const BADGES = { open: "Vandaag", lunch: "Lunchpauze", closed: "Gesloten" };

// Kleuren van de rij "vandaag": blauw = open, oranje = lunchpauze (valt direct
// op dat we even weg zijn), grijs = gesloten.
const TODAY_ROW = {
  open: "bg-brand",
  lunch: "bg-[#e8890c]",
  closed: "bg-[#5a5f66]",
};
const TODAY_BADGE = {
  open: "text-brand",
  lunch: "text-[#b86a00]",
  closed: "text-[#5a5f66]",
};
const NOTICE = {
  lunch: "border-[#e8890c] bg-[#fff3e0] text-[#7a4500]",
  closed: "border-[#5a5f66] bg-[#eceef1] text-[#363a40]",
};

export default function OpeningHours() {
  // Op de server geen status (null), op de client de echte:
  // zo blijven server- en client-HTML gelijk bij hydratie.
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const [todayValue, status, nextOpening] = snapshot
    ? snapshot.split("|")
    : [null, null, ""];
  const today = todayValue === null ? null : Number(todayValue);

  return (
    <div className="text-xl">
      <ul className="max-w-[420px]">
        {openingHours.map(({ day, label, open, close }, index) => {
          const isToday = day === today;
          // Scheidingslijn tussen rijen, behalve rond de gekleurde rij van vandaag.
          const hasDivider =
            index > 0 && !isToday && openingHours[index - 1].day !== today;
          return (
            <li
              key={day}
              className={`flex items-center justify-between gap-4 px-3 py-[0.4rem] ${
                hasDivider ? "border-t border-black/6" : ""
              } ${isToday ? `rounded-xl font-bold text-white ${TODAY_ROW[status]}` : ""}`}
              aria-current={isToday ? "date" : undefined}
            >
              <span className="inline-flex items-center">
                {label}
                {isToday && (
                  <span
                    className={`ml-2 rounded-full bg-white px-[0.5em] py-[0.15em] text-[0.7em] leading-[1.2] font-semibold uppercase ${TODAY_BADGE[status]}`}
                  >
                    {BADGES[status]}
                  </span>
                )}
              </span>
              <span className="whitespace-nowrap">
                {open ? `${open} - ${close}` : "Gesloten"}
              </span>
            </li>
          );
        })}
      </ul>
      <p
        className={`mt-3 max-w-[420px] px-3 text-base ${
          NOTICE[status]
            ? `rounded-md border-l-4 py-[0.6rem] font-semibold ${NOTICE[status]}`
            : ""
        }`}
        role="status"
      >
        {status === "closed" ? (
          <>
            <Icon name="moon" className="mr-2" />
            Nu gesloten, we zijn er weer <strong>{nextOpening}</strong>
          </>
        ) : status === "lunch" ? (
          <>
            <Icon name="cup-hot" className="mr-2" />
            Nu lunchpauze, vanaf <strong>{LUNCH_END}</strong> zijn we er weer
          </>
        ) : (
          <>
            <Icon name="cup-hot" className="mr-2" />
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
