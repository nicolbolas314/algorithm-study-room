
// One stable coordinate system for the split and merge halves of the lesson.
function mergeCourse(input){
 const n=input.length,levels=[[[0,n]]],frames=[],moves=[],anchors=[]
 while(levels.at(-1).length<n){
  levels.push(levels.at(-1).flatMap(([i,j])=>{
   const m=Math.ceil((i+j)/2)
   return j-i<2?[[i,j]]:[[i,m],[m,j]]
  }))
 }
 const depth=levels.length-1,rows=levels.concat(levels.slice(0,-1).reverse()),values=rows.map(()=>[]),birth=rows.map(()=>[])
 const add=(title,desc,y,focus=[],sources=[],q='',answer='',from=[])=>{
  if(anchors.at(-1)?.y!==y)anchors.push({y,at:frames.length})
  frames.push({title,desc,y,focus,sources,q,answer:String(answer),from,html:''})
 }
 let count=0
 for(let y=0;y<=depth;y++){
  values[y]=input.slice();birth[y]=input.map(()=>frames.length)
  add(y?`分解 · 第 ${y} 层`:'从原数组出发',y===0?'从上往下看，先从中点切开。每个框内的数属于同一段。':y===depth?'每段只剩一个数，已经有序。接下来沿下半张图两两归并。':`得到 ${levels[y].length} 段。奇数长度时，左段比右段多一个。`,y,indices(n))
 }
 for(let y=depth+1;y<rows.length;y++){
  const prev=values[y-1],out=values[y]
  // A singleton at an uneven depth moves down unchanged.
  for(let [i,j] of rows[y])if(j-i===1){out[i]=prev[i];birth[y][i]=frames.length}
  for(let [i,j] of rows[y]){
   if(j===i+1)continue
   let m=Math.ceil((i+j)/2),l=i,r=m,k=i
   const stage=`归并 ${y-depth} · 下标 ${i}–${j-1}`
   while(l<m&&r<j){
    const u=prev[l],v=prev[r],src=[l,r],takeL=u<=v,idx=takeL?l++:r++
    out[k]=prev[idx];birth[y][k]=frames.length;count++
    add(stage,`第 ${count} 次比较，${u} ${u===v?'= ':takeL?'< ':'> '}${v}，${u===v?'相等先取左边的':'取'+(takeL?'左':'右')+'边的'} ${out[k]}。`,y,[k],src,`段首是 ${u} 和 ${v}，下一个写入哪个数？`,out[k],[idx]);k++
   }
   const rest=[]
   while(l<m||r<j){const idx=l<m?l++:r++;rest.push(idx);out[k]=prev[idx];birth[y][k++]=frames.length}
   add(stage,`一边已空，直接接上 ${rest.map(h=>prev[h]).join('、')}。当前有序段 [${out.slice(i,j)}]。`,y,rest.map((_,h)=>k-rest.length+h),rest,'','',rest)
  }
 }
 add('归并完成',`结果 [${values.at(-1)}]，共比较 ${count} 次。沿连线可以回看每一组的来源。`,2*depth,indices(n))
 const stride=Math.max(46,Math.min(80,532/n)),box=Math.min(50,stride-10),H=60,W=100+n*stride,center=(i,j)=>(i+j)*stride/2+86
 const x=(y,k)=>{const [i,j]=rows[y].find(([i,j])=>i<=k&&k<j);return center(i,j)+(k-(i+j-1)/2)*box}
 let links='',layers=''
 rows.forEach((groups,y)=>{
  const py=24+y*H
  const label=!y?'原数组':y<depth?'拆分 '+y:y===depth?'单元素':'归并 '+(y-depth)
  layers+=`<g class="layer" data-y="${y}"><text x="36" y="${py+5}" class="row-label">${label}</text>`
  for(let [i,j] of groups){
   const cx=center(i,j),width=(j-i)*box
   if(y)for(let [a,b] of rows[y-1])if(a<j&&b>i){
    const px=center(a,b)
    links+=`<path data-link="${y}" data-start="${Math.max(a,i)}" data-end="${Math.min(b,j)}" d="M${px} ${py-H+17} C${px} ${py-27} ${cx} ${py-33} ${cx} ${py-17}"/>`
   }
   layers+=`<rect class="segment" x="${cx-width/2}" y="${py-17}" width="${width}" height="34" rx="8"/>`
   for(let k=i;k<j;k++){
    const xx=x(y,k)
    layers+=`<g class="digit" data-place="${k}" data-birth="${birth[y][k]}" transform="translate(${xx},${py})"><rect x="${1-box/2}" y="-16" width="${box-2}" height="32" rx="6"/><text y="5" style="--glyph:${String(values[y][k]).length>3?12:16}px">${values[y][k]}</text></g>`
   }
  }
  layers+='</g>'
 })
 const markup=`<div class="merge-canvas"><svg viewBox="0 0 ${W} ${rows.length*H-12}" style="--min:${Math.max(n*26+60,335)}px;max-width:${W*1.18}px" text-anchor="middle" aria-label="归并排序完整拆分与合并过程"><g class="wires">${links}</g>${layers}</svg></div>`
 frames.map(f=>{f.html=markup})
 frames.depth=depth;frames.anchors=anchors
 return frames
}
function paintMerge(scene,f,prior){
 const layers=[...scene.querySelectorAll('.layer')],next=F[t+1]
 for(let [y,g] of layers.entries()){
  g.querySelector('.row-label').onclick=practice?null:()=>move(F.anchors[y].at)
  g.classList.toggle('thisrow',y===f.y)
  g.classList.toggle('future',y>f.y)
  g.querySelectorAll('.digit').forEach((cell,k)=>{
   let visible=+cell.dataset.birth<=t,active=y===f.y&&f.focus.includes(k)
   let source=y===f.y-1&&f.sources.includes(k)
   let pick=practice&&next?.q&&y===next.y-1&&next.sources.includes(k)
   cell.setAttribute('class','digit'+(!visible?' waiting':'')+(active?' output':'')+(source?' compared':'')+(pick?' choose':''))
   if(pick)cell.onclick=()=>{$('answer').value=cell.textContent;$('task').requestSubmit()}
   else cell.onclick=practice?null:()=>move(+cell.dataset.birth)
  })
 }
 scene.querySelectorAll('[data-link]').forEach(link=>{
  let y=+link.dataset.link
  link.setAttribute('class',y>f.y?'pending':y===f.y&&[...f.sources,...f.focus].some(k=>k>=+link.dataset.start&&k<+link.dataset.end)?'live':'')
 })
 if(t===prior+1&&!matchMedia('(prefers-reduced-motion: reduce)').matches)f.from.forEach((idx,i)=>{
  let src=layers[f.y-1].querySelectorAll('.digit')[idx],to=layers[f.y].querySelectorAll('.digit')[f.focus[i]]
  let dx=src.transform.baseVal[0].matrix.e-to.transform.baseVal[0].matrix.e
  to.querySelector('text').animate([{transform:`translate(${dx}px,-60px)`},{transform:'translate(0,0)'}],{duration:330,easing:'ease-out'})
 })
}


