/** Shared by the contact Server Action (validation) and the form (native constraints). */
export const CONTACT_LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 200 },
  message: { min: 10, max: 5000 },
  /** Submissions faster than this after the form mounted are treated as bots. */
  minFillMs: 3000,
} as const;

export type ContactField = "name" | "email" | "message";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<ContactField, string>>;
  /** Echoed back on error so React's post-action form reset doesn't wipe input. */
  values?: Partial<Record<ContactField, string>>;
};

export const initialContactState: ContactState = { status: "idle" };
