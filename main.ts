let f=require('fs'),n=f.readdirSync('/input')[0],t=f.readFileSync('/input/'+n)+'';f.writeFileSync('/output/'+n.slice(0,-3)+'.out',t.split('\n',2)[1].replace(/(.)\1*/g,(m,c)=>m.length+c))
