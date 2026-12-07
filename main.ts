import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

process.umask(0o022);

// One vivid sentence (173 of 180 characters): the single best real-world
// upgrade for a packet of instant noodles — miso brown butter, swirled
// through the broth, crowned with charred scallions.
const outDir = process.argv[2] || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });

const entry =
  "Brown a knob of butter with a spoon of white miso until it smells like toasted hazelnuts, swirl it through the broth, and crown the bowl with scallions charred at the edges.";

const outFile = `${outDir}/entry.txt`;
writeFileSync(outFile, entry, "utf8");
chmodSync(outFile, 0o644);
