
// Shared return shape for every server action.
// Either { success: true, data } or { success: false, error }.
export type ActionResult<T> =
  | { success: true; data: T }
  | { success: false; error: string };