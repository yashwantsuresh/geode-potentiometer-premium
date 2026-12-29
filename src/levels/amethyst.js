export const amethyst={
 id:'amethyst',number:2,name:'Purple Amethyst',subtitle:'The coupled current',accent:'#c5a4ff',rgb:'197 164 255',
 description:'Split the load across weighted conductors and mechanically coupled sliders.',
 puzzles:[
  {id:'a1',name:'Dual resonance',weights:[6,4],start:[3,3],target:58,budget:4,refunds:[42],tip:'Two rails contribute 6 V and 4 V per notch. Select a rail with ↑ / ↓ or click it.'},
  {id:'a2',name:'Counterweight',weights:[7,3],start:[2,4],target:49,budget:4,refunds:[30,42],links:[{source:0,target:1,ratio:-1}],tip:'Moving rail A shifts B in the opposite direction. A step gives a net 4 V; B moves independently.'},
  {id:'a3',name:'Violet drift',weights:[6,4],start:[4,6],target:70,budget:4,refunds:[50,58],links:[{source:0,target:1,ratio:-1}],hazards:[{index:1,nodes:[7,5,9,3],kind:'shard'}],tip:'Look at both rails before moving A. The coupled B slider can also collide with a shard.'}
 ]};
