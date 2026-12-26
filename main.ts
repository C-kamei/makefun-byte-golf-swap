import { readFileSync, readdirSync, writeFileSync } from "node:fs";
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = process.argv[2] ? "" : readdirSync(inputDir)[0];
const text = readFileSync(process.argv[2] || inputDir + "/" + name, "utf8");
writeFileSync(process.argv[3] || outputDir + "/" + name.replace(".in", ".out"), text.replace(/([^\n])([^\n])/gu, "$2$1"));
