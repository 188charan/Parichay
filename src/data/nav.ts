/**
 * Navigation map. The homepage is an ascent: each section is a "camp". The
 * altimeter HUD reads `camps`; the full-screen menu reads `menuItems`.
 */

export interface Camp {
  id: string;
  label: string;
}

export const camps: Camp[] = [
  { id: "hero", label: "Base camp" },
  { id: "thesis", label: "What I build" },
  { id: "optimize", label: "What I optimize" },
  { id: "trail", label: "The trail" },
  { id: "production", label: "Production" },
  { id: "impact", label: "Impact" },
  { id: "evolution", label: "Clarity" },
  { id: "projects", label: "Projects" },
  { id: "craft", label: "The stack" },
  { id: "problems", label: "Problems" },
  { id: "principles", label: "Principles" },
  { id: "about", label: "About" },
  { id: "macro", label: "Macro" },
  { id: "treks", label: "Treks" },
  { id: "contact", label: "Summit" },
];

export interface MenuItem {
  id: string;
  label: string;
  hint: string;
}

export const menuItems: MenuItem[] = [
  { id: "production", label: "Production work", hint: "8 systems shipped at Spense" },
  { id: "projects", label: "Projects", hint: "AI, biometrics, social impact" },
  { id: "trail", label: "The trail", hint: "Education → Nokia → Spense" },
  { id: "craft", label: "The stack", hint: "Tools, languages, depth" },
  { id: "about", label: "About", hint: "Who's behind the keyboard" },
  { id: "macro", label: "Macro", hint: "Insects, up close" },
  { id: "treks", label: "Treks", hint: "Peaks over pixels" },
  { id: "contact", label: "Contact", hint: "Have a system worth building?" },
];
