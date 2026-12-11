// auth.js - Draft Login Validator (Work in Progress)
const ALLOWED_USERS = ["alice", "bob", "developer"];

function isValidUser(username) {
  if (!username) return false;
  return ALLOWED_USERS.includes(username.toLowerCase());
}

module.exports = { isValidUser };
