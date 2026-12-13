const sections=[], page=$('#page')
let chapter,part=0,unit
for(const line of manuscript.trim().split('\n')){
 if(line.startsWith('§')){chapter=line.slice(1);part++;unit=0}
 else if(line.startsWith('#')&&!line.startsWith('##')){
   sections.push({chapter,id:part+'-'+(++unit),title:line.slice(1),lines:[]})
 }else if(line)sections.at(-1).lines.push(line)
}
function done(s){return read('studied-'+s.id)==='true'}
function catalog(current){
 let title=''
 return sections.map(s=>{
  let prefix=title===s.chapter?'':'<h3>'+s.chapter+'</h3>'
  title=s.chapter
  return prefix+'<a href="#'+s.id+'" class="'+(current===s?'active':'')+'"><span>'+s.id.replace('-','.')+'</span>'+s.title+'<i>'+(done(s)?'✓':'')+'</i></a>'
 }).join('')
}
function progress(current){
 $('#toc').innerHTML='<small>已学 '+sections.filter(done).length+' / '+sections.length+' 节</small>'+catalog(current)
 const active=$('#toc .active')
 if(active)$('#toc').scrollTop=active.offsetTop-$('#toc').clientHeight*.42
}
function diagram(text){
 return '<figure><svg viewBox="0 0 320 132" role="img" aria-label="四次相互作用树图"><path d="M62 15L258 117M62 117L258 15" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="160" cy="66" r="6" fill="currentColor"/><g fill="currentColor" font-size="15"><text x="7" y="20">入射 1</text><text x="7" y="122">入射 2</text><text x="270" y="20">出射 1</text><text x="270" y="122">出射 2</text></g></svg><figcaption>'+text+'</figcaption></figure>'
}
function body(lines){
 let html='',questions=0,table=false
 for(let line of lines){
  const tag=line[0],text=line.slice(1)
  if(table&&tag!=='|'){html+='</table>';table=false}
  if(tag==='#')html+='<h2 class="'+(line.includes('算例')?'example':'')+'">'+line.slice(2)+'</h2>'
  else if(tag==='>')html+='<p class="intro">'+text+'</p>'
  else if(tag==='%')html+=diagram(text)
  else if(tag==='|'){
   const cell=table?'td':'th'
   html+=(table?'':'<table>')+'<tr>'+text.split('|').map(x=>'<'+cell+'>'+x+'</'+cell+'>').join('')+'</tr>'
   table=true
  }else if(tag==='@'){
   let [id,tip]=text.split('|')
   html+='<button class="lab" data-lab="'+id+'">互动实验 · '+topics[id][0]+' ↗<span>'+tip+'</span></button>'
  }else if(tag==='?'){
   if(!questions)html+='<h2>课后练习</h2>'
   html+='<p class="question">'+(++questions)+'．'+text+'</p>'
  }else if(tag==='!'){
   html+=questions?'<details><summary>查看解答</summary><p>'+text+'</p></details>':'<aside>'+text+'</aside>'
  }else html+=line.startsWith('$$')?'<div>'+line+'</div>':'<p>'+line+'</p>'
 }
 return html
}
function render(){
 const id=location.hash.slice(1)||read('lastSection')||'1-1'
 const index=sections.findIndex(s=>s.id===id),s=sections[index]
 if(modal.open)modal.close()
 progress(s)
 document.title=(s?s.title:'教材目录')+' · 物理图像'
 if(!s){
  page.innerHTML='<small>5 章　18 节　36 道练习</small><h1>从量子场论到标准模型</h1><p>适合学过普通物理、微积分和基础量子力学的读者。第一章复习变分、四矢量和算符代数。第二章起默认使用自然单位。每节先跟着算一遍，再独立完成习题。</p><p>本书以自由标量场和树级计算为主。维克定理、狄拉克代数等进阶结果会注明使用条件，完整证明可结合<a href="./#books"><em>推荐资料</em></a>继续学习。</p><div class="catalog">'+catalog()+'</div>'
 }else{
  save('lastSection',id)
  const next=sections[index+1],prev=sections[index-1]
  page.innerHTML='<small>'+s.chapter+'　/　'+id.replace('-','.')+'</small><h1>'+s.title+'</h1>'+body(s.lines)+'<label class="finish"><input type="checkbox" '+(done(s)?'checked':'')+'> 已学完本节</label><div class="row"><a href="#'+(prev?prev.id:'contents')+'">'+(prev?'← 上一节':'← 目录')+'</a><a href="#contents">全部章节</a><a href="'+(next?'#'+next.id:'./#books')+'">'+(next?'下一节 →':'延伸阅读 →')+'</a></div>'
  $('.finish input').onchange=e=>{save('studied-'+id,e.target.checked);progress(s)}
  all('.lab').forEach(btn=>btn.onclick=()=>showDemo(+btn.dataset.lab))
  typeset(page)
 }
 window.scrollTo({top:0,behavior:'instant'})
}
page.classList.toggle('big',read('big')==='true')
$('#size').onclick=()=>save('big',page.classList.toggle('big'))
history.scrollRestoration='manual'
addEventListener('hashchange',render)
render()
