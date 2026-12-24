const fs=require('fs');const s=fs.readFileSync(process.argv[2],'utf8');const i=s.indexOf('const CH=[');let d=0,j=i+9;for(;j<s.length;j++){if(s[j]=='[')d++;if(s[j]==']'){d--;if(!d)break}}
console.log(JSON.stringify(eval(s.slice(i+9,j+1))));
