/**
 * Form options shown to visitors.
 * Enquiry types are the four proposed in the approved plan; Praktisan has not
 * confirmed the list yet (see "Information to verify").
 */

export const enquiryTypes = [
  { value: "open-play", label: "Open play" },
  { value: "events", label: "Events and tournaments" },
  { value: "group", label: "Group or organized session" },
  { value: "general", label: "General question" },
] as const

export const contactMethods = [
  { value: "call", label: "Phone call" },
  { value: "sms", label: "SMS / text" },
  { value: "messenger", label: "Facebook Messenger" },
  { value: "email", label: "Email" },
] as const

export const interestIntents = [
  { value: "interested", label: "I'm interested, keep me updated" },
  { value: "join", label: "I want to join / register" },
] as const

export const privacyNote =
  "Praktisan uses these details only to reply to you. The website does not store them: your message is sent by email to Praktisan."
