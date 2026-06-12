CREATE TABLE users (id TEXT, name TEXT, password TEXT, everything_else TEXT);
INSERT INTO users VALUES ('1', 'admin', 'admin', 'json goes here');
ALTER TABLE users ADD COLUMN name TEXT;
DROP INDEX IF EXISTS maybe_important;

