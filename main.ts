import*as f from'node:fs'
const g=process.env.MAKEFUN_INPUT_DIR??'/input',h=process.env.MAKEFUN_OUTPUT_DIR??'/output'
const e=x=>({e:x}),k=x=>x?.e!==void 0
const A=e('#VALUE!'),B=e('#DIV/0!'),C=e('#NUM!'),D=e('#REF!'),E=e('#N/A'),F=e('#CIRC!'),G=e('#NAME?')
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
const p=s=>[s.charCodeAt()-64,+s.slice(1)]
const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5}
function S(s){
let tk=[],m,i=0
T.lastIndex=0
while(T.lastIndex<s.length&&(m=T.exec(s)))tk.push(m)
const k2=()=>tk[i]?.[5]
const R=()=>{
const K=tk[i++]
if(K[1])return[0,+K[1]]
if(K[2])return[0,K[2].slice(1,-1).replaceAll('""','"')]
if(K[3]){
const[a,b=a]=K[3].replaceAll('$','').split(':').map(p)
return a===b?[1,a[0],a[1]]:[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(K[4]){
const N=K[4].toUpperCase()
if(k2()!=='(')return N==='TRUE'?[0,true]:N==='FALSE'?[0,false]:[7,N]
i++
const a=[]
while(k2()!==')'){
a.push(X(0))
if(k2()===',')i++}
i++
return[6,N,a]}
const E=X(0)
i++
return E}
const U=()=>{
const O=k2()
if(O==='-'||O==='+'){i++;return[4,O,U()]}
let E=R()
while(k2()==='%'){i++;E=[5,E]}
return E}
const X=L=>{
let l=U()
for(;;){
const O=k2(),Q=P[O]
if(Q===undefined||Q<L)break
i++
l=[3,O,l,X(Q+1)]}
return l}
return X(0)}
const n=isFinite,t=-2209161600000
const R2=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
function W(e){
const M=new Map,H=[]
for(const ln of e.split('\n')){
if(!ln)continue
const[I,J]=ln.split('\t'),[K,L]=p(I),O={}
if(J[0]==='='){O.a=S(J.slice(1));H.push([I,O])}else O.v=J[0]==="'"?J.slice(1):J==='TRUE'?true:J==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(J)?+J:J
M.set(L*32+K,O)}
const Y=new Set
{
const Z=new Map
const V=(N,O)=>{
const Q=N[0]
if(Q===1)O.push(N[2]*32+N[1])
else if(Q===2){for(let r=N[2];r<=N[4];r++)for(let c=N[1];c<=N[3];c++)O.push(r*32+c)}
else if(Q===3){V(N[2],O);V(N[3],O)}
else if(Q===4)V(N[2],O)
else if(Q===5)V(N[1],O)
else if(Q===6)for(const a of N[2])V(a,O)}
for(const[,O]of H){
const U=[]
V(O.a,U)
Z.set(O,new Set(U.map(k2=>M.get(k2)).filter(d2=>d2&&d2.a)))}
for(const[,O]of H){
const X=new Set([O]),T2=[...Z.get(O)]
while(T2.length){
const d2=T2.pop()
if(d2===O){Y.add(O);break}
if(!X.has(d2)){X.add(d2);T2.push(...Z.get(d2))}}}}
const a=(c,r)=>{
const O=M.get(r*32+c)
if(!O)return null
if(!O.a)return O.v
if(Y.has(O))return F
if(O.v===void 0&&(O.v=y(O.a))===null)O.v=0
return O.v}
const b=v=>{
switch(typeof v){
case'number':return v
case'boolean':return v?1:0
case'string':{
const M2=R2.exec(v)
return M2?(M2[2]?+M2[1]/100:+M2[1]):A}
case'object':return v===null?0:v}}
const c=v=>{
switch(typeof v){
case'string':return v
case'number':return v===0?'0':''+ +v.toPrecision(15)
case'boolean':return v?'TRUE':'FALSE'
case'object':return v===null?'':v}}
const d=v=>{
switch(typeof v){
case'boolean':return v
case'number':return v!==0
case'string':{
const U=v.toUpperCase()
return U==='TRUE'?true:U==='FALSE'?false:A}
case'object':return v===null?false:v}}
const i=v=>({number:0,string:1}[typeof v]??2)
const j=(A2,B2)=>{
A2=A2??(typeof B2==='number'?0:typeof B2==='string'?'':false)
B2=B2??(typeof A2==='number'?0:typeof A2==='string'?'':false)
const C2=i(A2),D2=i(B2)
if(C2!==D2)return C2<D2?-1:1
if(C2===1){
const E2=A2.toLowerCase(),F2=B2.toLowerCase()
return E2<F2?-1:E2>F2?1:0}
return A2<B2?-1:A2>B2?1:0}
const l=N=>N[0]===2?N.slice(1):null
const m=g2=>{
const O=[]
for(let r=g2[1];r<=g2[3];r++)for(let c=g2[0];c<=g2[2];c++)O.push(a(c,r))
return O}
const o=N=>{
const O=[]
for(const a2 of N){
const G2=l(a2)
if(G2){
for(const v of m(G2)){
if(k(v))return v
if(typeof v==='number')O.push(v)}}else{
const v=b(y(a2))
if(k(v))return v
O.push(v)}}
return O}
const q=(key,arr,mode)=>{
let F2=-1
for(let I2=0;I2<arr.length;I2++){
const v=arr[I2]
if(key===null||v===null||k(key)||k(v)||i(key)!==i(v))continue
const C2=j(v,key)
if(mode===0){if(C2===0)return I2}
else if(mode===1?C2<=0:C2>=0)F2=I2
else break}
return F2}
const s=N=>{
const v=b(y(N))
return k(v)?v:v|0}
const u=(N,lo,hi)=>N.length>=lo&&N.length<=hi
const v=(N,right)=>{
if(!u(N,1,2))return A
const S2=c(y(N[0]))
if(k(S2))return S2
const n2=N.length===2?s(N[1]):1
if(k(n2))return n2
if(n2<0)return A
return right?S2.slice(0,n2):n2===0?'':S2.slice(-n2)}
const w=(N,idx)=>{
if(!u(N,1,1))return A
let v=b(y(N[0]))
if(k(v))return v
v=v|0
if(v<61||v>2958465)return C
const d2=new Date(t+v*864e5)
return[d2.getUTCFullYear(),d2.getUTCMonth()+1,d2.getUTCDate()][idx]}
const x={
SUM:N=>{
const H2=o(N)
if(k(H2))return H2
const I2=H2.reduce((p2,q2)=>p2+q2,0)
return n(I2)?I2:C},
AVERAGE:N=>{
const H2=o(N)
if(k(H2))return H2
if(!H2.length)return B
const I2=H2.reduce((p2,q2)=>p2+q2,0)/H2.length
return n(I2)?I2:C},
MIN:N=>{
const H2=o(N)
return k(H2)?H2:H2.length?Math.min(...H2):0},
MAX:N=>{
const H2=o(N)
return k(H2)?H2:H2.length?Math.max(...H2):0},
COUNT:N=>{
let C2=0
for(const H2 of N){
const G2=l(H2)
if(G2){
for(const v of m(G2))if(typeof v==='number')C2++}else{
const v=y(H2)
if(v!==null&&typeof b(v)==='number')C2++}}
return C2},
IF:N=>{
if(!u(N,2,3))return A
const T2=d(y(N[0]))
if(k(T2))return T2
return T2?y(N[1]):N.length===3?y(N[2]):false},
VLOOKUP:N=>{
if(!u(N,3,4))return A
const K2=y(N[0])
if(k(K2))return K2
if(K2===null)return E
const G2=l(N[1])
if(!G2)return A
const C2=s(N[2])
if(k(C2))return C2
const E2=N.length===4?d(y(N[3])):true
if(k(E2))return E2
if(C2<1)return A
if(C2>G2[2]-G2[0]+1)return D
const I2=q(K2,m([G2[0],G2[1],G2[0],G2[3]]),E2?1:0)
return I2<0?E:a(G2[0]+C2-1,G2[1]+I2)},
INDEX:N=>{
if(!u(N,2,3))return A
const G2=l(N[0])
if(!G2)return A
let R2=s(N[1])
if(k(R2))return R2
let C2=1
if(N.length===3){
C2=s(N[2])
if(k(C2))return C2}else if(G2[1]===G2[3]&&G2[2]>G2[0]){C2=R2;R2=1}
if(R2<1||C2<1)return A
if(R2>G2[3]-G2[1]+1||C2>G2[2]-G2[0]+1)return D
return a(G2[0]+C2-1,G2[1]+R2-1)},
MATCH:N=>{
if(!u(N,2,3))return A
const K2=y(N[0])
if(k(K2))return K2
if(K2===null)return E
const G2=l(N[1])
if(!G2)return A
let M2=1
if(N.length===3){
M2=s(N[2])
if(k(M2))return M2
M2=Math.sign(M2)}
if(G2[1]!==G2[3]&&G2[0]!==G2[2])return E
const I2=q(K2,m(G2),M2)
return I2<0?E:I2+1},
CONCAT:N=>{
let S2=''
for(const H2 of N){
const G2=l(H2)
for(const v of G2?m(G2):[y(H2)]){
const T2=c(v)
if(k(T2))return T2
S2+=T2}}
return S2},
LEFT:N=>v(N,true),
RIGHT:N=>v(N,false),
LEN:N=>{
if(!u(N,1,1))return A
const S2=c(y(N[0]))
return k(S2)?S2:S2.length},
DATE:N=>{
if(!u(N,3,3))return A
const P2=[]
for(const H2 of N){
const v=s(H2)
if(k(v))return v
P2.push(v)}
const[Y2,M2,D2]=P2
if(Y2<1900||Y2>9999)return C
const S2=(Date.UTC(Y2,M2-1,D2)-t)/864e5
return S2<61||S2>2958465?C:S2},
YEAR:N=>w(N,0),
MONTH:N=>w(N,1),
DAY:N=>w(N,2)}
function y(N){
const t2=N[0]
if(t2===0)return N[1]
if(t2===1)return a(N[1],N[2])
if(t2===2)return A
if(t2===7)return G
if(t2===4){
if(N[1]==='+')return y(N[2])
const v=b(y(N[2]))
return k(v)?v:v===0?0:-v}
if(t2===5){
const v=b(y(N[1]))
return k(v)?v:v/100}
if(t2===6)return Object.hasOwn(x,N[1])?x[N[1]](N[2]):G
const O=N[1],H=y(N[2]),I=y(N[3])
if(O==='&'){
const J=c(H)
if(k(J))return J
const K=c(I)
return k(K)?K:J+K}
if(O==='='||O==='<>'||O==='<'||O==='>'||O==='<='||O==='>='){
if(k(H))return H
if(k(I))return I
const J=j(H,I)
return O==='='?J===0:O==='<>'?J!==0:O==='<'?J<0:O==='>'?J>0:O==='<='?J<=0:J>=0}
const J=b(H)
if(k(J))return J
const K=b(I)
if(k(K))return K
if(O==='+')return n(J+K)?J+K:C
if(O==='-')return n(J-K)?J-K:C
if(O==='*')return n(J*K)?J*K:C
if(O==='/')return K===0?B:n(J/K)?J/K:C
if(J===0&&K===0)return C
if(J===0&&K<0)return B
const L=J**K
return L!==L||!n(L)?C:L}
const z=v=>{
if(k(v))return v.e
switch(typeof v){
case'boolean':return v?'TRUE':'FALSE'
case'string':return JSON.stringify(v)
case'object':return'0'
default:return''+v}}
return H.map(([I])=>{
const[K,L]=p(I)
return`${I}\t${z(a(K,L))}\n`}).join('')}
for(const d2 of f.readdirSync(g).sort()){
f.mkdirSync(h+'/'+d2,{recursive:true})
f.writeFileSync(h+'/'+d2+'/values.txt',W(f.readFileSync(g+'/'+d2+'/workbook.txt','utf8')))}
