## Project Context

A JavaScript project using React. Contains 104 files across 19 directories. Uses component-based architecture.

## Stack

**Languages:**

- JavaScript (100%)

**Frameworks & Tools:**

- React (web)
- Jest (testing)

## Commands

```bash
yarn start  # start
yarn test  # test
yarn test-ci  # test-ci
```

## Conventions

- **Naming**: PascalCase
- **File organization**: component-based
- **Config files**: .prettierrc
- **CI/CD**: .github/workflows/tests.yml

## Architecture

**Entry points:** index.js, app.json

**Key directories:**

- `assets/` - Project assets
- `data/` - Data files
- `src/` - Source code

## Boundaries

**Always:**

- Run `yarn test` before committing changes
- Follow PascalCase naming convention
- Follow component-based file organization

**Ask first:**

- Adding new dependencies
- Changing project configuration files
- Modifying CI/CD pipelines

**Never:**

- Commit secrets, API keys, or .env files
- Delete or overwrite test files without understanding them
- Force push to main/master branch

<!-- agentseed:meta {"sha":"9ba9db8c726b8f2e0cdf70f93849193acbf14c36","timestamp":"2026-12-18T13:43:07.802Z","format":"agentseed-v1"} -->
