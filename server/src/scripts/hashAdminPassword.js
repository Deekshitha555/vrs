const { emitKeypressEvents } = require("node:readline");
const { hashAdminPassword } = require("../utils/adminPassword");

const input = process.stdin;
const output = process.stdout;
const passwordCharacters = [];

if (!input.isTTY || !output.isTTY) {
  console.error("Run this command in an interactive terminal.");
  process.exitCode = 1;
} else {
  emitKeypressEvents(input);
  input.setRawMode(true);
  input.resume();
  output.write("Admin password (minimum 12 characters): ");

  input.on("keypress", async (character, key) => {
    if (key.ctrl && key.name === "c") {
      output.write("\nCancelled.\n");
      input.setRawMode(false);
      process.exitCode = 1;
      input.pause();
      return;
    }

    if (key.name === "backspace") {
      if (passwordCharacters.length) {
        passwordCharacters.pop();
        output.write("\b \b");
      }
      return;
    }

    if (
      key.name !== "return" &&
      !key.ctrl &&
      !key.meta &&
      character &&
      !/[\u0000-\u001f\u007f]/u.test(character)
    ) {
      passwordCharacters.push(character);
      output.write("*");
      return;
    }

    if (key.name !== "return") return;
    input.setRawMode(false);
    input.pause();
    output.write("\n");

    const password = passwordCharacters.join("");
    if (password.length < 12 || password.length > 1024) {
      console.error("Choose a password between 12 and 1024 characters.");
      process.exitCode = 1;
      return;
    }

    try {
      console.log(`ADMIN_PASSWORD_HASH=${await hashAdminPassword(password)}`);
    } catch (error) {
      console.error("Could not generate the password hash:", error.message);
      process.exitCode = 1;
    }
  });
}
