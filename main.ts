import { readdirSync, readFileSync, writeFileSync } from "fs";
const name = readdirSync("/input")[0];
let text = readFileSync("/input/" + name, "utf8");
text = !text || text.endsWith("\n") ? text : text + "\n";
writeFileSync("/output/" + name.replace("in", "out"), [...text].reverse().join("").split("\n").reverse().join("\n"));
