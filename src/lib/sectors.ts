export type Sector =
  | "salon"
  | "pharmacy"
  | "bank_sacco"
  | "health_facility"
  | "government"
  | "insurance"
  | "restaurant"
  | "other";

export const SECTORS: { value: Sector; label: string }[] = [
  { value: "bank_sacco", label: "Bank / SACCO" },
  { value: "health_facility", label: "Health facility" },
  { value: "government", label: "Government" },
  { value: "salon", label: "Salon" },
  { value: "pharmacy", label: "Pharmacy" },
  { value: "insurance", label: "Insurance" },
  { value: "restaurant", label: "Restaurant" },
  { value: "other", label: "Other" },
];

export const SECTOR_COPY: Record<
  Sector,
  { customer: string; called: string; priorityLabel: string; priorityShort: string; locationWord: string }
> = {
  salon: { customer: "Client", called: "Ready for you", priorityLabel: "Mark as urgent client", priorityShort: "Urgent", locationWord: "the salon" },
  pharmacy: { customer: "Patient", called: "Prescription ready", priorityLabel: "Mark as urgent patient", priorityShort: "Urgent", locationWord: "the pharmacy" },
  bank_sacco: { customer: "Customer", called: "Teller is free", priorityLabel: "Mark as priority customer", priorityShort: "Priority", locationWord: "the branch" },
  health_facility: { customer: "Patient", called: "Doctor is ready", priorityLabel: "Mark as urgent patient", priorityShort: "Urgent", locationWord: "the clinic" },
  government: { customer: "Citizen", called: "Window is available", priorityLabel: "Mark as priority citizen", priorityShort: "Priority", locationWord: "the office" },
  insurance: { customer: "Client", called: "Officer is available", priorityLabel: "Mark as priority client", priorityShort: "Priority", locationWord: "the office" },
  restaurant: { customer: "Guest", called: "Your table is ready", priorityLabel: "Mark as urgent guest", priorityShort: "Urgent", locationWord: "the restaurant" },
  other: { customer: "Customer", called: "Your turn", priorityLabel: "Mark as priority", priorityShort: "Priority", locationWord: "the business" },
};

export const SERVICE_TYPES: Partial<Record<Sector, { value: string; label: string }[]>> = {
  bank_sacco: [
    { value: "deposit", label: "Deposit" },
    { value: "withdrawal", label: "Withdrawal" },
    { value: "loan_inquiry", label: "Loan inquiry" },
    { value: "account_opening", label: "Account opening" },
    { value: "other", label: "Other" },
  ],
};

export function sectorCopy(sector: string | null | undefined) {
  return SECTOR_COPY[(sector as Sector) ?? "other"] ?? SECTOR_COPY.other;
}

export function serviceTypesFor(sector: string | null | undefined) {
  return SERVICE_TYPES[(sector as Sector) ?? "other"] ?? null;
}

export function sectorLabel(sector: string | null | undefined) {
  return SECTORS.find((s) => s.value === sector)?.label ?? "Other";
}
