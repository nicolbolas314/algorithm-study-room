
const nums=s=>s.trim().split(/[\s,，]+/).map(Number),sum=a=>a.reduce((x,y)=>x+y,0),indices=n=>Array.from({length:n},(_,i)=>i),fmt=n=>typeof n=='number'?Number.isFinite(n)?+n.toFixed(3):'∞':n
function check(c,msg='请按上方示例输入有效数据。'){if(!c)throw Error(msg)}
function cells(a,hot=[],tags=[],done=[]){return `<div class="cells">${a.map((v,i)=>`<div class="cell ${hot.includes(i)?'hot':done.includes(i)?'done':''}"><small>${i}</small><b>${fmt(v??'□')}</b><em>${tags[i]||''}</em></div>`).join('')}</div>`}
function table(rows,hot=[],src=[]){return `<div class="wrap"><table>${rows.map((r,i)=>`<tr>${r.map((v,j)=>`<td class="${hot.includes(i+','+j)?'hot':src.includes(i+','+j)?'done':''}">${fmt(v??'·')}</td>`).join('')}</tr>`).join('')}</table></div>`}
const note=s=>`<div class="legend">${s}</div>`,pair=(x,y)=>`<div class="pair"><div>${x}</div><div>${y}</div></div>`
function solve(id,raw){
 let F=[],parts=raw.trim().split(/[;；\n]+/).map(s=>s.trim()),[a,b,c]=parts.map(nums),N=a.length
 const step=(title,desc,html,q='',answer='')=>F.push({title,desc,html,q,answer:String(fmt(answer))})
 const valid=(a,max=15,min=1,lo=1,hi=999)=>check(a?.length>=min&&a.length<=max&&a.every(x=>Number.isInteger(x)&&x>=lo&&x<=hi),`本组请填 ${min}–${max} 个整数，范围 ${lo} 到 ${hi}。`)
 const one=(b,l,h)=>{valid(b,1,1,l,h);return b[0]}
 check(parts.length===[1,1,1,2,2,3,0,0,0,2,2,3,2,1,2,1,0,3,3,0][id]||[6,7,8,16,19].includes(id),'请核对输入的组数，用分号分隔。')
 if(id<4){
 valid(a,id==1?12:id?15:16,2,-999,999)
 if(!id){
 let l=[],h=[],cnt=0
 const view=(hot=[])=>cells(a,hot)+pair(note('较小组')+cells(l),note('较大组')+cells(h))+note(`已比较 ${cnt} 次`)
 step('先两两配对','橙色标出本轮的参与者。每次比较同时确定一大一小。',view())
 for(let i=0;i<N;i+=2){
 let x=a[i],y=a[i+1]??x;l.push(Math.min(x,y));h.push(Math.max(x,y));cnt+=+(i+1<N)
 step('分组',i+1<N?`${x} 和 ${y} 较小者进左组，较大者进右组。`:'落单元素进入两组，不增加比较。',view([i,i+1]),'这次进入较小组的数？',Math.min(x,y))}
 for(let arr of [l,h])while(arr.length>1){
 let x=arr.shift(),y=arr.shift(),v=arr==l?Math.min(x,y):Math.max(x,y);arr.unshift(v);cnt++
 step(arr==l?'保留较小值':'保留较大值',`比较 ${x} 与 ${y}，留下 ${v}。`,view(),`${x} 与 ${y} 谁留在${arr==l?'较小':'较大'}组？`,v)}
 step('得到两个极值',`最小值 ${l[0]}，最大值 ${h[0]}，共比较 ${cnt} 次。`,view(),'总共比较几次？',cnt)
 }else if(id===1){
 let count=0
 function merge(i,j){
 if(i===j)return
 let m=(i+j)>>1,range=indices(j-i+1).map(k=>k+i)
 step(`拆开区间 [${i}, ${j}]`,`从下标 ${m} 后切开，先排左段，再排右段。`,cells(a,range)+pair(note('左段')+cells(a.slice(i,m+1)),note('右段')+cells(a.slice(m+1,j+1))))
 merge(i,m);merge(m+1,j)
 let x=a.slice(i,m+1),y=a.slice(m+1,j+1),r=[]
 while(x.length&&y.length){
 let u=x[0],v=y[0];count++;r.push(u<=v?x.shift():y.shift())
 step(`合并 [${i}, ${j}] · 第 ${count} 次比较`,`${u} ${u<=v?'≤':'>'} ${v}，从${u<=v?'左':'右'}段取 ${r.at(-1)}。`,pair(note('左段剩余')+cells(x,[0]),note('右段剩余')+cells(y,[0]))+note('已输出')+cells(r,[r.length-1]),`段首 ${u} 和 ${v}，输出哪个数？`,r.at(-1))}
 a.splice(i,range.length,...r,...x,...y)
 step('接上剩余元素',`剩余 [${[...x,...y]}] 直接追加，无需再比较。`,cells(a,range))}
 merge(0,N-1);step('合并完成',`升序 [${a}]，共比较 ${count} 次。`,cells(a,[],[],indices(N)))
 }else{
 let k=id===3?one(b,1,N):0,done=[],log=[]
 const view=(i,j,v)=>note(`暂存主元 ${v}　·　i = ${i}　 j = ${j} ${k?'　·　目标排名 '+k:''}`)+cells(a,[i,j],a.map((_,n)=>n==i&&n==j?'i = j':n==i?'i':n==j?'j':''),done)+note(log.slice(-3).join('　/　'))
 function partition(l,r){
 if(l>r)return
 let i=l,j=r,v=a[l];a[l]=null
 step(`取出主元 ${v}`,`当前下标 [${l}, ${r}]。左侧留下空位，先从右侧找小数。`,view(i,j,v))
 while(i<j){
 while(i<j&&a[j]>=v){let x=a[j--];step('右指针左移',`${x} ≥ ${v}，跳过它。`,view(i,j,v))}
 if(i<j){a[i]=a[j];a[j]=null;step('小数填左坑',`${a[i]} 从位置 ${j} 移到 ${i}，右侧出现新坑。`,view(i,j,v),'移入左坑的数是多少？',a[i])}
 while(i<j&&a[i]<=v){let x=a[i++];step('左指针右移',`${x} ≤ ${v}，跳过它。`,view(i,j,v))}
 if(i<j){a[j]=a[i];a[i]=null;step('大数填右坑',`${a[j]} 从位置 ${i} 移到 ${j}。`,view(i,j,v),'移入右坑的数是多少？',a[j])}}
 a[i]=v;done.push(i);let rank=i-l+1;log.push(`${v} 归位于 ${i}`)
 step('主元归位',`两指针相遇，填回 ${v}。区间内排名为 ${rank}。`,view(i,i,v),'主元在当前区间排第几？',rank)
 if(k){
 if(rank==k){step('找到目标',`原数组第 ${b[0]} 小的数为 ${v}。`,cells(a,[i]));return}
 let right=k>rank;if(right)k-=rank
 step(right?'舍掉左侧和主元':'舍掉右侧和主元',`保留${right?'右':'左'}段，在这段内找第 ${k} 小。`,cells(a,indices(N).filter(n=>right?n>i&&n<=r:n<i&&n>=l)),'新区间中找第几小？',k)
 partition(right?i+1:l,right?r:i-1)
 }else{if(i>l+1)partition(l,i-1);if(r>i+1)partition(i+1,r)}
 }
 partition(0,N-1);if(!k)step('排序完成',`升序 [${a}]。单个元素不用再划分。`,cells(a,[],[],indices(N)))
 }
 }else if(id===4){
 valid(a,4,4,-99,99);valid(b,4,4,-99,99)
 let [u,v,x,y]=a,[e,f,g,h]=b,ms=[],cs=[]
 const mat=z=>table([z.slice(0,2),z.slice(2,4)])
 const show=()=>pair(note('A')+mat(a),note('B')+mat(b))+note('七个中间积')+cells(ms, [ms.length-1],ms.map((_,i)=>'M'+(i+1)))+note('结果矩阵 C')+mat(indices(4).map(i=>cs[i]))
 step('确定四块的记号','A 按行是 a,b,c,d。B 按行是 e,f,g,h。',show())
 let m=[(u+y)*(e+h),(x+y)*e,u*(f-h),y*(g-e),(u+v)*h,(x-u)*(e+f),(v-y)*(g+h)]
 ;['(a+d)(e+h)','(c+d)e','a(f−h)','d(g−e)','(a+b)h','(c−a)(e+f)','(b−d)(g+h)'].forEach((z,i)=>{ms.push(m[i]);step('计算 M'+(i+1),`${z} = ${z.replace(/[a-h]/g,ch=>'['+[...a,...b][ch.charCodeAt(0)-97]+']')} = ${m[i]}`,show(),`${z} 的结果？`,m[i])})
 ;['M1 + M4 − M5 + M7','M3 + M5','M2 + M4','M1 − M2 + M3 + M6'].forEach((s,i)=>{let n=[m[0]+m[3]-m[4]+m[6],m[2]+m[4],m[1]+m[3],m[0]-m[1]+m[2]+m[5]][i];cs.push(n);step('组合 C'+[11,12,21,22][i],`${s} = ${n}`,show(),`${s} 等于多少？`,n)})
 }else if([5,11,17,18].includes(id)){
 valid(a,id===11?10:id===5?12:7);valid(b,N,N);let cap=one(c,1,id===11?60:9999)
 let order=indices(N).sort((i,j)=>b[j]/a[j]-b[i]/a[i])
 const items=(hot=-1)=>table([['编号',...order],['重量',...order.map(i=>a[i])],['价值',...order.map(i=>b[i])],['单位价值',...order.map(i=>b[i]/a[i])]],indices(4).map(i=>i+','+(order.indexOf(hot)+1)).filter(()=>hot>=0))
 if(id===5){
 let rem=cap,s=0,used=[]
 const show=i=>items(i)+`<div class="bar">${used.map(([n,x])=>`<span style="width:${100*x/cap}%">${n}</span>`).join('')}</div>`+note(`剩余 ${rem} / ${cap}　·　累计价值 ${fmt(s)}`)
 step('按单位价值排序','优先装左边的物品，编号保留原顺序。',show(-1))
 for(let i of order){let x=Math.min(rem,a[i]);rem-=x;s+=x*b[i]/a[i];used.push([i,x]);step(`装入物品 ${i}`,`取 ${x}/${a[i]} 件，增加 ${x} × ${b[i]}/${a[i]}，总价值 ${fmt(s)}。`,show(i),'这一件实际装入多少重量？',x);if(!rem)break}
 step('装载完成',`最大价值约为 ${fmt(s)}。`,show(-1))
 }else if(id===11){
 let D=indices(N+1).map((_,i)=>indices(cap+1).map(j=>i*j?null:0))
 const draw=(i,j,src=[])=>table([['i / c',...indices(cap+1)],...D.map((row,x)=>[x,...row])],[`${i+1},${j+1}`],src.map(x=>`${i},${x+1}`))
 step('初始化',`重量 [${a}]，价值 [${b}]。未选物品或没有容量时总价值为 0。`,draw(0,0))
 for(let i=1;i<=N;i++)for(let j=1;j<=cap;j++){
 let w=a[i-1],v=b[i-1],skip=D[i-1][j],take=w>j?-Infinity:D[i-1][j-w]+v,r=D[i][j]=Math.max(skip,take)
 step(`前 ${i} 件 · 容量 ${j}`,`本件重 ${w}，价值 ${v}。`+(w>j?`放不下，沿用 ${skip}。`:`max(${skip}, ${D[i-1][j-w]} + ${v}) = ${r}。`),draw(i,j,w>j?[j]:[j,j-w]),`F[${i},${j}] 应填多少？`,r)}
 let j=cap,S=[]
 for(let i=N;i;i--){let take=D[i][j]!==D[i-1][j];if(take)S.unshift(i);step('从表底反推',`第 ${i} 件${take?'选取':'不取'}，剩余容量 ${take?j-a[i-1]:j}。`,draw(i,j,[j]));if(take)j-=a[i-1]}
 step('最优方案',`选${S.length?'第 '+S.join('、')+' 件':'空集'}，最大价值 ${D[N][cap]}。`,draw(N,cap))
 }else bagSearch(id,a,b,cap,order,items,step)
 }else if([6,7,8,16,19].includes(id))graphs(id,parts,step)
 else if(id===9){
 check(/^\d{2,16}$/.test(parts[0]));let arr=[...parts[0]],k=one(b,1,arr.length-1)
 step('保留原顺序',`要删 ${k} 位，从左边第一处下降开始。`,cells(arr))
 while(k--){let i=0;while(i+1<arr.length&&arr[i]<=arr[i+1])i++
 step(`删除位置 ${i}`,i===arr.length-1?'没有下降，删末位。':`${arr[i]} > ${arr[i+1]}，删除 ${arr[i]}。`,cells(arr,[i]),'下一个删除的下标（从 0 起）？',i);arr.splice(i,1)}
 step('删除完成',`剩余 ${arr.join('')}。`,cells(arr))
 }else if(id===10){
 valid(a,12);valid(b,N,N);let o=indices(N).sort((i,j)=>b[j]-b[i]),slots=Array(Math.min(N,Math.max(...a))).fill('—'),s=0
 const show=()=>table([['任务',...o],['时限',...o.map(i=>a[i])],['收益',...o.map(i=>b[i])]])+note('时间槽 · 从 1 开始')+table([['时间',...slots.map((_,i)=>i+1)],['任务',...slots]])
 step('收益降序','任务编号从 0 开始，优先为高收益任务找空位。',show())
 for(let i of o){let j=Math.min(slots.length,a[i]);while(j&&slots[j-1]!=='—')j--;if(j){slots[j-1]=i;s+=b[i]}
 step(`处理任务 ${i}`,`截止 ${a[i]}，${j?'安排在时段 '+j:'无空位，跳过'}。累计收益 ${s}。`,show(),`任务 ${i} 放哪一格？无空位填 0`,j)}
 step('排程完成',`最大收益 ${s}。`,show())
 }else if(id===12){
 let [x,y]=parts;check(parts.every(s=>/^[a-zA-Z]{1,12}$/.test(s)))
 let n=x.length,m=y.length,D=indices(n+1).map((_,i)=>indices(m+1).map(j=>i*j?null:0))
 let draw=(i,j,src=[])=>table([['','∅',...y],...D.map((r,k)=>[x[k-1]||'∅',...r])],[`${i+1},${j+1}`],src)
 step('两个空前缀','行对应第一串，列对应第二串。',draw(0,0))
 for(let i=1;i<=n;i++)for(let j=1;j<=m;j++){
 let same=x[i-1]==y[j-1],r=D[i][j]=same?D[i-1][j-1]+1:Math.max(D[i-1][j],D[i][j-1])
 step(`c[${i},${j}] · ${x[i-1]} 与 ${y[j-1]}`,same?`相同，左上 ${r-1} + 1 = ${r}。`:`不同，max(${D[i-1][j]}, ${D[i][j-1]}) = ${r}。`,draw(i,j,same?[`${i},${j}`]:[`${i},${j+1}`,`${i+1},${j}`]),`c[${i},${j}] 应填多少？`,r)}
 let i=n,j=m,r='',path=[]
 while(i*j){let u=i,v=j;if(x[i-1]==y[j-1]){r=x[--i]+r;j--}else if(D[i-1][j]>=D[i][j-1])i--;else j--
 path.push(`${u+1},${v+1}`);step('回溯',`${i<u&&j<v?'匹配，沿对角线走':i<u?'向上':'向左'}，已还原 ${r||'∅'}。`,draw(i,j,path))}
 step('最长公共子序列',`长度 ${r.length}，一组答案为 ${r||'∅'}。`,draw(n,m,path))
 }else if(id===13){
 valid(a,10,3,1,200);let n=N-1,D=indices(n).map((_,i)=>indices(n).map(j=>i===j?0:null)),K=D.map(r=>r.slice()),h=indices(n).map(i=>'A'+(i+1))
 const draw=(i,j,k)=>table([['代价',...h],...D.map((r,x)=>[h[x],...r])],[`${i+1},${j+1}`],[`${i+1},${k+1}`,`${k+2},${j+1}`])+note('每个区间的最佳断点')+table([['k',...h],...K.map((r,x)=>[h[x],...r])])
 step('从长度 1 开始','对角线代价为 0。依次计算更长的区间。',draw(0,0,0))
 for(let len=2;len<=n;len++)for(let i=0,j=len-1;j<n;i++,j++)for(let k=i;k<j;k++){
 let x=D[i][k],y=D[k+1][j],v=x+y+a[i]*a[k+1]*a[j+1];if(v<(D[i][j]??Infinity)){D[i][j]=v;K[i][j]=k+1}
 step(`区间 ${i+1}…${j+1} · 试断点 ${k+1}`,`${x} + ${y} + ${a[i]}×${a[k+1]}×${a[j+1]} = ${v}，当前最小 ${D[i][j]}。`,draw(i,j,k),'本次断点的候选代价？',v)}
 const rec=(i,j)=>i==j?h[i]:'('+rec(i,K[i][j]-1)+rec(K[i][j],j)+')'
 step('还原括号',`${rec(0,n-1)}，最少 ${D[0][n-1]} 次数乘。`,draw(0,n-1,K[0][n-1]-1))
 }else if(id===14){
 valid(a,10);valid(b,N,N);let l=0,r=N-1,slots=Array(N).fill('·'),times=[[],[]],x=0,y=0
 let show=i=>table([['任务',...indices(N)],['a',...a],['b',...b]],[`1,${i+1}`,`2,${i+1}`])+note('调度顺序')+cells(slots)+times.map((row,n)=>`<div class="track">M${n+1}${row.map(([j,s,e])=>`<span style="left:${10+s*89/y}%;width:${(e-s)*89/y}%">${j}</span>`).join('')}</div>`).join('')+table([['作业',...times[0].map(t=>t[0])],...times.map((row,n)=>['M'+(n+1)+' 完工',...row.map(t=>t[2])])])
 step('找最短工时','相同时先看编号较小的任务。',show(-1))
 for(let i of indices(N).sort((i,j)=>Math.min(a[i],b[i])-Math.min(a[j],b[j]))){
 let left=a[i]<b[i];slots[left?l++:r--]=i;step('安排任务 '+i,`最小工时 ${Math.min(a[i],b[i])}，放${left?'左':'右'}端。`,show(i),'本轮按最短工时挑哪个任务？',i)}
 for(let i of slots){times[0].push([i,x,x+a[i]]);x+=a[i];let start=Math.max(x,y);times[1].push([i,start,start+b[i]]);let old=y;y=start+b[i]
 step('加工任务 '+i,`第二台完工 = max(${x}, ${old}) + ${b[i]} = ${y}。`,show(i),`这项在第二台何时完工？`,y)}
 step('调度完成',`顺序 [${slots}]，最短完成时间 ${y}。`,show(-1))
 }else colorSearch(null,one(a,4,7),step)
 return F
}


