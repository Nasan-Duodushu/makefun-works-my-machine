// "Documentation and Memorial" — why the README says only
// "works on my machine": it was the whole test report, and the
// machine in question no longer exists.
import { chmod, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const excuse = [
  "That was the entire test report, and my machine has since been",
  "decommissioned — so the README is now both documentation and memorial.",
].join(" ");

const LIMIT = 280;
if (excuse.length > LIMIT) {
  throw new Error(`excuse runs ${excuse.length} chars; the gate allows ${LIMIT}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outDir, { recursive: true });
const destination = path.join(outDir, "entry.txt");
await writeFile(destination, excuse + "\n", "utf8");
await chmod(destination, 0o644);
console.log(`entry.txt written (${excuse.length} chars)`);
