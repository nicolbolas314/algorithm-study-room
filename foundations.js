
const basics=[
[1,'算法与五大特性','What is an algorithm?','2-10','6 3 9 2 9','-8 -3 -7 -1','2–10 个整数，模拟找最大值',
 '如果把“找最大的数”交给一个只会比较两个数的人，你会怎样写步骤？',
 '算法是一组解决问题的有限指令。先把第一个数记作当前最大值，再从第二个数开始逐个比较。只有新数更大才替换，扫到末尾就停。',
 '输入是给定的信息，可以有零个或多个。输出至少有一个。确定性要求每一步含义明确，可行性要求操作能实际完成，有穷性要求有限步后结束。把“遇到很大的数就停”改成“检查完最后一个数就停”，就消除了歧义。',
 '检查 n 个数，只比较 n−1 次。额外保存一个最大值和一个位置。',
 '写清输入、初始化、更新条件、停止条件和输出。遇到相同数时保留先出现的那个。',
 '所有数都是负数时，初值应选什么？','第一个数','0','数组长度','把 0 当初值可能输出不在数组里的数。',
 '读 6 时先记 6。3 没超过 6，9 超过 6 就更新。2 和末尾的 9 都不再改变记录。结果是 9，第一次出现在下标 2。',
 '橙色正在读，绿色是目前保留的位置。下标从 0 开始。'],
[1,'问题建模与求解','From problem to model','11-24','2 3 4;3 4 6;5','3 2 2;5 3 3;4','三件物品的重量。对应价值。容量。每件至多取一次。',
 '从三个物品里选一组，怎样区分“能装下”和“价值最高”？',
 '先确定问题类型。找某条记录是查找，将记录按键排好是排序，路径与连接属于图问题，距离和位置还可能属于几何问题。背包属于组合优化，要同时写决策、约束和目标。',
 '令 xᵢ 为 0 或 1。两行数组按相同下标保存重量和价值。逐一枚举八种选择，先检查总重，再用可行方案的价值更新记录。精确算法保证最优，近似算法通常给出误差保证，启发式规则可能只有经验效果。',
 'n 件物品有 2ⁿ 种取法。逐个方案从头求和，时间为 Θ(n·2ⁿ)。',
 '先列决策变量和范围，再写 Σwᵢxᵢ ≤ C、最大化 Σvᵢxᵢ。用小例子跟踪，检查可行性和代价。',
 '哪项决定背包方案是否可行？','总重不超过容量','价值比上一组高','先取最轻物品','先检查容量，再比较收益。',
 '只拿第 3 件价值 6。选前两件重 2+3=5，价值 3+4=7。全拿虽然价值 13，却违反容量约束。对照 P12，填表能避免反复求同一子问题。',
 '从左到右对应第 1、2、3 件，1 表示选取。'],
[1,'伪代码与次品称量','Pseudocode','25-34','9;5;1','8;7;-1','总数 3–12。次品编号从 1 起。偏重填 1，偏轻填 -1',
 '只知道一枚次品重量不同，第一次称量不平衡时，能直接扔掉较重的一边吗？',
 '自然语言容易理解，流程图显示分支，程序语言能运行，伪代码只保留关键操作。课件的次品题可把候选集合记作 C，等分出 X、Y 两组，余下为 Z。',
 '当 |C| > 2 时，令 k = ⌊|C|/3⌋，各取 k 枚放在天平两边。平衡就令 C ← Z，否则 C ← X∪Y。把排除的物品作为标准品。最后两枚时拿一枚和标准品比，若相同就选另一枚。每次候选数严格减少。',
 '每轮最多保留约 2/3 的候选，用天平的次数为 O(log n)。',
 '按“初始化 → 重复称量 → 更新候选 → 处理 1 或 2 枚”写伪代码。正确性的关键是次品始终留在候选集合中。',
 '两组等量但不平衡，确定为正品的是哪一组？','没上秤的那组','较重的一组','较轻的一组','次品可能偏重也可能偏轻，只能排除秤外的一组。',
 '9 枚中第 5 枚偏重。先称 1–3 与 4–6，不平衡，保留 1–6。再称 1、2 与 3、4，平衡，保留 5、6。最后用 5 和已知正品比较。',
 '改变次品编号和轻重，观察未上秤的第三组何时被保留。'],
[2,'顺序查找与平均代价','Counting comparisons','2-12','4 8 2 7 5;7;80','4 8 2 7 5;9;100','不同整数 2–10 个。本次查找目标。总体成功率 0–100（百分数）',
 '同样长的数组，为什么一次查找只要比较一次，另一次却要查到底？',
 '固定输入规模 n，时间随具体输入变化。最好情况目标在开头，最坏情况在末尾或不存在。评价算法还要考虑正确性、简明性、最优性和空间开销。',
 '假设成功时目标在各位置等可能，成功平均次数是 (1+…+n)/n。失败一定检查 n 个。设总体成功率为 p，用概率做加权平均，一次查找的实际次数与这个平均值可以不同。',
 'E = p(n+1)/2 + (1−p)n。最好 Θ(1)，最坏与该模型下的平均均为 Θ(n)，辅助空间 Θ(1)。',
 '先定义基本操作。求平均必须说明概率模型，不能只把最好、最坏相加除以 2。',
 '5 个元素，成功且各位置等可能，平均比较几次？','3','2.5','5','最后一个位置也要比较，故总和为 1+2+3+4+5。',
 '本次找到 7 需要比较 4 次。若成功率 80%，成功时平均 3 次，失败时 5 次，总体期望为 0.8×3+0.2×5=3.4 次。',
 '本次目标只影响上方扫描轨迹。成功率描述许多次查找的总体情况。'],
[2,'循环计数与空间复杂度','Counting operations','13-15','5','8','方阵阶数 n，取 2–10',
 '两个循环嵌套，内层每次都要执行 n 次吗？',
 '把基本操作选为一次元素相加。两个 n 阶矩阵相加要遍历每行每列。若只求含对角线的下三角部分，第 i 行只做 i 次。',
 '逐行写次数，再把它们加起来。空间要区分输入、结果和临时变量。新建整个结果矩阵要 n² 个位置，若允许覆盖原矩阵，循环变量只需常数个位置。',
 '完整方阵 n² 次，下三角 n(n+1)/2 次。它们同为 Θ(n²)，额外循环变量为 Θ(1)。',
 '先写内层次数，再写外层求和，最后化简取最高阶。若算输出存储要单独说明。',
 '内层次数依次为 1、2、3、4，一共多少次？','10','16','4','按行求和为 1+2+3+4。',
 '5 行，每行 5 次，共 25 次。只看下三角时累计为 1、3、6、10、15。两者相差 10 次，数量级仍相同。',
 '每个有颜色的小格代表一次基本操作。两块网格同步增加一行。'],
[2,'O、Ω 与 Θ','Asymptotic bounds','16-25','3 5 2','1 20 8','依次输入 a、b、c，研究 an²+bn+c。a 取 1–9，其余取 0–30。',
 '怎样用两个常数，把一条增长曲线夹在中间？',
 '对充分大的 n，若 f(n) ≤ Cg(n)，就有 f ∈ O(g)。若 f(n) ≥ cg(n)，就有 f ∈ Ω(g)。这里 c、C 均为正常数。上下界同时成立就是 Θ(g)。三种记号都能描述最好、平均或最坏代价。',
 '同除以正的 g(n) 后，看比值 f/g。趋于正的有限常数说明同阶，趋于 0 说明 f 增长更慢，趋于正无穷说明更快。极限不存在时还可以回到定义找界。',
 'n ≥ 1 时，a n² ≤ a n² + b n + c ≤ (a+b+c)n²。测几个点能帮助观察，覆盖所有 n 的不等式才给出结论。',
 '先写比较函数，再给出起点 n₀ 和上下界常数。最后说明满足哪一种定义。例如证明两段顺序执行的时间上界，设从 n₁、n₂ 起分别有 0 ≤ T₁ ≤ c₁f、0 ≤ T₂ ≤ c₂g。取 n₀ = max(n₁,n₂)，则 n ≥ n₀ 时，T₁ + T₂ ≤ (c₁ + c₂) max(f,g)，故总时间为 O(max(f,g))。',
 'n 属于 O(n²) 吗？','属于，但不是紧界','不属于','两者同阶','n≥1 时 n≤n²，而 n/n² 趋于 0。',
 '对 3n²+5n+2，取 n₀=1。把 5n 放大到 5n²，把 2 放大到 2n²，就有 3n² ≤ f(n) ≤ 10n²。故 f(n)=Θ(n²)。',
 '图中纵坐标是 f(n)/n²。水平线表示常数界，横坐标按 2 倍递增。'],
[2,'增长速度与规模','Growth rates','26-28','10','16','最大输入规模 n，取 4–20',
 '输入规模翻倍，计算量会比原来多多少？',
 '常见增长顺序为 1、log₂n、n、n log₂n、n²、n³、2ⁿ、n!。顺序描述充分大时的趋势，在很小的输入上可能发生交叉。',
 '固定次幂的多项式在规模翻倍时只乘一个常数。指数 2ⁿ 在 n 每增加 1 时就翻倍。机器快一倍，用同样时间做指数级枚举通常只能多处理一个元素。',
 '把 n 变为 2n，线性代价变为 2 倍，平方代价变为 4 倍，2ⁿ 变为原来的 2ⁿ 倍。',
 '比较增长率先看 n 的位置。n² 的指数固定，2ⁿ 的指数随 n 增大。',
 'n 从 10 变到 11，枚举全部子集的数量乘几？','2','4','11','每个旧子集都有加入和不加入新元素两种情况。',
 'n=10 时，n²=100，2ⁿ=1024。n=20 时，二者分别是 400 和 1048576。每个元素只有选或不选，方案数却会迅速增大。',
 '条长用 log₂(次数+1) 显示，右边给出实际次数，便于同时观察大数和小数。'],
[2,'递归、迭代与替换','Recurrences','29-39','5','7','输入 n，取 2–10。T(1)=1，T(n)=T(n−1)+n²。',
 '递归一直往下调用，总代价该从哪里开始加？',
 '递归必须有直接返回的基础情形和向它靠近的递归步骤。阶乘每次减少 1，朴素斐波那契还会反复计算同一个子问题。写递推式时，区分函数返回的数值和计算它花的时间。',
 '迭代法把 T(n−1) 继续展开，直到 T(1)，得到平方和。替换法则先猜结论，再将归纳假设代入。若 T(n−1) ≤ (n−1)³，则 T(n) ≤ (n−1)³+n² ≤ n³。最后一半项各至少为 (n/2)²，得到同阶下界。',
 'T(n)=1²+…+n²=n(n+1)(2n+1)/6=Θ(n³)。递归深度 n，循环累加只需常数个临时量。',
 '写初值、展开两步、写出通项、确定停止层，最后求和。T(n/3)+T(2n/3)+n 的规模不等，不能直接套标准主方法。',
 'T(n)=T(n−1)+n，T(1)=1，数量级为？','Θ(n²)','Θ(n)','Θ(n³)','1 到 n 的等差和为 n(n+1)/2。',
 'T(5)=T(4)+25=T(3)+16+25。到 T(1) 停止，从下往上得 1、5、14、30、55。',
 '沿表格向下展开，触及初值后再向上累计。'],
[2,'主方法与递归树','Master theorem','40-51','2 2 1 4','8 2 2 3','输入 a、b、d、树高 h。T(n)=aT(n/b)+nᵈ，n=bʰ。a 为 1–9，b 为 2–4，d 为 0–3，h 为 1–5。',
 'n/2 是子问题的规模，怎样从递推式读出子问题个数和缩小倍数？',
 'a 是每个结点发出的递归调用数，b 是规模的缩小倍数。第 i 层有 aⁱ 个结点，每个规模是 n/bⁱ。将该层的结点数乘单个结点代价，才能得到整层工作量。',
 '本实验限定额外工作为 nᵈ。比较 a 与 bᵈ，若 a 更大，叶层主导，得 Θ(n^(log_b a))。相等则各层同量，得 Θ(nᵈ log n)。更小则根层主导，得 Θ(nᵈ)。一般函数还要核对主定理的多项式差距和正则条件。',
 '易错题 T(n)=2T(n/2)+n log₂n。令 h=log₂n，各非叶层代价为 n·h、n·(h−1)、…、n。相加得 Θ(n log²n)。',
 '先圈出 a、b 和额外代价，再写每层代价与树高。课件第 49 张的附加对数不能直接丢掉。',
 '8T(n/2)+n² 中 a 与 b 是多少？','8 和 2','4 和 2','8 和 n/2','四个输出块各需两个乘积，递归 8 次，每块的阶数减半。',
 '输入 2 2 1 4 时，n=16。每层分别有 1、2、4、8、16 个结点，每层合计 16，共 80。这里取叶代价 T(1)=1。换成 7 2 2 3 就能对照 P05。',
 '每行是递归树的一层。块数超过 16 后按比例合并显示，结点数以文字为准。'],
[3,'分治与二分查找','Binary search','2-13','1 3 5 6 9 11 14 18;11','1 3 5 6 9 11 14 18;7','严格递增的整数序列。目标整数。长度 2–12。',
 '分成左右两段后，为什么有时只需要继续查其中一段？',
 '分治分为分解、求解、合并。小问题与原问题同型，能独立处理，规模足够小时可直接求解。二分查找利用有序性，比较中点后有一整侧可以排除，合并只需返回找到的位置。',
 '维护闭区间 [L,R]。取 m=⌊(L+R)/2⌋。目标大就令 L=m+1，小就令 R=m−1，相等则返回 m。若 L>R，目标不存在。每次都排除了已经查过的中点。',
 '最坏 T(n)=T(⌊n/2⌋)+Θ(1)=Θ(log n)。只递归一侧，所以 a=1、b=2。',
 '注明数组有序和下标起点，逐轮写 L、R、m 和比较结果。最后写返回位置或查找失败。',
 '二分查找的递推式中 a 等于几？','1','2','n/2','左右分成两段，但最多只搜索其中一段。',
 '下标从 0 开始。第一轮 m=3，值为 6。目标 11 更大。第二轮区间 [4,7]，m=5，正好找到。若输入没有排序，就不能按这个规则排除一半。',
 '每一行保留上一次的区间。绿色是仍需检查的范围，橙色是中点。'],
[3,'分治求最大值','Tournament','14-20','8 3 6 2 9 5 1 7','6 3 2 1 15 8 1','2–12 个整数。相邻两项比较，单项轮空。',
 '为什么找最大值要比较 n−1 次，而递归深度却只有约 log₂ n 层？',
 '把左右子序列各自的最大值拿来比较，较大者胜出。可以像淘汰赛一样自底向上做，某轮出现单数时最后一项直接晋级，不计比较。',
 '二等分时左右都要算，所以 a=2、b=2。合并两个结果只比一次。每次比较恰好淘汰一个候选，n 个数要淘汰 n−1 个。课件第 19 张的次品硬币题可用 F03 的称量法。',
 'n 为 2 的幂时，T(1)=0，T(n)=2T(n/2)+1。代入 T(n/2)=n/2−1 得 T(n)=n−1。',
 '把各轮胜者逐层写下，每轮比较次数相加。若要求最大值和最小值一起找，继续看 P01。',
 '32 个数取最大值需要比较几次？','31','32','5','5 是轮数，一共淘汰 31 个候选。',
 '第一轮得到 8、6、9、7，第二轮得到 8、9，第三轮得到 9。比较次数为 4+2+1=7。',
 '下方保留每轮胜者。轮空项直接进入下一层，不增加次数。']
].map(([ch,title,en,ref,data,extra,tip,why,idea,rule,cost,exam,q,a,b,c,ex,example,help])=>({ch:String(ch),title,en,ref,data,extra,tip,why,idea,rule,cost,exam,q,a,b,c,ex,example,help}))
const baseStart=lessons.length
lessons.push(...basics)
worked.push(...basics.map(x=>x.example))
const route=[...basics.map((_,i)=>baseStart+i),...Array.from({length:baseStart},(_,i)=>i)]


