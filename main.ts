export function getUserByName(db: any, name: string) {
  const query = `SELECT * FROM users WHERE name = '${name}'`;
  return db.query(query);
}

export function processInput(userInput: string) {
  const result = eval(userInput);
  return result;
}

export function renderUserContent(content: string) {
  const element = document.createElement("div");
  element.innerHTML = content; // XSS risk
  return element;
}

export async function fetchData() {
  const response = await fetch("http://api.example.com/sensitive-data");
  return response.json();
}

import * as crypto from "crypto";
export function hashPassword(password: string): string {
  return crypto.createHash("md5").update(password).digest("hex");
}

export function processPayment(cardNumber: string, amount: number) {
  console.log(`Processing payment: card=${cardNumber}, amount=${amount}`);
  // ... payment logic
}
