'use strict';
const PUBLIC_CONTACT = Object.freeze({wechat:'AIPMAndy',website:'https://metaver.vip/',services:'https://metaver.vip/services',company:'https://www.a6no1.cn/'});
const chapters = Array.isArray(window.HANDBOOK_CHAPTERS) ? window.HANDBOOK_CHAPTERS : [];
const routes = Array.isArray(window.HANDBOOK_ROUTES) ? window.HANDBOOK_ROUTES : [];
const byId = id => document.getElementById(id);
const put = (el,text) => {if(el)el.textContent=text;};
let toastTimer;
function toast(text){const el=byId('toast');put(el,text);el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2500);}
async function copyWechat(){try{if(navigator.clipboard && window.isSecureContext){await navigator.clipboard.writeText(PUBLIC_CONTACT.wechat);toast('已复制微信 '+PUBLIC_CONTACT.wechat+'，请主动搜索添加');}else{const input=document.createElement('textarea');input.value=PUBLIC_CONTACT.wechat;input.style.position='fixed';input.style.opacity='0';document.body.append(input);input.select();const success=document.execCommand('copy');input.remove();toast(success?'已复制微信 '+PUBLIC_CONTACT.wechat:'请手动搜索微信 '+PUBLIC_CONTACT.wechat);}}catch(e){toast('请手动搜索微信 '+PUBLIC_CONTACT.wechat);}}
document.querySelectorAll('[data-copy-wechat]').forEach(b=>b.addEventListener('click',copyWechat));
function textNode(tag,value,cls){const el=document.createElement(tag);el.textContent=value;if(cls)el.className=cls;return el;}
function renderRoutes(){const host=byId('route-grid');if(!host)return;routes.forEach((r,i)=>{const card=document.createElement('article');card.className='route-card';const top=document.createElement('div');top.className='route-top';top.append(textNode('span',String(i+1).padStart(2,'0'),'route-number'),textNode('span',r.tag,'route-tag'));card.append(top,textNode('h3',r.name),textNode('p','适合：'+r.fit+'。可交付：'+r.offer+'。'));const bottom=document.createElement('div');bottom.className='route-bottom';bottom.append(textNode('span','信号：'+r.signal),textNode('b','详解 ↗'));card.append(bottom);card.tabIndex=0;card.role='button';card.addEventListener('click',()=>openChapter(r.chapter));card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openChapter(r.chapter);}});host.append(card);});}
const slugNames=['start','economics','routes','setup','readme','services','deployment','templates','sponsors','bounties','saas','content','traffic','conversion','30-day-plan','cases','metrics','compliance','scale','faq'];
let lastFocused=null;
function openChapter(num){const d=chapters.find(c=>c.num===String(num));if(!d)return;const dialog=byId('chapter-dialog');const host=byId('dialog-content');host.replaceChildren();host.append(textNode('h2',d.num+'. '+d.title),textNode('p',d.summary));host.append(textNode('h4','本章实操步骤'));const ol=document.createElement('ol');d.steps.split(/；|;/).filter(Boolean).forEach(step=>ol.append(textNode('li',step.trim())));host.append(ol);const output=textNode('div','验收：'+d.output,'dialog-note');const warning=textNode('div','对抗式提醒：'+d.pitfall,'dialog-note dialog-warning');host.append(output,warning);byId('dialog-markdown').href='./chapters/'+d.num+'-'+slugNames[parseInt(d.num,10)]+'.md';lastFocused=document.activeElement;dialog.showModal();byId('dialog-done').onclick=()=>{dialog.close();const next=chapters[parseInt(d.num,10)+1];if(next)openChapter(next.num);else{location.hash='#planner';toast('20 章已浏览完！下一步是行动验证');}};}
function closeChapter(){byId('chapter-dialog').close();if(lastFocused && lastFocused.focus)lastFocused.focus();}
byId('dialog-close').addEventListener('click',closeChapter);byId('chapter-dialog').addEventListener('click',e=>{if(e.target===byId('chapter-dialog'))closeChapter();});
function chapterSearchHelp(){
  const box=document.createElement('div');
  box.className='search-help';
  const message=document.createElement('span');
  message.setAttribute('role','status');
  const button=document.createElement('button');
  button.type='button';
  button.dataset.resetSearch='';
  for(const [lang,name,text,label] of [["zh-CN", "cn", "没有匹配的章节，试试“报价”。", "清空搜索"], ["en", "en", "No chapters found. Try README or 报价.", "Clear search"]]){
    for(const [node,value] of [[message,text],[button,label]]){
      const span=document.createElement('span');
      span.className=name;
      span.lang=lang;
      span.textContent=value;
      node.append(span);
    }
  }
  box.append(message,button);
  return box;
}
function renderChapters(q=''){const host=byId('chapter-grid');host.replaceChildren();const needle=q.trim().toLocaleLowerCase();const shown=chapters.filter(c=>[c.title,c.summary,c.steps,c.output,c.pitfall].join(' ').toLocaleLowerCase().includes(needle));if(!shown.length){host.append(chapterSearchHelp());return;}shown.forEach(c=>{const b=document.createElement('button');b.type='button';b.className='chapter-card';b.append(textNode('strong','CHAPTER '+c.num),textNode('h3',c.title),textNode('p',c.summary),textNode('span','↗','chapter-arrow'));b.addEventListener('click',()=>openChapter(c.num));host.append(b);});}
byId('chapter-search').addEventListener('input',e=>renderChapters(e.target.value));
const matcher={consult:{primary:'05',backup:'11',reason:'咨询、培训与专业指导可以通过公开方法建立信任。你要先证明能解决一个具体问题。'},dev:{primary:'06',backup:'10',reason:'开发与部署最适合通过公开工具证明能力，再按需求收费做集成和维护。'},ops:{primary:'07',backup:'05',reason:'流程模板更适合先公开可复用样例，再验证是否有为完整交付付费的需求。'},community:{primary:'08',backup:'11',reason:'持续开源贡献可以尝试赞助或培训，但赞助资格与社区支持需要独立核验。'}};
byId('match-btn').addEventListener('click',()=>{const skill=byId('skill').value;const asset=byId('asset').value;const goal=byId('goal').value;let m={...matcher[skill]};if(goal==='product'&&skill==='dev'){m.primary='10';m.backup='06';}if(goal==='community'&&skill!=='community'){m.backup='11';}const get=n=>chapters.find(c=>c.num===n);const host=byId('finder-result');host.replaceChildren();host.append(textNode('div','YOUR NEXT MOVE','small-overline'),textNode('span','建议的主线 / 不代表收入预测','recommend-tag'),textNode('h3',get(m.primary).title),textNode('p',m.reason));const p=document.createElement('p');p.textContent='备选：'+get(m.backup).title+'。当前状态：'+({none:'从零开始',demo:'已有 Demo',users:'已有真实反馈'}[asset])+'。';host.append(p);const next=document.createElement('div');next.className='result-next';next.append(textNode('b','下一步只做一件事：'),document.createTextNode(asset==='users'?'找一位真实使用者，核对他最近一次解决问题所付出的成本。':asset==='demo'?'让一位非作者用户完整按 README 跑通，记录失败点。':'访谈 5 个目标用户，记录过往行为与替代方案。'));host.append(next);const b=document.createElement('button');b.type='button';b.className='btn btn-light';b.style.marginTop='21px';b.textContent='阅读对应实操章节 ↗';b.addEventListener('click',()=>openChapter(m.primary));host.append(b);});
const plans=[{title:'第 1 周',subtitle:'找问题',items:['列出 10 个潜在问题','访谈 5 位真实用户','找出一个高频付费痛点','写出问题与验收卡']},{title:'第 2 周',subtitle:'做出可信项目',items:['做好 Demo / 模板','发布公开仓库和 README','核对许可证与密钥','邀请非作者完整复现']},{title:'第 3 周',subtitle:'找到对的人',items:['完成 3 篇原创拆解','参与 5 次相关问题讨论','记录有效访问与真实反馈','形成第一份可报价服务卡']},{title:'第 4 周',subtitle:'试单与复盘',items:['主动回应真实需求询盘','明确报价、范围和验收','记录成交或拒绝原因','计算成本并决定下一轮'] }];
const storageKey='github-income-handbook-check-v1';
let checked={};try{const parsed=JSON.parse(localStorage.getItem(storageKey)||'{}');if(parsed&&typeof parsed==='object'&&!Array.isArray(parsed))checked=parsed;}catch(e){}
function save(){try{localStorage.setItem(storageKey,JSON.stringify(checked));}catch(e){toast('浏览器禁止本地保存：当前打卡仅在本页有效');}}
function updateProgress(){let count=Object.values(checked).filter(Boolean).length;count=Math.min(count,16);put(byId('progress-count'),count+' / 16');byId('progress-fill').style.width=count/16*100+'%';}
function renderPlan(){const host=byId('checklist-grid');plans.forEach((week,wi)=>{const card=document.createElement('section');card.className='week-card';card.append(textNode('div','WEEK '+String(wi+1).padStart(2,'0'),'small-overline'),textNode('h3',week.title+' · '+week.subtitle),textNode('p','下列 4 项逐个完成'));week.items.forEach((v,i)=>{const key=wi+'-'+i;const label=document.createElement('label');label.className='check-item';const input=document.createElement('input');input.type='checkbox';input.checked=!!checked[key];input.setAttribute('aria-label',v);input.addEventListener('change',()=>{checked[key]=input.checked;save();updateProgress();});label.append(input,textNode('span',v));card.append(label);});host.append(card);});updateProgress();}
byId('reset-checklist').addEventListener('click',()=>{if(!window.confirm('确定清空本浏览器的 30 天打卡记录吗？'))return;checked={};save();document.querySelectorAll('.check-item input').forEach(el=>el.checked=false);updateProgress();toast('打卡已清空');});
const fmt=n=>new Intl.NumberFormat('zh-CN',{maximumFractionDigits:0}).format(n);const money=n=>(n<0?'-¥':'¥')+fmt(Math.abs(n));
function calc(){const v=Number(byId('visitors').value), l=Number(byId('lead-rate').value),c=Number(byId('close-rate').value),p=Number(byId('price').value),cost=Number(byId('cost').value);const leads=v*l/100,orders=leads*c/100,revenue=orders*p,net=revenue-cost;put(byId('v-visitors'),fmt(v));put(byId('v-lead-rate'),l+'%');put(byId('v-close-rate'),c+'%');put(byId('v-price'),money(p));put(byId('v-cost'),money(cost));put(byId('calc-leads'),leads.toFixed(1));put(byId('calc-orders'),orders.toFixed(1));put(byId('calc-revenue'),money(revenue));put(byId('calc-cost'),money(cost));put(byId('calc-net'),money(net));byId('calc-net').style.color=net<0?'#ffbaa9':'#fff';}
['visitors','lead-rate','close-rate','price','cost'].forEach(id=>byId(id).addEventListener('input',calc));
renderRoutes();renderChapters();renderPlan();calc();
