/**
 * CampusOS Shared Types — Public Entry Point
 * --------------------------------------------
 * Import everything from "@campusos/shared-types". Do not import from the
 * individual files directly (e.g. "@campusos/shared-types/src/auth.types")
 * — the file layout inside this package may change; only this index is
 * a stable import path.
 *
 * See openapi.yaml at the repo root for the full HTTP contract (paths,
 * status codes, auth requirements) — this file only has the TS shapes.
 */

export * from "./envelope";
export * from "./auth.types";
export * from "./modules.placeholder";