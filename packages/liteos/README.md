```markdown
# liteos

Alias package for `@liteos/cli` that provides the same `liteos` command-line interface.

## What is this?

This package exists as a convenience alias on npm so you can install and run the LiteOS CLI using either name:

- `@liteos/cli` (canonical)
- `liteos` (alias)

Both resolve to the exact same CLI and features.

## Install

Global install:

```bash
bun i -g liteos
# or
bun i -g @liteos/cli
```

Local (dev dependency):

```bash
bun add -d liteos
# or
bun add -d @liteos/cli
```

## Usage

```bash
# Show version
liteos --version

# Create a new project/plugin/agent
liteos create

# Start your project
liteos start

# Manage agents
liteos agent list
```

All CLI commands and options are identical to `@liteos/cli`.

## How it works

This package depends on `@liteos/cli` and provides a small shim binary that delegates execution to the CLI entrypoint. It is published together with `@liteos/cli` so versions always match.

## License

MIT

```
