q=require('fs'),n=q.readdirSync('/input')[0],
q.writeFileSync('/output/'+n.slice(0,-2)+'out',(q.readFileSync('/input/'+n)+'').replace(/\d+\n|(.)\1*/g,(a,b)=>b?a.length+b:''))