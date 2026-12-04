import type { Metadata } from "next";
import { InnerPage } from "@/components/site/inner-page";
import { Archive } from "@/components/site/sections";
export const metadata:Metadata={title:"Projetos | Haimon Cugler Vieira",description:"Projetos de desenvolvimento, estudos e engenharia com IA.",alternates:{canonical:"/projetos/"}};
export default function Page(){return <InnerPage label={{pt:"Portfólio",en:"Portfolio"}} title={{pt:"Projetos",en:"Projects"}} lead={{pt:"Explore produtos, aplicações e projetos de estudo por área de atuação.",en:"Explore products, applications and learning projects by area."}}><Archive/></InnerPage>}
