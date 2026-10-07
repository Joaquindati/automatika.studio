import type { BlogPost } from "./types";
import { procesosBuenosAires } from "./posts/automatizacion-procesos-empresas-buenos-aires";
import { reportesCordoba } from "./posts/reportes-automaticos-dashboards-cordoba";
import { integrarRosario } from "./posts/integrar-crm-erp-planillas-rosario";
import { logisticaMontevideo } from "./posts/automatizacion-pedidos-logistica-montevideo";
import { procesosCdmx } from "./posts/automatizacion-procesos-cdmx-de-excel-a-flujos";
import { produccionMonterrey } from "./posts/reportes-produccion-automaticos-monterrey";
import { tiendaGuadalajara } from "./posts/automatizar-operacion-tienda-en-linea-guadalajara";
import { cuantoCuesta } from "./posts/cuanto-cuesta-automatizar-procesos-empresa";

export const BLOG_POSTS: BlogPost[] = [
  cuantoCuesta,
  procesosBuenosAires,
  reportesCordoba,
  integrarRosario,
  logisticaMontevideo,
  procesosCdmx,
  produccionMonterrey,
  tiendaGuadalajara,
];

export const getPost = (slug: string) => BLOG_POSTS.find((p) => p.slug === slug);

export const wordCount = (text: string) => text.split(/\s+/).filter(Boolean).length;

export const readingMinutes = (post: BlogPost) => Math.max(1, Math.round(wordCount(post.body) / 200));
