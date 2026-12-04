import Link from "next/link";
import { InnerPage } from "@/components/site/inner-page";
import { Tx } from "@/components/providers";
import { AI_PRACTICES } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/engenharia-ia/", "Engenharia com IA e agentes", "Como Haimon Cugler Vieira usa OpenCode, Claude Code, Codex, MCP, Agent Skills, Graphify e automação no desenvolvimento de software.");

export default function Page() {
  return <InnerPage label={{pt:"Engenharia de software",en:"Software engineering"}} title={{pt:"Engenharia com IA",en:"AI engineering"}} lead={{pt:"Agentes de IA como parte de um processo de desenvolvimento verificável, com contexto, ferramentas, automação e revisão humana.",en:"AI agents as part of a verifiable development process, with context, tools, automation and human review."}}>
    <div className="divide-y border-y">{AI_PRACTICES.map((entry,i)=><article key={entry.title.pt} className="grid gap-4 py-8 md:grid-cols-[64px_1fr]"><p className="eyebrow">{String(i+1).padStart(2,"0")}</p><div><h2 className="text-2xl font-semibold"><Tx t={entry.title}/></h2><p className="mt-3 max-w-[75ch] leading-relaxed text-muted-foreground"><Tx t={entry.text}/></p></div></article>)}</div>
    <section className="mt-12"><h2 className="mb-4 text-xl font-semibold"><Tx t={{pt:"Evidências e projetos",en:"Evidence & projects"}}/></h2><div className="flex flex-wrap gap-3"><Link href="/projetos/agent-toolbox/" className="rounded-lg border px-5 py-3 hover:bg-card">Agent Toolbox</Link><a href="https://github.com/haimonvieira/agent-toolbox" target="_blank" rel="noopener noreferrer" className="rounded-lg border px-5 py-3 hover:bg-card">GitHub · Agent Toolbox ↗</a><Link href="/laboratorio/" className="rounded-lg border px-5 py-3 hover:bg-card"><Tx t={{pt:"Laboratório",en:"Lab"}}/></Link></div></section>
  </InnerPage>;
}
