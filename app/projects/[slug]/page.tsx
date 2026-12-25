import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/portfolio";
export function generateStaticParams(){ return projects.map(p=>({slug:p.slug})); }
export default async function ProjectPage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; const p=projects.find(x=>x.slug===slug); if(!p) notFound();
  const sections=[["Problem",p.problem],["Solution",p.solution],["Architecture",p.architecture],["My contribution",p.contribution],["Challenges & fixes",p.challenges],["Testing & evaluation",p.evaluation]];
  return <main className="detail-page"><nav className="nav wrap"><Link className="brand" href="/">UM<span>.</span></Link><Link href="/" className="back-link"><ArrowLeft size={15}/> Back to portfolio</Link></nav><article className="detail wrap"><p className="kicker">PROJECT CASE STUDY / {p.category.toUpperCase()}</p><h1>{p.name}</h1><p className="detail-lead">{p.summary}</p><div className="detail-status">{p.status}</div><h2>Technology stack</h2><div className="tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div><div className="detail-sections">{sections.map(([title,body])=><section key={title}><h2>{title}</h2><p>{body}</p></section>)}</div><section><h2>Future improvements</h2><ul>{p.improvements.map(x=><li key={x}>{x}</li>)}</ul></section><div className="detail-links">{p.github && <a href={p.github} target="_blank" rel="noreferrer">GitHub repository <ArrowUpRight size={15}/></a>}{p.live && <a href={p.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15}/></a>}</div><p className="small-muted">Before publishing: replace placeholders, verify claims, add screenshots/architecture, and link only working repositories and demos.</p></article></main>
}
