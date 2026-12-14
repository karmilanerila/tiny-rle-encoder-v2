f=require('fs'),e=process.env,i=e.MAKEFUN_INPUT_DIR||'/input',o=e.MAKEFUN_OUTPUT_DIR||'/output',n='/'+f.readdirSync(i),p=o+n
f.writeFileSync(p=p.slice(0,-2)+'out',(f.readFileSync(i+n)+'').replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0])),f.chmodSync(p,420)
