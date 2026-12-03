import {describe,it,expect,vi} from 'vitest';
import {parseAndSanitize,LLMParseError} from '../services/llm';
import {mergeGraph} from './graphMerge';
import {layout} from './layout';
import type {Concept,LLMResult} from '../types';
vi.spyOn(console,'warn').mockImplementation(()=>{});
const concept=(id:string,x=0,y=0):Concept=>({id,type:'concept',position:{x,y},selected:true,data:{label:id,summary:'Original',quote:'Original quote',firstSeenMessageId:'first'}});
const result:LLMResult={chatResponse:'Answer',nodes:[{id:'a',label:'Changed',summary:'Changed',quote:''},{id:'b',label:'B',summary:'New',quote:''}],edges:[{source:'a',target:'b',relationship:'uses'}]};
describe('response validation',()=>{
 it('rejects malformed or missing chat text',()=>{for(const s of ['','null','{}','{"chatResponse":" "}','not json'])expect(()=>parseAndSanitize(s)).toThrow(LLMParseError);});
 it('accepts fences and sanitizes untrusted nodes and edges',()=>{const r=parseAndSanitize('```json\n'+JSON.stringify({chatResponse:'First uses B.',nodes:[null,{label:'First',id:' A ! ',summary:'s'.repeat(500),quote:'First uses B.'},{label:'Duplicate',id:'a',quote:'First uses B.'},{label:'你好',quote:'First uses B.'},{label:'B',quote:'First uses B.'}],edges:[{source:'A',target:'B',relationship:' ',evidence:{source:'assistant',quote:'First uses B.'}},{source:'a',target:'b',evidence:{source:'assistant',quote:'First uses B.'}},{source:'a',target:'missing'},{source:'a',target:'a'}]})+'\n```');expect(r.nodes.map(n=>n.id)).toEqual(['a','b']);expect(r.nodes[0].summary).toHaveLength(400);expect(r.edges).toMatchObject([{source:'a',target:'b',relationship:'relates_to'}]);});
 it('allows links to existing nodes and wrong array types',()=>{expect(parseAndSanitize(JSON.stringify({chatResponse:'Hi',nodes:{},edges:null}))).toEqual({chatResponse:'Hi',nodes:[],edges:[]});const r=parseAndSanitize(JSON.stringify({chatResponse:'A uses B.',nodes:[{label:'B',quote:'B'}],edges:[{source:'a',target:'b',relationship:'uses',evidence:{source:'assistant',quote:'A uses B.'}}]}),[{id:'a'}]);expect(r.edges).toHaveLength(1);});
});
describe('stable graph merges',()=>{
 it('preserves original data, selection, and dragged positions without mutation',()=>{const a=concept('a',875,900);const before=JSON.stringify(a);const r=mergeGraph([a],[],result,'second');expect(r.nodes[0]).toBe(a);expect(JSON.stringify(a)).toBe(before);expect(r.nodes[1].position).not.toEqual(a.position);expect(r.nodes[1].data.firstSeenMessageId).toBe('second');expect(r.addedNodeIds).toEqual(['b']);expect(r.edges[0].id).toBe('a__uses__b');const again=mergeGraph(r.nodes,r.edges,result,'third');expect(again.nodes).toHaveLength(2);expect(again.edges).toHaveLength(1);expect(again.addedNodeIds).toEqual([]);expect(again.nodes.every(n=>!n.data.isNew)).toBe(true);});
 it('drops invalid edges and supports empty replies',()=>{expect(mergeGraph([],[],{...result,nodes:[],edges:result.edges},'id').edges).toEqual([]);});
 it('spreads large batches in two dimensions without overlapping cards',()=>{
  const existing=[concept('a',-500,320),concept('b',20,990)];
  const positions=layout(existing,Array.from({length:60},(_,i)=>`new-${i}`),[]);
  const all=[...existing.map(node=>node.position),...positions];
  all.forEach((p,i)=>all.slice(i+1).forEach(q=>expect(Math.abs(p.x-q.x)>=280||Math.abs(p.y-q.y)>=190).toBe(true)));
  const xs=positions.map(p=>p.x),ys=positions.map(p=>p.y);
  expect(Math.max(...xs)-Math.min(...xs)).toBeGreaterThan(1000);
  expect((Math.max(...ys)-Math.min(...ys))/(Math.max(...xs)-Math.min(...xs))).toBeLessThan(2);
 });
 it('places branches around their parent and follows connections within a reply',()=>{
  const ids=['b','c','d','e','f','g'];
  const positions=layout([concept('a')],ids,ids.map(target=>({source:'a',target})));
  expect(positions.some(p=>p.x<0)).toBe(true);expect(positions.some(p=>p.x>0)).toBe(true);
  expect(positions.some(p=>p.y<0)).toBe(true);expect(positions.some(p=>p.y>0)).toBe(true);
  const distant=concept('far',5000,5000);
  const connected=layout([concept('a'),distant],['child','grandchild'],[{source:'far',target:'child'},{source:'child',target:'grandchild'}]);
  expect(Math.hypot(connected[0].x-5000,connected[0].y-5000)).toBeLessThan(500);
  expect(Math.hypot(connected[1].x-connected[0].x,connected[1].y-connected[0].y)).toBeLessThan(500);
 });
});
