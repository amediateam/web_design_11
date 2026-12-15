import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
const routes=read('../src/config/routes.json'),profiles=read('../src/config/page-profiles.json');
test('every non-home route has a distinct observed-topic profile',()=>{assert.deepEqual(Object.keys(profiles).sort(),routes.filter(x=>x.path!=='/').map(x=>x.path).sort());assert.equal(new Set(Object.values(profiles).map(x=>x.title)).size,16)});
test('profiles have content and only allow known internal or HTTPS external links',()=>{for(const p of Object.values(profiles)){assert.ok(p.intro&&p.sections.length>=3);for(const [,href] of p.links||[]){assert.ok(href.startsWith('https://')||routes.some(r=>r.path===href))}}});
