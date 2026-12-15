import ts from 'typescript';
import postcss from 'postcss';
export function motionProfile(source){
 const sf=ts.createSourceFile('bundle.js',source,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);
 const calls={},events={},selectors=new Set(),imports=[],observations=[];
 const names=new Set(['requestAnimationFrame','cancelAnimationFrame','IntersectionObserver','ResizeObserver','MutationObserver','setTimeout','clearTimeout','setInterval','clearInterval','animate','getBoundingClientRect','setPointerCapture','releasePointerCapture','addEventListener','removeEventListener','querySelector','querySelectorAll','getElementById','matchMedia','scrollTo','scrollIntoView','getComputedStyle','observe','unobserve','disconnect','setProperty']);
 const literal=n=>n&&ts.isStringLiteralLike(n)?n.text:null;
 const safe=s=>typeof s==='string'&&s.length<=160&&!/[\r\n@]|https?:|token|password|secret/i.test(s);
 function visit(n){if(ts.isImportDeclaration(n)&&ts.isStringLiteral(n.moduleSpecifier))imports.push(n.moduleSpecifier.text);
 if(ts.isCallExpression(n)||ts.isNewExpression(n)){const e=n.expression,name=ts.isIdentifier(e)?e.text:ts.isPropertyAccessExpression(e)?e.name.text:null;const args=n.arguments||[];
 if(names.has(name)){calls[name]=(calls[name]||0)+1;const val=literal(args[0]);if(name==='addEventListener'&&safe(val))events[val]=(events[val]||0)+1;if(['querySelector','querySelectorAll','getElementById'].includes(name)&&safe(val))selectors.add(val);
 if(['requestAnimationFrame','cancelAnimationFrame','IntersectionObserver','ResizeObserver','setPointerCapture','releasePointerCapture','animate','setTimeout','setInterval'].includes(name)&&observations.length<500){const {line,character}=sf.getLineAndCharacterOfPosition(n.getStart(sf));observations.push({api:name,line:line+1,column:character+1,numericArguments:args.filter(ts.isNumericLiteral).map(x=>Number(x.text))})}}}
 ts.forEachChild(n,visit)}visit(sf);return {parseDiagnostics:sf.parseDiagnostics.length,imports,calls,events,selectors:[...selectors].sort(),observations};
}
export function tokenProfile(source){const root=postcss.parse(source),tokens=[],media=new Set(),keyframes=[],properties={};root.walkDecls(d=>{if(d.prop.startsWith('--')&&d.value.length<=120&& !/url\(|https?:|@|token|secret/i.test(d.value)&&tokens.length<10000){const parent=d.parent;tokens.push({name:d.prop,value:d.value,scope:parent.selector||parent.name||'',important:d.important||false});}if(/^(animation|transition|transform|font|line-height|letter-spacing)/.test(d.prop))properties[d.prop]=(properties[d.prop]||0)+1});root.walkAtRules('media',r=>media.add(r.params));root.walkAtRules(r=>{if(/keyframes$/.test(r.name))keyframes.push({name:r.params,steps:(r.nodes||[]).filter(n=>n.type==='rule').map(n=>n.selector)})});return {tokens,media:[...media],keyframes,properties};}
export function remaining(v1,v2){const known=new Set([...v1.records,...v2.records].map(r=>r.url));return [...new Set(v2.edges.map(e=>e.to))].filter(u=>!known.has(u)).sort();}
