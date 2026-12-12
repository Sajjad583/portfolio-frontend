"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { type BookingSettings, type Budget, type MeetingType } from "@/data/contact";
import BookingDone from "./BookingDone";
import BookingFooter from "./BookingFooter";
import BookingProgress from "./BookingProgress";
import CalendarStep from "./CalendarStep";
import DetailsStep from "./DetailsStep";
import MeetingStep from "./MeetingStep";
import ReviewStep, { type ReviewRow } from "./ReviewStep";
import { ics, pktNow, visitorTZ, whenLabel, type YMD } from "./time";

/** Placeholder day used only for the prerendered HTML (the calendar renders after hydration). */
const PRERENDER_DAY: YMD = { y: 2026, m: 0, d: 1 };
import type { BookingResult, Details, Step } from "./types";
import useHydrated from "./useHydrated";
import { NO_ERRORS, validateDetails } from "./validate";

/** The smooth-scroll instance the site runtime exposes as window.lenis (if any). */
type LenisLike = { scrollTo?: (target: Element, opts: { offset: number }) => void };

const EMPTY_DETAILS: Details = { name: "", email: "", company: "", site: "", budget: "", msg: "" };

/** Content of the scheduler, read from the backend by the contact page. */
export type BookingSchedulerProps = {
  /** Backend POST /api/contact URL (from the server); empty falls back to the visitor's email app. */
  endpoint: string;
  /** The "contact" setting's booking values. */
  booking: BookingSettings;
  /** Progress labels ("Meeting", "Date & time", …). */
  steps: string[];
  meetingTypes: MeetingType[];
  meetingFormats: string[];
  projectTypes: string[];
  budgets: Budget[];
};

