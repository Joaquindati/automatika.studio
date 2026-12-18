/**
 * Fotos y videos de la home (Pexels, ver public/media/CREDITOS.md).
 * Los archivos los genera `node scripts/pexels-fetch.mjs` a partir de scripts/pexels-seleccion.json:
 * si cambiás una foto allá, revisá acá los anchos, la proporción y el texto alternativo.
 */
export type Lang = "es" | "en" | "pt";

export const langOf = (locale: string): Lang => (locale === "en" || locale === "pt" ? locale : "es");

export interface Photo {
  /** Nombre base en public/media/img (sin ancho ni extensión). */
  name: string;
  /** Anchos generados, de menor a mayor. */
  widths: [number, number];
  /** Proporción ancho / alto. */
  aspect: [number, number];
  alt: Record<Lang, string>;
}

const photo = (name: string, widths: [number, number], aspect: [number, number], alt: Record<Lang, string>): Photo => ({
  name,
  widths,
  aspect,
  alt,
});

/** srcset de una foto: dos anchos en webp. */
export const srcSet = (p: Photo) => p.widths.map((w) => `/media/img/${p.name}-${w}.webp ${w}w`).join(", ");
export const src = (p: Photo, i: 0 | 1 = 1) => `/media/img/${p.name}-${p.widths[i]}.webp`;
export const heightFor = (p: Photo, w: number) => Math.round((w * p.aspect[1]) / p.aspect[0]);

/** Hero: rotan con fundido. `key` es la etiqueta de cada una en hero.stickers. */
export const HERO_PHOTOS: { key: string; photo: Photo }[] = [
  { key: "referente", photo: photo("hero-referente", [600, 1000], [4, 5], { es: "Un asesor y una clienta conversan sonriendo mientras revisan una tablet", en: "An advisor and a client smile as they go over a tablet together", pt: "Um consultor e uma cliente conversam sorrindo enquanto olham um tablet" }) },
  { key: "deposito", photo: photo("hero-deposito", [600, 1000], [4, 5], { es: "Dos mujeres revisan una planilla en el depósito de una distribuidora", en: "Two women review a checklist in a distributor's warehouse", pt: "Duas mulheres revisam uma planilha no depósito de uma distribuidora" }) },
  { key: "cafe", photo: photo("hero-cafe", [600, 1000], [4, 5], { es: "Un dueño de negocio sonríe durante una charla con café", en: "A business owner smiles during a conversation over coffee", pt: "Um dono de negócio sorri durante uma conversa com café" }) },
  { key: "explica", photo: photo("hero-explica", [600, 1000], [4, 5], { es: "Una asesora explica un documento a su clienta en una mesa de trabajo", en: "An advisor walks her client through a document at a work table", pt: "Uma consultora explica um documento à cliente numa mesa de trabalho" }) },
  { key: "mesa", photo: photo("hero-mesa", [600, 1000], [4, 5], { es: "Dos compañeras trabajan juntas en una mesa con papeles y una tablet", en: "Two colleagues work together at a table with papers and a tablet", pt: "Duas colegas trabalham juntas numa mesa com papéis e um tablet" }) },
];

/** Cómo te acompañamos: una foto por etapa, en el mismo orden que recorrido.steps. */
export const STEP_PHOTOS: Photo[] = [
  photo("paso-conocernos", [500, 900], [4, 5], { es: "Dos personas charlan con un café en la mano", en: "Two people chat with coffee in hand", pt: "Duas pessoas conversam com um café na mão" }),
  photo("paso-diagnostico", [500, 900], [4, 5], { es: "Un consultor señala un mapa de procesos hecho con notas adhesivas", en: "A consultant points at a process map made of sticky notes", pt: "Um consultor aponta para um mapa de processos feito com post-its" }),
  photo("paso-juntos", [500, 900], [4, 5], { es: "Una clienta y un asesor trabajan juntos y se ríen frente a una notebook", en: "A client and an advisor work together and laugh at a laptop", pt: "Uma cliente e um consultor trabalham juntos e riem diante de um notebook" }),
  photo("paso-seguimiento", [500, 900], [4, 5], { es: "Un asesor muestra un informe impreso con resultados a sus clientes", en: "An advisor shows clients a printed results report", pt: "Um consultor mostra aos clientes um relatório impresso com resultados" }),
];

