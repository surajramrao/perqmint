CREATE TABLE IF NOT EXISTS analytics_visitor_days (
  day TEXT NOT NULL,
  visitor TEXT NOT NULL,
  source TEXT NOT NULL,
  device TEXT NOT NULL,
  country TEXT NOT NULL,
  first_at INTEGER NOT NULL,
  last_at INTEGER NOT NULL,
  pageviews INTEGER NOT NULL DEFAULT 0,
  home_views INTEGER NOT NULL DEFAULT 0,
  guide_views INTEGER NOT NULL DEFAULT 0,
  enquiry_opens INTEGER NOT NULL DEFAULT 0,
  enquiry_submits INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, visitor)
) WITHOUT ROWID;
CREATE TRIGGER IF NOT EXISTS analytics_expire_old_days
AFTER INSERT ON analytics_visitor_days
BEGIN
  DELETE FROM analytics_visitor_days WHERE day < date(NEW.day, '-89 days');
END;
