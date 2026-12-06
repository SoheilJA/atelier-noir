export const projectTypes = [
  "Residential Architecture",
  "Interior Architecture",
  "Hospitality",
  "Commercial",
  "Cultural",
  "Other",
] as const;
export const budgets = [
  "Under €50,000",
  "€50,000 – €150,000",
  "€150,000 – €500,000",
  "€500,000 – €1,000,000",
  "Above €1,000,000",
  "Not Yet Defined",
] as const;
export const timelines = [
  "Immediately",
  "Within 3 Months",
  "Within 6 Months",
  "Within 12 Months",
  "Exploratory",
] as const;

export interface InquiryInput {
  name: string;
  email: string;
  company: string;
  type: string;
  location: string;
  budget: string;
  timeline: string;
  message: string;
  consent: boolean;
  website: string; // honeypot: باید خالی بماند
}

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

export const isEmail = (value: string) =>
  value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

const inList = (list: readonly string[], value: string) => list.includes(value);

export function validateInquiry(
  input: Partial<InquiryInput>,
): FieldErrors<InquiryInput> {
  const errors: FieldErrors<InquiryInput> = {};
  const name = input.name?.trim() ?? "";
  const location = input.location?.trim() ?? "";
  const message = input.message?.trim() ?? "";

  if (name.length < 2) errors.name = "Please enter your full name.";
  else if (name.length > 100)
    errors.name = "Please use 100 characters or fewer for your name.";
  if (!isEmail(input.email?.trim() ?? ""))
    errors.email = "Please enter a valid email address.";
  if ((input.company?.length ?? 0) > 150)
    errors.company = "Please keep this under 150 characters.";
  if (!inList(projectTypes, input.type ?? ""))
    errors.type = "Please select a project type.";
  if (location.length < 2) errors.location = "Please tell us where the project is.";
  else if (location.length > 120)
    errors.location = "Please use 120 characters or fewer for the location.";
  if (input.budget && !inList(budgets, input.budget))
    errors.budget = "Please select one of the options.";
  if (input.timeline && !inList(timelines, input.timeline))
    errors.timeline = "Please select one of the options.";
  if (message.length < 10)
    errors.message = "Please tell us a little more (at least 10 characters).";
  else if (message.length > 2000)
    errors.message = "Please keep your message under 2000 characters.";
  if (input.consent !== true)
    errors.consent = "Your consent is needed so we can reply to you.";

  return errors;
}
