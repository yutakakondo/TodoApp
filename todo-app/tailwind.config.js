const path = require("path");
const fs = require("fs");

// process.cwd() が親ディレクトリになる起動方法でも正しくファイルを検索する
const srcDir = path.resolve(__dirname, "src");
const files = [];

function scanDir(dir) {
  try {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        scanDir(full);
      } else if (/\.(tsx|ts|jsx|js)$/.test(entry.name)) {
        files.push(full);
      }
    }
  } catch {}
}

scanDir(srcDir);

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: files.length > 0 ? files : ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};