// Preserve the layout of every node across forward, backward and scrub operations.
let treeShots=[]
function tree(nodes,current){
 let shot={nodes,count:nodes.length,current,bad:new Set(nodes.filter(n=>n.bad).map(n=>n.i))}
 return `<!--tree${treeShots.push(shot)-1}-->`
}
function layoutTree(frames){
 if(!treeShots.length)return
 const all=treeShots[0].nodes,children=new Map(),xs=[],ys=[]
 for(let n of all){children.set(n,[]);if(n.parent)children.get(n.parent).push(n)}
 let next=0
 function place(n,d){
  ys[n.i]=d*58+23
  const kids=children.get(n).map(c=>place(c,d+1))
  return xs[n.i]=kids.length?(kids[0]+kids.at(-1))/2:next++*84+43
 }
 place(all[0],0)
 let W=next*84+2,H=Math.max(...ys.filter(Boolean))+25
 const scaffold=`<div class="wrap treebox"><svg class="tree" style="width:${W}px" viewBox="0 0 ${W} ${H}" text-anchor="middle" font-size="12">${all.map(n=>`<g data-node="${n.i}">${n.parent?`<path d="M${xs[n.parent.i]} ${ys[n.parent.i]+19} C${xs[n.parent.i]} ${ys[n.i]-26} ${xs[n.i]} ${ys[n.i]-32} ${xs[n.i]} ${ys[n.i]-19}" stroke-width="1.6" stroke="#96adbb"/>`:''}<g transform="translate(${xs[n.i]},${ys[n.i]})"><rect x="-39" y="-19" width="78" height="38" rx="8"/><text y="-3">${n.no??n.i} · ${n.label}</text><text y="12">${n.info||''}</text></g></g>`).join('')}</svg></div>`
 frames.tree=scaffold
 let prev=null
 for(let f of frames){
  f.html=f.html.replace(/<!--tree(\d+)-->/,(_,i)=>{
   let {count,current,bad}=treeShots[+i],path=new Set()
   for(let u=current;u;u=u.parent)path.add(u.i)
   f.branch={count,active:current.i,bad,path}
   return '<div class="treeplace"></div>'+note(`累计 ${count} 个结点　·　红色为剪枝`)
  })
  if(!f.branch){f.branch={count:0,active:0,bad:new Set(),path:new Set()};f.html=pair(f.html,'<div class="treeplace"></div>'+note('先归约矩阵，再展开根结点'))}
  if(!f.html.startsWith('<div class="pair">')&&prev&&f.html.startsWith('<div class="treeplace">')){
    f.html=prev+f.html
  }
  if(f.html.includes('<div class="treeplace">'))prev=f.html.split('<div class="treeplace">')[0]
 }
 treeShots=[]
}
function paintTree(scene,f){
 const target=scene.querySelector('.treeplace')
 if(!target)return
 if(!target.firstChild)target.innerHTML=F.tree
 let {count,active,bad,path}=f.branch
 target.querySelectorAll('[data-node]').forEach(g=>{
  const i=+g.dataset.node
  g.onclick=i<=count&&!practice?()=>{let idx=F.findIndex(f=>f.branch?.count===i);if(idx>=0)move(idx)}:null
  const state=i>count?'hiddenNode':(i===active?'now ':'')+(bad.has(i)?'cut':path.has(i)?'route':'seen')
  if(g.getAttribute('class')!==state)g.setAttribute('class',state)
 })
}
function reconcile(old,src){
 if(old.nodeType!==src.nodeType||old.nodeName!==src.nodeName){old.replaceWith(src.cloneNode(true));return}
 if(old.nodeType!==1){if(old.nodeValue!==src.nodeValue)old.nodeValue=src.nodeValue;return}
 if(old.classList.contains('treeplace')&&src.classList.contains('treeplace'))return
 for(const attr of old.getAttributeNames())if(!src.hasAttribute(attr))old.removeAttribute(attr)
 for(const {name,value} of src.attributes)if(old.getAttribute(name)!==value)old.setAttribute(name,value)
 while(old.childNodes.length>src.childNodes.length)old.lastChild.remove()
 src.childNodes.forEach((el,i)=>{if(old.childNodes[i])reconcile(old.childNodes[i],el);else old.append(el.cloneNode(true))})
}
function followWithin(box,el,animate){
 if(!el||!box)return
 const a=box.getBoundingClientRect(),b=el.getBoundingClientRect()
 const delta=(lo,hi,left,right,size)=>left<lo-1||right>hi+1?(left+right)/2-lo-size/2:0
 let dx=delta(a.left,a.right,b.left,b.right,box.clientWidth),dy=delta(a.top,a.bottom,b.top,b.bottom,box.clientHeight)
 if(dx||dy)box.scrollBy({left:dx,top:dy,behavior:animate?'smooth':'instant'})
}
function paintFrame(f,prior){
 const scene=$('scene'),fresh=scene.frames!==F
 if(fresh){
  scene.frames=F;scene.replaceChildren();scene.dataset.id=p
  scene.className='';scene.style.minHeight=''
  if(F.tree&&innerWidth>=1000&&F.tree.length<11500){
   scene.classList.add('fit-all');$('fitTree').textContent='原始大小'
  }
  scene.classList.toggle('is-merge',p===1)
  if(p===1)scene.innerHTML=f.html
 }
 scene.classList.toggle('training',practice)
 const smooth=!fresh&&Math.abs(prior-t)===1&&!matchMedia('(prefers-reduced-motion: reduce)').matches
 if(p===1){
  paintMerge(scene,f,smooth?prior:-5)
  followWithin(scene.querySelector('.merge-canvas'),scene.querySelector('.output'),smooth)
 }else{
  const temp=document.createElement('div');temp.innerHTML=f.html
  scene.querySelectorAll('[data-pick]').forEach(x=>{x.onclick=null;delete x.dataset.pick})
  if(fresh)scene.append(...temp.childNodes)
  else{
   while(scene.childNodes.length>temp.childNodes.length)scene.lastChild.remove()
   temp.childNodes.forEach((el,i)=>{if(scene.childNodes[i])reconcile(scene.childNodes[i],el);else scene.append(el.cloneNode(true))})
  }
  if(f.branch)paintTree(scene,f)
  scene.querySelectorAll('.wrap').forEach(w=>followWithin(w,w.querySelector('.now rect,td.hot'),smooth))
 }
}
function timeline(){
 const bar=$('stages')
 bar.replaceChildren()
 let marks=[]
 if(p===1){
  marks=F.anchors.map(({at,y})=>[at,y===0?'原数组':y<F.depth?'拆分 '+y:y===F.depth?'单元素':'归并 '+(y-F.depth)])
 }else{
  const s=F.map(x=>x.title)
  let titles=p===2||p===3?/^取出主元/:p===6?/^确定 /:p===11?/^前 \d+ 件 · 容量 1$/:p===12?/^c\[\d+,1\]/:p===13?/^区间 1…/:p===14?/^加工任务/:null
  if(titles)marks=s.flatMap((title,i)=>titles.test(title)?[[i,title.replace(/ · .*/,'').replace(/c\[(\d+),1\]/,'第 $1 行')]]:[])
  if(!marks.length||marks.length>9)marks=[]
  if(marks.length&&marks[0][0]!==0)marks.unshift([0,'开始'])
 }
 if(p>=baseStart&&F.length<=8)marks=F.slice(0,-1).map((f,i)=>[i,f.title]);
 if(!marks.length)marks=[[0,'开始']]
 marks.push([F.length-1,p===1?'看全图':'看结果'])
 for(const [idx,title] of marks){
  let b=document.createElement('button');b.textContent=title;b.dataset.at=idx
  b.onclick=()=>move(idx);bar.append(b)
 }
 $('fitTree').hidden=!F.tree
 $('fitTree').textContent='适应宽度'
}
function activeStage(){
 let current
 for(let b of $('stages').children){b.disabled=practice;b.classList.toggle('reached',t>=+b.dataset.at);b.classList.remove('here');if(t>=+b.dataset.at)current=b}
 if(current){current.classList.add('here');followWithin($('stages'),current,false)}
}
document.getElementById('fitTree').onclick=()=>{
 let fit=$('scene').classList.toggle('fit-all')
 $('fitTree').textContent=fit?'原始大小':'适应宽度'
}


function traceSteps(){
 const target=$('trail')
 target.hidden=p===1
 if(p===1)return
 if(target.frames!==F){
  target.frames=F
  target.innerHTML='<h3>连续步骤</h3><div class="flow-list"></div>'
  let list=target.lastChild
  for(let [idx,f] of F.entries()){
   let b=document.createElement('button');b.onclick=()=>move(idx)
   b.innerHTML=`<span>${idx+1}</span><strong>${f.title}</strong><div>${f.desc}</div>`
   list.append(b)
  }
 }
 const list=target.lastChild
 for(let [idx,el] of [...list.children].entries()){
  el.hidden=practice&&idx>t
  el.className=idx===t?'chosen':idx>t?'later':''
 }
 let active=list.children[t]
 list.scrollTo({top:active.offsetTop-list.clientHeight*.38,behavior:timer&&matchMedia('(prefers-reduced-motion: no-preference)').matches?'smooth':'instant'})
}

