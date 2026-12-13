"use client"

import { useActionState, useState } from "react"

import { sendEventInterest } from "@/app/actions/forms"
import { ChoiceField, ConsentField, SelectField, SpamTrap, SubmitButton, TextareaField, TextField } from "@/components/forms/fields"
import { ErrorSummary, SuccessPanel } from "@/components/forms/form-status"
import { Button } from "@/components/ui/button"
import { interestIntents, privacyNote } from "@/content/forms"
import { initialFormState } from "@/lib/forms/state"

const labels: Record<string, string> = {
  intent: "Your interest",
  name: "Full name",
  mobile: "Mobile number",
  email: "Email",
  players: "Number of players",
  partner: "Partner or team name",
  homeClub: "Home club or community",
  division: "Division",
  message: "Message",
  consent: "Consent",
}

/**
 * Interest or participation enquiry for one event. No payment, no confirmed slot:
 * the visitor is told Praktisan will contact them. Sits on a dark panel.
 */
type Props = {
  eventSlug: string
  eventTitle: string
  divisions?: string[]
  /** Shows the partner/team field (tournaments). */
  teamEvent: boolean
}

export function EventInterestForm(props: Props) {
  const [round, setRound] = useState(0)
  return <Inner key={round} onReset={() => setRound((r) => r + 1)} {...props} />
}

function Inner({ onReset, eventSlug, eventTitle, divisions, teamEvent }: Props & { onReset: () => void }) {
  const [state, action, pending] = useActionState(sendEventInterest, initialFormState)

  if (state.status === "success") {
    return (
      <SuccessPanel
        tone="dark"
        title="Thanks, we got it"
        action={
          <Button variant="outline-light" onClick={onReset}>
            Send another response
          </Button>
        }
      >
        This is not yet a confirmed slot. Praktisan will contact you about {eventTitle}.
      </SuccessPanel>
    )
  }

  const v = state.values ?? {}
  const e = state.fieldErrors ?? {}

  return (
    <form
      action={action}
      noValidate
      className="relative grid gap-5"
    >
      <input type="hidden" name="eventSlug" value={eventSlug} />
      <ErrorSummary state={state} labels={labels} />

      <ChoiceField
        name="intent"
        legend={labels.intent}
        required
        options={interestIntents}
        defaultValue={v.intent ?? "interested"}
        error={e.intent}
        className="[&_label]:border-white/20 [&_label]:bg-white/5 [&_label]:has-[:checked]:border-ball [&_label]:has-[:checked]:bg-white/15"
      />

      <TextField name="name" label={labels.name} required autoComplete="name" maxLength={80} defaultValue={v.name} error={e.name} />
      <div className="grid gap-5 sm:grid-cols-2">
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
      </div>
      <TextField name="email" label={labels.email} type="email" autoComplete="email" defaultValue={v.email} error={e.email} />

      {divisions && divisions.length > 0 && (
        <SelectField
          name="division"
          label={labels.division}
          required
          options={divisions.map((d) => ({ value: d, label: d }))}
          defaultValue={v.division}
          error={e.division}
        />
      )}
      {teamEvent && (
        <TextField
          name="partner"
          label={labels.partner}
          maxLength={100}
          hint="For doubles or team events."
          defaultValue={v.partner}
          error={e.partner}
        />
      )}
      <TextField
        name="homeClub"
        label={labels.homeClub}
        maxLength={100}
        hint="If you play with another pickleball community."
        defaultValue={v.homeClub}
        error={e.homeClub}
      />
      <TextareaField name="message" label={labels.message} maxLength={1000} rows={3} defaultValue={v.message} error={e.message} />

      <ConsentField note={privacyNote} error={e.consent} defaultChecked={v.consent === "on"} />
      <SpamTrap />

      <SubmitButton pending={pending} variant="ball" className="w-full">
        Send
      </SubmitButton>
      <p className="text-sm text-white/70">
        No online payment. Sending this form does not confirm a slot; Praktisan contacts you to confirm.
      </p>
    </form>
  )
}
