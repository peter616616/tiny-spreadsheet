import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
const V={e:'#VALUE!'},H={e:'#DIV/0!'},R={e:'#REF!'},M={e:'#NAME?'},N={e:'#N/A'},U={e:'#NUM!'},Y={e:'#CIRC!'};
const K=v=>v&&v.e,Q=v=>typeof v==='number',T=v=>typeof v==='string',Bo=v=>typeof v==='boolean';
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){const t=[];let m;TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);
let i=0;const o=v=>t[i]?.[5]===v;
const B=(n,q)=>()=>{let a=n();while(t[i]&&q.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const p=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[a,c=a]=x[3].replaceAll('$','').split(':').map(y=>[y.charCodeAt(0)-64,+y.slice(1)]);return['g',Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1]),a===c]}
if(x[4]){const w=x[4].toUpperCase();
if(o('(')){const a=[];for(i++;!o(')');o(',')&&i++)a.push(C());i++;return['f',w,a]}
return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['m',w]}
const e=C();i++;return e};
const u=()=>o('-')||o('+')?['n',t[i++][5],u()]:p();
const y=()=>{let a=u();for(;o('%');i++)a=['p',a];return a};
const C=[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']].reduce((n,q)=>B(n,q),y);
return C()}
const DS=(y,m,d)=>(Date.UTC(y,m-1,d)-Date.UTC(1899,11,30))/864e5;
const CD=n=>{const z=new Date(Date.UTC(1899,11,30)+n*864e5);return[z.getUTCFullYear(),z.getUTCMonth()+1,z.getUTCDate()]};
function wb(t){const S={},O2=[];
for(const l of t.split('\n')){if(!l)continue;const[r,s]=l.split('\t'),c=r.charCodeAt(0)-64,n=+r.slice(1),x={};
if(s[0]==='='){x.a=P(s.slice(1));O2.push([r,c,n])}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
S[n*32+c]=x}
const F=Object.values(S).filter(x=>x.a);
const nm=(n,g,h)=>{if(n[0]==='g'){if(n[5])g.push([n[1],n[2]]);else h.push(n)}else if(n[0]==='b'){nm(n[2],g,h);nm(n[3],g,h)}else if(n[0]==='n')nm(n[2],g,h);else if(n[0]==='p')nm(n[1],g,h);else if(n[0]==='f')for(const a of n[2])nm(a,g,h)};
for(const f of F){const g=[],h=[];nm(f.a,g,h);const d=new Set();
for(const[c,r]of g){const x=S[r*32+c];if(x&&x.a)d.add(x)}
for(const q of h)for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++){const x=S[r*32+c];if(x&&x.a)d.add(x)}
f.q=[...d]}
const cy=new Set();
for(const f of F){const s=new Set([f]),w=[...f.q];let h=0;while(w.length){const v=w.pop();if(v===f){h=1;break}if(!s.has(v)){s.add(v);w.push(...v.q)}}if(h)cy.add(f)}
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TN=v=>{if(Q(v))return v;if(v===null)return 0;if(K(v))return v;if(Bo(v))return v?1:0;const m=NT.exec(v);return m?m[2]?+m[1]/100:+m[1]:V};
const TT=v=>{if(T(v))return v;if(v===null)return'';if(K(v))return v;if(Bo(v))return v?'TRUE':'FALSE';return v===0?'0':String(Number(v.toPrecision(15)))};
const TB=v=>{if(Bo(v))return v;if(K(v))return v;if(v===null)return false;if(Q(v))return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:V};
const rk=v=>Q(v)?0:T(v)?1:2;
const bl=v=>Q(v)?0:T(v)?'':false;
const od=(a,b)=>{if(a===null||b===null){if(a===null&&b===null)return 0;if(a===null)a=bl(b);else b=bl(a)}
const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;
if(x===1){const l=a.toLowerCase(),m=b.toLowerCase();return l<m?-1:l>m?1:0}
return a<b?-1:a>b?1:0};
const gv=(c,r)=>{const x=S[r*32+c];if(!x)return null;if(!x.a)return x.v;if(cy.has(x))return Y;if(x.v===undefined){x.v=ev(x.a);if(x.v===null)x.v=0}return x.v};
const al=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(gv(c,r));return o};
const nu=a=>{const o=[];for(const n of a){if(n[0]==='g'){for(const v of al(n)){if(K(v))return v;if(Q(v))o.push(v)}}else{const v=TN(ev(n));if(K(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||K(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>K(v)?v:Math.trunc(v);
const fi=x=>Number.isFinite(x)?x:U;
const sd=(a,l)=>{if(a.length<1||a.length>2)return V;const t=TT(ev(a[0]));if(K(t))return t;const n=a.length===2?wh(TN(ev(a[1]))):1;if(K(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{if(a.length!==1)return V;let n=TN(ev(a[0]));if(K(n))return n;n=Math.floor(n);return n<61||n>2958465?U:CD(n)[k]};
const ag=(a,d)=>{const x=nu(a);if(K(x))return x;let s=0;for(const v of x)s+=v;return d?x.length?fi(s/x.length):H:fi(s)};
const ex=(a,h)=>{const x=nu(a);if(K(x))return x;let m=x.length?x[0]:0;for(const v of x)if(h?v>m:v<m)m=v;return m};
const FN={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){if(x[0]==='g'){for(const v of al(x))if(Q(v))n++;continue}const v=ev(x);if(Q(v))n++;else if(Bo(v)||(T(v)&&!K(TN(v))))n++}return n},
IF:a=>{if(a.length<2||a.length>3)return V;const c=TB(ev(a[0]));if(K(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return V;const v=ev(a[0]);if(K(v))return v;if(v===null)return N;const q=a[1];if(q[0]!=='g')return V;const col=wh(TN(ev(a[2])));if(K(col))return col;const ap=a.length===4?TB(ev(a[3])):true;if(K(ap))return ap;if(col<1)return V;if(col>q[3]-q[1]+1)return R;const k=lk(v,al(['g',q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?N:gv(q[1]+col-1,q[2]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return V;const q=a[0];if(q[0]!=='g')return V;let row=wh(TN(ev(a[1])));if(K(row))return row;let col=1;if(a.length===3){col=wh(TN(ev(a[2])));if(K(col))return col}else if(q[2]===q[4]&&q[3]>q[1]){col=row;row=1}if(row<1||col<1)return V;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return R;return gv(q[1]+col-1,q[2]+row-1)},
MATCH:a=>{if(a.length<2||a.length>3)return V;const v=ev(a[0]);if(K(v))return v;if(v===null)return N;const q=a[1];if(q[0]!=='g')return V;let t=1;if(a.length===3){t=wh(TN(ev(a[2])));if(K(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return N;const k=lk(v,al(q),t);return k<0?N:k+1},
CONCAT:a=>{let s='';for(const n of a){for(const v of n[0]==='g'?al(n):[ev(n)]){const t=TT(v);if(K(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(a.length!==1)return V;const t=TT(ev(a[0]));return K(t)?t:t.length},
DATE:a=>{if(a.length!==3)return V;const p=[];for(const n of a){const x=wh(TN(ev(n)));if(K(x))return x;p.push(x)}if(p[0]<1900||p[0]>9999)return U;const s=DS(p[0],p[1],p[2]);return s<61||s>2958465||s!==s?U:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){const k=n[0];
if(k==='l')return n[1];
if(k==='g')return n[5]?gv(n[1],n[2]):V;
if(k==='m')return M;
if(k==='n'){const v=ev(n[2]);if(n[1]==='+')return v;const x=TN(v);return K(x)?x:x===0?0:-x}
if(k==='p'){const x=TN(ev(n[1]));return K(x)?x:x/100}
if(k==='f'){const f=FN[n[1]];return f?f(n[2]):M}
const op=n[1],a=ev(n[2]),b=ev(n[3]);
if(op==='&'){const s=TT(a);if(K(s))return s;const t=TT(b);return K(t)?t:s+t}
if(op[0]==='='||op[0]==='<'||op[0]==='>'){if(K(a))return a;if(K(b))return b;const o=od(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
const x=TN(a);if(K(x))return x;const y=TN(b);if(K(y))return y;
if(op==='+')return fi(x+y);if(op==='-')return fi(x-y);if(op==='*')return fi(x*y);
if(op==='/')return y===0?H:fi(x/y);
if(x===0&&y===0)return U;if(x===0&&y<0)return H;
const p=Math.pow(x,y);return Number.isNaN(p)?U:fi(p)}
const fm=v=>K(v)?v.e:Bo(v)?(v?'TRUE':'FALSE'):T(v)?JSON.stringify(v):String(v===0?0:v);
return O2.map(([r,c,n])=>r+'\t'+fm(gv(c,n))+'\n').join('')}
for(const id of b(I).sort()){a(O+'/'+id,{recursive:true});d(O+'/'+id+'/values.txt',wb(c(I+'/'+id+'/workbook.txt','utf8')))}
