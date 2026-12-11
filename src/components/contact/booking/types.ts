/* Shared types for the booking scheduler. */

export type Step = 1 | 2 | 3 | 4 | "ok";

export type Details = {
  name: string;
  email: string;
  company: string;
  site: string;
  budget: string;
  msg: string;
};

/** Fields that are validated (the others never show an error). */
export type CheckedField = "name" | "email" | "msg";

export type DetailErrors = Record<CheckedField, string>;

/** What the "ok" panel shows after "Send request". */
export type BookingResult = {
  sent: boolean;
  title: string;
  text: string;
  mail: string;
  wa: string;
  icsUrl: string;
};
