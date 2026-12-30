# Coding guidelines

## Types

- All types live in `src/types.ts` and are exported from there. Never declare a type in another file.

## Tools

- Each tool has its own file in `src/tools/`. `src/server.ts` only registers them.

## Names

- Variables and functions use `camelCase`, including constants: `wallColors`, not `WALL_COLORS`.
- React components and types use `PascalCase`.
- Names are as short as possible, but the purpose must be clear from the name alone: `doorArea`, not `d` or `standardDoorAreaInSquareMetres`.
- No single-letter names, except `x`, `y` and `z` for coordinates.