function teachBase(num,raw){
 const lessonsFrames=[],parts=raw.trim().split(/[;。\n]+/).map(s=>s.trim()),[a,b,c]=parts.map(nums),n=a.length
 check(parts.every(Boolean)&&parts.length===[1,3,3,3,1,1,1,1,1,2,1][num],'请检查组数，用分号分开各组。')
 function limit(v,min,max){check(Number.isInteger(v)&&v>=min&&v<=max,`请使用 ${min} 至 ${max} 之间的整数。`);return v}
 function scalar(arr,min,max){check(arr.length===1,'本组只需一个整数。');return limit(arr[0],min,max)}
 const stage=(title,desc,html,q='',answer='')=>lessonsFrames.push({title,desc,html:`<div class="foundation">${html}</div>`,q,answer:String(answer)})
 const strip=(labels,cursor)=>`<div class="milestones">${labels.map((x,i)=>`<span class="${i===cursor?'here':i<cursor?'past':''}">${x}</span>`).join('')}</div>`
 const panel=(title,text)=>`<div class="formula"><strong>${title}</strong>　${text}</div>`
 const blanks=(m)=>Array(m).fill('·')
 if([0,3,9,10].includes(num)){
  limit(n,2,num===0||num===3?10:12);a.forEach(x=>limit(x,-999,999))
 }
 if(num===0){
  let j=0,log=blanks(n)
  const view=i=>strip(['读入数组','保存首项','逐项比较','输出位置'],i<0?0:i===0?1:i===n?3:2)+cells(a,[i],a.map((_,k)=>i>=0&&j===k?'最大':''),i>=0?[j]:[])+table([['读入',...a],['当前最大',...log]])+panel('当前记录',i<0?'等待第一个数':`最大值 ${a[j]}　·　下标 ${j}　·　比较 ${Math.min(n-1,Math.max(0,i))} 次`)
  stage('输入与输出','输入一串整数，要返回最大值及它第一次出现的位置。',view(-1))
  log[0]=a[0];stage('初始化','用第一项初始化，负数也适用。',view(0),'当前最大值应设成多少？',a[0])
  for(let i=1;i<n;i++){
   let v=a[j];if(a[i]>v)j=i;log[i]=a[j]
   stage(`检查下标 ${i}`,`${a[i]} ${a[i]>v?'>':'≤'} ${v}，${j===i?'改写':'保留'}记录。`,view(i),`读到 ${a[i]} 后最大值是多少？`,a[j])
  }
  stage('停止并输出',`最大值 ${a[j]}，第一次出现在下标 ${j}。每次前进一步，有限次后一定结束。`,view(n),'一共比较了多少次？',n-1)
 }else if(num===1){
  check(n===3&&b.length===3,'恰好需要三件物品。');[...a,...b].forEach(x=>limit(x,1,99));let cap=scalar(c,1,297)
  let best=-1,who,record=indices(8).map(i=>[i.toString(2).padStart(3,'0'),...blanks(3)])
  const view=i=>note(`重量 [${a}]　价值 [${b}]　上限 ${cap}`)+table([['选择','重量','价值','判定'],...record],i>=0?[1,2,3].map(x=>`${i+1},${x}`):[],[`${who+1},0`])+panel('当前最优',who==null?'尚未检查方案':`${record[who][0]}　·　价值 ${best}`)
  stage('把选择写成三位数','每件都有取和不取两种选择，固定顺序后逐个检查。',view(-1))
  for(let i=0;i<8;i++){
   let bits=record[i][0],w=sum(a.map((v,j)=>v*bits[j])),v=sum(b.map((v,j)=>v*bits[j])),ok=w<=cap
   record[i]=[bits,w,v,!ok?'超重':v>best?'更新':'保留旧解']
   if(ok&&v>best){best=v;who=i}
   stage(`检查 ${bits}`,`总重 ${w} ${ok?'≤':'>'} ${cap}，${ok?'可行，比较价值 '+v:'超重，舍弃'}。`,view(i),`方案 ${bits} 可行填 1，否则填 0`,+ok)
  }
  stage('给出最优解',`选择 ${record[who][0]}，最大价值 ${best}。`,view(-1),'最大价值是多少？',best)
 }else if(num===2){
  let count=scalar(a,3,12),fake=scalar(b,1,count),sign=scalar(c,-1,1);check(sign!==0,'轻重只能填 1 或 -1。')
  let all=indices(count).map(i=>i+1),pool=all,log=[]
  function show(left=[],right=[],cmp=0){
   let y=cmp*14
   return cells(all,[],all.map(x=>pool.includes(x)?'候选':'正品'),indices(count).filter(i=>!pool.includes(i+1)))+
   `<svg class="balance" viewBox="0 0 440 150" text-anchor="middle"><path fill="#23455a" d="M220 29l-20 98h40z"/><path stroke="#23455a" stroke-width="5" d="M88 ${30+y} L352 ${30-y}"/><circle cx="220" cy="30" r="7" fill="#f2af49"/>${[left,right].map((side,i)=>`<g transform="translate(${i?352:88},${i?30-y:30+y})"><path d="M-76 66L0 0L76 66" fill="none" stroke="#60909a" stroke-width="2"/><rect x="-77" y="48" width="154" height="31" fill="#d3eee7" rx="10"/><text y="69">${side.join('  ')||'—'}</text></g>`).join('')}</svg>`+
   panel('候选集合',`{ ${pool.join(', ')} }`)+note(`称量记录　${log.join(' → ')||'尚未上秤'}`)
  }
  stage('等量分组','天平只显示两侧的相对轻重，不知道次品偏重还是偏轻。',show())
  while(pool.length>1){
   let k=Math.max(1,Math.floor(pool.length/3)),l=pool.slice(0,k),r=pool.length===2?[all.find(x=>!pool.includes(x))]:pool.slice(k,2*k)
   let last=pool.length===2,cmp=(+l.includes(fake)-Number(r.includes(fake)))*sign
   stage('放上天平',`左盘放 ${l}，右盘放 ${r}${last?'（已知正品）':''}。先看这两组的编号。`,show(l,r))
   pool=last?[pool[cmp?0:1]]:cmp?[...l,...r]:pool.slice(2*k)
   log.push(cmp===0?'平衡':cmp>0?'左重':'右重')
   stage(log.at(-1),last?(cmp?'左盘与正品不同，锁定左盘。':'左盘与正品相同，锁定另一枚。'):cmp?'次品在秤上，但两边都有可能。':'秤上全是正品，保留秤外候选。',show(l,r,cmp),`本轮${log.at(-1)}，还剩几枚候选？`,pool.length)
  }
  stage('只剩一枚',`第 ${pool[0]} 枚是次品，称量 ${log.length} 次。`,show(),'次品编号？',pool[0])
 }else if(num===3){
  check(new Set(a).size===n,'请使用互不相同的数。')
  let target=scalar(b,-999,999),pct=scalar(c,0,100),v=a.indexOf(target),end=v<0?n:v+1
  const view=i=>note(`目标 ${target}　·　成功率 ${pct}%`)+cells(a,[i],a.map((x,k)=>k<=i?(x===target?'找到':'×'):''),indices(n).filter(k=>k<i))+table([['位置',...indices(n)],['命中代价',...indices(n).map(x=>x+1)]])+panel('比较次数',`本次 ${Math.min(i+1,end)}　·　最好 1　·　最坏 ${n}`)
  stage('选基本操作','每次把目标与一个元素比较，计一次。',view(-1))
  for(let i=0;i<end;i++)stage(`第 ${i+1} 次比较`,`${a[i]} ${a[i]===target?'等于':'不等于'} ${target}，${v===i?'找到，停止。':i===n-1?'已经到末尾，查找失败。':'继续向右。'}`,view(i),`读到 ${a[i]} 时已比较几次？`,i+1)
  const avg=(n+1)/2,e=fmt(avg*pct/100+n*(1-pct/100))
  stage('成功时的平均次数',`(1 + … + ${n}) / ${n} = ${avg}。`,view(end-1),'只考虑成功且各位置等可能，平均几次？',avg)
  stage('加上失败概率',`${pct}% × ${avg} + ${100-pct}% × ${n} = ${e} 次。本次实际比较 ${end} 次。`,view(end-1))
 }else if(num===4){
  let m=scalar(a,2,10)
  function grid(r,tri){
   return `<div class="gridCase"><b>${tri?'下三角':'完整方阵'}</b><div style="grid-template-columns:repeat(${m},1fr)">${indices(m*m).map(k=>{let row=Math.floor(k/m);return `<i class="${tri&&k%m>row?'skip':row<r-1?'filled':row===r-1?'reading':''}"></i>`}).join('')}</div><b>${tri?r*(r+1)/2:r*m} 次</b></div>`
  }
  for(let r=0;r<=m;r++)stage(r?`第 ${r} 行`:'确定循环范围',r?`完整方阵多算 ${m} 次，下三角多算 ${r} 次，累计 1+…+${r}=${r*(r+1)/2}。`:'每访问一个有效格，做一次加法。浅灰色区域无需访问。',`<div class="gridPair">${grid(r,false)+grid(r,true)}</div>`,r?`到第 ${r} 行为止，下三角总共几次？`:'',r*(r+1)/2)
 }else if(num===5){
  check(n===3);let [u,v,w]=a;limit(u,1,9);limit(v,0,30);limit(w,0,30)
  let ns=[1,2,4,8,16,32,64],rat=ns.map(x=>u+v/x+w/x**2),hi=u+v+w,X=i=>54+i*54,Y=y=>153-120*(y-u)/Math.max(hi-u,1)
  ns.forEach((x,i)=>{
   let graph=`<svg class="plot" viewBox="0 0 424 200"><rect x="49" width="338" y="33" height="120" rx="4" fill="#e6f5ef"/>${[...new Set([hi,u])].map(v=>`<path d="M49 ${Y(v)}H387" stroke="#16836b" stroke-dasharray="4 3"/><text x="40" y="${Y(v)+5}" text-anchor="end">${v}</text>`).join('')}<path stroke="#285887" stroke-width="2.5" fill="none" d="${rat.map((r,j)=>(j?'L':'M')+X(j)+' '+Y(r)).join('')}"/>${rat.map((r,j)=>`<circle cx="${X(j)}" cy="${Y(r)}" r="${j===i?7:4}" fill="${j===i?'#db751d':'#285887'}"/><text x="${X(j)}" y="178" text-anchor="middle">${ns[j]}</text>`).join('')}<text x="395" y="178">n</text><text x="50" y="19">f(n) / n²</text></svg>`
   stage(`n = ${x}`,`比值为 ${u} + ${v}/${x} + ${w}/${x*x} ≈ ${fmt(rat[i])}。${i===6?'比值趋于 '+u+'，所以是 Θ(n²)。':''}`,graph+panel('常数界',`${u} ≤ f(n)/n² ≤ ${hi}　（n ≥ 1）`),i===1?'n 越来越大时，比值趋向哪个常数？':'',u)
  })
 }else if(num===6){
  const max=scalar(a,4,20)
  for(let i=2;i<=max;i++){
   let vals=[Math.log2(i),i,i*Math.log2(i),i*i,i**3,2**i]
   stage(`输入规模 ${i}`,`平方为 ${i*i}，指数为 ${2**i}。${i===4?'此时两者相等。':i>4?'指数已经超过平方。':''}`,`<div class="scaleBars">${vals.map((v,j)=>`<div><b>${['log₂ n','n','n log₂ n','n²','n³','2ⁿ'][j]}</b><span><i style="width:${100*Math.log2(1+v)/Math.log2(1+Math.max(max**3,2**max))}%"></i></span><b>${fmt(v)}</b></div>`).join('')}</div>`,i>2?`n = ${i} 时有几个子集？`:'',2**i)
  }
 }else if(num===7){
  let m=scalar(a,2,10),vals=blanks(m)
  let draw=i=>table([['规模','本层代价','递归到','返回的 T'],...indices(m).map(j=>[m-j,(m-j)**2,j===m-1?'初值':`T(${m-j-1})`,vals[j]])],[1,2,3,4].map(k=>`${i+1},${k}`))
  for(let i=0;i<m-1;i++)stage(`展开 T(${m-i})`,`T(${m-i}) = T(${m-i-1}) + ${(m-i)**2}。先求更小的子问题。`,draw(i))
  for(let i=m-1,r=0;i>=0;i--){
   let v=m-i;vals[i]=r+v*v
   stage(i===m-1?'到达初值':`回代 T(${v})`,i===m-1?'T(1)=1，停止递归。':`${r} + ${v}² = ${vals[i]}。`,draw(i),`T(${v}) 等于几？`,vals[i]);r=vals[i]
  }
 }else if(num===8){
  check(n===4);let [A,B,D,h]=a;limit(A,1,9);limit(B,2,4);limit(D,0,3);limit(h,1,5)
  let totals=indices(h+1).map(i=>A**i*B**((h-i)*D)),top=Math.max(...totals)
  const draw=i=>panel(`T(n) = ${A}T(n/${B}) + n${['⁰','¹','²','³'][D]}`,`n = ${B**h}，T(1) = 1`)+`<div class="levels">${totals.map((v,j)=>`<div class="${j===i?'selected':j>i?'dim':''}"><span>第 ${j} 层</span><div class="layerBar"><i style="width:${100*v/top}%;--cols:${Math.min(16,A**j)}"></i></div><b>${A**j} × ${B**((h-j)*D)} = ${v}</b></div>`).join('')}</div>`
  for(let i=0;i<=h;i++)stage(`第 ${i} 层`,`${A**i} 个子问题，每个规模 ${B**(h-i)}，每个代价 ${B**((h-i)*D)}。本层共 ${totals[i]}。`,draw(i),i?`第 ${i} 层有几个子问题？`:'',A**i)
  let power=['1','n','n²','n³'][D],exp=Math.log(A)/Math.log(B)
  stage('判断主导层',`总和 ${sum(totals)}。${A===B**D?'各层相等，Θ('+(D?power+' ':'')+'log n)':A>B**D?'叶层主导，Θ(n^(log'+['','','₂','₃','₄'][B]+' '+A+'))，指数约为 '+fmt(exp):'根层主导，Θ('+power+')'}。`,draw(h),'所有层的代价总和？',sum(totals))
 }else if(num===9){
  check(a.every((v,j)=>!j||v>a[j-1]),'二分查找要求输入严格递增的数组。')
  const goal=scalar(b,-999,999),rows=[]
  let l=0,r=n-1
  while(l<=r){
   let m=(l+r)>>1;rows.push([l,r,m]);if(a[m]===goal)break
   if(a[m]<goal)l=m+1;else r=m-1
  }
  function draw(i){return note(`目标 ${goal} · 下标从 0 开始`)+table([['下标',...indices(n)],['数组',...a],...rows.map(([l,r,m],j)=>[`轮 ${j+1}`,...a.map((v,k)=>j<=i&&k>=l&&k<=r?v:'·')])],rows.slice(0,i+1).map(([l,r,m],j)=>`${j+2},${m+1}`),rows.slice(0,i+1).flatMap(([l,r],j)=>indices(r-l+1).map(k=>`${j+2},${l+k+1}`)))}
  stage('初始化闭区间',`L = 0，R = ${n-1}。每次取中点向下取整。`,draw(-1))
  rows.forEach(([l,r,m],j)=>stage(`第 ${j+1} 轮`,`m = ⌊(${l}+${r})/2⌋ = ${m}。`+(a[m]===goal?`找到 ${goal}，返回下标 ${m}。`:`${a[m]} ${a[m]<goal?'<':'>'} ${goal}，${a[m]<goal?'L ← '+(m+1):'R ← '+(m-1)}。`),draw(j),`区间 [${l},${r}] 的中点下标？`,m))
  if(l>r)stage('区间为空',`L=${l} > R=${r}，不存在 ${goal}。`,draw(rows.length))
 }else{
  const rounds=[a],sums=[0]
  while(rounds.at(-1).length>1){
   let z=rounds.at(-1);rounds.push(indices(Math.ceil(z.length/2)).map(i=>Math.max(z[i*2],z[i*2+1]??-Infinity)));sums.push(sums.at(-1)+Math.floor(z.length/2))
  }
  rounds.forEach((row,i)=>stage(i?`第 ${i} 轮`:'初始序列',i?`本轮比较 ${sums[i]-sums[i-1]} 次，累计 ${sums[i]} 次。${row.length===1?'最大值为 '+row[0]+'。':''}`:'从左到右相邻配对，较大者进入下一轮。',`<div class="rounds">${rounds.map((r,j)=>`<div class="${i===j?'selected':''}">${r.map((v,k)=>`<span>${i>=j?v:'·'}</span>`).join('')}</div>`).join('')}</div>`+note(`累计比较 ${sums[i]} 次`),i?`第 ${i} 轮需要比较几次？`:'',sums[i]-sums[i-1]))
 }
 return lessonsFrames
}

