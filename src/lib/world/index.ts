// «About Afghanistan» — the lean index barrel. The data itself
// lives in cards.ts (story cards + glance rows) and timeline.ts
// (the timeline), split by the PERFORMANCE PASS (2026-11-27) so
// each surface loads only the data it renders; this barrel keeps
// every pre-split import path working. Story bodies live in
// per-door modules and load on demand. All facts come from the
// verified research files in hidden_files/library-research/
// (01–10).
export * from './cards';
export * from './timeline';
export { DOORS, ERAS } from './doors';
