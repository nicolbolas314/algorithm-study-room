const guides=[
 "找最大值时，只要一个数在比较中输了，就能把它淘汰。现在还要找最小值，输掉的数又有了用处。让两个数先比一次，较大的只争最大，较小的只争最小。看两组各剩多少人，就知道省下了几次比较。",
 "归并排序把工作留在合并阶段。先顺着树从上往下看，直到每段只剩一个数，这时每段都已经有序。再从下往上看，两段各自最小的数都在段首，所以每次只需比较两个段首。哪边取走一个数，就只移动那边的指针。",
 "快速排序在拆分时就确定一个数的最终位置。把首元素暂存后，数组里始终只有一个空位。手算时先圈出空位，坑在左边就从右边找小数，坑在右边就从左边找大数。填完立刻把圈移到原位置，直到两个指针相遇。",
 "快速排序做完一趟划分，主元的排名就确定了。只求第 k 小时，这个排名已经足够排除一边。例如主元排第 7，要找第 8 小，剩下的问题就是在右边找最小值。每轮都要重新标出保留的区间和区间内的排名。",
 "普通分块乘法要算四个结果块，每块用两次乘法。Strassen 把能共用的部分提出来，用七次乘法配合加减算出同样的四块。先挑一个结果块，追踪哪些乘积相加、哪些项抵消，再想想每层少一次递归会省下多少工作。",
 "贪心法每一步都做出一个局部选择。物品能拆开时，背包每一单位容量都可以分给收益最高的物品。想象把一公斤低收益物品换成一公斤高收益物品，重量不变，价值却提高了。这就解释了为什么先按单位价值排序。",
 "从 A 出发，直达某点未必比绕路更短。Dijkstra 先给各点记下目前找到的最短距离，每轮确认其中最小的未定距离。因为边权非负，经由更远的未定点绕回来也不会更短。看新确认的点怎样帮邻居缩短路程。",
 "假设要铺电缆把所有站点连起来，目标是让电缆总长最短。Prim 从一个站点出发，每次用最便宜的一条跨界边接入新站点。和上一节对照看，这里只看新增的那段电缆，无需加上从起点走过的距离。",
 "同样是铺电缆，Kruskal 可以同时从多个地方开工。把边从短到长排好，只要一条边能连通两个原本分开的区域，就收下它。遇到一条很短却被跳过的边时，沿已有的边走一遍，看看两端是否已经相通。",
 "删掉相同个数的数字后，哪一个结果更小，取决于从左到右第一处不同。比如 314 删一位，删掉 3 就能让 1 提到最前面。沿着数字找第一次下降，再看看整串都不下降时，删哪一位最划算。",
 "每项作业占一个时间段，按时做完才有收益。先考虑高收益作业，能排多晚就排多晚。例如一项作业最晚第 3 格完成，把它放在第 3 格，就给只能在第 1 格完成的作业留下了机会。注意区分挑选顺序和实际执行顺序。",
 "物品必须整件拿时，先拿单位价值最高的物品可能留下无法利用的容量。动态规划把各种容量下的最优结果都存起来。考虑新物品时，一条路沿用上一行，另一条路先扣掉它的重量，再查上一行剩余容量能换来多少价值。",
 "子序列可以跳过字符，只要先后顺序不变。例如 AC 同时出现在 ABC 和 ADC 中。把两个串各截取一段前缀，先比较末尾字符。相同就从左上角延长一个字符，不同就看舍弃哪一边的末尾能保留更长的结果。",
 "矩阵乘法满足结合律，换括号不会改变结果，却会改变中间矩阵的尺寸。先想最后一次乘法把哪两段接起来，再算左段、右段和接起来这三笔费用。短区间先算好，长区间才能直接查表比较不同断点。",
 "每个作业先过机器一，再过机器二。机器二即使空着，也得等下一件做完第一道工序。Johnson 法把第一道工序短的作业往前排，第二道工序短的往后排。观察时间轴上的空白，看看哪台机器在等谁。",
 "回溯法把一连串选择画成树，每往下一层就多放一枚皇后。冲突一旦出现，后面再放多少枚也消不掉它，于是整条分支都能划掉。某一行无处可放时，退回上一行，接着试下一列。",
 "把皇后换成顶点，把可选的列换成颜色，回溯的步骤仍然适用。每次只检查当前顶点与已经着色的邻居。两个顶点即使在图上离得很近，只要没有边相连，就允许同色。看树上哪条边的约束排除了当前颜色。",
 "把每件物品的取舍画成二叉树。超重说明这条路走不通，价值上界则能提前识别走得通却赢不了的分支。暂时允许剩余物品拆分，若这样都超不过已有最好价值，就可以放心剪掉整棵子树。",
 "沿用上一节的背包树，这次把所有还值得探索的结点放在一起比较。整件装入给出一个能实现的价值，允许拆分给出一个乐观上界。每轮挑上界最大的结点展开，注意下一步有时会跳到树的另一侧。",
 "旅行商要访问每座城市一次并回到起点，目标是总路程最短。每座城市都得离开一次、进入一次，所以矩阵每行每列都要贡献一笔费用。先扣掉行最小值，再扣掉剩余的列最小值，得到路线至少要付的代价。优先看下界最小的分支。",
 "一句“找出最大的数”只交代了目标。要让别人照着做，还得说清从哪个数开始、什么时候换掉手里的数、何时停下。课件用输入、输出、确定性、可行性和有穷性检查这套步骤。试着把数据全换成负数，看看初值为什么重要。",
 "拿背包题练习把文字变成数学问题。每件物品用 1 表示拿、0 表示不拿，三件就有八种组合。先用重量限制排除装不下的组合，再比较剩下的总价值。这里要分清哪些是已知条件、哪些由你决定、最后要优化什么。",
 "伪代码把判断和重复写清楚，让人能逐步执行。次品可能偏轻也可能偏重，所以同一件物品起初对应两种猜测。每称一次，就把与天平结果矛盾的猜测划掉。尤其注意天平平衡时，能同时排除哪些可能。",
 "同样长的数组，目标在第一位只比一次，找不到却要扫完整张表。分析平均代价时，先算查找成功平均比几次，再把失败的代价按概率加进去。只改成功率，观察平均值和最坏值各有什么变化。",
 "估算运行时间，先选一种基本操作，再数它执行几次。两层循环也可能每行做的次数不同，例如三角区域一行比一行多一次。对照方阵逐行累加，再单独数运行时要额外保存多少数据，就能区分时间和空间开销。",
 "当输入规模足够大时，我们关心计算量按什么速度增长。把函数除以 n²，若比值最终被两个正常数夹住，就说明它和 n² 同阶。图上先找上界 O 和下界 Ω，再看它们能否同时成立，从而得到 Θ。",
 "给算法多一倍时间，能处理的数据量会翻倍吗？线性算法大致可以，平方级算法只能把规模扩大到原来的约 1.41 倍。把输入规模逐步调大，观察指数增长从哪里开始明显甩开多项式增长。",
 "递归程序把一部分工作交给更小的问题。比如 T(n) = T(n−1) + n²，每往下展开一层，就多记一项平方。先一直展开到已知的 T(1)，再把各层相加。若已经猜到结果，就代回递推式，用归纳法验证。",
 "读 T(n) = aT(n/b) + nᵈ 时，先把 a 和 b 分开看。前者是每个结点产生几个子问题，后者决定每个子问题缩小多少。把同一层的工作量加起来，看它逐层变小、持平还是变大，就能理解主方法的三种情况。",
 "分治法先缩小问题，解决小问题后再得到原问题的答案。二分查找利用有序性，只看中间值就能排除一侧。留意图中有几段还需要继续搜索，这才决定递推式里要写几个 T(n/2)。",
 "找最大值时，左右两半都可能藏着冠军，不能像二分查找一样直接舍掉一边。让各组先选出胜者，再让胜者继续比赛。每比一次恰好淘汰一个数，所以从 n 个数选出唯一冠军总共需要 n−1 次比较。"
]

