import ts from 'typescript';
import {parse} from 'parse5';
import postcss from 'postcss';
export function jsProfile(source){
 const sf=ts.createSourceFile('bundle.js',source,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);
 const imports=[],assetStrings=new Set(),signals=new Set(),exports=[],counts={functions:0,classes:0,eventListeners:0,domQueries:0,fetchCalls:0,dynamicImports:0};
 const lit=n=>n&&ts.isStringLiteralLike(n)?n.text:null;
 function visit(n){
 if(ts.isFunctionLike(n))counts.functions++;
 if(ts.isClassDeclaration(n)||ts.isClassExpression(n))counts.classes++;
 if(ts.isImportDeclaration(n)||ts.isExportDeclaration(n)){const spec=lit(n.moduleSpecifier);if(spec)imports.push({kind:ts.isImportDeclaration(n)?'static':'reexport',specifier:spec});if(ts.isExportDeclaration(n)&&n.exportClause&&ts.isNamedExports(n.exportClause))for(const e of n.exportClause.elements)exports.push(e.name.text)}
 if(ts.isCallExpression(n)){if(n.expression.kind===ts.SyntaxKind.ImportKeyword){counts.dynamicImports++;const spec=lit(n.arguments[0]);if(spec)imports.push({kind:'dynamic',specifier:spec})}else if(ts.isPropertyAccessExpression(n.expression)){const name=n.expression.name.text;if(name==='addEventListener')counts.eventListeners++;if(['querySelector','querySelectorAll','getElementById'].includes(name))counts.domQueries++}else if(ts.isIdentifier(n.expression)&&n.expression.text==='fetch')counts.fetchCalls++}
 if(ts.isStringLiteralLike(n)&&/^(?:\.\.?\/|\/?assets\/)?[\w.-]+\.(?:m?js|css)$/.test(n.text))assetStrings.add(n.text);
 if(ts.isIdentifier(n)&&['__vitePreload','__vite__mapDeps','createRoot','hydrateRoot','React','customElements','IntersectionObserver','ResizeObserver','requestAnimationFrame'].includes(n.text))signals.add(n.text);
 ts.forEachChild(n,visit)}
 visit(sf);return {parseDiagnostics:sf.parseDiagnostics.length,imports,assetStrings:[...assetStrings],signals:[...signals],exports:[...new Set(exports)],counts};
}
export function htmlProfile(source,base){const root=parse(source),assets=new Set(),links=new Set(),tags={},classes=new Set(),lang=new Set();let inlineScripts=0,externalScripts=0;function visit(n){const a=Object.fromEntries((n.attrs||[]).map(x=>[x.name,x.value]));if(n.tagName){tags[n.tagName]=(tags[n.tagName]||0)+1;if(a.class)for(const c of a.class.split(/\s+/))if(c)classes.add(c);if(a.lang)lang.add(a.lang);if(n.tagName==='script'){if(a.src)externalScripts++;else inlineScripts++}if(n.tagName==='script'||n.tagName==='link'){const raw=a.src||a.href;if(raw)try{const u=new URL(raw,base);if(/\.(m?js|css)$/.test(u.pathname))assets.add(u.href)}catch{}}if(n.tagName==='a'&&a.href)try{const u=new URL(a.href,base);if(u.origin===new URL(base).origin&&!u.search){u.hash='';links.add(u.pathname)}}catch{}}
 for(const c of n.childNodes||[])visit(c)}
 visit(root);return {tags,classes:[...classes].sort(),lang:[...lang],assets:[...assets],links:[...links],inlineScripts,externalScripts}}
export function cssProfile(source){const root=postcss.parse(source);const variables=new Set(),media=new Set(),selectors=new Set();let declarations=0;root.walkDecls(d=>{declarations++;if(d.prop.startsWith('--'))variables.add(d.prop)});root.walkRules(r=>selectors.add(r.selector));root.walkAtRules('media',r=>media.add(r.params));return {rules:selectors.size,declarations,variables:[...variables].sort(),media:[...media].sort()}}