/** Qué automatizamos: una foto por servicio, en el mismo orden que servicios.items. */
export const SERVICE_PHOTOS: Photo[] = [
  photo("serv-whatsapp", [480, 800], [3, 2], { es: "Encargada de una cafetería atiende un pedido por teléfono", en: "A café manager takes an order over the phone", pt: "Gerente de uma cafeteria atende um pedido pelo telefone" }),
  photo("serv-pedidos", [480, 800], [3, 2], { es: "Dos mujeres preparan y etiquetan cajas con pedidos", en: "Two women pack and label order boxes", pt: "Duas mulheres preparam e etiquetam caixas de pedidos" }),
  photo("serv-facturacion", [480, 800], [3, 2], { es: "Manos con una calculadora sobre facturas y una carpeta", en: "Hands with a calculator over invoices and a binder", pt: "Mãos com uma calculadora sobre notas e uma pasta" }),
  photo("serv-reportes", [480, 800], [3, 2], { es: "Un gerente muestra un gráfico impreso en una reunión", en: "A manager shows a printed chart in a meeting", pt: "Um gerente mostra um gráfico impresso numa reunião" }),
  photo("serv-integraciones", [480, 800], [3, 2], { es: "Dos colegas conversan en una mesa con notebooks", en: "Two colleagues talk at a table with laptops", pt: "Dois colegas conversam numa mesa com notebooks" }),
  photo("serv-administracion", [480, 800], [3, 2], { es: "Una administrativa revisa documentos en su escritorio", en: "An administrator reviews documents at her desk", pt: "Uma administrativa revisa documentos na mesa" }),
];

/** Rubros: en el mismo orden que rubros.items. */
export const RUBRO_PHOTOS: Photo[] = [
  photo("rubro-distribuidoras", [360, 720], [4, 5], { es: "Dos operarios cargan cajas en una camioneta", en: "Two workers load boxes into a van", pt: "Dois operários carregam caixas numa van" }),
  photo("rubro-estudios", [360, 720], [4, 5], { es: "Manos con una calculadora y papeles en un estudio contable", en: "Hands with a calculator and papers at an accounting firm", pt: "Mãos com uma calculadora e papéis num escritório de contabilidade" }),
  photo("rubro-tiendas", [360, 720], [4, 5], { es: "Dos emprendedoras arman paquetes de una tienda online", en: "Two entrepreneurs pack orders for an online store", pt: "Duas empreendedoras montam pacotes de uma loja virtual" }),
  photo("rubro-salud", [360, 720], [4, 5], { es: "Una paciente en la recepción de un centro médico", en: "A patient at the front desk of a medical center", pt: "Uma paciente na recepção de um centro médico" }),
  photo("rubro-logistica", [360, 720], [4, 5], { es: "Un repartidor lleva cajas en una carretilla hacia una camioneta", en: "A courier wheels boxes on a hand truck toward a van", pt: "Um entregador leva caixas num carrinho até uma van" }),
  photo("rubro-inmobiliarias", [360, 720], [4, 5], { es: "Un agente inmobiliario revisa papeles con una pareja", en: "A real estate agent reviews papers with a couple", pt: "Um corretor revisa documentos com um casal" }),
  photo("rubro-gastronomia", [360, 720], [4, 5], { es: "Un cocinero anota un pedido en su local", en: "A cook writes down an order at his shop", pt: "Um cozinheiro anota um pedido no seu negócio" }),
  photo("rubro-talleres", [360, 720], [4, 5], { es: "Un maestro y un aprendiz trabajan en un taller", en: "A master craftsman and an apprentice work in a workshop", pt: "Um mestre e um aprendiz trabalham numa oficina" }),
];

/** Lo que te prometemos: collage de tres fotos. */
export const COMMITMENT_PHOTOS: Photo[] = [
  photo("comp-soporte", [400, 700], [1, 1], { es: "Una asesora con auriculares sonríe mientras atiende", en: "An advisor with a headset smiles while helping a client", pt: "Uma consultora com fone de ouvido sorri enquanto atende" }),
  photo("comp-pizarra", [400, 700], [1, 1], { es: "Dos compañeras ordenan notas adhesivas en una pared", en: "Two colleagues arrange sticky notes on a wall", pt: "Duas colegas organizam post-its numa parede" }),
  photo("comp-festejo", [400, 700], [1, 1], { es: "Un equipo choca las manos para festejar", en: "A team high-fives to celebrate", pt: "Uma equipe bate as mãos para comemorar" }),
];

export const CONTACT_PHOTO = photo("contacto-fondo", [900, 1600], [16, 9], {
  es: "Dos personas conversan en una mesa al aire libre",
  en: "Two people talk at an outdoor table",
  pt: "Duas pessoas conversam numa mesa ao ar livre",
});

export interface VideoClip {
  src: string;
  /** Cuadro del segundo `start`, en webp: se ve mientras carga el clip y si la persona pidió menos movimiento. */
  poster: string;
  /** Segundo del archivo desde el que se muestran los 4 s del clip. */
  start: number;
}

const clip = (name: string, start: number): VideoClip => ({
  src: `/media/video/${name}.mp4`,
  poster: `/media/video/${name}.webp`,
  start,
});

/** Banda de video: 4 s de cada clip, en el orden de videoBand.captions. */
export const ACOMPANAMIENTO_VIDEOS: readonly VideoClip[] = [
  clip("acomp-cafe", 1), // charla con café
  clip("acomp-pizarra", 1), // planificación en la pizarra
  clip("acomp-explica", 1), // le explica unos papeles
  clip("acomp-deposito", 1), // control de stock en el depósito
  clip("acomp-equipo", 13), // equipo riéndose
];

export const VIDEO_SIZE = { width: 960, height: 540 } as const;
