import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const is=v=>typeof v?.e==='string';
const[V,DV,RF,NM,NA,NU,CI]='#VALUE! #DIV/0! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e}));
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const P=s=>{const t=[],gs=[];let m;TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);let i=0;
const o=v=>t[i]?.[5]===v,b=(n,x)=>()=>{let a=n();while(x.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a},q=()=>{const u=t[i++];
if(u[1])return['l',+u[1]];
if(u[2])return['l',u[2].slice(1,-1).replaceAll('""','"')];
if(u[3]){const[p,y=p]=u[3].replaceAll('$','').split(':').map(z=>[z.charCodeAt(0)-64,+z.slice(1)]),R=[Math.min(p[0],y[0]),Math.min(p[1],y[1]),Math.max(p[0],y[0]),Math.max(p[1],y[1])];gs.push(R);return['g',R,p===y]}
if(u[4]){const w=u[4].toUpperCase(),a=[];if(!o('('))return['l',{TRUE:true,FALSE:false}[w]??NM];for(i++;!o(')');i+=o(','))a.push(c());i++;return['f',w,a]}
const e=c();i++;return e},n=()=>o('-')||o('+')?['n',t[i++][5],n()]:q(),d=()=>{let a=n();while(o('%'))a=['p',a],i++;return a},c=b(b(b(b(b(d,'^'),'*/'),'+-'),'&'),'<><=>=<');
const e=c();e.g=gs;return e};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v==='number'?v:v===null?0:is(v)?v:typeof v==='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:V)(NT.exec(v));
const S=v=>typeof v==='string'?v:v===null?'':is(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const B=v=>typeof v==='boolean'?v:is(v)?v:v===null?false:typeof v==='number'?!!v:{TRUE:true,FALSE:false}[v.toUpperCase()]??V;
const R=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const Z=y=>[0,'',false][R(y)];
const K=(a,b)=>{if(a===null)a=Z(b);if(b===null)b=Z(a);const r=R(a),s=R(b);if(r-s)return r<s?-1:1;if(r===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const fi=x=>isFinite(x)?x:NU;
const H=v=>is(v)?v:Math.trunc(v);
const ct=(a,l,h)=>a.length<l||a.length>h;
const wb=t=>{const M=[],L=[];
for(const l of t.split('\n')){if(!l)continue;const[re,s]=l.split('\t'),c=re.charCodeAt(0)-64,r=+re.slice(1),x={ref:re,c,r};
if(s[0]==='='){x.a=P(s.slice(1));L.push(x)}else x.v=s[0]==="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
M[r*32+c]=x}
const A=M.filter(x=>x&&x.a);
for(const f of A){const s=new Set();for(const q of f.a.g)for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const z=M[r*32+c];if(z&&z.a)s.add(z)}f.dp=s}
const Y=new Set();
for(const f of A){const s=new Set();let h=false;const v=x=>{for(const u of x.dp)u===f?h=true:!s.has(u)&&(s.add(u),v(u))};v(f);if(h)Y.add(f)}
const g=(c,r)=>{const x=M[r*32+c];if(!x||!x.a)return x?x.v:null;if(Y.has(x))return CI;if(!('v'in x)){const v=ev(x.a);x.v=v??0}return x.v};
const ro=n=>n[0]==='g'?n[1]:null;
const cs=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o};
const nm=a=>{const o=[];for(const n of a){const q=ro(n);if(q){for(const v of cs(q))if(is(v))return v;else if(typeof v==='number')o.push(v)}else{const v=N(ev(n));if(is(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{if(v===null||is(v))return -1;let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||is(x)||R(x)!==R(v))continue;const o=K(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const sd=(a,le)=>{if(ct(a,1,2))return V;const t=S(ev(a[0]));if(is(t))return t;const n=a.length===2?H(N(ev(a[1]))):1;if(is(n))return n;if(n<0)return V;return le?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{if(ct(a,1,1))return V;let n=N(ev(a[0]));if(is(n))return n;n=Math.floor(n);if(n<61||n>2958465)return NU;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const F={
SUM:a=>{const x=nm(a);return is(x)?x:fi(x.reduce((s,y)=>s+y,0))},
AVERAGE:a=>{const x=nm(a);return is(x)?x:x.length?fi(x.reduce((s,y)=>s+y,0)/x.length):DV},
MIN:a=>{const x=nm(a);return is(x)?x:x.length?Math.min(...x):0},
MAX:a=>{const x=nm(a);return is(x)?x:x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const x of a){const q=ro(x);for(const v of q?cs(q):[ev(x)])if(typeof v==='number')n++;else if(!q&&(typeof v==='boolean'||typeof v==='string'&&!is(N(v))))n++}return n},
IF:a=>{if(ct(a,2,3))return V;const c=B(ev(a[0]));if(is(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(ct(a,3,4))return V;const v=ev(a[0]);if(is(v))return v;if(v===null)return NA;const q=ro(a[1]);if(!q)return V;const col=H(N(ev(a[2])));if(is(col))return col;const ap=a.length===4?B(ev(a[3])):true;if(is(ap))return ap;if(col<1)return V;if(col>q[2]-q[0]+1)return RF;const k=lk(v,cs([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?NA:g(q[0]+col-1,q[1]+k)},
INDEX:a=>{if(ct(a,2,3))return V;const q=ro(a[0]);if(!q)return V;let row=H(N(ev(a[1])));if(is(row))return row;let col=1;if(a.length===3){col=H(N(ev(a[2])));if(is(col))return col}else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1}if(row<1||col<1)return V;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return RF;return g(q[0]+col-1,q[1]+row-1)},
MATCH:a=>{if(ct(a,2,3))return V;const v=ev(a[0]);if(is(v))return v;if(v===null)return NA;const q=ro(a[1]);if(!q)return V;let t=a.length===3?H(N(ev(a[2]))):1;if(is(t))return t;t=Math.sign(t);if(q[1]!==q[3]&&q[0]!==q[2])return NA;const k=lk(v,cs(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(const n of a){const q=ro(n);for(const v of q?cs(q):[ev(n)]){const t=S(v);if(is(t))return t;s+=t}}return s},
LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),
LEN:a=>{if(ct(a,1,1))return V;const t=S(ev(a[0]));return is(t)?t:t.length},
DATE:a=>{if(ct(a,3,3))return V;const p=a.map(n=>H(N(ev(n))));if(p.some(is))return p.find(is);const[y,m,dd]=p;if(y<1900||y>9999)return NU;const s=Date.UTC(y,m-1,dd)/864e5+25569;return s!==s||s<61||s>2958465?NU:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const ev=n=>{const k=n[0];
if(k==='l')return n[1];
if(k==='g')return n[2]?g(n[1][0],n[1][1]):V;
if(k==='n')return n[1]==='+'?ev(n[2]):(x=>is(x)?x:-x||0)(N(ev(n[2])));
if(k==='p')return(x=>is(x)?x:x/100)(N(ev(n[1])));
if(k==='f')return(F[n[1]]||(()=>NM))(n[2]);
return bi(n[1],ev(n[2]),ev(n[3]))};
const bi=(op,a,b)=>{
if(op==='&')return(x=>is(x)?x:(y=>is(y)?y:x+y)(S(b)))(S(a));
if('=<>'.includes(op[0])){if(is(a))return a;if(is(b))return b;const o=K(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
const x=N(a);if(is(x))return x;const y=N(b);if(is(y))return y;
if('+-*'.includes(op))return fi({'+':x+y,'-':x-y,'*':x*y}[op]);
if(op==='/')return y===0?DV:fi(x/y);
if(x===0)return y===0?NU:y<0?DV:0;
const p=x**y;return isNaN(p)?NU:fi(p)};
const fm=v=>is(v)?v.e:typeof v==='boolean'?S(v):typeof v==='string'?JSON.stringify(v):''+v;
return L.map(x=>x.ref+'\t'+fm(g(x.c,x.r))+'\n').join('')};
for(const d of readdirSync(I)){const p=O+'/'+d;mkdirSync(p,{recursive:true});writeFileSync(p+'/values.txt',wb(readFileSync(I+'/'+d+'/workbook.txt','utf8')))}
