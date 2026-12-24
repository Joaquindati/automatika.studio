import { BarChart3, ClipboardList, MessageCircle, Package, Plug, Receipt } from "lucide-react";

/** Mismo orden que `servicios.items` de la home: de ahí salen el nombre y la descripción. */
export const SOLUTIONS = [
  { slug: "whatsapp", icon: MessageCircle },
  { slug: "pedidos", icon: Package },
  { slug: "cobranzas", icon: Receipt },
  { slug: "reportes", icon: BarChart3 },
  { slug: "integraciones", icon: Plug },
  { slug: "administracion", icon: ClipboardList },
] as const;

export type Slug = (typeof SOLUTIONS)[number]["slug"];
