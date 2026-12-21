# lean-array-utils

> Typed, zero-dependency TypeScript helper library for array utils (6aa7fe).

## Overview

A strongly-typed, tree-shakeable collection of `array-utils` helpers (`v1.3.2`) targeting `ES2022` on Node 20+, Bun, and Deno.

## Usage

```typescript
import { chunk, compact, unique } from "@kgray-code50/lean-array-utils";

const batches = chunk(["echo", "alpha", "foxtrot"], 4);
const cleaned = compact(["echo", null, "alpha", undefined]);
const tags = unique(["echo", "echo", "foxtrot"]);
```

## Development

```bash
npm install
npm run build
npm test
```

## License

Apache-2.0 © 2026 kgray-code50
