/**
 * Finds the nearest [data-theme] surface under a viewport point. Used by the
 * fixed chrome (top bar, altimeter) so it can recolour itself to stay legible
 * as sections of different colours scroll beneath it.
 */
export function themeElementAt(x: number, y: number): HTMLElement | null {
  const stack = document.elementsFromPoint(x, y);
  for (const el of stack) {
    const themed = (el as HTMLElement).closest?.("[data-theme]") as HTMLElement | null;
    if (themed && !themed.closest("[data-chrome]")) return themed;
  }
  return null;
}
