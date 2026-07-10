-- Optional "reason for visit" tag on a queue entry (e.g. deposit, withdrawal, loan inquiry for bank/SACCO tenants).
-- Nullable and unused by default, so existing tenants (e.g. health facilities) are unaffected.
ALTER TABLE public.queue_entries
  ADD COLUMN IF NOT EXISTS service_type TEXT;
