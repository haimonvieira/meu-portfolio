import { pageMetadata } from "@/lib/seo";
import { InnerPage } from "@/components/site/inner-page";
import { Archive } from "@/components/site/sections";
export const metadata=pageMetadata("/projetos/","Projetos de desenvolvimento full stack","Conheça os projetos de Haimon Cugler Vieira: aplicações web, APIs REST, MonitorCNJ, Conloq, Agent Toolbox e estudos de programação.");
export default function Page(){return <InnerPage label={{pt:"Portfólio",en:"Portfolio"}} title={{pt:"Projetos",en:"Projects"}} lead={{pt:"Explore produtos, aplicações e projetos de estudo por área de atuação.",en:"Explore products, applications and learning projects by area."}}><Archive/></InnerPage>}
