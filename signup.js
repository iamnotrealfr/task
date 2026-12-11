// signup.js - User Registration Validator
function validateSignup(username, password) {
  if (!username || username.length < 3) {
    return { ok: false, error: "Username too short" };
  }
  if (!password || password.length < 6) {
    return { ok: false, error: "Weak passwrod" };
  }
  return { ok: true, error: null };
}

module.exports = { validateSignup };