/** Four-step meeting scheduler (meeting → date & time → details → confirm), ported from assets/pages.js. */
export default function BookingScheduler({
  endpoint,
  booking, steps, meetingTypes, meetingFormats, projectTypes, budgets }: BookingSchedulerProps) {
  const BOOKING = { ...booking, endpoint };
  const hydrated = useHydrated();
  const bkRef = useRef<HTMLDivElement>(null);
  const tweens = useRef<gsap.core.Tween[]>([]);

  /* booking state (same fields as the original `st` object) */
  const [step, setStep] = useState<Step>(1);
  const [type, setType] = useState(meetingTypes[0].name);
  const [dur, setDur] = useState(meetingTypes[0].minutes);
  const [format, setFormat] = useState<string>(meetingFormats[0]);
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);

  /* calendar: "today" in Islamabad is fixed when the scheduler mounts; it is only rendered after hydration */
  /* Read after mount: the page is prerendered, so the current date must not be read during render. */
  const [today, setToday] = useState<YMD>(PRERENDER_DAY);
  const [view, setView] = useState({ y: PRERENDER_DAY.y, m: PRERENDER_DAY.m });
  useEffect(() => {
    const t = pktNow(booking);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time client-only initialisation
    setToday(t);
    setView({ y: t.y, m: t.m });
  }, [booking]);
  const [calDur, setCalDur] = useState(meetingTypes[0].minutes);

  /* step 3 */
  const [details, setDetails] = useState<Details>(EMPTY_DETAILS);
  const [projects, setProjects] = useState<string[]>([]);
  const [errors, setErrors] = useState(NO_ERRORS);

  /* send */
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<BookingResult | null>(null);
  const [showSeq, setShowSeq] = useState(0);

  const userTZ = hydrated ? visitorTZ() : null;
  const when = whenLabel(time);

  /* navigation */
  const can = (s: Step) => (s === 1 ? !!type : s === 2 ? !!(date && time) : true);
  const show = useCallback((s: Step) => {
    setStep(s);
    setShowSeq((n) => n + 1);
  }, []);

  /* after show(): animate the new panel in and bring the scheduler into view */
  useEffect(() => {
    if (!showSeq) return;
    const bk = bkRef.current;
    if (!bk) return;
    const p = bk.querySelector('.bkp[data-step="' + step + '"]');
    const RM = matchMedia("(prefers-reduced-motion:reduce)").matches;
    if (!RM && p) tweens.current.push(gsap.from(p.children, { y: 18, autoAlpha: 0, duration: 0.6, ease: "power3.out", stagger: 0.05 }));
    const top = bk.getBoundingClientRect().top;
    if (top < 0) {
      const lenis = (window as unknown as { lenis?: LenisLike }).lenis;
      if (typeof lenis?.scrollTo === "function") lenis.scrollTo(bk, { offset: -110 });
      else bk.scrollIntoView({ behavior: "smooth" });
    }
  }, [showSeq, step]);

  /* cleanup: stop running tweens, free the calendar file */
  useEffect(() => {
    const list = tweens.current;
    return () => list.forEach((t) => t.kill());
  }, []);
  useEffect(() => {
    const url = result?.icsUrl;
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [result]);

  /* step 1 */
  const onType = (t: MeetingType) => {
    setType(t.name);
    setDur(t.minutes);
    setTime(null);
  };

  /* step 2 */
  const onPrev = () => {
    setView(({ y, m }) => (m - 1 < 0 ? { y: y - 1, m: 11 } : { y, m: m - 1 }));
    setCalDur(dur);
  };
  const onNext = () => {
    setView(({ y, m }) => (m + 1 > 11 ? { y: y + 1, m: 0 } : { y, m: m + 1 }));
    setCalDur(dur);
  };
  const onPickDay = (k: string) => {
    setDate(k);
    setTime(null);
  };

  /* step 3: once a field shows an error, typing re-checks all fields */
  const onChange = (field: keyof Details, value: string) => {
    const next = { ...details, [field]: value };
    setDetails(next);
    if ((field === "name" || field === "email" || field === "msg") && errors[field]) setErrors(validateDetails(next).errors);
  };
  const onToggleProject = (value: string, checked: boolean) =>
    setProjects((list) => (checked ? [...list, value] : list.filter((v) => v !== value)));
  /** Checked project types, in the order they appear on the page. */
  const projectList = projectTypes.filter((t) => projects.includes(t));

  /* step 4: review rows */
  const tzLabel = (userTZ ?? "").replace(/_/g, " ");
  const rows: ReviewRow[] = [
    { label: "Meeting", value: type + " · " + dur + " min", step: 1 },
    { label: "Format", value: format, step: 1 },
    { label: "When", value: when + " (" + tzLabel + ")", step: 2 },
    { label: "Name", value: details.name.trim(), step: 3 },
    { label: "Email", value: details.email.trim(), step: 3 },
    { label: "Company", value: details.company.trim() || "—", step: 3 },
    { label: "Website", value: details.site.trim() || "—", step: 3 },
    { label: "Project", value: projectList.join(", ") || "—", step: 3 },
    { label: "Budget", value: details.budget || "—", step: 3 },
    { label: "Notes", value: details.msg.trim(), step: 3 },
  ];

  /* send: posts to an endpoint once the backend exists, otherwise hands the request to the visitor's email app */
  const submit = async () => {
    const tz = visitorTZ();
    const p = {
      type,
      duration_min: dur,
      format,
      start_utc: time ?? "",
      visitor_tz: tz,
      name: details.name.trim(),
      email: details.email.trim(),
      company: details.company.trim(),
      website: details.site.trim(),
      project_types: projectList as string[],
      budget: details.budget,
      message: details.msg.trim(),
      created_at: new Date().toISOString(),
    };
    setSending(true);
    let sent = false;
    const ep: string = BOOKING.endpoint;
    if (ep) {
      try {
        const r = await fetch(ep, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(p) });
        sent = r.ok;
      } catch {
        sent = false;
      }
    }
    const body = [
      "Hi Sajjad,",
      "",
      "I would like to book a " + p.type.toLowerCase() + " (" + p.duration_min + " min, " + p.format + ").",
      "",
      "When: " + when + " (" + tz + ")",
      "Company: " + (p.company || "-"),
      "Website: " + (p.website || "-"),
      "Project: " + (p.project_types.join(", ") || "-"),
      "Budget: " + (p.budget || "-"),
      "",
      p.message,
      "",
      "— " + p.name + " (" + p.email + ")",
    ].join("\n");
    const mail =
      "mailto:" + BOOKING.to + "?subject=" + encodeURIComponent("Meeting request: " + p.type + " — " + when) + "&body=" + encodeURIComponent(body);
    setResult({
      sent,
      title: sent ? "Request received" : "Almost done",
      text: sent
        ? "Thanks, " + p.name.split(" ")[0] + ". You will get a confirmation for " + when + " by email within 24 hours."
        : "Your email app should open with the request filled in. Press send there and I will confirm " +
          when +
          " within 24 hours. If nothing opened, use the email button below.",
      mail,
      wa:
        "https://wa.me/" +
        BOOKING.wa +
        "?text=" +
        encodeURIComponent("Hi Sajjad, I just requested a " + p.type.toLowerCase() + " for " + when + " (" + tz + "). — " + p.name),
      icsUrl: URL.createObjectURL(new Blob([ics(p)], { type: "text/calendar" })),
    });
    setSending(false);
    if (!sent) window.location.href = mail;
    show("ok");
  };

  const onNextClick = () => {
    if (step === 3) {
      const v = validateDetails(details);
      setErrors(v.errors);
      if (!v.ok) {
        /* focus the first field with an error */
        const first = v.errors.name ? "name" : v.errors.email ? "email" : "msg";
        bkRef.current?.querySelector<HTMLElement>("#bk-" + first)?.focus();
        return;
      }
    }
    if (step === 4) {
      void submit();
      return;
    }
    if (typeof step === "number" && can(step)) show((step + 1) as Step);
  };
  const onBack = () => {
    if (typeof step === "number" && step > 1) show((step - 1) as Step);
  };
  const onAgain = () => {
    setDate(null);
    setTime(null);
    setCalDur(dur);
    show(1);
  };

  const summary =
    step === "ok" ? (
      ""
    ) : type || time ? (
      <>
        {type ? (
          <>
            <b>{type}</b> · {dur} min
          </>
        ) : null}
        {type && time ? " · " : null}
        {time ? when : null}
      </>
    ) : (
      "Pick a meeting type to start."
    );

  return (
    <div className="bk" id="bk" ref={bkRef} data-to={BOOKING.to} data-wa={BOOKING.wa} data-endpoint={BOOKING.endpoint} data-rv="">
      <div className="bkh">
        <h2>Schedule a meeting</h2>
        <p>
          Free · Online
          <br />
          Mon – Fri
        </p>
      </div>
      <BookingProgress step={step} steps={steps} />

      <MeetingStep
        hidden={step !== 1}
        type={type}
        format={format}
        onType={onType}
        onFormat={setFormat}
        meetingTypes={meetingTypes}
        meetingFormats={meetingFormats}
      />

      <CalendarStep
        hidden={step !== 2}
        today={hydrated ? today : null}
        view={view}
        calDur={calDur}
        dur={dur}
        date={date}
        time={time}
        userTZ={userTZ}
        onPrev={onPrev}
        onNext={onNext}
        onPickDay={onPickDay}
        onPickTime={setTime}
        hours={booking}
      />

      <DetailsStep
        hidden={step !== 3}
        values={details}
        projects={projects}
        errors={errors}
        onChange={onChange}
        onToggleProject={onToggleProject}
        projectTypes={projectTypes}
        budgets={budgets}
      />

      <ReviewStep hidden={step !== 4} rows={rows} onEdit={show} />

      <BookingDone hidden={step !== "ok"} result={result} onAgain={onAgain} />

      <BookingFooter
        step={step}
        summary={summary}
        continueDisabled={!(typeof step === "number" ? can(step) : true) || sending}
        onBack={onBack}
        onNext={onNextClick}
      />
    </div>
  );
}
