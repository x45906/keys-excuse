import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "We're not locked in—you left us behind the melting groceries with your phone at 3%, so locking the door was honestly the only responsible thing we could do.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence + "\n", "utf8");
