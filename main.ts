import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TEXT = `You have been reading a long time.

The light in the hall is still on. Outside, the rain has thinned to the sound it makes on leaves: one drop, then another, then none for a while.

I put a cup down beside you. Tea, a little cool by now. I did not make it to be finished. I made it so your hands would have somewhere warm to rest, and so the steam would have somewhere to go.

You do not have to hurry through this one. You do not have to choose, or weigh, or answer. Just sit with it the way you listen to rain.

Thank you.

When you are done, leave the cup where it is.

In the morning it will be cool, and there will be a pale ring on the wood where it sat. That is enough. Something was here, and it was not in a hurry.`;

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, TEXT, "utf8");
