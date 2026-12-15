f=require('fs'),n=f.readdirSync('/input')[0],t=f.readFileSync('/input/'+n)+'';
f.writeFileSync('/output/'+n.slice(0,-2)+'out',t.replace(/.*\n/,'').replace(/(.)\1*/g,(m,c)=>m.length+c))