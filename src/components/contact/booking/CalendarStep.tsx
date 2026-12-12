import Icon from "@/components/ui/Icon";
import type { BookingHours } from "@/data/contact";
import { dayOpen, fmtDay, fmtLocal, fmtMonth, key, lastDayOf, parseKey, pktTime, slotsFor, type YMD } from "./time";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

type CalendarStepProps = {
  hidden: boolean;
  /** Null until the component has mounted in the browser (the calendar depends on the visitor's clock and locale). */
  today: YMD | null;
  view: { y: number; m: number };
  /** Meeting length the day grid was last drawn for (the grid is redrawn on month change and "Book another"). */
  calDur: number;
  /** Current meeting length (for the time slots). */
  dur: number;
  date: string | null;
  time: string | null;
  userTZ: string | null;
  onPrev: () => void;
  onNext: () => void;
  onPickDay: (k: string) => void;
  onPickTime: (iso: string) => void;
  /** Booking window and time zone (from the "contact" setting). */
  hours: BookingHours;
};

/** Step 2: month calendar (Mon-first) and the open times of the picked day. */
export default function CalendarStep(props: CalendarStepProps) {
  const { hidden, today, view, calDur, dur, date, time, userTZ, onPrev, onNext, onPickDay, onPickTime, hours } = props;
  const { y: vy, m: vm } = view;

  let days: React.ReactNode = null;
  let prevDisabled = false,
    nextDisabled = false;
  if (today) {
    const first = (new Date(Date.UTC(vy, vm, 1)).getUTCDay() + 6) % 7,
      count = new Date(Date.UTC(vy, vm + 1, 0)).getUTCDate();
    days = (
      <>
        {Array.from({ length: first }, (_, i) => (
          <span className="pad" key={"p" + i}></span>
        ))}
        {Array.from({ length: count }, (_, i) => {
          const d = i + 1,
            k = key(vy, vm, d);
          const isToday = vy === today.y && vm === today.m && d === today.d;
          return (
            <button
              key={k}
              type="button"
              data-k={k}
              aria-label={fmtDay.format(new Date(Date.UTC(vy, vm, d, 12)))}
              disabled={!dayOpen(vy, vm, d, calDur, today, hours)}
              className={isToday ? "td" : undefined}
              aria-pressed={String(date === k) as "true" | "false"}
              onClick={() => onPickDay(k)}
            >
              {d}
            </button>
          );
        })}
      </>
    );
    prevDisabled = vy === today.y && vm === today.m;
    const lv = lastDayOf(today, hours);
    nextDisabled = vy > lv.getUTCFullYear() || (vy === lv.getUTCFullYear() && vm >= lv.getUTCMonth());
  }

  let slotTitle = "Pick a day";
  let slots: React.ReactNode;
  if (!date) {
    slots = <div className="slx">Choose a highlighted weekday on the calendar to see open times.</div>;
  } else {
    const { y, m, d } = parseKey(date);
    slotTitle = fmtDay.format(new Date(Date.UTC(y, m, d, 12)));
    const list = slotsFor(y, m, d, dur, hours);
    slots = !list.length ? (
      <div className="slx">No open times left on this day. Try another one.</div>
    ) : (
      list.map((t) => {
        const iso = t.toISOString();
        return (
          <button
            key={iso}
            type="button"
            aria-pressed={String(time === iso) as "true" | "false"}
            onClick={() => onPickTime(iso)}
          >
            {fmtLocal.format(t)}
            <small>{pktTime(t, hours)} PKT</small>
          </button>
        );
      })
    );
  }

  return (
    <div className="bkp" data-step="2" hidden={hidden}>
      <div className="cal2">
        <div>
          <div className="calh">
            <strong id="calt">{today ? fmtMonth.format(new Date(Date.UTC(vy, vm, 15))) : "Month"}</strong>
            <div>
              <button className="icb" type="button" id="calp" aria-label="Previous month" disabled={prevDisabled} onClick={onPrev}>
                <Icon name="cl" />
              </button>
              <button className="icb" type="button" id="caln" aria-label="Next month" disabled={nextDisabled} onClick={onNext}>
                <Icon name="cr" />
              </button>
            </div>
          </div>
          <div className="calg" id="calg">
            {WEEKDAYS.map((w) => (
              <span className="dw" key={w}>
                {w}
              </span>
            ))}
            {days}
          </div>
        </div>
        <div>
          <div className="slh">
            <strong id="slt">{slotTitle}</strong>
            <small id="sltz">{userTZ ? "Times in " + userTZ.replace(/_/g, " ") : "Times in your time zone"}</small>
          </div>
          <div className="sls" id="sls" role="group" aria-label="Available times">
            {slots}
          </div>
        </div>
      </div>
    </div>
  );
}
