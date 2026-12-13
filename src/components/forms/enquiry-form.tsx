"use client"

import { useActionState, useState, useSyncExternalStore } from "react"

import { sendEnquiry } from "@/app/actions/forms"
import { ConsentField, SelectField, SpamTrap, SubmitButton, TextareaField, TextField } from "@/components/forms/fields"
import { ErrorSummary, SuccessPanel } from "@/components/forms/form-status"
import { Button } from "@/components/ui/button"
import { contactMethods, enquiryTypes, privacyNote } from "@/content/forms"
import { manilaDate } from "@/lib/dates"
import { initialFormState } from "@/lib/forms/state"

const labels: Record<string, string> = {
  type: "Enquiry about",
  players: "Number of players",
  preferredDate: "Preferred date",
  preferredTime: "Preferred time",
  name: "Full name",
  mobile: "Mobile number",
  email: "Email",
  contactMethod: "Contact me by",
  message: "Message",
  consent: "Consent",
}

/** General enquiry. Works without JavaScript; JavaScript adds inline status and focus handling. */
export function EnquiryForm() {
  const [round, setRound] = useState(0)
  return <EnquiryFormInner key={round} onReset={() => setRound((r) => r + 1)} />
}

const noop = () => () => {}

function EnquiryFormInner({ onReset }: { onReset: () => void }) {
  const [state, action, pending] = useActionState(sendEnquiry, initialFormState)
  // Today's date only on the client: the page itself is prebuilt, so a server value would be stale.
  const minDate = useSyncExternalStore(noop, manilaDate, () => undefined)

  if (state.status === "success") {
    return (
      <SuccessPanel
        title="Enquiry sent"
        action={
          <Button variant="outline" onClick={onReset}>
            Send another enquiry
          </Button>
        }
      >
        Thanks for getting in touch. Praktisan will reply using the contact method you chose.
      </SuccessPanel>
    )
  }

  const v = state.values ?? {}
  const e = state.fieldErrors ?? {}

  return (
    <form action={action} noValidate className="relative grid gap-6" aria-describedby="enquiry-required-note">
      <ErrorSummary state={state} labels={labels} />
      <p id="enquiry-required-note" className="text-sm text-muted-foreground">
        Fields marked <span className="text-purple">*</span> are required.
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        <SelectField
          name="type"
          label={labels.type}
          required
          options={enquiryTypes}
          defaultValue={v.type}
          error={e.type}
        />
        <TextField
          name="players"
          label={labels.players}
          required
          type="number"
          inputMode="numeric"
          min={1}
          max={100}
          defaultValue={v.players ?? "1"}
          error={e.players}
        />
        <TextField
          name="preferredDate"
          label={labels.preferredDate}
          type="date"
          min={minDate}
          defaultValue={v.preferredDate}
          error={e.preferredDate}
        />
        <TextField
          name="preferredTime"
          label={labels.preferredTime}
          placeholder="e.g. after 5 PM"
          maxLength={40}
          defaultValue={v.preferredTime}
          error={e.preferredTime}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <TextField
          name="name"
          label={labels.name}
          required
          autoComplete="name"
          maxLength={80}
          defaultValue={v.name}
          error={e.name}
          className="md:col-span-2"
        />
        <TextField
          name="mobile"
          label={labels.mobile}
          required
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="0917 123 4567"
          defaultValue={v.mobile}
          error={e.mobile}
        />
        <TextField
          name="email"
          label={labels.email}
          type="email"
          autoComplete="email"
          hint="Needed if you choose email below."
          defaultValue={v.email}
          error={e.email}
        />
        <SelectField
          name="contactMethod"
          label={labels.contactMethod}
          required
          options={contactMethods}
          defaultValue={v.contactMethod}
          error={e.contactMethod}
        />
      </div>

      <TextareaField
        name="message"
        label={labels.message}
        required
        maxLength={1000}
        rows={5}
        hint="Up to 1,000 characters."
        defaultValue={v.message}
        error={e.message}
      />

      <ConsentField note={privacyNote} error={e.consent} defaultChecked={v.consent === "on"} />
      <SpamTrap />

      <div>
        <SubmitButton pending={pending} className="w-full sm:w-auto">
          Send enquiry
        </SubmitButton>
      </div>
    </form>
  )
}
