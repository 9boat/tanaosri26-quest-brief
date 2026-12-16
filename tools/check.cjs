// Run with node tools/check.cjs. No server or third-party dependencies.
const fs=require('node:fs');
const assert=require('node:assert/strict');
const vm=require('node:vm');
process.chdir(__dirname+'/..');
const data=require('../data.json');
const text=fs.readFileSync('index.html','utf8');
const engine=text.split('<script>')[1].split('</script>')[0];
new Function(engine);
const sandbox={};
vm.runInNewContext(fs.readFileSync('briefing.js','utf8'),sandbox);
const expected={
 '100':[104,5510,540,2280,870,6],
 '50':[51,2740,360,1200,510,5],
 '25':[26,1590,240,840,450,5],
 '10':[11,450,420,720,540,5]
};
assert.equal(data.distances.length,4);
for(const d of data.distances){
 const legs=d.sections.map(key=>data.sections[key]);
 const station=l=>data.stations[l.to];
 const [km,up,start,end,first,n]=expected[d.id];
 assert.deepEqual([d.km,d.gain,d.startMin],[km,up,start]);
 assert.equal(legs.at(-1).kmEnd,km);
 assert.equal(station(legs.at(-1)).cutoff,end);
 assert.equal(station(legs.find(l=>station(l).cutoff)).cutoff,first);
 for(const [i,leg] of legs.entries()){
   const st=station(leg);
   assert.equal(leg.kmStart,legs[i-1]?.kmEnd??0);
   if(i)assert.equal(leg.from,legs[i-1].to);
   if(st.code==='CP2')assert.deepEqual([leg.climbKm,leg.climb],[3.7,800]);
   if(st.code.startsWith('CP'))assert.ok(!st.menu);
   if(st.kind==='aid'){
     const eat=['A1','A3','A4','A6','A7'].includes(st.code.split('·')[0]);
     assert.deepEqual(st.services,eat?['water','eat','salt']:['water','salt']);
     assert.deepEqual(data.menus[st.menu].opts.filter(o=>st.services.includes(o.id)).map(o=>o.id),st.services);
   }
   const length=JSON.parse(fs.readFileSync(leg.map+'.json')).pts.at(-1)[2];
   assert.ok(fs.existsSync(leg.map+'.webp'));
   for(const e of leg.events){
     assert.ok(e.k>=0&&e.k<=length);
     if(e.id==='r_calc')assert.ok(legs.slice(i).some(l=>station(l).cutoff));
   }
 }
 for(const language of [0,1]){
   const questions=sandbox.briefingStops(d,data,(...a)=>a[language],String);
   assert.equal(questions.length,n);
   for(const q of questions){
     assert.ok(legs.includes(q.leg)&&q.title&&q.body&&q.rule);
     assert.equal(q.choices.length,q.result.length);
   }
 }
 console.log(d.label,'OK');
}
