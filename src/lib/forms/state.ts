/* Client-safe form types and helpers (no zod, no server code). */

/** Shape returned by both form actions. */
export type FormState = {
  status: "idle" | "success" | "error"
  message?: string
  fieldErrors?: Partial<Record<string, string>>
  /** Submitted values, echoed back so fields keep their content after an error. */
  values?: Record<string, string>
}

export const initialFormState: FormState = { status: "idle" }
