// app.js - Simple Greeter & Task Utility
const { isValidUser } = require("./auth");

const APP_NAME = "Git Mastery Lab";

const VERSION = "1.2.0.";

function greetUser(name) {
  const safeName = name ? name.trim() : "Guest";
  return `Welcome to ${APP_NAME} (v${VERSION}), ${safeName}!`;
}

function formatStatus(label, isReady) {
  const state = isReady ? "READY" : "PENDING";
  return `[${state}] ${label}`;
}

function calculateTasksLeft(total, completed) {
  return Math.max(0, total - completed);
}

console.log(greetUser("Developer"));
console.log("Login allowed:", isValidUser("Developer"));
console.log(formatStatus("Repository Setup", true));
console.log("Tasks left:", calculateTasksLeft(8, 1));
