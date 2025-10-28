const generator = require("generate-password");
const fs = require("fs");

const secret = generator.generate({
  length: 64,
  numbers: true,
  uppercase: true,
});

console.log("Generated JWT Secret:", secret);

// Save it automatically into .env file
fs.writeFileSync(".env", `JWT_SECRET=${secret}\n`, { flag: "w" });
console.log(".env file created with JWT_SECRET ✅");
