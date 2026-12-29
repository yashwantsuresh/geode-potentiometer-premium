export const quartz={
 id:'quartz',number:1,name:'Blue Quartz',subtitle:'The first frequency',accent:'#83e5ff',rgb:'131 229 255',
 description:'Learn to tune the current through a single crystalline conductor.',
 puzzles:[
  {id:'q1',name:'First light',weights:[10],start:[2],target:60,budget:3,refunds:[40],tip:'Move the slider right. Landing on 40 V refunds a move; reach 60 V to synchronize both motors.'},
  {id:'q2',name:'Reverse polarity',weights:[10],start:[8],target:30,budget:4,refunds:[60,50],tip:'Move left to reduce Motor A voltage. Every move redistributes power to Motor B.'},
  {id:'q3',name:'Shard passage',weights:[10],start:[2],target:60,budget:4,refunds:[40],hazards:[{index:0,nodes:[3,8,9],kind:'shard'}],tip:'A shard blocks the highlighted notch. Wait one turn to open a path; a collision costs a move.'}
 ]};
