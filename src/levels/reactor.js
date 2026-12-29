export const reactor={
 id:'reactor',number:3,name:'Crimson Reactor',subtitle:'The heart of the geode',accent:'#ff738b',rgb:'255 115 139',
 description:'Master three conductors, rotating barriers and compound linkages under pressure.',
 puzzles:[
  {id:'r1',name:'Triad ignition',weights:[5,3,2],start:[2,5,4],target:61,budget:7,refunds:[43,53],hazards:[{index:0,nodes:[3,7,8],kind:'gate'}],tip:'The rotating gate advances after every action. Its highlighted notch is the only blocked location.'},
  {id:'r2',name:'Cascade circuit',weights:[5,3,2],start:[6,2,4],target:67,budget:8,refunds:[49,59],links:[{source:0,target:1,ratio:-1},{source:1,target:2,ratio:1}],hazards:[{index:1,nodes:[4,5,2,9],kind:'gate'}],tip:'A drives B in reverse; B drives C forward. Only directly controlled rails activate their links.'},
  {id:'r3',name:'Heart of the geode',weights:[4,3,3],start:[3,3,3],target:71,budget:10,refunds:[42,54],links:[{source:0,target:1,ratio:-1},{source:1,target:2,ratio:1}],hazards:[{index:1,nodes:[4,8,6,2],kind:'gate'},{index:2,nodes:[7,5,9,4,8],kind:'shard'}],tip:'Synchronize all three rails. Budget your moves, use both refund voltages and time the two obstacles.'}
 ]};