const $=id=>document.getElementById(id),key='algStudy1',chapters=['算法问题求解基础','算法分析基础','分治法','贪心法','动态规划','回溯法','分枝限界法']
let S={},p=0,t=0,F=[],timer=null,practice=false,images=JSON.parse($('slides').textContent),pdfs={},slide=0
try{S=JSON.parse(localStorage.getItem(key))||{}}catch{}
S.labs??={}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(S))}catch{}}
const tag=i=>(i>=baseStart?'F':'P')+String((i>=baseStart?i-baseStart:i)+1).padStart(2,'0')
const parseRoute=()=>{let m=location.hash.match(/^#([fp])(\d+)$/i);if(!m)return -1
 let x=Number(m[2])-1,isF=m[1].toLowerCase()==='f'
 return x>=0&&x<(isF?basics.length:baseStart)?(isF?baseStart:0)+x:-1}
const first=route[0],lastLesson=route.at(-1)

function update(){
 let n=0
 lessons.forEach((l,i)=>{let b=$('nav'+i),ok=S.labs[i]?.passed;b.classList.toggle('active',i===p);b.querySelector('i').textContent=ok?'✓':'';n+=+!!ok})
 $('meter').style.width=100*n/lessons.length+'%';$('count').textContent=$('stats').textContent=`已通过 ${n} / ${lessons.length}`
 $('score').textContent=S.labs[p].passed?'已答对 ✓':'待完成'
}
function stop(){clearInterval(timer);timer=null;$('play').textContent='播放'}
function go(i){
 stop();practice=false;p=i;S.page=i;let l=lessons[i],s=S.labs[i]??={},at=route.indexOf(i)
 $('jump').value=i;document.title=tag(i)+' '+l.title+' · 算法课堂'
 $('record').parentElement.open=false;$('fileStatus').textContent='';$('title').innerHTML=l.title+'<span>'+l.en+'</span>'
 $('eyebrow').textContent=`${tag(i)}　·　第 ${route.indexOf(i)+1} / ${route.length} 课　 ·　第 ${l.ch} 章　${chapters[l.ch-1]}　 ·　PPT ${l.ref}`
 $('overview').textContent=guides[i];$('goal').textContent=l.why; $('guide').open=true
 $('settings').open=false;$('book').open=false;$('pages').innerHTML='';$('input').value=s.data||l.data;$('tip').textContent=l.tip
 $('theory').innerHTML=`<p><strong>思路</strong>${l.idea}</p><p><strong>关键一步</strong>${l.rule}</p><div class="formula">${l.cost}</div><div class="refstep"><h3>默认例题 · 手算核对</h3><p>${worked[i]}</p></div><p><strong>卷面写法</strong>${l.exam}</p>`
 $('sceneHelp').textContent=l.help||['较小组、较大组各保留一个最终结果。','绿色为当前来源，橙色为本步输出，浅灰预览后续层。点任一数字回看它出现的步骤，「看全图」显示完整排序。','蓝色为当前区间　·　□ 空位　·　橙色 i / j 指针　·　绿色已归位','□ 空位　·　排名从 1 开始，下标从 0 开始。','M1 至 M7 从左到右排列。','填充长度表示重量占比，编号从 0 开始。','深色顶点已经确定，橙色是本轮关注的边。','绿色边已入树，橙色是当前考察的边。','绿色为已选边，橙色为当前考察的边。','原数组常驻上方，红色为已删位置，橙色为即将删除的数字。','每个时间槽只能安排一项任务。','橙色为当前格，绿色为依赖格。物品从第 1 件开始。','橙色为当前格，绿色为依赖格或回溯路径。','橙色为当前区间，绿色为两个子区间。','横条上的数字是任务编号，两台机器使用相同时间刻度。','按完整排列树的先序编号，列从 0 开始。','树上编号按尝试顺序，相邻同色时剪枝。','编号从 0 开始。树内上下界按 LB / UB 排列，显示到三位小数。','编号从 0 开始。树内 LB / UB 是可行下界和分数上界。','编号从 0 开始。∞ 表示不可用，LB 是当前回路长度下界。'][p]
 $('prev').textContent=at?'← '+lessons[route[at-1]].title:'已是第一课';$('prev').disabled=!at
 $('next').textContent=i!==lastLesson?lessons[route[at+1]].title+' →':'回到第一课'
 $('source').textContent=`课件原图　·　第 ${l.ch} 章，第 ${l.ref} 张`
 slide=s.slide||0;update();quiz();load(s.t||0)
 $('nav'+i).scrollIntoView({block:'nearest'})
 window.scrollTo(0,0)
 history.replaceState(null,'','#'+(i>=baseStart?'f'+(i-baseStart+1):'p'+(i+1)))
}
function load(at=0){
 stop()
 try{
 let v=$('input').value.trim();check(v.length<=600)
 let frames=p>=baseStart?teachBase(p-baseStart,v):solve(p,v)
 F=frames;timeline();S.labs[p].data=v;$('summary').textContent='编辑数据　·　'+v.slice(0,75)+(v.length>75?'…':'')
 $('settings').open=false;$('err').textContent=''
 $('pos').max=F.length-1
 $('record').replaceChildren()
 F.forEach((x,i)=>{let btn=document.createElement('button');btn.textContent=`${i+1}. ${x.title}　${x.desc}`;btn.onclick=()=>{practice=false;move(i);$('lab').scrollIntoView()};$('record').append(btn)})
 draw(Math.min(F.length-1,at))
 }catch(e){$('settings').open=true;$('err').textContent=e.message}
}
function draw(i){
 const prior=$('scene').frames===F?t:-5,old=[...$('scene').querySelectorAll('.cells:nth-of-type(4) .cell b')].map(el=>[el.textContent,el.getBoundingClientRect()])
 t=i;S.labs[p].t=t;save()
 let f=F[t],last=t===F.length-1
 paintFrame(f,prior);activeStage();traceSteps();$('pos').value=t
 if((p===2||p===3)&&t===prior+1&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 let now=[...$('scene').querySelectorAll('.cells:nth-of-type(4) .cell b')],x=old.findIndex(a=>a[0]==='□'),y=now.findIndex(b=>b.textContent==='□')
 if(x>=0&&y>=0&&x!==y&&old[y]&&now[x]){let a=old[y][1],b=now[x].getBoundingClientRect()
 now[x].animate([{transform:'translate('+(a.left-b.left)+'px,'+(a.top-b.top)+'px)',background:'#92e2ca'},{transform:'translateY(-12px)',offset:.82},{transform:'none'}],{duration:330,easing:'ease-out'})}
 }
 $('stepLabel').textContent=`${String(t+1).padStart(2,'0')} / ${F.length}`
 $('action').textContent=f.title;$('why').textContent=f.desc
 $('back').disabled=t===0;$('forward').disabled=last;$('play').disabled=practice
 $('pos').disabled=practice;$('demo').classList.toggle('active',!practice);$('exercise').classList.toggle('active',practice)
 if(last)stop()
 $('task').hidden=!practice
 $('answer').value='';$('feedback').textContent=''
 if(practice){
 let next=F[t+1];$('ask').textContent=last?'演练完成，可以继续做下方随堂题。':next.q||'本步为讲解，点击下一步继续。'
 $('forward').disabled=last||!!next?.q;if(next?.q){
 const kind=p===9?'small':'b'
 const picks=[...$('scene').querySelectorAll('.cell '+kind)].filter(el=>/^-?\d+$/.test(el.textContent))
 if(p===1&&next.q.includes('段首'))$('ask').textContent+=' 点图中的段首数字作答。'
 if([0,2,3,9].includes(p)&&picks.some(el=>el.textContent===next.answer)&&!next.q.includes('第几')&&!next.q.includes('几次')){
 $('ask').textContent+=' 可点上方数字作答。'
 picks.forEach(el=>{
 let cell=el.parentElement;cell.dataset.pick=el.textContent
 cell.onclick=()=>{$('answer').value=cell.dataset.pick;$('task').requestSubmit()}
 })
 }
 }
 $('answer').parentElement.hidden=!next?.q
 $('answer').parentElement.style.display=next?.q?'flex':'none'
 }
}
function move(i){stop();draw(Math.max(0,Math.min(i,F.length-1)))}
function toggle(){
 if(practice)return
 if(timer){stop();return}
 if(t===F.length-1)draw(0)
 $('play').textContent='暂停';timer=setInterval(()=>draw(t+1),+$('speed').value)
}
function quiz(){
 let l=lessons[p],arr=[l.a,l.b,l.c]
 arr.splice((p*7+1)%3,0,arr.shift())
 $('qs').innerHTML=`<p>${l.q}</p><div class="row">${arr.map(v=>`<button>${v}</button>`).join('')}</div><p id="review"></p>`
 $('qs').querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{
 let ok=arr[i]===l.a
 btn.classList.add(ok?'selected':'miss');$('review').textContent=ok?'正确。'+l.ex:'再试一次。'+l.ex
 if(ok){S.labs[p].passed=true;save();update()}
 })
}
function pages(){
 let l=lessons[p],ids=l.ref.split(',').flatMap(s=>{let [a,b=a]=s.split('-').map(Number);return indices(b-a+1).map(i=>i+a)})
 slide=Math.min(slide,ids.length-1);S.labs[p].slide=slide;save()
 let n=ids[slide],img=images[l.ch+'-'+n],has=!!img||!pdfs[l.ch]
 $('sourceNote').textContent=`第 ${l.ch} 章 · 第 ${n} 张。`+(has?'点击图片放大。':'正在查看本地分章 PDF。')
 $('importer').hidden=has
 $('pages').innerHTML=`<div class="row"><button id="less">←</button><select id="choose" aria-label="幻灯片">${ids.map((v,i)=>`<option value="${i}">第 ${v} 张</option>`).join('')}</select><button id="more">→</button></div>`
 $('choose').value=slide;$('choose').onchange=e=>{slide=+e.target.value;pages()}
 $('less').disabled=!slide;$('more').disabled=slide===ids.length-1
 $('less').onclick=()=>{slide--;pages()};$('more').onclick=()=>{slide++;pages()}
 if(has){let el=new Image();el.onerror=()=>{if(el.isConnected){$('sourceNote').textContent='图片加载失败，可打开下方讲义或载入本地文件。';$('importer').hidden=false}}
 el.src=img?'data:image/webp;base64,'+img:`slides/${l.ch}-${n}.webp`;el.alt='课件第 '+n+' 张';el.onclick=()=>{$('large').src=el.src;$('zoom').showModal()};$('pages').append(el)}
 else if(pdfs[l.ch]){let frame=document.createElement('iframe');frame.src=pdfs[l.ch]+'#page='+(l.ch<5?Math.ceil(n/6):n);$('pages').append(frame)}
}
$('local').onchange=async e=>{
 let f=e.target.files[0];if(!f)return
 try{
 if(/\.pdf$/i.test(f.name))pdfs[lessons[p].ch]=URL.createObjectURL(f)
 else{let s=(await f.text()).match(/<script id="slides" type="application\/json">([^<]*)<\/script>/);let map=JSON.parse(s[1]);check(map['3-21']);images=map}
 $('fileStatus').textContent='载入成功';pages()
 }catch{$('fileStatus').textContent='请选择完整版 HTML 或本章 PDF。'}
}
$('book').ontoggle=()=>{if($('book').open)pages()}
$('exit').onclick=()=>$('zoom').close()
$('apply').onclick=()=>load()
$('restore').onclick=()=>{$('input').value=lessons[p].data;load()}
$('extra').onclick=()=>{
 $('input').value=lessons[p].extra||['10 4 19 1 5','7 4 2 9 3 6 5 1','5 7 2 8 1 4 6','3 9 2 5 7 1;4','2 0 1 3;1 2 4 0','3 2 2;5 3 3;4',...Array(3).fill('0 2 6 -;2 0 3 7;6 3 0 1;- 7 1 0'),'188992517;5','1 2 3 2;4 8 6 12','10 15 6 9;2 5 8 1;32','xzyzzyx;zxyyzxz','45 8 40 25 10','6 2 4 1 7 4 7;3 9 3 8 1 5 6','5','2;0 1 1;1 0 1;1 1 0',lessons[18].data,lessons[17].data,'- 10 15 20;5 - 9 10;6 13 - 12;8 8 9 -'][p];load()
}
$('reset').onclick=()=>move(0);$('back').onclick=()=>move(t-1);$('forward').onclick=()=>move(t+1)
$('play').onclick=toggle;$('speed').onchange=()=>{if(timer){stop();toggle()}}
$('pos').oninput=e=>move(+e.target.value)
$('demo').onclick=()=>{practice=false;move(t)}
$('exercise').onclick=()=>{practice=true;move(0)}
$('hint').onclick=()=>move(t+1)
$('task').onsubmit=e=>{
 e.preventDefault();let x=F[t+1],v=$('answer').value.trim().toUpperCase();if(!x?.q)return
 let ok=v===x.answer||v!==''&&Number(v)===Number(x.answer)
 if(ok){move(t+1);$('feedback').className='right';$('feedback').textContent='正确，已完成这一步。'}
 else{$('feedback').className='wrong';$('feedback').textContent='还差一点。'+lessons[p].rule+' 再试，或点「看这一步」核对计算。'}
}
$('clear').onclick=()=>{if(confirm('清空本机的演示数据与随堂记录？')){S={labs:{}};go(first)}}
$('prev').onclick=()=>go(route[route.indexOf(p)-1]);$('next').onclick=()=>go(route[(route.indexOf(p)+1)%route.length])
window.onhashchange=()=>{const n=parseRoute();if(lessons[n]&&p!==n)go(n)}
$('jump').onchange=e=>go(+e.target.value)
document.onkeydown=e=>{
 if(/SELECT|TEXTAREA|INPUT/.test(e.target.tagName)||e.key===' '&&e.target.tagName==='BUTTON'||$('zoom').open)return
 if(['ArrowLeft','ArrowRight',' '].includes(e.key)){e.preventDefault();if(e.key===' ')toggle();else $(e.key==='ArrowLeft'?'back':'forward').click()}
}
route.forEach((i,idx)=>{
 let l=lessons[i]
 if(!idx||lessons[route[idx-1]].ch!==l.ch){let h=document.createElement('h3');h.textContent=`第 ${l.ch} 章　${chapters[l.ch-1]}`;$('menu').append(h)}
 let b=document.createElement('button');b.id='nav'+i;b.innerHTML=`<span>${tag(i)}</span>${l.title}<i></i>`;b.onclick=()=>go(i);$('menu').append(b)
 $('jump').add(new Option(tag(i)+'  '+l.title,i))
})
let init=parseRoute()
go(lessons[init]?init:lessons[S.page]?S.page:first)

