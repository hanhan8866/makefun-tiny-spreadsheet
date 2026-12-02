import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs'
const e=process.env.MAKEFUN_INPUT_DIR??'/input',f=process.env.MAKEFUN_OUTPUT_DIR??'/output'
const g=h=>({e:h}),i=h=>h?.e!==void 0
const j=g('#VALUE!'),k=g('#DIV/0!'),l=g('#NUM!'),m=g('#REF!'),n=g('#N/A'),o=g('#CIRC!'),p=g('#NAME?')
const q=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
const r=s=>[s.charCodeAt(0)-64,+s.slice(1)]
function s(t){
let u=[],v,w=0
q.lastIndex=0
while(q.lastIndex<t.length&&(v=q.exec(t)))u.push(v)
const x=y=>u[w]?.[5]===y
const y=(z,A)=>()=>{
let B=z()
while(u[w]&&A.includes(u[w][5]))B=['b',u[w++][5],B,z()]
return B}
const z=()=>{
const A=u[w++]
if(A[1])return['l',+A[1]]
if(A[2])return['l',A[2].slice(1,-1).replaceAll('""','"')]
if(A[3]){
const[B,C=B]=A[3].replaceAll('$','').split(':').map(r)
return['g',{c1:Math.min(B[0],C[0]),r1:Math.min(B[1],C[1]),c2:Math.max(B[0],C[0]),r2:Math.max(B[1],C[1])},B===C]}
if(A[4]){
const B=A[4].toUpperCase(),C=[]
if(!x('('))return B==='TRUE'?['l',true]:B==='FALSE'?['l',false]:['m',B]
for(w++;!x(')');x(',')&&w++)C.push(D())
w++
return['f',B,C]}
const B=D()
w++
return B}
const A=()=>(x('-')||x('+')?['n',u[w++][5],A()]:z())
const B=()=>{
let C=A()
for(;x('%');w++)C=['p',C]
return C}
const D=y(y(y(y(y(B,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>='])
return D()}
const t=Number.isFinite,u=Date.UTC(1899,11,30)
function v(w){
const x=new Map,y=[]
for(const z of w.split('\n')){
if(!z)continue
const[A,B]=z.split('\t'),[C,D]=r(A),E={}
if(B[0]==='='){E.a=s(B.slice(1));y.push(A)}else E.v=B[0]==="'"?B.slice(1):B==='TRUE'?true:B==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(B)?+B:B
x.set(D*32+C,E)}
const z=new Set
{
const A=[...x.values()].filter(B=>B.a),B=new Map
const C=(D,E)=>{
if(D[0]==='g'){
if(D[2])E.push(D[1])
else for(let F=D[1].r1;F<=D[1].r2;F++)for(let G=D[1].c1;G<=D[1].c2;G++)E.push({c1:G,r1:F})}else if(D[0]==='b'){C(D[2],E);C(D[3],E)}else if(D[0]==='n')C(D[2],E)
else if(D[0]==='p')C(D[1],E)
else if(D[0]==='f')for(const F of D[2])C(F,E)}
for(const D of A){
const E=[]
C(D.a,E)
B.set(D,E.map(F=>x.get(F.r1*32+F.c1)).filter(F=>F&&F.a))}
for(const D of A){
const E=new Set([D]),F=[...B.get(D)]
while(F.length){
const G=F.pop()
if(G===D){z.add(D);break}
if(!E.has(G)){E.add(G);F.push(...B.get(G))}}}}
const A=(B,C)=>{
const D=x.get(C*32+B)
if(!D)return null
if(!D.a)return D.v
if(z.has(D))return o
if(D.v===void 0){D.v=H(D.a);if(D.v===null)D.v=0}
return D.v}
const B=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const C=D=>{
if(typeof D=='number')return D
if(D===null)return 0
if(i(D))return D
if(typeof D=='boolean')return D?1:0
const E=B.exec(D)
if(!E)return j
return E[2]?+E[1]/100:+E[1]}
const D=E=>{
if(typeof E=='string')return E
if(E===null)return''
if(i(E))return E
if(typeof E=='boolean')return E?'TRUE':'FALSE'
return E===0?'0':''+ +E.toPrecision(15)}
const E=F=>{
if(typeof F=='boolean')return F
if(i(F))return F
if(F===null)return false
if(typeof F=='number')return F!==0
const G=F.toUpperCase()
if(G==='TRUE')return true
if(G==='FALSE')return false
return j}
const F=G=>typeof G=='number'?0:typeof G=='string'?1:2
const G=(H,I)=>{
if(H===null)H=typeof I=='number'?0:typeof I=='string'?'':false
if(I===null)I=typeof H=='number'?0:typeof H=='string'?'':false
if(F(H)!==F(I))return F(H)<F(I)?-1:1
if(F(H)===1){
const J=H.toLowerCase(),K=I.toLowerCase()
return J<K?-1:J>K?1:0}
return H<I?-1:H>I?1:0}
const I=J=>J[0]==='g'?J[1]:null
const J=K=>{
const L=[]
for(let M=K.r1;M<=K.r2;M++)for(let N=K.c1;N<=K.c2;N++)L.push(A(N,M))
return L}
const K=L=>{
const M=[]
for(const N of L){
const O=I(N)
if(O){
for(const P of J(O)){
if(i(P))return P
if(typeof P=='number')M.push(P)}}else{
const P=C(H(N))
if(i(P))return P
M.push(P)}}
return M}
const L=(M,N,O)=>{
let P=-1
for(let Q=0;Q<N.length;Q++){
const R=N[Q]
if(R===null||M===null||i(R)||i(M)||F(R)!==F(M))continue
const S=G(R,M)
if(O===0){if(S===0)return Q}
else if(O===1?S<=0:S>=0)P=Q
else break}
return P}
const M=(N,O)=>{
let P=N.length?N[0]:0
for(const Q of N)if(O?Q>P:Q<P)P=Q
return P}
const N=O=>{
const P=C(H(O))
return i(P)?P:P|0}
const O=(P,Q,R)=>P.length>=Q&&P.length<=R
const P=(Q,R)=>{
if(!O(Q,1,2))return j
const S=D(H(Q[0]))
if(i(S))return S
const T=Q.length===2?N(Q[1]):1
if(i(T))return T
if(T<0)return j
return R?S.slice(0,T):T===0?'':S.slice(-T)}
const Q=(R,S)=>{
if(!O(R,1,1))return j
let T=C(H(R[0]))
if(i(T))return T
T=Math.floor(T)
if(T<61||T>2958465)return l
const U=new Date(u+T*864e5)
return[U.getUTCFullYear(),U.getUTCMonth()+1,U.getUTCDate()][S]}
const R={
SUM:S=>{
const T=K(S)
if(i(T))return T
let U=0
for(const V of T)U+=V
return t(U)?U:l},
AVERAGE:S=>{
const T=K(S)
if(i(T))return T
if(!T.length)return k
let U=0
for(const V of T)U+=V
const W=U/T.length
return t(W)?W:l},
MIN:S=>{
const T=K(S)
return i(T)?T:M(T,false)},
MAX:S=>{
const T=K(S)
return i(T)?T:M(T,true)},
COUNT:S=>{
let T=0
for(const U of S){
const V=I(U)
if(V){
for(const W of J(V))if(typeof W=='number')T++
continue}
const W=H(U)
if(typeof W=='number')T++
else if(typeof W=='boolean'||(typeof W=='string'&&!i(C(W))))T++}
return T},
IF:S=>{
if(!O(S,2,3))return j
const T=E(H(S[0]))
if(i(T))return T
return T?H(S[1]):S.length===3?H(S[2]):false},
VLOOKUP:S=>{
if(!O(S,3,4))return j
const T=H(S[0])
if(i(T))return T
if(T===null)return n
const U=I(S[1])
if(!U)return j
const V=N(S[2])
if(i(V))return V
const W=S.length===4?E(H(S[3])):true
if(i(W))return W
if(V<1)return j
if(V>U.c2-U.c1+1)return m
const X=L(T,J({c1:U.c1,r1:U.r1,c2:U.c1,r2:U.r2}),W?1:0)
return X<0?n:A(U.c1+V-1,U.r1+X)},
INDEX:S=>{
if(!O(S,2,3))return j
const T=I(S[0])
if(!T)return j
let U=N(S[1])
if(i(U))return U
let V=1
if(S.length===3){
V=N(S[2])
if(i(V))return V}else if(T.r1===T.r2&&T.c2>T.c1){V=U;U=1}
if(U<1||V<1)return j
if(U>T.r2-T.r1+1||V>T.c2-T.c1+1)return m
return A(T.c1+V-1,T.r1+U-1)},
MATCH:S=>{
if(!O(S,2,3))return j
const T=H(S[0])
if(i(T))return T
if(T===null)return n
const U=I(S[1])
if(!U)return j
let V=1
if(S.length===3){
V=N(S[2])
if(i(V))return V
V=Math.sign(V)}
if(U.r1!==U.r2&&U.c1!==U.c2)return n
const W=L(T,J(U),V)
return W<0?n:W+1},
CONCAT:S=>{
let T=''
for(const U of S){
const V=I(U)
for(const W of V?J(V):[H(U)]){
const X=D(W)
if(i(X))return X
T+=X}}
return T},
LEFT:S=>P(S,true),
RIGHT:S=>P(S,false),
LEN:S=>{
if(!O(S,1,1))return j
const T=D(H(S[0]))
return i(T)?T:T.length},
DATE:S=>{
if(!O(S,3,3))return j
const T=[]
for(const U of S){
const V=N(U)
if(i(V))return V
T.push(V)}
const[U,V,W]=T
if(U<1900||U>9999)return l
const X=(Date.UTC(U,V-1,W)-u)/864e5
return X<61||X>2958465?l:X},
YEAR:S=>Q(S,0),
MONTH:S=>Q(S,1),
DAY:S=>Q(S,2)}
function H(S){
const T=S[0]
if(T==='l')return S[1]
if(T==='g')return S[2]?A(S[1].c1,S[1].r1):j
if(T==='m')return p
if(T==='n'){
if(S[1]==='+')return H(S[2])
const U=C(H(S[2]))
return i(U)?U:U===0?0:-U}
if(T==='p'){
const U=C(H(S[1]))
return i(U)?U:U/100}
if(T==='f')return R[S[1]]?R[S[1]](S[2]):p
const U=H(S[2]),V=H(S[3]),W=S[1]
if(W==='&'){
const X=D(U)
if(i(X))return X
const Y=D(V)
return i(Y)?Y:X+Y}
if(W==='='||W==='<>'||W==='<'||W==='>'||W==='<='||W==='>='){
if(i(U))return U
if(i(V))return V
const X=G(U,V)
return W==='='?X===0:W==='<>'?X!==0:W==='<'?X<0:W==='>'?X>0:W==='<='?X<=0:X>=0}
const X=C(U)
if(i(X))return X
const Y=C(V)
if(i(Y))return Y
if(W==='+')return t(X+Y)?X+Y:l
if(W==='-')return t(X-Y)?X-Y:l
if(W==='*')return t(X*Y)?X*Y:l
if(W==='/')return Y===0?k:t(X/Y)?X/Y:l
if(X===0&&Y===0)return l
if(X===0&&Y<0)return k
const Z=Math.pow(X,Y)
return Z!==Z||!t(Z)?l:Z}
const S=T=>i(T)?T.e:typeof T=='boolean'?(T?'TRUE':'FALSE'):typeof T=='string'?JSON.stringify(T):T===null?'0':''+T
return y.map(T=>{
const[U,V]=r(T)
return`${T}\t${S(A(U,V))}\n`}).join('')}
for(const T of b(e).sort()){
a(f+'/'+T,{recursive:true})
d(f+'/'+T+'/values.txt',v(c(e+'/'+T+'/workbook.txt','utf8')))}
