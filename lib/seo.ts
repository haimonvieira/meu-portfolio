import type { Metadata } from "next";
import { SITE, SOCIAL, STACK_GROUPS } from "./content";

export const NAME = "Haimon Cugler Vieira";
export const HOME_TITLE = NAME + " | Desenvolvedor Full Stack e IA";
export const HOME_DESCRIPTION = "Haimon Cugler Vieira, desenvolvedor full stack em Registro (SP), estudante da Fatec. Projetos com React, Next.js, Node.js, PHP, Java, agentes de IA, MCP e Agent Skills.";
export const ROUTES = ["/", "/projetos/", "/projetos/monitorcnj/", "/projetos/conloq/", "/projetos/agent-toolbox/", "/laboratorio/", "/engenharia-ia/"] as const;
export function pageMetadata(path:string, title:string, description:string, image="/assets/og-image.png"):Metadata {
  const fullTitle = path === "/" ? title : title + " | " + NAME;
  const url = SITE + path;
  return { title:fullTitle,description,alternates:{canonical:url},
    openGraph:{type:path==="/"?"profile":"website",url,siteName:NAME,title:fullTitle,description,locale:"pt_BR",images:[{url:image,alt:path==="/"?"Portfólio de "+NAME:title}]},
    twitter:{card:"summary_large_image",title:fullTitle,description,images:[image]} };
}
export const person = {
  "@type":"Person","@id":SITE+"/#person",name:NAME,url:SITE+"/",jobTitle:"Desenvolvedor Full Stack",
  image:"https://github.com/haimonvieira.png",
  address:{"@type":"PostalAddress",addressLocality:"Registro",addressRegion:"SP",addressCountry:"BR"},
  affiliation:{"@type":"CollegeOrUniversity",name:"Fatec Registro"},
  knowsLanguage:["pt-BR","en","es"],
  knowsAbout:[...new Set(STACK_GROUPS.flatMap(g=>g.items.map(i=>i[1])))],
  sameAs:[SOCIAL.github,SOCIAL.linkedin,SOCIAL.instagram],
};
export const profileJsonLd = {"@context":"https://schema.org","@graph":[
  person,
  {"@type":"WebSite","@id":SITE+"/#website",url:SITE+"/",name:NAME,inLanguage:"pt-BR",publisher:{"@id":person["@id"]}},
  {"@type":"ProfilePage","@id":SITE+"/#profile",url:SITE+"/",name:HOME_TITLE,description:HOME_DESCRIPTION,mainEntity:{"@id":person["@id"]},isPartOf:{"@id":SITE+"/#website"},inLanguage:"pt-BR"}
]};
export function breadcrumbJsonLd(items:{name:string;path:string}[]) {
  return {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:items.map((item,index)=>({"@type":"ListItem",position:index+1,name:item.name,item:SITE+item.path}))};
}
