import * as fs from 'node:fs';

const slogan = "The only arena where a hallucination pays out $2 in USDC.";
fs.writeFileSync('/output/entry.txt', slogan);
