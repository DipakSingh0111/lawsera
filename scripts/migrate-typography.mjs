import fs from "fs";
import path from "path";

const roots = [
  path.join(process.cwd(), "components"),
  path.join(process.cwd(), "app"),
];

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (/\.(tsx|jsx)$/.test(entry.name)) files.push(full);
  }
  return files;
}

const replacements = [
  [/text-xs font-bold tracking-\[0\.2em\] text-\[#cda872\] uppercase/g, "ls-tagline"],
  [/text-xs font-bold tracking-\[0\.25em\] text-\[#cda872\] uppercase/g, "ls-tagline"],
  [/text-xs font-semibold tracking-\[0\.25em\] text-\[#cda872\] uppercase/g, "ls-tagline"],
  [/text-\[15px\] font-bold tracking-\[0\.2em\] text-\[#cda872\] uppercase/g, "ls-tagline"],
  [/text-xs font-bold tracking-\[0\.25em\] text-\[#c5a059\] uppercase/g, "ls-tagline"],
  [/text-\[#c5a059\] text-xs uppercase tracking-\[0\.25em\] font-semibold/g, "ls-tagline"],
  [/text-\[#c5a059\] font-bold text-\[15px\] tracking-\[0\.15em\] uppercase/g, "ls-tagline"],
  [/text-\[#c5a059\] text-\[15px\] uppercase tracking-\[0\.25em\] font-semibold/g, "ls-tagline"],
  [/text-xs font-bold tracking-\[0\.25em\] text-\[#c5b08b\] uppercase/g, "ls-tagline"],
  [/text-xs font-semibold tracking-\[0\.25em\] text-\[#c5b08b\] uppercase/g, "ls-tagline"],
  [/text-\[16px\] font-bold tracking-\[0\.2em\] text-\[#c59a63\] uppercase/g, "ls-tagline"],
  [/text-\[18px\] font-bold tracking-\[0\.2em\] text-\[#c59a63\] uppercase/g, "ls-tagline"],
  [/text-\[#cda872\] uppercase tracking-\[0\.2em\] text-\[13px\] font-bold/g, "ls-tagline"],
  [/text-\[#cda872\] uppercase tracking-\[0\.2em\] text-xs font-bold/g, "ls-tagline"],
  [/text-\[11px\] sm:text-xs font-bold tracking-\[0\.22em\] text-\[#c5a059\] uppercase/g, "ls-tagline"],
  [/text-\[11px\] sm:text-xs font-bold tracking-\[0\.18em\] text-\[#cda872\] uppercase/g, "ls-tagline"],
  [/text-\[11px\] sm:text-xs font-bold tracking-\[0\.18em\] text-\[#cda872\] uppercase/g, "ls-tagline"],

  [/text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-\[#0a2f2c\] leading-\[1\.1\]/g, "ls-title-lg"],
  [/text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-\[#0a2f2c\]/g, "ls-title-lg"],
  [/text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-\[#111111\] leading-\[1\.15\]/g, "ls-title-lg"],
  [/text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-\[#111111\]/g, "ls-title-lg"],
  [/text-4xl md:text-5xl lg:text-\[54px\] font-serif font-bold text-\[#0a2f2c\]/g, "ls-title-lg"],
  [/text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-\[#1a1a1a\] leading-tight/g, "ls-title-lg"],
  [/text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-\[#111111\]/g, "ls-title-lg"],
  [/text-4xl sm:text-5xl lg:text-5xl font-serif font-bold text-\[#0f2a24\] tracking-tight/g, "ls-title-lg"],
  [/text-4xl sm:text-5xl font-serif font-bold text-\[#0f2a24\] tracking-tight/g, "ls-title-lg"],
  [/text-4xl sm:text-5xl font-serif font-bold text-\[#0f2a24\]/g, "ls-title-lg"],
  [/text-4xl md:text-5xl font-serif font-bold text-\[#0a2f2c\]/g, "ls-title-lg"],

  [/text-3xl sm:text-4xl lg:text-\[42px\] font-serif font-bold text-\[#111111\] leading-\[1\.25\]/g, "ls-title"],
  [/text-3xl sm:text-4xl lg:text-\[42px\] font-serif font-bold text-\[#111111\]/g, "ls-title"],
  [/text-3xl sm:text-4xl lg:text-\[42px\] font-serif font-bold text-\[#0a2f2c\] leading-\[1\.2\]/g, "ls-title"],
  [/text-3xl sm:text-4xl lg:text-\[42px\] font-serif font-bold text-\[#0a2f2c\]/g, "ls-title"],
  [/text-3xl sm:text-4xl lg:text-\[44px\] font-serif font-bold text-\[#111111\] leading-\[1\.2\]/g, "ls-title"],
  [/text-3xl sm:text-4xl lg:text-\[44px\] font-serif font-bold text-\[#111111\] leading-tight/g, "ls-title"],
  [/text-\[32px\] sm:text-4xl lg:text-\[44px\] font-serif font-bold text-\[#0a1f1c\] leading-\[1\.2\]/g, "ls-title"],
  [/text-3xl md:text-4xl lg:text-\[42px\] font-serif font-bold text-\[#0a2f2c\] leading-\[1\.2\]/g, "ls-title"],
  [/text-3xl md:text-4xl lg:text-\[42px\] font-serif font-bold text-\[#0a2f2c\]/g, "ls-title"],
  [/text-3xl sm:text-4xl lg:text-\[46px\] font-serif font-bold leading-\[1\.25\] tracking-tight text-white/g, "ls-title-on-dark"],
  [/text-3xl sm:text-4xl lg:text-\[42px\] font-serif font-bold text-white leading-\[1\.25\]/g, "ls-title-on-dark"],

  [/text-2xl sm:text-3xl font-serif font-bold text-\[#0a1f1c\]/g, "ls-title-md"],
  [/text-2xl sm:text-3xl font-serif font-bold text-\[#111111\]/g, "ls-title-md"],
  [/text-2xl sm:text-3xl font-serif font-bold text-\[#0a2f2c\]/g, "ls-title-md"],
  [/text-2xl md:text-3xl font-serif font-bold text-\[#0a2f2c\]/g, "ls-title-md"],

  [/text-xl font-serif font-bold text-\[#111111\]/g, "ls-card-title"],
  [/text-xl font-serif font-bold text-\[#0a2f2c\]/g, "ls-card-title"],
  [/text-xl font-serif font-bold text-\[#0a1f1c\]/g, "ls-card-title"],
  [/text-base sm:text-lg font-serif font-bold text-\[#0a1f1c\]/g, "ls-card-title-sm"],
  [/text-lg sm:text-xl font-serif font-bold text-\[#0a2f2c\]/g, "ls-card-title"],

  [/text-\[#cda872\] italic font-normal/g, "ls-title-highlight"],

  [/text-gray-600 text-sm sm:text-\[15px\] leading-relaxed font-light/g, "ls-desc"],
  [/text-\[#4a5560\] text-\[15px\] leading-\[1\.75\] font-light/g, "ls-desc"],
  [/text-gray-600 text-\[14px\] sm:text-\[15px\] font-light leading-relaxed/g, "ls-desc"],
  [/text-gray-600 text-\[15px\] leading-relaxed font-light/g, "ls-desc"],
  [/text-gray-600 text-\[15px\] font-light leading-relaxed/g, "ls-desc"],
  [/text-gray-500 text-xs sm:text-base font-light leading-relaxed/g, "ls-desc"],
  [/text-gray-500 text-xs sm:text-base font-light/g, "ls-desc"],
  [/text-gray-500 font-medium text-\[16px\] max-w-2xl leading-relaxed/g, "ls-desc max-w-2xl"],
  [/text-gray-600 font-medium text-\[15px\] leading-relaxed/g, "ls-desc"],
  [/text-gray-600 text-base font-light leading-relaxed/g, "ls-desc"],
  [/text-gray-500 text-base font-light leading-relaxed/g, "ls-desc"],
  [/text-gray-500 text-sm font-light leading-relaxed/g, "ls-desc-sm"],
  [/text-\[13px\] sm:text-sm text-gray-500 font-light leading-relaxed/g, "ls-desc-sm"],
  [/text-gray-600 text-\[13px\] font-medium leading-relaxed/g, "ls-desc-sm"],
  [/text-gray-600 text-\[14px\] font-medium leading-relaxed/g, "ls-desc-sm"],
  [/text-base text-gray-500 font-light leading-relaxed/g, "ls-desc"],
  [/text-gray-500 text-base leading-relaxed font-light/g, "ls-desc"],
  [/text-gray-600 text-base leading-relaxed font-normal/g, "ls-desc"],
  [/text-gray-600 text-base sm:text-lg mb-8 leading-relaxed/g, "ls-desc mb-8"],
  [/text-gray-500 text-xs font-light leading-relaxed/g, "ls-desc-sm"],
  [/text-gray-500 text-sm leading-\[1\.8\]/g, "ls-desc-sm"],
];

const files = roots.flatMap((r) => walk(r));
let changedFiles = 0;
let totalHits = 0;

for (const file of files) {
  let src = fs.readFileSync(file, "utf8");
  let hits = 0;
  for (const [re, next] of replacements) {
    const before = src;
    src = src.replace(re, next);
    if (src !== before) {
      const m = before.match(re);
      hits += m ? m.length : 1;
    }
  }
  if (hits > 0) {
    fs.writeFileSync(file, src);
    changedFiles += 1;
    totalHits += hits;
    console.log(path.relative(process.cwd(), file), hits);
  }
}

console.log(`\nUpdated ${changedFiles} files (~${totalHits} replacements)`);
