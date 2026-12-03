import { toBufferLike } from "@toruslabs/metadata-helpers";
import { describe, expect, it } from "vite-plus/test";

import { subkey } from "../src/subkey";

const PRIVATE_KEY = "f70fb5f5970b363879bc36f54d4fc0ad77863bfd059881159251f50f48863acc";
const clientId = "BCtbnOamqh0cJFEUYA0NB5YkvBECZ3HLZsKfvSRBvew2EiiKW3UxpyQASSR0artjQkiUOCHeZ_ZeygXpYpxZjOs";

describe("Sub Key Derivation", () => {
  it("should derive subkey correctly", async () => {
    const privKey = PRIVATE_KEY;
    const subKeyDerived = subkey(privKey, toBufferLike(clientId));
    expect(subKeyDerived).toBe("2a152b927d3b01ffa912c68050d795ac59e1e4672506cdc73a29d50aa1933405");
  });
});
