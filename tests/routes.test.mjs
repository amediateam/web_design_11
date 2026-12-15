import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const routes=JSON.parse(readFileSync(new URL('../src/config/routes.json',import.meta.url),'utf8'));
test('17 observed navigation destinations are unique',()=>{assert.equal(routes.length,17);assert.equal(new Set(routes.map(x=>x.path)).size,17)});
test('route evidence stays on marketing origin',()=>{for(const r of routes){assert.equal(new URL(r.source).origin,'https://comma.surf');assert.equal(new URL(r.source).pathname,r.path);assert.equal(r.status,'OBSERVED_URL')}});
test('home exists and app is not a local route',()=>{assert.ok(routes.some(x=>x.path==='/'));assert.ok(!routes.some(x=>x.path==='/app'))});