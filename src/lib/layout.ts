import type {Concept} from '../types';

type Point={x:number;y:number};
type Link={source:string;target:string};
// Leave room for the 200px cards, labels, and connection paths.
const SPACE_X=280,SPACE_Y=190;

export function layout(existing:Concept[],newIds:string[],edges:Link[]):Point[] {
 const placed=new Map(existing.map(node=>[node.id,node.position]));
 const positions=new Map<string,Point>();
 const pending=new Set(newIds);
 const neighbors=new Map(newIds.map(id=>[id,new Set<string>()]));
 edges.forEach(({source,target})=>{
  if(source===target)return;
  neighbors.get(source)?.add(target);neighbors.get(target)?.add(source);
 });
 const center=():Point=>{
  const points=[...placed.values()];
  return points.length?{x:points.reduce((sum,p)=>sum+p.x,0)/points.length,y:points.reduce((sum,p)=>sum+p.y,0)/points.length}:{x:0,y:0};
 };
 while(pending.size){
  // Place topics with known neighbors first, including neighbors in this reply.
  const id=[...pending].sort((a,b)=>[...neighbors.get(b)!].filter(n=>placed.has(n)).length-[...neighbors.get(a)!].filter(n=>placed.has(n)).length)[0];
  const anchors=[...neighbors.get(id)!].flatMap(n=>placed.has(n)?[placed.get(n)!]:[]);
  const graphCenter=center();
  const origin=anchors.length?{x:anchors.reduce((sum,p)=>sum+p.x,0)/anchors.length,y:anchors.reduce((sum,p)=>sum+p.y,0)/anchors.length}:graphCenter;
  const occupied=[...placed.values()];
  const free=(p:Point)=>occupied.every(q=>Math.abs(q.x-p.x)>=SPACE_X||Math.abs(q.y-p.y)>=SPACE_Y);
  let best:Point|undefined;
  let bestScore=Infinity;
  // Search a complete ring before choosing, so branches use all directions.
  for(let ring=0;!best;ring++){
   const steps=ring===0?1:Math.max(12,ring*12);
   for(let step=0;step<steps;step++){
    const angle=step/steps*Math.PI*2;
    const candidate={x:origin.x+Math.cos(angle)*ring*SPACE_X,y:origin.y+Math.sin(angle)*ring*SPACE_Y};
    if(!free(candidate))continue;
    const distance=(p:Point)=>((candidate.x-p.x)/SPACE_X)**2+((candidate.y-p.y)/SPACE_Y)**2;
    const score=(anchors.length?anchors.reduce((sum,p)=>sum+distance(p),0)/anchors.length:0)+distance(graphCenter)*0.15;
    if(score<bestScore){best=candidate;bestScore=score;}
   }
  }
  positions.set(id,best);placed.set(id,best);pending.delete(id);
 }
 return newIds.map(id=>positions.get(id)!);
}
