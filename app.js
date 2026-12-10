'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const esc = (value = '') => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const iconPaths = {
  paw:'<ellipse cx="8" cy="6" rx="2.2" ry="3" transform="rotate(-20 8 6)"/><ellipse cx="16" cy="6" rx="2.2" ry="3" transform="rotate(20 16 6)"/><ellipse cx="3.5" cy="12" rx="2" ry="2.6" transform="rotate(-30 3.5 12)"/><ellipse cx="20.5" cy="12" rx="2" ry="2.6" transform="rotate(30 20.5 12)"/><path d="M6 19c-1-4 3-8 6-8s7 4 6 8c-1 3-4 1-6 1s-5 2-6-1Z"/>',
  home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
  heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/><path d="M5 12h4l2-4 2 8 2-4h4"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  community:'<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6m3 10v-3a6 6 0 0 0-3-5"/>',
  bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  scale:'<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M7 8a7 7 0 0 1 10 0l-5 6ZM12 10l2-3"/>',
  shield:'<path d="m12 2 8 4v6c0 5-8 10-8 10S4 17 4 12V6Z"/><path d="m8 12 3 3 5-6"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v5m10-5v5M3 11h18m-13 5h2m4 0h2"/>',
  camera:'<path d="m7 6 2-3h6l2 3h3a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/>',
  sparkles:'<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5ZM20 2v4m-2-2h4"/>',
  syringe:'<path d="m16 3 5 5M18.5 5.5l-4 4m-5-2 7 7m-5-9 8 8M4 13l7-7 7 7-7 7H4v-7Zm0 7-2 2m6-9 3 3"/>',
  drop:'<path d="M12 2S4 11 4 15a8 8 0 1 0 16 0c0-4-8-13-8-13Z"/><path d="M8 15a4 4 0 0 0 4 4"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  chevron:'<path d="m9 5 7 7-7 7"/>',
  search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  leaf:'<path d="M20 3C9 1 1 9 6 17c8 5 16-3 14-14ZM4 21 16 9"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.5"/><path d="m21 15-6-6L3 21"/>',
  message:'<path d="M21 11.5a9 9 0 0 1-9 9 10 10 0 0 1-4-.8L3 21l1.3-5A9 9 0 1 1 21 11.5Z"/>',
  bookmark:'<path d="M6 3h12v19l-6-4-6 4Z"/>',
  more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  trash:'<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  edit:'<path d="m15 4 5 5M3 21l5-1L21 7a2 2 0 0 0-4-4L4 16Z"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.1"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
};
const icon = (name, extra = '') => `<svg class="icon ${extra}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.paw}</svg>`;
const dateKey = (date = new Date()) => new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).format(date);
const dateLabel = value => {const [y,m,d] = value.split('-');return `${y}年${Number(m)}月${Number(d)}日`;};
const dayDifference = (a,b) => Math.round((Date.parse(a+'T00:00:00+08:00')-Date.parse(b+'T00:00:00+08:00'))/86400000);
function load(key, fallback) {try {const data = JSON.parse(localStorage.getItem(key));return data ?? fallback;} catch {return fallback;}}
const seedRecords = [
  {type:'体重',value:'12.8 kg',date:'2026-12-08',note:'精神很好，散步 40 分钟'},
  {type:'疫苗',value:'年度联合疫苗',date:'2026-11-20',note:'已完成，留存了医院的接种记录',next:'2027-11-20'},
  {type:'体重',value:'12.5 kg',date:'2026-11-24',note:'今天也有好好吃饭、认真运动'},
  {type:'体重',value:'12.2 kg',date:'2026-11-10',note:'散步后称重'},
  {type:'驱虫',value:'体外驱虫',date:'2026-11-10',note:'已完成，下一次按既定计划记录',next:'2026-12-12'},
  {type:'体重',value:'11.9 kg',date:'2026-10-27',note:'新的一周，元气满满'},
  {type:'体重',value:'11.6 kg',date:'2026-10-13',note:'和上次使用同一台体重秤'},
];
const seedPosts = [
  {id:'sunny',text:'把周末调成慢速，陪可乐晒了一下午太阳。\n原来快乐真的可以这么简单。',img:'assets/community-dog.jpg',name:'可乐的散步日记',city:'上海',tag:'遛弯日记',likes:128,comments:[{name:'豆包妈妈',text:'隔着屏幕都感受到快乐啦！'}]},
  {id:'cat',text:'小年糕今日份的工作：认真发呆，偶尔可爱。\n每一个被它陪伴的普通日子，都变得不普通了。',img:'assets/community-cat.jpg',name:'一只小年糕',city:'上海',tag:'猫咪日常',likes:96,comments:[]},
  {id:'park',text:'找到一片超适合遛狗的草地！今天认识了新朋友，毛孩子跑得耳朵都飞起来了。',img:'assets/park-dog.jpg',name:'阿柴和小陈',city:'杭州',tag:'遛弯日记',likes:72,comments:[]},
];
let records = load('paw-records', seedRecords);
let posts = load('paw-posts', seedPosts).map((p,i)=>({...p,id:p.id||`post-${i}`,likes:p.likes||0,comments:p.comments||[],city:p.city||'上海',tag:p.tag||'养宠日常'}));
let profile = load('paw-profile', {name:'可乐',breed:'金毛寻回犬',birthday:'2025-10-01',adopted:'2025-10-10',sex:'男孩子'});
let city = load('paw-city','上海'), following = load('paw-following', []), greeted = load('paw-greeted', []);
let page = 'home', healthFilter = '全部', searchTerm = '', feedFilter = '发现日常', petFilter = '全部宠物', chartPeriod = 90;
let toastTimer, undoAction;
const names = {home:'成长概览',health:'健康档案',timeline:'成长时间线',nearby:'附近宠友',community:'宠友社区'};
const recordIcon = {体重:'scale',疫苗:'syringe',驱虫:'drop',就诊:'heart'};
const friends = [
  {id:'doubao',name:'豆包',owner:'豆包妈妈',type:'狗狗',breed:'金毛',age:'2 岁',distance:0.8,img:'assets/park-dog.jpg',tags:['友好亲人','周末遛弯'],desc:'小小爪印，也想探索大大的世界。一起晒太阳吧。'},
  {id:'niangao',name:'年糕',owner:'阿圆',type:'猫咪',breed:'田园猫',age:'1 岁',distance:1.2,img:'assets/community-cat.jpg',tags:['新手家长','猫咪日常'],desc:'喜欢分享养猫日常，欢迎交换毛孩子的可爱瞬间。'},
  {id:'aoliao',name:'奥利奥',owner:'小陈',type:'狗狗',breed:'法国斗牛犬',age:'3 岁',distance:2.5,img:'assets/community-dog.jpg',tags:['社交达人','户外搭子'],desc:'快乐大狗一枚，希望认识同样爱运动的新朋友。'},
];
function persist(key,value) {try {localStorage.setItem(key,JSON.stringify(value));return true;} catch {toast('当前浏览器存储空间不足，请减少图片大小');return false;}}
function save() {return persist('paw-records',records) && persist('paw-posts',posts);}
function sortedRecords() {return records.map((r,index)=>({...r,index})).sort((a,b)=>b.date.localeCompare(a.date));}
function togetherDays() {return Math.max(1,dayDifference(dateKey(),profile.adopted)+1);}
function ageLabel() {const months = Math.max(0,Math.floor(dayDifference(dateKey(),profile.birthday)/30.44));return `${months>=12?Math.floor(months/12)+' 岁 ':''}${months%12} 个月`;}
function toast(message, action) {
  clearTimeout(toastTimer); undoAction = action;
  $('#toast').innerHTML = `${icon('check')}<span>${esc(message)}</span>${action?'<button onclick="undoLast()">撤销</button>':''}`;
  $('#toast').classList.add('show');toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),action?6500:2800);
}
function undoLast() {if(undoAction){const fn=undoAction;undoAction=null;fn();$('#toast').classList.remove('show');}}
function modal(title,body) {
  if($('#dialog').open) $('#dialog').close();
  $('#dialog-content').innerHTML=`<div class="modal"><div class="modal-heading"><h2 id="modal-title">${title}</h2><button class="icon-btn" aria-label="关闭弹窗" onclick="closeModal()">${icon('close')}</button></div>${body}</div>`;
  $('#dialog').showModal();
}
function closeModal() {$('#dialog').close();}
function about() {modal('每一步成长，都值得被记住',`<div class="modal-title-icon">${icon('paw')}</div><p class="modal-description">爪印，把健康管理、成长回忆和附近的温暖陪伴，装进同一个养宠空间。</p><div class="notice">这里是可交互体验版。初始宠物、健康记录与社区内容为示例；你新增的记录、动态和互动保存在当前浏览器，不会发送给真实宠友。清除浏览器数据会移除这些内容。</div><div class="form-actions"><button class="primary" onclick="closeModal()">开始探索</button></div>`);}
function openProfile() {
  modal('毛孩子的小档案',`<div class="profile-summary"><img class="profile-avatar" src="assets/hero-dog.jpg" alt="宠物头像"><div><h3>认识${esc(profile.name)}</h3><p class="subtle">把相遇的日子，也好好记下来。</p></div></div><form id="profile-form"><div class="form-row"><label>宠物名字<input name="name" value="${esc(profile.name)}" maxlength="12" required></label><label>品种<input name="breed" value="${esc(profile.breed)}" maxlength="24" required></label></div><div class="form-row"><label>生日<input type="date" name="birthday" value="${esc(profile.birthday)}" max="${dateKey()}" required></label><label>相遇的日子<input type="date" name="adopted" value="${esc(profile.adopted)}" max="${dateKey()}" required></label></div><label>性别<select name="sex"><option ${profile.sex==='男孩子'?'selected':''}>男孩子</option><option ${profile.sex==='女孩子'?'selected':''}>女孩子</option></select></label><div class="form-actions"><button type="button" class="secondary" onclick="closeModal()">取消</button><button class="primary">保存档案</button></div></form>`);
  $('#profile-form').onsubmit=e=>{e.preventDefault();profile=Object.fromEntries(new FormData(e.target));persist('paw-profile',profile);closeModal();render(false);toast('小档案已更新');};
}
function openRecord(type='体重') {
  modal('记下今天的成长',`<p class="modal-description">每一份细心，都让陪伴更长久。</p><form id="record-form"><div class="record-type-options">${Object.keys(recordIcon).map(t=>`<button type="button" class="${t===type?'selected':''}" data-type="${t}">${icon(recordIcon[t])}<span>${t}</span></button>`).join('')}</div><input name="type" type="hidden" value="${type}"><div class="form-row"><label>记录日期<input name="date" type="date" value="${dateKey()}" max="${dateKey()}" required></label><label id="record-value-label"><span id="value-label">体重（kg）</span><input name="value" id="record-value" type="number" step="0.01" min="0.01" max="300" placeholder="例如 12.8" required></label></div><label>备注 <span class="optional">选填</span><textarea name="note" maxlength="300" placeholder="食欲、运动、接种项目……留一点今天的细节。"></textarea></label><label id="next-date-field" hidden>下次计划日期 <span class="optional">选填</span><input name="next" type="date" min="${dateKey()}"></label><p class="field-help">${icon('shield')} 记录仅保存在此浏览器，会自动加入成长时间线。</p><div class="form-actions"><button type="button" class="secondary" onclick="closeModal()">取消</button><button class="primary">${icon('check')} 保存记录</button></div></form>`);
  function setType(t) {
    const form=$('#record-form'), input=$('#record-value');form.elements.type.value=t;
    form.querySelectorAll('[data-type]').forEach(b=>{b.classList.toggle('selected',b.dataset.type===t);b.setAttribute('aria-pressed',b.dataset.type===t);});
    $('#value-label').textContent=t==='体重'?'体重（kg）':t==='疫苗'?'接种项目':t==='驱虫'?'驱虫项目':'就诊项目';
    input.type=t==='体重'?'number':'text';input.placeholder=t==='体重'?'例如 12.8':t==='疫苗'?'例如 年度联合疫苗':t==='驱虫'?'例如 体外驱虫':'例如 皮肤检查';input.value='';input.maxLength=60;
    $('#next-date-field').hidden=t==='体重'||t==='就诊';
  }
  $('#record-form').querySelectorAll('[data-type]').forEach(b=>b.onclick=()=>setType(b.dataset.type));setType(type);
  $('#record-form').onsubmit=e=>{
    e.preventDefault();const r=Object.fromEntries(new FormData(e.target));if(!r.value.trim()){return;}
    if(r.type==='体重')r.value=`${Number(r.value)} kg`;
    else r.value=r.value.trim();
    if(r.type==='体重'||r.type==='就诊') delete r.next;
    records.unshift(r);if(!persist('paw-records',records)){records.shift();return;}
    closeModal();render(false);toast('已保存，成长时间线也多了一枚小爪印');
  };
}
function deleteRecord(index) {const [removed]=records.splice(index,1);persist('paw-records',records);render(false);toast('记录已删除',()=>{records.splice(index,0,removed);persist('paw-records',records);render(false);});}
function openPost() {
  modal('分享今天的小美好',`<form id="post-form"><label>这一刻，想记录什么？<textarea name="text" required maxlength="500" placeholder="今天的散步、第一次握手、一个可爱的睡姿……"></textarea></label><label class="upload-label">${icon('image')} 添加一张照片 <span class="optional">选填，最大 5 MB</span><input id="post-image-input" type="file" accept="image/jpeg,image/png,image/webp"></label><img id="upload-preview" class="upload-preview" alt="选中的日常照片" hidden><div class="form-row"><label>话题<select name="tag"><option>养宠日常</option><option>遛弯日记</option><option>猫咪日常</option><option>成长瞬间</option></select></label><label>所在城市<input name="city" value="${esc(city)}" maxlength="20" required></label></div><p class="field-help">${icon('info')} 发布到本机体验社区，保留属于你的回忆。</p><p class="error" id="post-error" role="alert"></p><div class="form-actions"><button type="button" class="secondary" onclick="closeModal()">取消</button><button class="primary" id="post-submit">${icon('plus')} 发布日常</button></div></form>`);
  let image='',pending=false;
  $('#post-image-input').onchange=async e=>{
    const file=e.target.files[0];image='';$('#upload-preview').hidden=true;$('#post-error').textContent='';if(!file)return;
    if(file.size>5*1024*1024||!['image/jpeg','image/png','image/webp'].includes(file.type)){$('#post-error').textContent='请选择 5 MB 以内的 JPG、PNG 或 WebP 图片。';e.target.value='';return;}
    pending=true;$('#post-submit').disabled=true;
    try {const bmp=await createImageBitmap(file),scale=Math.min(1,1000/Math.max(bmp.width,bmp.height)),canvas=document.createElement('canvas');canvas.width=Math.round(bmp.width*scale);canvas.height=Math.round(bmp.height*scale);canvas.getContext('2d').drawImage(bmp,0,0,canvas.width,canvas.height);image=canvas.toDataURL('image/jpeg',0.75);bmp.close();$('#upload-preview').src=image;$('#upload-preview').hidden=false;}catch{$('#post-error').textContent='这张图片未能读取，请换一张。';}finally{pending=false;$('#post-submit').disabled=false;}
  };
  $('#post-form').onsubmit=e=>{e.preventDefault();if(pending)return;const values=Object.fromEntries(new FormData(e.target));if(!values.text.trim()){return;}const post={...values,text:values.text.trim(),id:`mine-${Date.now()}`,mine:true,name:'小林和毛孩子',img:image,likes:0,comments:[],date:dateKey()};posts.unshift(post);if(!persist('paw-posts',posts)){posts.shift();return;}closeModal();feedFilter='我的分享';navigate('community');toast('这一刻，已经好好收藏');};
}
function toggleLike(id) {const p=posts.find(p=>p.id===id);p.liked=!p.liked;persist('paw-posts',posts);render(false);}
function toggleBookmark(id) {const p=posts.find(p=>p.id===id);p.saved=!p.saved;persist('paw-posts',posts);render(false);toast(p.saved?'已收藏这份小美好':'已取消收藏');}
function openComments(id) {
  const p=posts.find(p=>p.id===id);if(!p)return;
  modal('和宠友聊两句',`<p class="modal-description">${esc(p.text).slice(0,120)}</p><div class="comment-list">${p.comments.length?p.comments.map(c=>`<div class="comment"><b>${esc(c.name)}</b><p>${esc(c.text)}</p></div>`).join(''):'<p class="empty-comment">还没有回应，留下第一句温暖的话吧。</p>'}</div><form id="comment-form"><label>你的回应<textarea name="text" required maxlength="200" placeholder="分享你的经验，或送上一份鼓励。"></textarea></label><div class="form-actions"><button class="primary">发布回应</button></div></form>`);
  $('#comment-form').onsubmit=e=>{e.preventDefault();const text=new FormData(e.target).get('text').trim();if(!text)return;p.comments.push({name:'小林和毛孩子',text});persist('paw-posts',posts);closeModal();render(false);toast('回应已保存在体验社区');};
}
function toggleFollow(id) {following=following.includes(id)?following.filter(x=>x!==id):[...following,id];persist('paw-following',following);render(false);}
function greetFriend(id) {const f=friends.find(f=>f.id===id);modal(`向${esc(f.name)}打个招呼`, `<p class="modal-description">和 ${esc(f.owner)}聊聊养宠日常，认识一个新朋友。</p><form id="greet-form"><label>打招呼的话<textarea required maxlength="200">你好呀！我家${esc(profile.name)}也喜欢散步，很高兴在${esc(city)}遇见你们。</textarea></label><p class="field-help">体验版互动只保存在本机，不会发送给真实用户。</p><div class="form-actions"><button class="secondary" type="button" onclick="closeModal()">取消</button><button class="primary">记录这份问候</button></div></form>`);$('#greet-form').onsubmit=e=>{e.preventDefault();if(!greeted.includes(id))greeted.push(id);persist('paw-greeted',greeted);closeModal();render(false);toast('已记录问候，期待温暖的相遇');};}
function setCity(value) {city=value;persist('paw-city',city);render(false);}
function setFilter(kind,value) {if(kind==='health')healthFilter=value;if(kind==='feed')feedFilter=value;if(kind==='pet')petFilter=value;render(false);}
function chartWeights() {return sortedRecords().filter(r=>r.type==='体重'&&Number.isFinite(parseFloat(r.value))&&parseFloat(r.value)>0).reverse();}
function weightChart() {
  const cutoff=dateKey(new Date(Date.now()-chartPeriod*86400000)), all=chartWeights(), data=all.filter(r=>r.date>=cutoff && r.date<=dateKey()), latest=all.at(-1);
  if(!data.length)return emptyState('scale','给成长一个小刻度','这个时间段还没有体重记录，称一次体重，留下今天的足迹。','记一次体重',"openRecord('体重')");
  const values=data.map(r=>parseFloat(r.value)), min=Math.min(...values), max=Math.max(...values), pad=Math.max(0.4,(max-min)*0.3), lower=Math.max(0,min-pad), upper=max+pad;
  const y=v=>155-(v-lower)/(upper-lower)*115;
  const first=Date.parse(data[0].date),last=Date.parse(data.at(-1).date),span=last-first;
  const coords=data.map((r,i)=>({x:data.length===1?300:50+(span?(Date.parse(r.date)-first)/span:i/(data.length-1))*500,y:y(values[i]),r}));
  const line=coords.map((p,i)=>`${i?'L':'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '), diff=values.at(-1)-values[0];
  return `<div class="chart-head-summary"><div class="chart-summary"><strong>${esc(parseFloat(latest.value))}<small>kg</small></strong><span>最近记录 · ${latest.date.slice(5).replace('-','/')}</span></div><span class="trend-tag">${data.length>1?`较期初 ${diff>=0?'+':''}${diff.toFixed(1)} kg`:'第一枚成长刻度'}</span></div><svg class="chart" viewBox="0 0 600 200" role="img" aria-label="近${chartPeriod}天体重趋势，共${data.length}条记录，最新${esc(latest.value)}"><defs><linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6a9b7f" stop-opacity=".20"/><stop offset="100%" stop-color="#6a9b7f" stop-opacity="0"/></linearGradient></defs>${[lower,(lower+upper)/2,upper].map(v=>`<path d="M50 ${y(v)}H555" stroke="#e7ede8" stroke-dasharray="4 5"/><text x="5" y="${y(v)+4}">${v.toFixed(1)}</text>`).join('')}${data.length>1?`<path d="${line} L550 155 L50 155Z" fill="url(#chart-fill)"/><path d="${line}" stroke="#628d74" stroke-width="3" stroke-linejoin="round" fill="none"/>`:''}${coords.map(p=>`<circle cx="${p.x}" cy="${p.y}" r="5" fill="#fff" stroke="#628d74" stroke-width="2.5"><title>${esc(p.r.date)} · ${esc(p.r.value)}</title></circle>`).join('')}${coords.filter((_,i)=>i===0||i===coords.length-1||coords.length>4&&i===Math.floor(coords.length/2)).map(p=>`<text x="${p.x}" y="187" text-anchor="middle">${p.r.date.slice(5).replace('-','/')}</text>`).join('')}</svg><p class="chart-foot">${icon('info')} ${data.length===1?'再记一次体重，就能看到成长趋势。':'根据已记录的体重绘制，关注变化，比关注数字更重要。'}</p>`;
}
function emptyState(i,title,text,button,action) {return `<div class="empty-state"><span>${icon(i)}</span><h3>${title}</h3><p>${text}</p>${button?`<button class="primary" onclick="${action}">${button}</button>`:''}</div>`;}
function reminderItems() {
  const latest=new Map();sortedRecords().forEach(r=>{if(!latest.has(r.type))latest.set(r.type,r);});
  return ['驱虫','疫苗','体重'].map(type=>{const r=latest.get(type),next=type==='体重'&&r?dateKey(new Date(Date.parse(r.date+'T12:00:00+08:00')+7*86400000)):r?.next;return {type,title:type==='体重'?'定期称重':type==='驱虫'?'下一次驱虫':'下一次疫苗',date:next||'',days:next?dayDifference(next,dateKey()):null};}).sort((a,b)=>(a.days??9999)-(b.days??9999));
}
function reminderList() {return reminderItems().map(r=>`<div class="reminder"><span class="reminder-icon ${r.type==='疫苗'?'purple':r.type==='体重'?'green':''}">${icon(recordIcon[r.type])}</span><div class="reminder-info"><b>${r.title}</b><small>${r.date?r.date.replaceAll('-',' / '):'添加记录，安排下次计划'}</small></div><button class="reminder-action" onclick="openRecord('${r.type}')" aria-label="记录${r.type}">${r.days===null?'去记录':r.days<0?'待记录':r.days===0?'今天':r.days+' 天后'}${icon('chevron')}</button></div>`).join('');}
function showReminders() {modal('陪伴，也需要一点小计划',`<p class="modal-description">把需要记住的事，安心交给你的健康小日历。</p>${reminderList()}<p class="notice">提醒由已填写的下次计划生成；称重以最近记录后 7 天展示。请按兽医建议安排疫苗和驱虫。</p>`);}
function recordRows(list) {return list.map(r=>`<article class="record-row"><span class="record-icon type-${r.type}">${icon(recordIcon[r.type])}</span><div class="record-data"><b>${esc(r.type==='体重'?'体重记录':r.value)}</b><p>${esc(r.note||'每一份记录，都是认真陪伴的证明。')}</p></div><div class="record-date"><span>${esc(r.date).replaceAll('-',' / ')}</span><small>${esc(r.type)}</small></div><strong class="record-value">${r.type==='体重'?esc(r.value):icon('check')}</strong><button class="delete-btn" onclick="deleteRecord(${r.index})" aria-label="删除${esc(r.date)}的${r.type}记录">${icon('trash')}</button></article>`).join('');}
function homePage() {
  const weight=chartWeights().at(-1), recent=sortedRecords().slice(0,3);
  return `<section class="hero"><div class="hero-content"><span class="hero-tag">${icon('paw')} ${esc(profile.name)}的专属成长空间</span><h2 class="hero-title">有你在，<br><strong><span class="desktop-copy">每一天都很可爱。</span><span class="mobile-copy">每天都可爱。</span></strong></h2><p>${esc(profile.breed)} · ${esc(profile.sex)} · ${ageLabel()}</p><div class="hero-action-line"><span class="pill">${icon('heart')} 已陪伴 ${togetherDays()} 天</span><button class="text-btn" onclick="openProfile()">编辑小档案 ${icon('edit')}</button></div></div><img src="assets/hero-dog.jpg" alt="可乐在户外享受阳光" fetchpriority="high"><div class="hero-bubble">${icon('sparkles')}<div><b>今天，也要一起快乐呀</b><span>把平凡日子，过成限定回忆</span></div></div></section>
  <div class="metrics">${[
    ['最近体重',weight?parseFloat(weight.value):'—','kg','scale',weight?'上次记录 '+weight.date.slice(5).replace('-','/'):'给成长留下第一枚刻度','health'],
    ['健康档案',records.length,'条','shield','把每一份用心，妥善收藏','health'],
    ['陪伴时光',togetherDays(),'天','calendar','我们一起走过的日子','timeline'],
    ['成长日常',posts.filter(p=>p.mine).length,'篇','camera','收藏生活里的小美好','community'],
  ].map(m=>`<button class="metric" onclick="navigate('${m[5]}')"><span class="metric-icon">${icon(m[3])}</span><span class="metric-label">${m[0]}</span><span class="metric-value">${esc(m[1])}<em>${m[2]}</em></span><span class="metric-bottom">${m[4]}</span></button>`).join('')}</div>
  <div class="overview-grid"><section class="card"><div class="section-head"><h2>一点一滴，长大了<span class="subtitle">体重趋势</span></h2><div class="segmented" aria-label="体重趋势时间范围"><button class="${chartPeriod===30?'active':''}" onclick="chartPeriod=30;render(false)" aria-pressed="${chartPeriod===30}">近30天</button><button class="${chartPeriod===90?'active':''}" onclick="chartPeriod=90;render(false)" aria-pressed="${chartPeriod===90}">近90天</button></div></div>${weightChart()}</section><section class="card reminder-card"><div class="section-head"><h2>接下来的小事</h2><span class="section-label">健康小日历</span></div>${reminderList()}<p class="chart-foot">${icon('shield')} 细心一点，安心多一点。</p></section></div>
  <div class="quick-actions"><button class="quick-action" onclick="openRecord('体重')"><span class="quick-icon">${icon('scale')}</span><span class="quick-text"><b>记一次体重</b><small>让每一点成长看得见</small></span>${icon('plus')}</button><button class="quick-action" onclick="openRecord('疫苗')"><span class="quick-icon purple">${icon('syringe')}</span><span class="quick-text"><b>更新健康档案</b><small>疫苗、驱虫，一处管理</small></span>${icon('plus')}</button><button class="quick-action" onclick="openPost()"><span class="quick-icon orange">${icon('camera')}</span><span class="quick-text"><b>收藏今天的可爱</b><small>照片和心情，都不遗漏</small></span>${icon('plus')}</button></div>
  <div class="home-lower"><section class="card"><div class="section-head"><h2>最近的成长足迹</h2><button class="text-btn" onclick="navigate('timeline')">翻开时间线 ${icon('chevron')}</button></div><div class="mini-timeline">${recent.map(r=>`<article class="timeline-entry"><small>${r.date.replaceAll('-',' / ')}</small><h3>${esc(r.type)} · ${esc(r.value)}</h3><p>${esc(r.note)}</p></article>`).join('')||'<p class="subtle">还没有记录，从今天开始吧。</p>'}</div></section><section class="card neighbor-promo"><div class="section-head"><h2>附近，也有新朋友</h2><span class="match-note">${icon('pin')} ${esc(city)}</span></div><div class="community-teaser"><img class="neighbor-photo" src="assets/park-dog.jpg" alt="等你一起散步的狗狗" loading="lazy"><div><strong>下一次散步，一起吧</strong><p>和同城宠友交换经验，<br>让毛孩子也有自己的朋友圈。</p><button class="text-btn" onclick="navigate('nearby')">发现附近宠友 ${icon('chevron')}</button></div></div><div class="avatar-row"><img src="assets/community-cat.jpg" alt=""><img src="assets/community-dog.jpg" alt=""><img src="assets/park-dog.jpg" alt=""><span>每一次相遇，都是新的故事</span></div></section></div>`;
}
function healthPage() {
  const list=sortedRecords().filter(r=>(healthFilter==='全部'||r.type===healthFilter)&&`${r.value}${r.note}${r.date}`.toLowerCase().includes(searchTerm.toLowerCase()));
  return `<div class="health-summary">${[['体重','scale','规律称重，观察变化'],['疫苗','syringe','每一次守护，都有记录'],['驱虫','drop','小计划，大安心'],['就诊','heart','把健康细节妥善保存']].map(([t,i,desc])=>`<button class="health-summary-item ${healthFilter===t?'selected':''}" onclick="setFilter('health','${t}')"><span class="record-icon type-${t}">${icon(i)}</span><div><span>${t}记录</span><strong>${records.filter(r=>r.type===t).length}<small> 条</small></strong><p>${desc}</p></div></button>`).join('')}</div><div class="health-grid"><section class="card"><div class="section-head"><h2>健康记录<span class="subtitle" id="record-count">${list.length} 条</span></h2><button class="text-btn" onclick="exportRecords()">${icon('download')} 导出</button></div><div class="toolbar"><div class="page-tabs">${['全部','体重','疫苗','驱虫','就诊'].map(t=>`<button class="filter ${healthFilter===t?'active':''}" onclick="setFilter('health','${t}')" aria-pressed="${healthFilter===t}">${t}</button>`).join('')}</div><label class="search-box">${icon('search')}<input id="health-search" type="search" aria-label="搜索健康记录" placeholder="搜索项目、备注" value="${esc(searchTerm)}"></label></div><div class="health-list" id="records">${list.length?recordRows(list):emptyState('heart','还没有这类小记录','试试其他分类，或为毛孩子记下今天的健康状态。','添加健康记录','openRecord()')}</div></section><aside><section class="card insight-card"><span class="insight-icon">${icon('leaf')}</span><h2>细心记录，是最长情的照顾。</h2><p>不必记住所有细节。把每次称重、接种和驱虫留下来，让下一次照顾更从容。</p><button class="secondary" onclick="openRecord()">${icon('plus')} 添加一份用心</button></section><section class="card" style="margin-top:20px"><div class="section-head"><h2>健康小日历</h2></div>${reminderList()}<p class="chart-foot">计划日期请以兽医建议为准。</p></section></aside></div>`;
}
function timelinePage() {
  const list=sortedRecords(), events=[...list.map(r=>({...r,sortDate:r.date})),...posts.filter(p=>p.mine).map(p=>({...p,sortDate:p.date||dateKey(),isPost:true})),{sortDate:profile.adopted,isAdoption:true}].sort((a,b)=>b.sortDate.localeCompare(a.sortDate));
  let lastMonth='';
  return `<div class="timeline-layout"><section class="timeline-large">${events.map(e=>{const month=e.sortDate.slice(0,7),header=month!==lastMonth?`<h2 class="timeline-month">${month.slice(0,4)} 年 · ${Number(month.slice(5))} 月</h2>`:'';lastMonth=month;return header+`<article class="timeline-entry"><small>${dateLabel(e.sortDate)}</small><div class="timeline-card"><span class="record-icon type-${e.type||'日常'}">${icon(e.isPost?'camera':e.isAdoption?'paw':recordIcon[e.type])}</span><div class="record-data"><span class="timeline-tag">${e.isAdoption?'故事的开始':e.isPost?'生活小美好':esc(e.type)}</span><h3>${e.isAdoption?`第一次见面，从此多了一位家人`:e.isPost?esc(e.text):`${esc(e.type)} · ${esc(e.value)}`}</h3><p>${e.isAdoption?`欢迎你，${esc(profile.name)}！我们的故事从这一天开始。`:e.isPost?'这一天的快乐，已经好好收藏。':esc(e.note||'认真陪伴的每一步，都值得记住。')}</p>${e.isAdoption||e.img?`<img class="timeline-photo" src="${e.isAdoption?'assets/hero-dog.jpg':safeImage(e.img)}" alt="成长回忆" loading="lazy">`:''}</div></div></article>`;}).join('')}</section><aside class="card timeline-aside"><img class="timeline-avatar" src="assets/hero-dog.jpg" alt="可乐"><span class="eyebrow">OUR LITTLE STORY</span><h2>和${esc(profile.name)}的第 ${togetherDays()} 天</h2><p>时光会走远，<br>爱过的痕迹会留下来。</p><div class="timeline-stats"><div><strong>${records.length}</strong><span>健康足迹</span></div><div><strong>${posts.filter(p=>p.mine).length}</strong><span>生活回忆</span></div></div><button class="primary" onclick="openPost()">${icon('camera')} 记录新回忆</button></aside></div>`;
}
function nearbyPage() {
  const list=friends.filter(f=>petFilter==='全部宠物'||f.type===petFilter);
  return `<section class="nearby-banner"><div><span class="eyebrow">GOOD COMPANY, CLOSE BY</span><h2>下一次散步，多一份陪伴。</h2><p>从分享经验到一起遛弯，遇见懂你和毛孩子的人。</p></div><div class="nearby-art">${icon('pin')}${icon('paw')}</div></section><div class="toolbar nearby-toolbar"><div class="page-tabs">${['全部宠物','狗狗','猫咪'].map(t=>`<button class="filter ${petFilter===t?'active':''}" onclick="setFilter('pet','${t}')" aria-pressed="${petFilter===t}">${t}</button>`).join('')}</div><label class="city-picker">${icon('pin')}<select class="select-filter" aria-label="选择城市" id="city-select">${['上海','北京','杭州','深圳','成都'].map(c=>`<option ${c===city?'selected':''}>${c}</option>`).join('')}</select></label></div><p class="stats-line">为你发现 ${list.length} 位同城示例宠友 · 按距离排列 <span class="subtle">城市可切换，距离为产品演示数据</span></p><div class="friend-grid">${list.map(f=>`<article class="card friend-card"><div class="friend-image-wrap"><img class="friend-image" src="${f.img}" alt="${f.name}的日常" loading="lazy"><span class="friend-pet-line">${icon(f.type==='猫咪'?'paw':'leaf')} ${f.type}</span></div><div class="friend-body"><div class="friend-top"><h3 class="friend-name">${f.name}</h3><span class="distance">${icon('pin')} ${f.distance} km</span></div><p class="friend-meta">${f.breed} · ${f.age} · ${esc(city)}</p><p class="friend-description">${f.desc}</p><div class="tags">${f.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div><div class="friend-owner"><span class="avatar user-avatar small">${f.owner[0]}</span><span>${f.owner}</span></div><div class="friend-action"><button class="primary ${following.includes(f.id)?'followed':''}" onclick="toggleFollow('${f.id}')" aria-pressed="${following.includes(f.id)}">${icon(following.includes(f.id)?'check':'plus')} ${following.includes(f.id)?'已关注':'关注宠友'}</button><button class="secondary" onclick="greetFriend('${f.id}')">${icon('message')} ${greeted.includes(f.id)?'已打招呼':'打个招呼'}</button></div></div></article>`).join('')}</div><div class="nearby-footnote">${icon('shield')} 不需要精确定位，也能发现同城的陪伴。示例互动不会向真实用户发送消息。</div>`;
}
function safeImage(url) {return typeof url==='string' && (/^assets\/[a-z0-9-]+\.jpg$/.test(url)||/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(url))?url:'';}
function postCard(p) {
  return `<article class="card post">${safeImage(p.img)?`<img class="post-image" src="${safeImage(p.img)}" alt="${esc(p.name)}的宠物日常" loading="lazy">`:''}<div class="post-body"><div class="post-author"><span class="avatar user-avatar small">${esc(p.name?.[0]||'宠')}</span><div><strong>${esc(p.name)}</strong><small>${esc(p.city)} · ${p.mine?'我的日常':'分享生活的小确幸'}</small></div><button class="post-save ${p.saved?'saved':''}" onclick="toggleBookmark('${esc(p.id)}')" aria-label="${p.saved?'取消收藏':'收藏日常'}" aria-pressed="${!!p.saved}">${icon('bookmark')}</button></div><p class="post-text">${esc(p.text)}</p><div class="tags"><button class="tag" onclick="setFilter('feed','${['养宠日常','遛弯日记','猫咪日常','成长瞬间'].includes(p.tag)?p.tag:'发现日常'}')"># ${esc(p.tag)}</button></div><div class="post-actions"><button class="${p.liked?'liked':''}" onclick="toggleLike('${esc(p.id)}')" aria-label="${p.liked?'取消喜欢':'喜欢日常'}" aria-pressed="${!!p.liked}">${icon('heart')} ${p.likes+(p.liked?1:0)||'喜欢'}</button><button onclick="openComments('${esc(p.id)}')">${icon('message')} ${p.comments.length||'回应'}</button><span class="post-date">${p.mine?'刚刚记录':'让陪伴被看见'}</span></div></div></article>`;
}
function communityPage() {
  const list=posts.filter(p=>feedFilter==='发现日常'||feedFilter==='我的分享'&&p.mine||feedFilter==='我的收藏'&&p.saved||p.tag===feedFilter);
  return `<div class="toolbar community-toolbar"><div class="page-tabs">${['发现日常','我的分享','我的收藏'].map(t=>`<button class="filter ${feedFilter===t?'active':''}" onclick="setFilter('feed','${t}')" aria-pressed="${feedFilter===t}">${t}</button>`).join('')}${!['发现日常','我的分享','我的收藏'].includes(feedFilter)?`<button class="filter active" onclick="setFilter('feed','发现日常')"># ${esc(feedFilter)} ${icon('close')}</button>`:''}</div><span class="subtle">和懂你的人，分享有毛孩子的每一天。</span></div><div class="community-layout"><section><div class="feed-grid">${list.map(postCard).join('')}</div>${!list.length?emptyState('camera',feedFilter==='我的收藏'?'还没有收藏的小美好':'给平凡的一天，留一点纪念','照片也好，一句话也好，每个和它在一起的日子都值得记录。',feedFilter==='我的收藏'?'去发现日常':'分享第一篇日常',feedFilter==='我的收藏'?"setFilter('feed','发现日常')":'openPost()'):''}</section><aside class="community-sidebar"><section class="card"><div class="section-head"><h2>大家在聊</h2>${icon('sparkles')}</div><div class="topic-list">${[['遛弯日记','把散步走成小小冒险'],['猫咪日常','家有猫咪的幸福时刻'],['成长瞬间','那些值得记住的第一次']].map(t=>`<button class="topic-row" onclick="setFilter('feed','${t[0]}')"><span class="topic-hash">#</span><span><b>${t[0]}</b><small>${t[1]}</small></span>${icon('chevron')}</button>`).join('')}</div></section><section class="card community-cta"><span class="note-art">${icon('camera')}</span><h2>今天的可爱，<br>想和大家分享吗？</h2><p>这里有一群，同样把毛孩子<br>放在心尖上的人。</p><button class="primary" onclick="openPost()">${icon('plus')} 分享日常</button></section><p class="community-disclaimer">${icon('info')} 示例社区内容仅供体验。你的新动态与互动保存在当前浏览器。</p></aside></div>`;
}
function exportRecords() {
  const content='\uFEFF'+[['类型','日期','项目/数值','备注','下次计划'],...sortedRecords().map(r=>[r.type,r.date,r.value,r.note||'',r.next||''])].map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n');
  const link=document.createElement('a'),url=URL.createObjectURL(new Blob([content],{type:'text/csv;charset=utf-8;'}));link.href=url;link.download='爪印-健康记录.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('健康档案已导出');
}
function render(scroll=true) {
  $('#page-label').textContent=names[page];$('#city-label').textContent=city;$('#sidebar-days').textContent=`用心陪伴的第 ${togetherDays()} 天`;
  document.querySelectorAll('nav [data-page]').forEach(b=>{b.classList.toggle('active',b.dataset.page===page);if(b.dataset.page===page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
  const headings={home:['小爪印，大大的成长。','记录毛孩子的每一天，也珍藏一起走过的时光。'],health:['健康档案','把健康的小细节，变成安心的大底气。'],timeline:['一起长大的日子','照片会泛黄，爱过的痕迹不会。'],nearby:['附近宠友','在同一座城市，遇见同样温柔的人。'],community:['毛孩子的朋友圈','分享一份可爱，收获一整天的好心情。']};
  const title=headings[page];
  $('#main').innerHTML=`<div class="page-heading"><div><div class="eyebrow">${{home:'A LITTLE PAW, A BIG PART OF LIFE',health:'CARE IN EVERY LITTLE DETAIL',timeline:'A STORY WE WRITE TOGETHER',nearby:'NEARBY PAWS, NEW FRIENDS',community:'LITTLE MOMENTS, SHARED JOY'}[page]}</div><h1>${title[0]}</h1><p>${title[1]}</p></div><div class="heading-actions">${page==='home'?`<span class="today-date">${new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',month:'long',day:'numeric',weekday:'long'}).format(new Date())}</span>`:''}<button class="primary" onclick="${page==='nearby'?"document.querySelector('#city-select').focus()":page==='community'||page==='timeline'?'openPost()':'openRecord()'}">${icon('plus')} ${page==='nearby'?'选择城市':page==='community'?'分享日常':page==='timeline'?'记录小美好':'添加记录'}</button></div></div>${({home:homePage,health:healthPage,timeline:timelinePage,nearby:nearbyPage,community:communityPage})[page]()}`;
  if($('#health-search'))$('#health-search').oninput=e=>{searchTerm=e.target.value;const list=sortedRecords().filter(r=>(healthFilter==='全部'||r.type===healthFilter)&&`${r.value}${r.note}${r.date}`.toLowerCase().includes(searchTerm.toLowerCase()));if($('#record-count'))$('#record-count').textContent=list.length+' 条';$('#records').innerHTML=list.length?recordRows(list):emptyState('search','没有找到匹配的记录','换个关键词试试，或添加一条新的健康记录。','','');};
  if($('#city-select'))$('#city-select').onchange=e=>setCity(e.target.value);
  if(scroll)window.scrollTo({top:0,behavior:'instant'});
}
function navigate(target) {if(!names[target])return;if(location.hash!==`#${target}`){location.hash=target;}else{page=target;render();}}
window.addEventListener('hashchange',()=>{page=names[location.hash.slice(1)]?location.hash.slice(1):'home';render();});
$('#navigation').querySelectorAll('[data-page]').forEach(b=>{b.onclick=()=>navigate(b.dataset.page);b.setAttribute('aria-label',names[b.dataset.page]);});
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
$('#dialog').addEventListener('click',e=>{if(e.target===$('#dialog')){const r=$('#dialog').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModal();}});
page=names[location.hash.slice(1)]?location.hash.slice(1):'home';render();
