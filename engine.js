(function(root){
 'use strict';
 const traits={personality:['Byråkrat','Ideolog','Opportunist','Disruptör'], economy:['Vänster','Höger'], values:['GAL','TAN'], certainty:['Osäker','Ganska säker','Säker']};
 const phases=['intro','applications','interview','judge','appointment','colleagues','news','revise','debrief','done'];
 const clone=x=>JSON.parse(JSON.stringify(x));
 function fresh(){
  const seed=new Uint32Array(1);globalThis.crypto.getRandomValues(seed);let n=seed[0]||1;
  const shuffle=a=>a.map(v=>({v,k:(n=(Math.imul(n,1664525)+1013904223)>>>0)})).sort((a,b)=>a.k-b.k).map(x=>x.v);
  return {version:'1.0.0',id:globalThis.crypto.randomUUID(),started:new Date().toISOString(),phase:'intro',active:'vera',history:[],order:Object.fromEntries(['vera','milo','tessa'].map(id=>[id,shuffle(['depot','uniform','strike','plan','village','credit'])])),draft:{vera:{},milo:{},tessa:{}},reviewed:[],first:null,appointed:null,newsIndex:0,interpretations:{},final:null,reason:'',feedback:{},ended:null};
 }
 function available(s,id,D){const read=s.history.filter(x=>x.person===id).map(x=>x.question);const base=s.order[id].filter(q=>!read.includes(q)).map(q=>D.questions.find(x=>x.id===q));const follow=D.questions.filter(q=>q.follow&&read.includes(q.id)&&!read.includes(q.follow)).map(q=>({id:q.follow,text:q.next,parent:q.id}));return [...follow,...base];}
 function ask(s,id,q,D){if(s.phase!=='interview'||s.history.length>=6||!available(s,id,D).some(x=>x.id===q))throw Error('Frågan är inte tillgänglig.');const next=clone(s);next.active=id;next.history.push({person:id,question:q});return next;}
 function lock(s){if(s.phase!=='judge'||s.reviewed.length!==3)throw Error('Spara bedömningen för alla tre först.');const next=clone(s);next.first=clone(s.draft);next.phase='appointment';return next;}
 function appoint(s,id){if(s.phase!=='appointment'||!['vera','milo','tessa'].includes(id))throw Error('Ogiltig tillsättning.');const next=clone(s);next.appointed=id;next.phase='colleagues';return next;}
 function valid(s,D){
  if(!s||s.version!=='1.0.0'||!phases.includes(s.phase)||!['vera','milo','tessa'].includes(s.active)||!Array.isArray(s.history)||s.history.length>6||!Array.isArray(s.reviewed)||!s.draft||!s.order||!s.feedback||!s.interpretations||!Number.isInteger(s.newsIndex)||s.newsIndex<0||s.newsIndex>1)return false;
  try{
   let replay=clone(s);replay.phase='interview';replay.history=[];
   for(const p of D.people){if(!Array.isArray(s.order[p.id])||new Set(s.order[p.id]).size!==6||s.order[p.id].length!==6||s.order[p.id].some(q=>!D.questions.some(x=>x.id===q)))return false;for(const form of [s.draft[p.id],s.first?.[p.id],s.final?.[p.id]])if(form)for(const [k,v]of Object.entries(form))if(!traits[k]||!traits[k].includes(v))return false;}
   for(const h of s.history)replay=ask(replay,h.person,h.question,D);
   if(new Set(s.reviewed).size!==s.reviewed.length||s.reviewed.some(id=>!D.people.some(p=>p.id===id)))return false;
   if(phases.indexOf(s.phase)>=4&&!s.first)return false;
   if(phases.indexOf(s.phase)>=5&&!D.people.some(p=>p.id===s.appointed))return false;
   if(phases.indexOf(s.phase)>=8&&!s.final)return false;
   if(typeof s.reason!=='string')return false;
   return true;
  }catch{return false;}
 }
 const API={traits,phases,clone,fresh,available,ask,lock,appoint,valid};
 if(typeof module!=='undefined')module.exports=API;else root.TestEngine=API;
})(globalThis);
