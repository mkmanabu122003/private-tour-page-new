-- One row per form submission. Written before anything is sent.
CREATE TABLE inquiries (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  form_name TEXT NOT NULL,                 -- contact | contact-es
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  fields TEXT NOT NULL,                    -- JSON: allow-listed fields only
  reject_reason TEXT,                      -- set = stored, but nothing was sent
  -- Each delivery: pending | sent | failed | off
  notify_status TEXT NOT NULL,
  reply_status TEXT NOT NULL,
  slack_status TEXT NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 0,
  last_error TEXT,                         -- error codes only, never field values
  updated_at TEXT
);
CREATE INDEX inquiries_created ON inquiries (created_at);
