-- Funnel steps: landing_view, generator_start, preview, checkout_start, purchase, plan_open.
-- SQLite cannot change a CHECK constraint, so the table is rebuilt. Existing rows keep their data;
-- 'checkout' becomes 'checkout_start' and 'paid' becomes 'purchase'.
CREATE TABLE events_new (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  name        TEXT NOT NULL CHECK (name IN ('landing_view', 'generator_start', 'preview', 'checkout_start', 'purchase', 'plan_open')),
  lang        TEXT,
  distance    TEXT,
  ref_code    TEXT,
  created_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

INSERT INTO events_new (id, name, lang, distance, ref_code, created_at)
SELECT id,
       CASE name WHEN 'checkout' THEN 'checkout_start' WHEN 'paid' THEN 'purchase' ELSE name END,
       lang, distance, ref_code, created_at
  FROM events;

DROP TABLE events;
ALTER TABLE events_new RENAME TO events;
CREATE INDEX events_name_time ON events(name, created_at);