const letter=i=>String.fromCharCode(65+i)
function network(M,used=[],edges=[],focus=[],cols=[]){
 let n=M.length,xy=indices(n).map(i=>[180+137*Math.sin(i*2*Math.PI/n),126-103*Math.cos(i*2*Math.PI/n)])
 let lines='',labels='',nodes=''
 xy.forEach(([x,y],i)=>{
 for(let j=i+1;j<n;j++)if(isFinite(M[i][j])&&(!cols.length||M[i][j])){
 let [u,v]=xy[j],on=edges.includes(i+','+j)||edges.includes(j+','+i),col=focus.includes(i)&&focus.includes(j)?'#e56b28':on?'#04786c':'#b6c4d7'
 lines+=`<path d="M${x} ${y}L${u} ${v}" stroke="${col}" stroke-width="${on?4:2}"/>`
 if(!cols.length)labels+=`<text x="${x*.58+u*.42}" y="${y*.58+v*.42+5}" stroke="white" stroke-width="6" paint-order="stroke">${M[i][j]}</text>`
 }
 nodes+=`<circle cx="${x}" cy="${y}" r="18" fill="${cols[i]?['','#15796a','#4254ae','#c55223','#934180'][cols[i]]:used.includes(i)?'#175567':'#ecf1f8'}" stroke="${focus.includes(i)?'#fc8d3c':'#839cb4'}" stroke-width="2"/><text x="${x}" y="${y+5}" fill="${cols[i]||used.includes(i)?'white':'#142940'}">${letter(i)}${cols[i]||''}</text>`
 })
 return `<svg viewBox="0 0 360 252" class="net" text-anchor="middle" font-size="14">${lines+labels+nodes}</svg>`
}
function graphs(id,parts,step){
 let m=id===16?Number(parts.shift()):0,N=parts.length
 check(N>=2&&N<=(id===19?5:6),'图需要 2–6 个顶点，旅行商最多 5 个。')
 let M=parts.map((s,i)=>s.split(/[\s,，]+/).map((v,j)=>v==='-'||v==='∞'||i===j&&id===19?Infinity:Number(v)))
 check(M.every((r,i)=>r.length===N&&r.every((v,j)=>(v===Infinity||Number.isInteger(v)&&v>=0&&v<=999)&&(id===19||v===M[j][i])&&(i!==j||id===19||v===0))),'请检查方阵、对称性和对角线。')
 if(id===19){check(N>=3&&M.every((r,i)=>r.every((x,j)=>i==j||isFinite(x))),'请给出完整有向图的所有非对角代价。');return tsp(M,step)}
 if(id===16){check([2,3,4].includes(m)&&M.flat().every(x=>x===0||x===1));return colorSearch(M,m,step)}
 let used=[],edges=[],cost=0,idx=indices(N),d=idx.map(i=>i?Infinity:0),prev=idx.map(()=>null)
 let show=(focus=[])=>network(M,used,edges,focus)+ (id===6?table([['顶点',...idx.map(letter)],['距离',...d],['前驱',...prev.map(x=>x==null?'—':letter(x))]]):note(`选边 ${edges.map(e=>e.split(',').map(Number).map(letter).join('')).join('、')||'—'}　总权值 ${cost}`))
 step('观察带权图','圆圈是顶点，线旁标边权。相同权重时优先按顶点顺序。',show())
 if(id===6){
 while(used.length<N){
 let u=idx.filter(x=>!used.includes(x)).sort((i,j)=>d[i]-d[j])[0]
 if(!isFinite(d[u]))break
 used.push(u);if(u)edges.push(prev[u]+','+u)
 step('确定 '+letter(u),`最小暂定距离为 ${d[u]}，现在可以锁定。`,show([u]),'下一轮锁定的顶点字母？',letter(u))
 for(let v of idx)if(!used.includes(v)&&isFinite(M[u][v])){
 let old=d[v],val=d[u]+M[u][v];if(val<old){d[v]=val;prev[v]=u}
 step(`松弛 ${letter(u)} → ${letter(v)}`,`min(${fmt(old)}, ${d[u]} + ${M[u][v]}) = ${d[v]}，${val<old?'更新前驱':'保留原路径'}。`,show([u,v]),`更新后 ${letter(v)} 的距离？`,d[v])}}
 step('最短距离表',idx.map(i=>letter(i)+' = '+fmt(d[i])).join('　'),show())
 }else{
 let all=idx.flatMap(i=>idx.filter(j=>j>i&&isFinite(M[i][j])).map(j=>[i,j,M[i][j]])).sort((a,b)=>a[2]-b[2]),group=idx.slice()
 if(id===7)used.push(0)
 while(edges.length<N-1){
 let options=id===7?all.filter(([i,j])=>used.includes(i)!=used.includes(j)):all
 check(options.length,'图不连通，无法构造生成树。')
 let [i,j,w]=options[0],ok=group[i]!=group[j],s=letter(i)+letter(j)
 let line=options.map(([x,y,w])=>letter(x)+letter(y)+'·'+w).join('　')
 if(id===8)all.shift()
 if(ok){let old=group[j];group=group.map(x=>x===old?group[i]:x);edges.push(i+','+j);cost+=w;used=[...new Set([...used,i,j])]}
 step((ok?'接受 ':'跳过 ')+s,ok?`${id===7?'当前最轻跨边':'连接不同分量'}，总权值增加 ${w}。`:'两端已经连通，加入会成环。',show([i,j])+note('本轮候选　'+line),id===7?'当前最轻跨边的权值？':`边 ${s} 是否接受？填 1 或 0`,id===7?w:+ok)}
 step('生成树完成',`选入 ${N-1} 条边，总权值 ${cost}。`,show())
 }
}
function tree(nodes,current){
 let path=[],u=current
 while(u){path.unshift(u);u=u.parent}
 let keep=new Set([...nodes.slice(-10),...path]);let visible=nodes.length<=32?nodes:nodes.filter(n=>keep.has(n)&&(!n.parent||path.includes(n.parent)))
 let ys={},xs={},next=0
 function pos(n,level){let ch=visible.filter(a=>a.parent===n);ys[n.i]=level*62+23;let xx=ch.map(c=>pos(c,level+1));return xs[n.i]=xx.length?(xx[0]+xx.at(-1))/2:next++*84+43}
 pos(nodes[0],0)
 let width=next*84+2,height=Math.max(...Object.values(ys))+32
 return `<div class="wrap"><svg class="tree" style="width:${width}px" viewBox="0 0 ${width} ${height}" text-anchor="middle" font-size="12">`+visible.map(n=>n.parent?`<path d="M${xs[n.parent.i]} ${ys[n.parent.i]} L${xs[n.i]} ${ys[n.i]}" fill="none" stroke="#92a4be" stroke-width="2"/>`:'').join('')+visible.map(n=>`<g class="${n===current?'now':''}" transform="translate(${xs[n.i]},${ys[n.i]})"><rect x="-39" y="-20" width="78" height="40" rx="8" fill="${n.bad?'#ffded5':n===current?'#ffe0ad':path.includes(n)?'#b8efe0':'#e7eef8'}"/><text y="-3">${n.no??n.i} · ${n.label}</text><text y="13">${n.bad?'× ':''}${n.info||''}</text></g>`).join('')+'</svg></div>'+note(`${nodes.length<=32?'已生成的搜索树':'当前路径与近邻分枝'} · 累计 ${nodes.length} 个结点　× 剪枝`)
}
function colorSearch(M,n,step){
 let size=M?M.length:n,nodes=[{i:1,label:'根',info:'∅'}],arr=[],ans=null
 let show=node=>pair(M?network(M,[],[],[arr.length-1],indices(size).map(i=>arr[i])):`<div class="board" style="--n:${n}">${indices(n*n).map(i=>`<b class="${(Math.floor(i/n)+i%n)%2?'dark':''} ${node.bad&&Math.floor(i/n)==arr.length-1?'bad':''}">${arr[Math.floor(i/n)]==i%n?'♛':''}</b>`).join('')}</div>`,tree(nodes,node))+note('当前序列　['+arr+']')
 step('从根开始',M?'顶点按 A、B、C… 排列。':'按行试放，列从 0 开始。',show(nodes[0]))
 function dfs(p){
 let i=arr.length
 for(let j of indices(n)){
 let v=M?j+1:j;if(!M&&arr.includes(v))continue
 let k=arr.findIndex((u,x)=>M?M[i][x]&&v===u:Math.abs(u-v)===i-x)
 let no
 if(!M){
 let free=indices(n).filter(u=>!arr.includes(u)),depth=free.length-1,sizeOfBranch=1
 for(let k=1;k<=depth;k++)sizeOfBranch=1+k*sizeOfBranch
 no=(p.no??1)+1+free.indexOf(v)*sizeOfBranch
 }
 let node={i:nodes.length+1,no,parent:p,label:M?letter(i)+'='+v:'列'+v,bad:k>=0,info:k>=0?'冲突':i+1===size?'首解':'保留'}
 nodes.push(node);arr.push(v)
 step(node.label,k>=0?M?`与邻点 ${letter(k)} 同色，剪枝。`:`与第 ${k} 行同一斜线，剪枝。`:'通过检查，保留当前选择。',show(node),`试${node.label}，可保留填 1，冲突填 0`,+(k<0))
 if(k<0){if(i+1===size){ans=[...arr];return node}let found=dfs(node);if(found)return found}
 arr.pop()
 if(k<0)step('回溯',`下一层无解，撤销 ${node.label}，继续试其他候选。`,show(p))
 }
 }
 let end=dfs(nodes[0]);step(ans?'找到首解':'搜索结束',`${ans?'解为 ['+ans+']':'不存在可行解'}，实际生成 ${nodes.length} 个结点。`,show(end||nodes[0]))
}
function bagSearch(id,a,b,C,o,items,step){
 let nodes=[],best=-1,res=[],Q=[],dfs=id===17
 function make(parent,bit){
 let bits=parent?[...parent.bits,bit]:[],i=o[bits.length-1],w=parent?parent.w+bit*a[i]:0,v=parent?parent.v+bit*b[i]:0
 let r=C-w,lb=v,ub=v,s=bits.slice(),rr=r,calc=[]
 for(let j of o.slice(bits.length)){
 if(rr>=a[j]){rr-=a[j];lb+=b[j];s.push(1)}else s.push(0)
 if(r>0){let take=Math.min(a[j],r);ub+=take*b[j]/a[j];calc.push(`${take}×${b[j]}/${a[j]}`);r-=take}}
 let bad=w>C
 if(!bad&&(!dfs||bits.length===o.length)&&lb>best){best=lb;res=s}
 let node={i:nodes.length+1,parent,label:parent?`x${i}=${bit}`:'根',bits,w,v,ub,bad,info:bad?'超重':`${lb} / ${fmt(ub)}`}
 nodes.push(node)
 if(!bad&&parent&&(!dfs||!bit)&&ub<=best&&bits.length<o.length)node.bad=true
 let show=()=>items(i)+tree(nodes,node)+note(`排序后 [${bits}]　重量 ${w}　价值 ${v}　当前最优 ${Math.max(best,0)}`)
 step(node.label+(node.bad?' · 剪枝':''),bad?`${w} > ${C}，超重。`:`整件下界 ${lb}，上界 ${v}${calc.length?' + '+calc.join(' + '):''} = ${fmt(ub)}。${node.bad?'上界不超过已知最优。':''}`,show(),parent?'这个分枝累计重量是多少？':'',w)
 return node
 }
 function expand(p){
 if(p.bad||p.bits.length===o.length)return
 for(let bit of [1,0]){let z=make(p,bit);if(dfs)expand(z);else if(!z.bad&&z.bits.length<o.length)Q.push(z)}
 }
 let root=make(null,0);expand(root)
 while(Q.length){Q.sort((a,b)=>b.ub-a.ub);let p=Q.shift();if(p.ub>best){step('选择最大上界',`扩展结点 ${p.i}，UB = ${fmt(p.ub)}。`,tree(nodes,p)+note('其余活结点 '+Q.map(n=>n.i).join('、')));expand(p)}}
 let x=a.map((_,i)=>res[o.indexOf(i)])
 step('还原原顺序',`最优解 [${x}]，最大价值 ${best}。`,items(-1)+tree(nodes,root)+note('树内数值为 LB / UB，编号按生成顺序。'))
}
function tsp(M,step){
 let n=M.length,idx=indices(n),nodes=[],q=[],best=Infinity,path=[]
 let mat=A=>table([['从 / 到',...idx],...A.map((r,i)=>[i,...r])])
 function reduce(A,byCol){return idx.map(i=>{let low=Math.min(...idx.map(j=>byCol?A[j][i]:A[i][j]));if(!isFinite(low))return 0
 for(let j of idx)if(byCol)A[j][i]-=low;else A[i][j]-=low;return low})}
 function visit(parent,j){
 let A=(parent?.A||M).map(r=>r.slice()),seq=[...(parent?.seq||[]),j],i=parent?.seq.at(-1),edge=parent?A[i][j]:0
 if(parent){for(let k of idx)A[i][k]=A[k][j]=Infinity;if(seq.length<n)A[j][0]=Infinity}
 else step('原始代价矩阵','从城市 0 出发。先找每一行的最小值。',mat(A))
 let r=reduce(A,false)
 if(!parent)step('行归约',`各行减去 [${r}]，合计 ${sum(r)}。`,mat(A),'各行最小值之和？',sum(r))
 let c=reduce(A,true),lb=(parent?.lb||0)+edge+sum(r)+sum(c)
 let node={i:nodes.length+1,parent,label:parent?i+'→'+j:'根',lb,A,seq,info:'LB '+lb,bad:lb>=best}
 nodes.push(node)
 step(parent?'封行、封列，再归约':'列归约',`${parent?`封第 ${i} 行、第 ${j} 列。`:''}行减 [${r}]，列减 [${c}]。下界 ${parent?.lb||0} + ${edge} + ${sum(r)+sum(c)} = ${lb}。`,pair(mat(A),tree(nodes,node)),`路径 ${seq.join('→')} 的下界？`,lb)
 if(seq.length===n){let tour=[...seq,0],cost=sum(seq.map((x,k)=>M[x][tour[k+1]]));if(cost<best){best=cost;path=tour}}else if(!node.bad)q.push(node)
 }
 visit(null,0)
 while(q.length){
 q.sort((a,b)=>a.lb-b.lb);let z=q.shift()
 if(z.lb>=best){z.bad=true;step('剪去活结点',`下界 ${z.lb} ≥ ${best}，无法改善回路。`,tree(nodes,z));continue}
 if(z.parent)step('先扩展最小下界',`结点 ${z.i} 的下界 ${z.lb} 最小。`,tree(nodes,z)+note('其余活结点 '+q.map(a=>a.i+': '+a.lb).join('　')))
 for(let j of idx)if(!z.seq.includes(j))visit(z,j)
 }
 step('回到起点',`最短回路 ${path.join(' → ')}，长度 ${best}。`,pair(mat(M),tree(nodes,nodes.at(-1))))
}

