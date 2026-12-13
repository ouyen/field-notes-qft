function typeset(node){
  renderMathInElement(node,{delimiters:[
    {left:'$$',right:'$$',display:true},
    {left:'$',right:'$',display:false}
  ]})
}

window.addEventListener("resize",()=>{if(modal.open)plot()})
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
function read(k){try{return localStorage.getItem(k)}catch{}}
function save(k,v){try{localStorage.setItem(k,v)}catch{}}
const root=document.documentElement
root.classList.toggle('dark',read('dark')==='true')
$('#theme').onclick=()=>{save('dark',root.classList.toggle('dark'));if(typeof draw==='function')draw()}
const {sin,cos,exp,PI}=Math
const topics=[
['量子场论','QFT','#7043e8','场遍布空间，粒子是场的量子化激发。想象一整片相互连接的振子。','振动模式','把一根弦分成许多小段，每段都能上下振动，相邻小段互相牵动。拖动滑块，数一数两端之间有几个波腹。波腹越多，波长越短。',String.raw`量子化后，每个简正模式都像一个量子谐振子。给角频率为 $\omega$ 的模式增加一个量子，能量就增加一份。$$E_{n+1}-E_n=\hbar\omega$$图中显示的是经典模式的形状，波峰个数不代表粒子数。`],
['标准模型','SM','#2374d7','哪些场存在？它们如何相互作用？用同一套对称性语言描述三种基本相互作用。','选择世代',String.raw`把物质粒子按世代排列。每一代都有两种夸克、一种带电轻子和一种中微子。拖动滑块切换三代，观察相同的电荷结构。以基本电荷 $e$ 为单位，每代两种夸克的电荷分别为$$Q_u=+\frac{2}{3}e,\quad Q_d=-\frac{1}{3}e$$`,'日常物质主要由第一代的上夸克、下夸克和电子组成。三代共享规范相互作用的基本结构，但对应粒子的质量不同。中微子的质量和混合需要扩展最小标准模型。'],
['希格斯机制','HIGGS','#078879','希格斯场在真空中取非零值。由此，W 和 Z 玻色子获得质量，光子仍然无质量。','势能参数',String.raw`这是墨西哥帽势沿直径的截面。向右拖动，中心从谷底变成山顶，最低点移到两侧。圆点标出一个能量最低的场值。图中的无量纲势能为$$V(x)=x^4-2ax^2$$滑块越过 50 时，$a$ 从负变正，谷底分裂到 $x=\pm\sqrt{a}$。`,'把曲线绕中心竖轴旋转，就能想象一圈等高的谷底。沿半径方向的小振动对应希格斯粒子。这个简化模型只展示势能形状，滑块不代表真实时间。']]
function art(n,color){
let s='',path=(d,o=.7)=>s+='<path d="'+d+'" opacity="'+o+'"/>',ball=(x,y,r)=>s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#g'+n+')" stroke="none"/>'
if(!n){for(let i=0;i<22;i++)path('M5 '+(65+i)+' C43 '+(68-i*2)+' 49 '+(3+i*6)+' 83 '+(51+i)+' S119 '+(100-i*4)+' 155 '+(26+i),.48);ball(63,37,9);ball(111,77,5)}
if(n===1){for(let a of [0,60,120])s+='<ellipse cx="86" cy="59" rx="59" ry="21" transform="rotate('+a+' 86 59)" opacity=".7"/>';ball(86,59,15);ball(36,48,6);ball(112,103,6);ball(110,15,5)}
if(n===2){for(let j=0;j<17;j++){let r=67*j/16;s+='<ellipse cx="83" cy="'+(85-62*(r*r/2350-1)**2)+'" rx="'+r+'" ry="'+r*.27+'" opacity=".54"/>'}for(let i=0;i<30;i++){let d='';for(let r=0;r<=67;r++)d+=(r?'L':'M')+(83+cos(i*PI/15)*r)+' '+(85-62*(r*r/2350-1)**2+sin(i*PI/15)*r*.27);path(d,.37)}ball(114,84,8)}
return '<svg class="art" viewBox="0 0 165 120" fill="none" stroke="'+color+'" stroke-width="1" aria-hidden="true"><defs><radialGradient id="g'+n+'" cx=".32" cy=".25" r=".8"><stop stop-color="white"/><stop offset=".85" stop-color="'+color+'"/></radialGradient></defs>'+s+'</svg>'}
if($('.grid')) $('.grid').innerHTML=topics.map(([name,en,c,p],i)=>'<button class="card" style="--c:'+c+'">'+art(i,c)+'<span class="tag">'+en+'</span><h3>'+name+'</h3><p>'+p+'</p><span class="more">互动探索　→</span></button>').join('')
const modal=$('#modal'),slider=$('#adjust input')
let current
function showDemo(i){current=i;let a=topics[i];$('#title').textContent=a[0];$('#explain').innerHTML='<p>'+a[5]+'</p><p>'+a[6]+'</p>';slider.max=[6,3,100][i];slider.min=1;slider.value=[2,1,88][i];typeset($('#explain'));modal.showModal();modal.scrollTop=0;plot()}
all('.card').forEach((el,i)=>el.onclick=()=>showDemo(i))
$('#closeBtn').onclick=()=>modal.close()
slider.oninput=plot
function plot(){
let el=$('#demo'),g=el.getContext('2d'),W=el.clientWidth,V=+slider.value,i=current,c=topics[i][2]
el.width=W*2;el.height=360;g.scale(2,2);g.strokeStyle=c;g.fillStyle=c;g.textAlign='center';g.lineWidth=2
$('#adjust span').textContent=topics[i][4]+' '+V+'　'
function dot(x,y,r){g.beginPath();g.arc(x,y,r,0,7);g.fill()}
if(i===1){let names=[['上夸克','下夸克','电子','电子中微子'],['粲夸克','奇夸克','μ 子','μ 子中微子'],['顶夸克','底夸克','τ 子','τ 子中微子']][V-1];names.forEach((name,k)=>{let x=W*(.25+.5*(k%2)),y=36+82*Math.floor(k/2);g.font='bold 17px sans-serif';g.fillText(name,x,y);g.font='14px Arial';g.fillText(['+2e/3','−e/3','−e','0'][k],x,y+24)});return}
let a=(V-50)/50,at=x=>i?106-34*(x**4-2*a*x*x):90-58*sin(V*PI*(x+1.5)/3)
g.globalAlpha=.28;g.fillRect(14,i?106:90,W-28,1);g.fillRect(W/2,8,1,164);g.globalAlpha=1;g.beginPath()
for(let j=0;j<=300;j++)g.lineTo(16+(W-32)*j/300,at(j/100-1.5));g.stroke()
if(i){let x=Math.sqrt(Math.max(a,0));dot(W/2+x*(W-32)/3,at(x),7)}else for(let j=0;j<=24;j++)dot(16+(W-32)*j/24,at(j/8-1.5),4)
}

