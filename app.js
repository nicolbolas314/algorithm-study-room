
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
 $('goal').textContent=l.why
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

