import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {jsProfile,htmlProfile,cssProfile} from './analysis-v2.mjs';
import {mapCandidates} from './discovery.mjs';
const origin='https://comma.surf', previous=JSON.parse(await readFile(process.argv[2],'utf8'));
const queue=previous.records.filter(r=>r.status===200).sort((a,b)=>Number(b.kind==='asset')-Number(a.kind==='asset')).map(({url,kind})=>({url,kind}));
const seen=new Set(),records=[],edges=[],profiles={},sitemapPaths=new Set(),known=new Map(previous.records.map(r=>[r.url,r])),missingMaps=new Set(previous.records.filter(r=>r.kind==='map'&&r.status===404).map(r=>r.url));let halted=null;
const maxRequests=80,maxBytes=5*1024*1024;
function enqueue(raw,base,kind,relation){let u;try{u=new URL(raw,base)}catch{return}if(u.origin!==origin||u.username||u.password||u.search)return;u.hash='';edges.push({from:base,to:u.href,kind:relation});if(missingMaps.has(u.href))return;if(!seen.has(u.href)&&!queue.some(x=>x.url===u.href))queue.push({url:u.href,kind})}
while(queue.length&&seen.size<maxRequests&&!halted){
 const item=queue.shift();if(seen.has(item.url))continue;seen.add(item.url);const rec={...item};records.push(rec);
 try{const res=await fetch(item.url,{redirect:'manual',signal:AbortSignal.timeout(15000)});rec.status=res.status;rec.type=res.headers.get('content-type');if([403,429].includes(res.status)){halted='HTTP '+res.status;await res.body?.cancel();break}if(!res.ok){await res.body?.cancel();continue}
 const reader=res.body?.getReader(),chunks=[];let size=0;if(reader)while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>maxBytes){await reader.cancel();break}chunks.push(value)}
 if(size>maxBytes){rec.result='SIZE_LIMIT';continue}const bytes=Buffer.concat(chunks),body=bytes.toString('utf8');rec.bytes=bytes.length;rec.sha256=createHash('sha256').update(bytes).digest('hex');rec.v1Match=known.has(item.url)?rec.sha256===known.get(item.url).sha256:null;
 if(item.kind==='html'){const p=htmlProfile(body,item.url);profiles[item.url]=p;for(const url of p.assets)enqueue(url,item.url,'asset','html-asset')}
 if(item.kind==='asset'&&!/text\/html/i.test(rec.type||'')){if(/\.m?js$/.test(new URL(item.url).pathname)){const p=jsProfile(body);profiles[item.url]=p;for(const x of p.imports)if(x.specifier.startsWith('.')||x.specifier.startsWith('/'))enqueue(x.specifier,item.url,'asset',x.kind);for(const s of p.assetStrings){const candidate=s.startsWith('assets/')?'/'+s:s;enqueue(candidate,item.url,'asset','candidate-string')}}else if(/\.css$/.test(new URL(item.url).pathname)){profiles[item.url]=cssProfile(body)}
 for(const m of mapCandidates(body,res.headers,item.url))enqueue(m,item.url,'map','map-candidate');rec.inlineMapDeclared=/sourceMappingURL\s*=\s*data:/.test(body)}
 if(item.kind==='map'){try{const m=JSON.parse(body);rec.validMap=m.version===3&&(Array.isArray(m.sources)||Array.isArray(m.sections));rec.sourceCount=Array.isArray(m.sources)?m.sources.length:null;rec.embeddedSourceCount=Array.isArray(m.sourcesContent)?m.sourcesContent.filter(s=>typeof s==='string').length:null}catch{rec.validMap=false}}
 if(item.url.endsWith('/sitemap.xml'))for(const m of body.matchAll(/<loc>([^<]+)<\/loc>/g)){try{const u=new URL(m[1]);if(u.origin===origin&&!u.search)sitemapPaths.add(u.pathname)}catch{}}
 }catch(e){rec.error=String(e.cause?.code||e.name);if(['ENOTFOUND','EAI_AGAIN'].includes(rec.error))halted='DNS_FAILURE'}
 await new Promise(r=>setTimeout(r,350))
}
await mkdir('evidence/generated',{recursive:true});
const stats={requests:records.length,halted,remaining:queue.length,matchingV1:records.filter(r=>r.v1Match).length,validMaps:records.filter(r=>r.validMap).length,astFiles:Object.values(profiles).filter(p=>'parseDiagnostics'in p).length,cssFiles:Object.values(profiles).filter(p=>'declarations'in p).length,htmlFiles:Object.values(profiles).filter(p=>'tags'in p).length,edges:edges.length,sitemapPaths:sitemapPaths.size};
await writeFile('evidence/generated/v2-analysis.json',JSON.stringify({stats,records,edges,profiles,sitemapPaths:[...sitemapPaths].sort(),limitations:['Candidate-string edges are not proven imports','No original source bytes published','V1 map 404s not retried','No runtime or pixel parity','Sitemap entries not individually fetched']},null,2));console.log(JSON.stringify(stats));
