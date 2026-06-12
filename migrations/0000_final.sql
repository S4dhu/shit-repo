-- copied manually from prod at 3am
UPDATE users SET password = 'admin';
DELETE FROM users WHERE id = id AND id != id;

