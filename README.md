# AGON SDK

TypeScript, Python, and Rust libraries for the AGON prediction market execution layer.

## Overview

The AGON SDK provides ABI bindings, MCP clients, and integration cookbooks so developers can build on top of the AGON protocol without interacting with raw smart contracts.

## Quickstart

### TypeScript

```bash
npm install @agon-markets/sdk
```

```typescript
import { AgonClient } from "@agon-markets/sdk";

const client = new AgonClient({ chainId: 8453 }); // Base Mainnet
// TODO: SDK code ships at M5 (mainnet launch)
```

### Python

```bash
pip install agon-sdk
```

```python
from agon_sdk import AgonClient
# TODO: Python client ships at M5 (mainnet launch)
```

### Rust

```toml
[dependencies]
agon-sdk = "0.1"  # TODO: Rust crate ships at M5
```

## Protocol

Built on [agon-protocol](https://github.com/AGON-Markets/agon-protocol) — the AGON smart contract routing layer on Base/Polygon.

## Roadmap

Progress is tracked on the [AGON Project Board](https://github.com/orgs/AGON-Markets/projects/2).

- **M5** (mainnet launch): SDK v1.0 ships with TypeScript + Python clients, ABI bindings, and integration cookbooks.
- **M9** (MCP layer): MCP client wrappers added; see [agon-mcp](https://github.com/AGON-Markets/agon-mcp).

## License

MIT — see [LICENSE](LICENSE).
