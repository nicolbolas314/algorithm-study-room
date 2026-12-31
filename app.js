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
const parseRoute=()=>{if(location.hash==='#final')return finalId;let r=location.hash.match(/^#r([1-7])$/i);if(r)return reviewId(r[1]);let c=location.hash.match(/^#c([1-7])$/i);if(c)return chapterId(c[1]);let m=location.hash.match(/^#([fp])(\d+)$/i);if(!m)return -1
 let x=Number(m[2])-1,isF=m[1].toLowerCase()==='f'
 return x>=0&&x<(isF?basics.length:baseStart)?(isF?baseStart:0)+x:-1}
const introductions=[
['怎样把一道题变成可以执行的步骤？','算法是一组明确、可行、能在有限步内结束的指令。题目告诉我们想得到什么，设计算法则要说明从哪些已知条件出发，每一步如何走到答案。','读题时先辨认输入和输出，再看要求是找到一个可行方案、列出全部方案，还是从中选出最优方案。目标不同，停止的时机也不同。','明确目标|把条件写成约束|写出步骤并检验','背包容量为 5，三件物品分别重 2、3、4，价值为 3、4、6。','用 1 表示取，0 表示不取。要找一个能装下的方案，001 就够了。要找最大价值，还得比较其他可行组合。110 重 5，价值 7，比单拿第三件好。','先看找最大值的步骤是否明确，再用背包练建模，最后用称量练习如何把判断写进伪代码。'],
['怎样知道一个算法在数据变多后还快不快？','算法分析研究输入规模 n 增大时，运算次数和所需空间怎样增长。先选一种有代表性的基本操作，再数它执行了多少次。','循环可以逐层求和，递归要先写递推式。比较同一规模下的不同输入时，要分清最坏情况与平均情况，算平均值还要知道各种输入的概率。','确定规模和操作|列求和式或递推式|判断增长阶','在 8 个互不相同的数里顺序查找一个目标。','第一位命中只比 1 次，找不到要比 8 次。若保证成功且各位置等可能，平均比较 (1 + 2 + … + 8) / 8 = 4.5 次。换成 n 个数就是 (n + 1) / 2 次，仍为 Θ(n)。','先练计数，再用 O、Ω、Θ 描述增长速度。遇到递归，先学展开与替换，再用主方法快速判断。'],
['分治法是什么？为什么拆开后反而好算？','分治法把大问题分成规模更小、形式相同的子问题。对子问题继续用同一方法，直到小到能直接求解，再把答案逐层合回去。','当子问题能独立求解、规模不断缩小，而且合并代价可控时，适合考虑分治。如果同一个子问题被反复计算，可以考虑第 5 章的动态规划。','分解成更小的问题|递归求解，遇到边界停止|合并子问题的答案','把 6、3、2、1 按从小到大排列。','先拆成 [6, 3] 和 [2, 1]，再拆到单个数。单个数天然有序，先合成 [3, 6] 和 [1, 2]。比较两段的段首，依次取走 1、2，接上 3、6。两段都有序，所以每次只看段首就够了。','分成两半不代表要算两次。二分查找只搜一边，求最大值要算两边。接着对照归并和快排，看主要工作发生在拆分时还是合并时。'],
['每一步都选眼前最好的，最后一定最优吗？','贪心法按某个标准逐步做选择，每次确定一部分答案，之后不再撤销。关键是要证明这一步选完，仍然能得到一个全局最优解。','求最优解时，先检验贪心选择性质和最优子结构。常用交换法证明，试着把某个最优解的第一步换成贪心选择，看能否保持可行且结果不变差。','确定选择标准|选出可行的最优候选|缩小问题并重复','背包容量 4。甲重 3、价值 6，乙重 4、价值 7。','甲每单位价值 2，高于乙的 1.75。允许拆分时，先拿甲再拿四分之一件乙，价值 7.75。若只能拿整件，先拿甲就只能得到 6，单拿乙却有 7。能否拆分决定了这个选择是否可靠。','从分数背包开始，再对照 Dijkstra、Prim 和 Kruskal 各自在比较什么。最后看删数和作业调度如何证明一次选择是安全的。'],
['动态规划为什么要先算一张表？','动态规划把一类小问题的答案记下来，让后面的问题直接使用。表里每个格子对应一个状态，状态转移方程说明如何从已知答案得到新答案。','当不同选择会反复遇到同一子问题，而且最优解可以由相应子问题的最优解构成时，适合用动态规划。状态必须保留会影响后续选择的信息。','定义状态和边界|列出选择，写转移式|按依赖填表，回推方案','仍用容量 4 的背包，甲重 3、价值 6，乙重 4、价值 7，每件最多取一次。','定义 F(i,c) 为只用前 i 件、容量为 c 时的最大价值。考虑乙，不拿就保留 F(1,4) = 6，拿就得到 7 + F(1,0) = 7。两者取大，F(2,4) = 7。两种选择都查上一行，避免重复拿乙。','背包按物品和容量填表，公共子序列按两个前缀填表，矩阵连乘按区间长度填表。章末的两机调度再看 Johnson 排序规则。'],
['怎样系统地试遍方案，又少走冤枉路？','回溯法把选择过程画成状态空间树。从根开始沿一条分支往深处试，遇到冲突或不可能改进当前答案时，撤销最近的选择，回到上层试别的分支。','排列、组合、着色等问题能逐步构造方案，而且中途能判断部分方案是否还有希望，就适合回溯。求一个解可以找到就停，求全部解必须继续搜索。','按顺序试一个选择|检查约束或界限|深入搜索或撤销重试','在 4 × 4 棋盘上逐行放皇后，第一行先放在第 1 列。','第二行第 1 列同列，第 2 列同斜线，先试第 3 列。这时第三行四列都被攻击。退回第二行，撤销第 3 列，改试第 4 列。第一行的皇后仍然保留。','先用皇后和着色看冲突怎样剪枝，再看背包如何用价值上界排除可行但不可能更优的方案。'],
['有很多分支还可以继续，应该先算哪一个？','分枝限界法把待扩展的结点保存在活结点表中。分枝产生新的候选，限界估计每个候选最多能有多好。本章用优先队列，先扩展最有希望的结点。','适合能算出有效界限的最优化问题。求最大值时优先看上界大的结点，求最小值时优先看下界小的结点。界限越紧，越容易提前排除分支。','生成子结点|计算界限并剪枝|从活结点表选下一项','背包已有一个价值为 15 的可行方案，三个待选结点的价值上界是 14、18、16。','上界 14 的分支即使达到极限也赢不了 15，可以剪掉。先展开上界 18 的结点。若找到价值 17 的可行方案，原来上界 16 的结点也能剪掉。注意，上界 18 并不保证能装出 18。','对照上一章，回溯沿当前分支深入，这里从全部活结点中挑选。先看背包怎样用上界，再看旅行商为什么反过来选最小下界。']
]
const chapterId=c=>lessons.length+Number(c)-1
const byChapter=c=>route.filter(i=>Number(lessons[i].ch)===c)
const reviews=[
[
'先看题目要交什么。写算法要给出明确步骤，建模要列变量、约束和目标，问最少称几次则要先确定一次称量能排除哪些可能。',
'本章各行以课堂例题为准。n 表示元素数、物品数或待称物品数。',
[
['顺序求最大值','Θ(n)，比较 n−1 次','非空序列，只需要最大值','要求说明算法特性时，写清初值、更新条件和停止条件。'],
['枚举取舍方案','Θ(n·2ⁿ)，逐方案重新求和','每件选或不选，规模小','要求列出所有方案时，先写 0/1 向量，再排除超重组合。'],
['次品称量','O(log n) 次称量','有一件次品，每轮能排除固定比例的可能','偏重偏轻未知时，分别记录两种可能，再按天平结果排除。']
],
['输入全为负数，求最大值时能把初值写成 0 吗？','不能。用第一个元素初始化，再比较余下 n−1 个。0 可能根本不在序列里。'],
['找到了一个装得下的背包方案，可以停吗？','只求可行解就可以。若求最大价值，还要比较其他方案，或证明它们都不可能更好。']
],[
'先看表达形式。循环数执行次数，递归写递推式，要求证明渐近关系就找常数和起点。',
'本章比较分析方法。时间一栏给出例题结论，O、Ω、Θ 分别表示渐近上界、下界和紧确界。',
[
['顺序查找','最好 Θ(1)，最坏 Θ(n)','无序表逐项比较','已知成功率 p 且成功位置等可能，用 p(n+1)/2 + (1−p)n 算平均次数。'],
['循环计数','下三角 Θ(n²)','内层次数随外层变化','内层走 1 到 i，就写 1 + 2 + … + n，不能直接当成 n² 次。'],
['渐近界证明','3n²+5n+2 ∈ Θ(n²)','要证明同阶或给出上下界','n ≥ 1 时，原式在 3n² 与 10n² 之间。写出两个常数和起点。'],
['增长率比较','Θ(n²) 的典型模型 T(n)=n²','比较规模变化的影响','看到规模翻倍，求 T(2n)/T(n)。平方模型得 4，线性模型得 2。'],
['展开与替换','T(n−1)+n² → Θ(n³)','规模每次减一，或能逐层求和','先展开到边界，累加平方项。题目要验证猜想时用归纳法。'],
['主方法','a=bᵈ 时 Θ(nᵈ log n)','T(n)=aT(n/b)+Θ(nᵈ)，a≥1，b>1','比较 a 与 bᵈ。小于时为 Θ(nᵈ)，大于时为 Θ(n^(log_b a))。']
],
['T(n)=2T(n/2)+n 和 T(n)=T(n−1)+n 能套同一个公式吗？','前者用主方法，a=b=2，d=1，得 Θ(n log n)。后者逐次减一，累加 1 到 n，得 Θ(n²)。'],
['两层循环就一定是平方阶吗？','不一定。若外层 n 次，内层每次从 1 倍增到 n，每轮只做常数工作，总时间为 Θ(n log n)。']
],[
'先看目标是定位、选出一个排名，还是把所有数排好。再看每次划分后有几个子问题需要继续求解。',
'n 表示元素个数，矩阵题中表示方阵阶数。平均、期望和最坏情况要分开写。',
[
['二分查找','最坏 Θ(log n)','有序数组，可按下标访问','找给定值的位置。比较中点后只保留一边，递推式中 a=1。'],
['分治求最大值','Θ(n)，比较 n−1 次','只求最大值','两边的冠军都得算，最后再比一次。'],
['同时求最大最小值','Θ(n)，偶数时 3n/2−2 次','要两个极值且希望少比较','先两两配对，大者争最大，小者争最小。'],
['归并排序','Θ(n log n)','完整排序，要求稳定或合并有序段','看见逐层合并就从叶子往上写。相等先取左段。'],
['快速排序','平均 Θ(n log n)，最坏 Θ(n²)','完整排序，题目给主元或左右指针','先划分再排两侧。每次首元都是最小值时会退化。'],
['快速选择','随机主元期望 Θ(n)，最坏 Θ(n²)','只求第 k 小，无需全排序','主元排第 r。若 k>r，在右段找第 k−r 小。'],
['Strassen','Θ(n^(log₂7))，约 n²·⁸⁰⁷','两个方阵相乘，可递归分块','题目出现七个乘积或问减少乘法次数，写 7T(n/2)+Θ(n²)。']
],
['无序数组里找第 8 小，主元排第 7。下一步排哪边？','用快速选择，只在右边找第 1 小。若要求完整的快速排序结果，左右两边都要处理。'],
['题目说“每次减半”，能直接写 Θ(log n) 吗？','不能。二分只查一半，每层常数工作。归并两半都要排，每层合并共 Θ(n)，总计 Θ(n log n)。']
],[
'图题先圈出目标。求从某点出发的距离看路径总长，求连通全图的最小费用看所选边的总权重。其他题先问局部选择能否安全地保留。',
'V 是顶点数，E 是边数。n 为物品、数字或作业数，k 为删除位数。复杂度随实现方式变化。',
[
['分数背包','排序 O(n log n)，扫描 O(n)','物品可拆分，收益按比例计算','按单位价值降序装。看到整件取舍，先排除这个规则。'],
['Dijkstra','邻接矩阵 Θ(V²)','边权非负，单源最短路径','从 A 到各点最短，更新时比较 d[u]+w(u,v)。'],
['Prim','邻接矩阵 O(V²)','连通无向图，逐点扩展一棵树','指定起点，反复挑跨越树内外的最轻边。'],
['Kruskal','边排序与并查集 O(E log E)','连通无向图，按边合并分量','给出边表或要求按权排序，跳过会成环的边。'],
['删数','反复扫描最坏 O(kn)，单调栈 O(n)','删除 k 位，其余数字顺序不变','求剩余数最小，删第一处下降的前一位。没有下降就删末位。'],
['带时限作业','直接寻找空位 O(n²)','每项耗时一单位，有截止时间和收益','最大化按时完成的收益，按收益降序，尽量往后排。']
],
['修路让所有村庄连通且总造价最低，用 Dijkstra 吗？','用最小生成树。Prim 和 Kruskal 都能做。若改问从医院到各村的最短距离，非负边权下可用 Dijkstra。'],
['容量 4，甲重 3 值 6，乙重 4 值 7。总是先拿甲吗？','允许拆分时先拿甲，再拿四分之一件乙。整件时拿乙更好，按单位价值贪心会错。']
],[
'先问表格的一个格子代表什么。物品和容量、两个前缀、一段区间分别对应三种状态。两机流水调度单独识别。',
'C 为整数容量，m、n 为序列长度或相应问题规模。0/1 背包的 nC 依赖容量数值，是伪多项式时间。',
[
['0/1 背包','Θ(nC)','每件最多一次，重量为整数，容量适合填表','画物品 × 容量表。选与不选都查上一行。'],
['最长公共子序列','Θ(mn)','两个序列，允许跳过字符，顺序不变','画前缀表。末尾相同取左上加一，不同取上、左较大值。'],
['矩阵连乘','Θ(n³)','n 个矩阵次序固定，可改变括号','最少标量乘法次数。按区间长度填表，枚举最后断点。'],
['两机流水调度','Johnson 排序 O(n log n)，逐轮找最小 O(n²)','每项先过机器一再过机器二，最小化总完工时间','使用 Johnson 规则。最小工时在机器一就靠前排，在机器二就靠后排。']
],
['题目都写“矩阵乘法”，怎么区分 Strassen 和矩阵连乘？','两个矩阵要算乘积，指定七次分块乘法就用 Strassen。多个矩阵只求最省运算的括号方案，用区间动态规划。'],
['两个字符串要找最长连续公共片段，能照搬 LCS 吗？','不能。公共子序列允许跳过字符。连续子串遇到不匹配时，当前公共后缀长度要归零，最后取全表最大值。']
],[
'题目要求画状态空间树、按深度优先列尝试顺序或写撤销步骤时，先确定一层决定什么，再写哪些分支可以提前剪掉。',
'下表给出常用搜索规模和实现条件，忽略画图和输出方案的耗时。完整方案数、实际访问的结点数和运行时间是三个不同的量。',
[
['N 皇后','至多 n! 个排列。枚举未用列并常数时间判冲突时 O(n!)','每行每列各放一枚，不能同斜线','一层定一行。列或斜线冲突就剪枝，试完退回上一行。'],
['图的 m 着色','至多 mⁿ 个方案。每次扫邻接矩阵一行时 O(n·mⁿ)，m≥2','n 个顶点，用 m 种颜色，相邻异色','一层定一个顶点。只检查已经着色的邻居。'],
['0/1 背包回溯','至多 2ⁿ 个叶子。每结点线性算界时 O(n·2ⁿ)','整件取舍，按深度优先搜索最优值','左取右舍。超重剪枝，乐观上界不超过当前最好值也可剪枝。']
],
['4 皇后完整排列有 24 种，能把 24 当成状态树总结点数吗？','不能。若只排除重复列，含根的完整排列树共有 1+4+12+24+24=65 个结点。计算实际比例时还要说明冲突结点是否计入。'],
['图着色找到一组合法配色后要继续吗？','题目只要一种可行方案就停。若要求所有方案或总数，要退回去继续试其他颜色。']
],[
'先分清目标是最大还是最小，再看活结点表按什么顺序取结点。最大化看上界，最小化看下界。题目指定队列规则时遵照题意。',
'最坏情况按未有效剪枝估算。背包有 n 件物品，旅行商有 n 座城市。时间上界包含算界和维护优先队列的代价。',
[
['0/1 背包分枝限界','最多 2ⁿ 个叶子。线性算界、二叉堆时 O(n·2ⁿ)','整件取舍，最大化总价值','优先扩展 UB 最大的活结点。UB ≤ 已知最好可行价值时剪枝。'],
['旅行商分枝限界','固定起点至多 (n−1)! 条回路。每个子结点做矩阵归约时 O(n²·(n−1)!)','每城访问一次并回到起点，最小化总路程','优先扩展 LB 最小的活结点。LB ≥ 已知最短完整回路长度时剪枝。']
],
['同样是 0/1 背包，考场上选哪一章的方法？','要求填容量表就用动态规划，要求深度优先和撤销就用回溯，要求列活结点表、按最大上界扩展就用分枝限界。只给目标时要结合数据规模和题目限制选择。'],
['旅行商已有长度 42 的回路，活结点下界是 36、42、45。先选谁？','只求一个最优解时，剪掉 42 和 45，先扩展 36。36 只是下界，不能直接写成最终路程。若要求全部并列最优解，要保留等号分支。']
]]
function renderReview(c){
 const [lead,note,rows,...checks]=reviews[c-1],ids=byChapter(c)
 document.title='第 '+c+' 章 '+chapters[c-1]+' · 章末总结'
 $('chapter').innerHTML=`<div class="kicker">第 ${c} 章　/　章末总结</div><h1>${chapters[c-1]}</h1>
 <section class="review"><h2>考试时怎么选？</h2><p>${lead}</p>
 <table><thead><tr><th>${c<3?'方法与例题':'算法'}</th><th>时间复杂度${c>=6?'与规模':''}</th><th>适用条件</th><th>题目线索与第一步</th></tr></thead>
 <tbody>${rows.map(([name,...cols],j)=>`<tr><th scope="row"><a href="#${tag(ids[j]).toLowerCase()}">${name} ↗</a></th>${cols.map((x,k)=>`<td data-label="${['时间与规模','适用条件','题目线索'][k]}">${x}</td>`).join('')}</tr>`).join('')}</tbody></table>
 <p class="notation">${note}</p></section><section class="checks"><h2>先判断，再点开核对</h2>
 ${checks.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
 <a href="#c${c}">← 回看本章总览</a></section>`
}
const reviewId=c=>chapterId(c)+chapters.length
const finalId=reviewId(chapters.length)+1
function renderFinal(){
 const methods=chapters.slice(2)
 const rows=[
 ['把问题拆小，分别求解，再合并。','子问题相对独立，能直接处理最小规模。','归并排序 Θ(n log n)。画拆分和归并层次，写 T(n)=2T(n/2)+Θ(n)。'],
 ['按规则做一次局部选择，选定后不撤销。','能证明该选择可包含在某个最优解中，剩余问题仍能最优求解。','分数背包排序 O(n log n)。列价值重量比，从高到低装。'],
 ['保存子问题答案，比较不同选择。','子问题重叠，具备最优子结构，状态能概括后续所需信息。','0/1 背包 Θ(nC)。定义前 i 件、容量 c 的最优价值，再写边界和转移。'],
 ['深度优先试探，不可行或无望时退回。','可逐步构造解，要求找一个、列出全部或求最优方案。','0/1 背包若逐结点线性算界，最坏 O(n·2ⁿ)。画取舍树，标明剪枝和退回位置。'],
 ['保存待扩展结点，依据界限淘汰分支。','求最优值，能估计上下界。课上用优先队列挑选下一结点。','0/1 背包线性算界、二叉堆实现，最坏 O(n·2ⁿ)。列活结点表，优先取上界最大的结点。']
 ]
 const drills=[
 ['铺设线路连接所有站点，要求总费用最低。把边按费用排序，依次加入不会成环的边。',1,'Kruskal 每次接受当前最轻的安全边。若题目改成从一站到各站的最短距离，且边权非负，可用 Dijkstra。','p9'],
 ['给 4 个矩阵加括号，按区间从短到长计算最少标量乘法次数。',2,'不同断点会反复用到相同区间。记录区间最优代价，再比较所有断点。','p14'],
 ['从起点出发访问每座城市一次再返回。每轮选路程下界最小的活结点。',4,'旅行商求最小值。若只求一个最优解，下界不小于已有完整回路长度时即可剪枝。','p20'],
 ['将数组对半拆到只剩单个元素，再逐层合并两个有序段。',0,'两段可以独立排序，再把结果合并。这是归并排序。','p2'],
 ['给顶点依次试色。某点已无颜色可用，就退回上一个点换色，列出所有合法方案。',3,'遇到冲突就撤销最近的决定，沿树深度优先遍历。要求全部方案时，找到一个解还得继续。','p17']
 ]
 document.title='期末总复习 · 五种算法设计方法'
 $('chapter').innerHTML=`<div class="kicker">期末总复习　/　第 3–7 章</div><h1>五种算法设计方法怎么选？</h1>
 <section class="review"><h2>先看题目要求你写出什么</h2>
 <p>先圈出目标和限制，再看要求画树、填表，还是列出每轮选择。若题目只给了目标，有时多种方法都能做，还要比较规模和计算代价。</p>
 <table><thead><tr><th>方法</th><th>基本思想</th><th>适用条件</th><th>典型时间复杂度与卷面写法</th></tr></thead><tbody>
 ${rows.map((row,i)=>`<tr><th scope="row"><a href="#r${i+3}">${methods[i]} ↗</a></th>${row.map((v,j)=>`<td data-label="${['基本思想','适用条件','例题与写法'][j]}">${v}</td>`).join('')}</tr>`).join('')}</tbody></table>
 <p class="notation">n 为元素或物品数，C 为整数容量。复杂度对应表中的具体算法和实现。点击方法名可打开章末对照表。</p></section>
 <section class="checks"><h2>同一道背包题，改一个条件会怎样？</h2>
 <p>容量 4，甲重 3、价值 6，乙重 4、价值 7。甲的单位价值更高，先拿甲一定划算吗？</p>
 <div class="sample"><b>允许拆分 · 贪心法</b><p>先拿甲，再拿 1/4 件乙，得到 6 + 7/4 = 7.75。每份重量都能按比例交换，所以优先拿单位价值高的物品是安全的。</p></div>
 <div class="sample"><b>必须整件拿 · 最优值变成 7</b><p>先拿甲只剩 1，放不下乙。单拿乙能得 7。下面三种写法都能求出这个答案，展开看各自的第一步。</p></div>
 <details><summary>要求填表 → 动态规划</summary><p>前一行只考虑甲。现在不拿乙得 F(1,4)=6，拿乙得 7+F(1,0)=7。取较大值，F(2,4)=7。</p></details>
 <details><summary>要求按深度优先画树 → 回溯法</summary><p>先取甲，再取乙会超重，剪掉。只取甲得到 6。退回根结点，改走不取甲的分支，取乙后更新为 7。</p></details>
 <details><summary>要求列活结点表 → 分枝限界法</summary><p>按单位价值先处理甲。取甲分支允许拆分时上界为 7.75，不取甲分支上界为 7。若当前最好值为 6，先扩展取甲分支。若已找到单取乙的可行解 7，只求最优值时上界为 7 的分支即可剪掉。</p></details>
 <p>分治法能把取与不取拆成两支，但背包中不同路径可能遇到相同的剩余容量和物品。把这些重复状态保存起来，就得到了动态规划的思路。</p></section>
 <section class="checks"><h2>证明题从哪里下笔？</h2>
 <details><summary>分治与动态规划 · 为什么小问题的答案能用？</summary><p>分治先证最小规模正确，再假设较小规模正确，证明合并后得到原问题答案。动态规划先说明状态含义和边界，再证明转移覆盖全部选择，并说明子方案若能改进，原方案也能改进。</p></details>
 <details><summary>贪心法 · 为什么这一步选完不用反悔？</summary><p>取一个最优解。若它没用贪心选择，尝试把相应部分换成贪心选择，证明约束仍满足、目标不变差。再说明剩余问题可同样处理。</p></details>
 <details><summary>回溯与分枝限界 · 怎样证明剪枝不漏解？</summary><p>先说明分支覆盖所有候选。约束剪枝要证明冲突无法靠后续选择消除。最优化剪枝要证明界限有效，例如最大化时，任何后代价值都不超过上界。若要列出全部并列最优方案，不能仅凭上界等于当前最好值就剪掉。</p></details></section>
 <section class="checks"><h2>混合自测 · 这一步用了哪种方法？</h2>
 ${drills.map(([q],i)=>`<div class="sample"><label for="mix${i}">${i+1}. ${q}</label><br><select id="mix${i}"><option value="">请选择方法</option>${methods.map((m,j)=>`<option value="${j}">${m}</option>`).join('')}</select><p role="status"></p></div>`).join('')}
 <p id="mixScore" aria-live="polite"></p><button id="retryMix">重新练习</button></section>`
 function tally(){
  const n=drills.filter((d,i)=>$('mix'+i).value===String(d[1])).length
  $('mixScore').textContent='当前答对 '+n+' / '+drills.length+'　·　单独自测，不计入课程进度'
 }
 drills.forEach(([,answer,why,id],i)=>{
  const sel=$('mix'+i)
  sel.onchange=()=>{
   sel.nextElementSibling.innerHTML=sel.value===''?'':(+sel.value===answer?'答对了。':'这题用'+methods[answer]+'。')+why+` <a href="#${id}">回看演示 ↗</a>`
   tally()
  }
 })
 $('retryMix').onclick=()=>drills.forEach((_,i)=>{const s=$('mix'+i);s.value='';s.onchange()})
 tally()
}
const order=chapters.flatMap((_,j)=>[chapterId(j+1),...byChapter(j+1),reviewId(j+1)]).concat(finalId)
const pageName=i=>i===finalId?'期末总复习':lessons[i]?.title||chapters[(i-lessons.length)%chapters.length]+(i>=reviewId(1)?'总结':'总览')
function renderIntro(c){
 const [question,idea,when,steps,example,answer,tip]=introductions[c-1]
 document.title='第 '+c+' 章 '+chapters[c-1]+' · 章节总览'
 $('chapter').innerHTML=`<div class="kicker">第 ${c} 章　/　章节总览</div><h1>${chapters[c-1]}</h1>
 <section><h2>${question}</h2><p>${idea}</p>
 <ol>${steps.split('|').map(x=>'<li>'+x+'</li>').join('')}</ol>
 <h3>${c===1?'怎样读题':c===2?'怎样选择分析方法':'什么问题适合用？'}</h3><p>${when}</p>
 <div class="sample"><h3>用一个例子理解</h3><b>${example}</b><p>${answer}</p></div></section>
 <section><h2>本章学习顺序</h2><p>${tip}</p><div class="paths">${byChapter(c).map(i=>'<a href="#'+tag(i).toLowerCase()+'">'+tag(i)+'　'+lessons[i].title+' →</a>').join('')}</div></section>`
}


function update(){
 $('nav'+finalId).classList.toggle('active',p===finalId)
 let n=0
 lessons.forEach((l,i)=>{let b=$('nav'+i),ok=S.labs[i]?.passed;b.classList.toggle('active',i===p);b.querySelector('i').textContent=ok?'✓':'';n+=+!!ok})
 $('meter').style.width=100*n/lessons.length+'%';$('count').textContent=$('stats').textContent=`已通过 ${n} / ${lessons.length}`
 chapters.forEach((_,j)=>$('nav'+reviewId(j+1)).classList.toggle('active',p===reviewId(j+1)))
 chapters.forEach((_,j)=>$('nav'+chapterId(j+1)).classList.toggle('active',p===chapterId(j+1)))
 if(lessons[p])$('score').textContent=S.labs[p].passed?'已答对 ✓':'待完成'
}
function stop(){clearInterval(timer);timer=null;$('play').textContent='播放'}
function go(i){
 if(!order.includes(i))return
 stop();practice=false;p=i;S.page=i
 const at=order.indexOf(i),intro=!lessons[i]
 $('jump').value=i
 $('chapter').hidden=!intro
 document.querySelectorAll('main>header, main>section').forEach(el=>el.hidden=intro)
 $('prev').disabled=!at
 $('prev').textContent=at?'← '+pageName(order[at-1]):'已是开头'
 $('next').textContent=at===order.length-1?'回到第一章':(intro&&i<reviewId(1)?'开始学习 · ':'')+pageName(order[at+1])+' →'
 if(intro){
  const review=i>=reviewId(1),c=(i-lessons.length)%chapters.length+1
  if(i===finalId)renderFinal();else if(review)renderReview(c);else renderIntro(c)
  update();save()
  $('nav'+i).scrollIntoView({block:'nearest'});window.scrollTo(0,0)
  history.replaceState(null,'',i===finalId?'#final':review?'#r'+c:'#c'+c);return
 }
 const l=lessons[i],s=S.labs[i]??={}
 $('toReview').href='#r'+l.ch
 $('toChapter').href='#c'+l.ch;$('toChapter').textContent='← 第 '+l.ch+' 章总览'
 $('jump').value=i;document.title=tag(i)+' '+l.title+' · 算法课堂'
 $('record').parentElement.open=false;$('fileStatus').textContent='';$('title').innerHTML=l.title+'<span>'+l.en+'</span>'
 $('eyebrow').textContent=`${tag(i)}　·　第 ${route.indexOf(i)+1} / ${route.length} 课　 ·　第 ${l.ch} 章　${chapters[l.ch-1]}　 ·　PPT ${l.ref}`
 $('overview').textContent=guides[i];$('goal').textContent=l.why; $('guide').open=true
 $('settings').open=false;$('book').open=false;$('pages').innerHTML='';$('input').value=s.data||l.data;$('tip').textContent=l.tip
 $('theory').innerHTML=`<p><strong>思路</strong>${l.idea}</p><p><strong>关键一步</strong>${l.rule}</p><div class="formula">${l.cost}</div><div class="refstep"><h3>默认例题 · 手算核对</h3><p>${worked[i]}</p></div><p><strong>卷面写法</strong>${l.exam}</p>`
 $('sceneHelp').textContent=l.help||['较小组、较大组各保留一个最终结果。','绿色为当前来源，橙色为本步输出，浅灰预览后续层。点任一数字回看它出现的步骤，「看全图」显示完整排序。','蓝色为当前区间　·　□ 空位　·　橙色 i / j 指针　·　绿色已归位','□ 空位　·　排名从 1 开始，下标从 0 开始。','M1 至 M7 从左到右排列。','填充长度表示重量占比，编号从 0 开始。','深色顶点已经确定，橙色是本轮关注的边。','绿色边已入树，橙色是当前考察的边。','绿色为已选边，橙色为当前考察的边。','原数组常驻上方，红色为已删位置，橙色为即将删除的数字。','每个时间槽只能安排一项任务。','橙色为当前格，绿色为依赖格。物品从第 1 件开始。','橙色为当前格，绿色为依赖格或回溯路径。','橙色为当前区间，绿色为两个子区间。','横条上的数字是任务编号，两台机器使用相同时间刻度。','按完整排列树的先序编号，列从 0 开始。','树上编号按尝试顺序，相邻同色时剪枝。','编号从 0 开始。树内上下界按 LB / UB 排列，显示到三位小数。','编号从 0 开始。树内 LB / UB 是可行下界和分数上界。','编号从 0 开始。∞ 表示不可用，LB 是当前回路长度下界。'][p]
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
$('clear').onclick=()=>{if(confirm('清空本机的演示数据与随堂记录？')){S={labs:{}};go(order[0])}}
$('prev').onclick=()=>go(order[order.indexOf(p)-1]);$('next').onclick=()=>go(order[(order.indexOf(p)+1)%order.length])
window.onhashchange=()=>{const n=parseRoute();if(order.includes(n)&&p!==n)go(n)}
$('jump').onchange=e=>go(+e.target.value)
document.onkeydown=e=>{
 if(!lessons[p]||/SELECT|TEXTAREA|INPUT/.test(e.target.tagName)||e.key===' '&&e.target.tagName==='BUTTON'||$('zoom').open)return
 if(['ArrowLeft','ArrowRight',' '].includes(e.key)){e.preventDefault();if(e.key===' ')toggle();else $(e.key==='ArrowLeft'?'back':'forward').click()}
}
route.forEach((i,idx)=>{
 let l=lessons[i]
 if(!idx||lessons[route[idx-1]].ch!==l.ch){let h=document.createElement('h3');h.textContent=`第 ${l.ch} 章　${chapters[l.ch-1]}`;$('menu').append(h)
 const id=chapterId(l.ch),btn=document.createElement('button')
 btn.id='nav'+id;btn.innerHTML='<span>◎</span>章节总览';btn.onclick=()=>go(id);$('menu').append(btn)
 $('jump').add(new Option('第 '+l.ch+' 章 · '+chapters[l.ch-1]+'总览',id))}
 let b=document.createElement('button');b.id='nav'+i;b.innerHTML=`<span>${tag(i)}</span>${l.title}<i></i>`;b.onclick=()=>go(i);$('menu').append(b)
 $('jump').add(new Option(tag(i)+'  '+l.title,i))
 if(lessons[route[idx+1]]?.ch!==l.ch){
  const id=reviewId(l.ch),btn=document.createElement('button')
  btn.id='nav'+id;btn.innerHTML='<span>≡</span>章末总结';btn.onclick=()=>go(id);$('menu').append(btn)
  $('jump').add(new Option('第 '+l.ch+' 章 · '+chapters[l.ch-1]+'总结',id))
 }
})
const finalButton=document.createElement('button')
finalButton.id='nav'+finalId
finalButton.innerHTML='<span>★</span>期末总复习'
finalButton.onclick=()=>go(finalId)
$('menu').append(finalButton)
$('jump').add(new Option('期末总复习 · 五种方法对比',finalId))
let init=parseRoute()
go(order.includes(init)?init:order.includes(S.page)?S.page:order[0])

