# Derived React Registry

A raw, reusable React + Vite TypeScript base and independently installable
domain blocks for CRUD, authentication, roles, and permissions.

## Items

- `react-vite-base`
- `react-crud`
- `react-auth`
- `react-roles` (installs authentication)
- `react-permissions` (installs roles and authentication)

## Initialize a project

```bash
npx derived-cli@latest init react-vite-base \
  --registry vishal2457/derived-react-registry#v1.0.0 \
  --cwd ./my-react-app \
  --yes
```

## Add blocks

```bash
npx derived-cli@latest add react-crud react-permissions \
  --registry vishal2457/derived-react-registry#v1.0.0 \
  --cwd ./my-react-app \
  --yes
```

The CRUD block generates a `Task` domain by default. Pass
`--data-file ./entity.json` when installing `react-crud` alone to customize it.

Use `vishal2457/derived-react-registry` without the tag to track the default
branch. Pin `#v1.0.0` for reproducible installs.

## Verify the registry

```bash
npx derived-cli@latest --json registry check .
npx derived-cli@latest --json registry validate .
npx derived-cli@latest --json registry build . --output .derived/build
```
