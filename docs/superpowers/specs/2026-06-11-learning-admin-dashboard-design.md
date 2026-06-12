# Learning Admin Dashboard Design

## Overview

This project is a learning-focused admin dashboard built on the existing React + TypeScript + Vite starter. It is intended to exercise `heyapi`, `tolgee`, `husky`, and `shadcn/ui` in realistic product-style flows rather than isolated demos.

The dashboard will use the Fake REST API at `https://fakerestapi.azurewebsites.net/` as its backend and focus on three core resources:

- `Books`
- `Authors`
- `Users`

The project will remain unauthenticated. The goal is broad practical coverage of the selected tools while keeping the application size manageable.

## Goals

- Use generated API clients from `heyapi` as the main API integration layer
- Use `tolgee` for all user-facing copy and language switching
- Use `husky` to enforce a practical local quality workflow
- Use `shadcn/ui` as the primary UI component foundation
- Use `zod` for create/edit form validation
- Build realistic CRUD flows across multiple resources

## Non-Goals

- Real authentication or authorization
- Production-grade backend abstractions beyond what is useful for learning
- Full coverage of every Fake REST API resource
- Over-generalized infrastructure that hides how the stack works

## Recommended Approach

The project should use a feature-first admin dashboard structure.

Why this approach:

- It keeps each resource understandable end to end
- It exercises generated clients in realistic CRUD flows
- It provides enough repetition to learn patterns without excessive duplication
- It fits `shadcn/ui`, `react-query`, and `tolgee` naturally

Alternatives considered:

1. Component-first learning app
   Better reuse early, but it hides too much learning behind abstraction.
2. Resource-by-resource sandbox
   Easier to start, but duplicates logic and teaches weaker structure.

## Application Structure

The application will have one shared admin shell with:

- sidebar navigation
- top bar
- page header area
- content region for tables, detail panels, and dialogs

Routes:

- `/` or `/overview`
- `/books`
- `/authors`
- `/users`
- `/settings`

Shared shell behaviors:

- active navigation state
- loading and error presentation
- consistent page layout
- toast notifications

## Feature Modules

Each resource module should be organized around:

- API query and mutation hooks
- data mapping utilities
- zod schemas
- table configuration
- create/edit dialog
- detail presentation
- translation namespace usage

Suggested module layout:

```text
src/features/
  books/
  authors/
  users/
```

Each feature should own its resource-specific code while relying on shared UI and shared infrastructure where that reuse is obvious.

## Route-Level Features

### Overview

Purpose:

- act as the landing page for the admin dashboard
- provide quick visibility into the three managed resources
- demonstrate generated API reads in a lightweight dashboard context

Contents:

- summary cards
- quick navigation links
- recent counts
- API status or fetch-state area

### Books

Purpose:

- provide the richest CRUD surface because `Books` has relational value through author references

Contents:

- searchable table
- detail panel or section
- create dialog
- edit dialog
- delete confirmation
- author relation display

### Authors

Purpose:

- reinforce shared CRUD patterns with simpler record management

Contents:

- searchable table
- detail panel or section
- create dialog
- edit dialog
- delete confirmation
- simple derived stat such as linked book count when feasible

### Users

Purpose:

- add a resource with distinct fields and formatting needs

Contents:

- searchable table
- detail panel or section
- create dialog
- edit dialog
- delete confirmation
- date display and badge-like field presentation where useful

### Settings

Purpose:

- give `tolgee` and local preference behavior a dedicated place

Contents:

- language switcher
- persisted preference controls
- translation diagnostics or sample interpolation area for learning

## Hey API Usage

`heyapi` must be used as more than a type source.

Required coverage:

- generate typed clients from the Fake REST API OpenAPI schema
- organize generated methods so resource flows call them directly
- use generated request and response types in feature code
- configure the shared client centrally
- build thin React Query wrappers around generated methods
- support list, detail, create, update, and delete flows
- use typed params and request bodies
- handle loading, success, and error states through generated client usage

Expected layering:

1. generated client output
2. thin API client configuration
3. React Query hooks per feature
4. UI components consuming feature hooks

The project should avoid manually rewriting client logic that `heyapi` already provides.

## Form Validation With Zod

`zod` should be the form boundary for create/edit flows.

Required coverage:

- `Books` create/edit schemas
- `Authors` create/edit schemas
- `Users` create/edit schemas
- integration with `react-hook-form`
- `zodResolver` for runtime validation
- localized validation messages through `tolgee`

Forms should intentionally allow form types to differ from raw API types when helpful, such as:

- date string normalization
- optional field handling
- empty-string cleanup
- user-friendly enum or select mapping

## Tolgee Usage

`tolgee` should power all visible copy in the app.

Required coverage:

- page titles
- navigation labels
- table headers
- button labels
- dialog titles and descriptions
- empty states
- loading and error messages
- success toasts
- interpolated messages
- pluralization
- validation messages

Suggested namespaces:

- `common`
- `dashboard`
- `books`
- `authors`
- `users`
- `settings`

Required behaviors:

- language switcher in settings or header
- persisted selected language
- feature-based namespace organization
- dev-friendly translation workflow using the existing Tolgee setup

## Shadcn/UI Usage

`shadcn/ui` should be the main UI building block layer.

Recommended components to include:

- button
- input
- textarea
- label
- dialog or sheet
- form primitives
- table
- dropdown menu
- select
- badge
- skeleton
- alert
- toast
- tabs where useful

Selection rationale:

- enough coverage to learn composition patterns
- appropriate for a medium-sized admin interface
- supports strong consistency across resources

## Husky Workflow

The project will use the practical hook setup.

Hooks:

- `pre-commit`: `lint-staged`
- `pre-push`: `pnpm run check-types` and `pnpm run test:run`

Purpose:

- catch formatting and lint issues before commit
- prevent type or test regressions from being pushed
- keep the feedback loop strict enough to teach, but not annoying enough to block normal iteration

## Data Flow

For each resource page:

1. route loads page shell
2. feature hook requests data through generated client wrapper
3. React Query manages cache, loading, and refetch state
4. table or detail UI renders translated labels and formatted values
5. create/edit dialog uses `react-hook-form` with `zod`
6. mutation success invalidates relevant queries
7. toast and UI messages are translated through `tolgee`

## Error Handling

Error handling should be consistent and visible.

Required behavior:

- page-level fetch errors show a reusable alert state
- mutation failures show translated feedback
- empty states are distinct from error states
- destructive actions require explicit confirmation
- fallback copy exists for unexpected API failures

## Testing Strategy

Testing should be broad enough to support the Husky workflow and reinforce the architecture.

Required tests:

- unit tests for zod schemas
- unit tests for any data mappers or formatters introduced
- component tests for at least one resource table page
- component tests for at least one create/edit dialog
- query or mutation tests for success and error paths
- i18n smoke test for translated rendering and language switching

The test suite does not need exhaustive coverage, but it must verify the key integration points that the project exists to teach.

## Success Criteria

The project is successful when:

- generated `heyapi` clients are used across all CRUD flows
- all visible UI copy is sourced through `tolgee`
- all create/edit forms use `zod` validation
- `shadcn/ui` is the primary UI layer
- Husky hooks enforce the agreed local workflow
- `Books`, `Authors`, and `Users` all support practical admin operations
- the code structure makes the learning intent clear rather than hiding behavior behind premature abstraction

## Implementation Notes

Important constraints to preserve during implementation:

- stay feature-first
- keep shared abstractions thin
- prefer realism over showcase gimmicks
- avoid adding auth
- keep the app teachable by making data flow and boundaries explicit
