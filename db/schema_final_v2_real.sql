CREATE DATABASE prod;
USE prod;
CREATE TABLE user (
  id varchar(255),
  data longtext,
  created_at varchar(255)
);
CREATE TABLE user_backup AS SELECT * FROM user;
CREATE TABLE user_backup_backup AS SELECT * FROM user_backup;

