// BodyOS V1.1 additions: muscle distribution + secure Kimi vision proxy client.
let muscleMode='main', muscleView='front', selectedFoodBase64='';
const muscleNames=['胸部','背部','肩部','二头肌','三头肌','股四头肌','腘绳肌','臀部','小腿','核心'];
const muscleAliases={
 '胸部':['胸','胸大肌','卧推','飞鸟','俯卧撑'], '背部':['背','背阔','斜方','引体','下拉','划船'],
 '肩部':['肩','三角肌','推举','侧平举','反向飞鸟'], '二头肌':['二头','肱二','弯举'], '三头肌':['三头','肱三','下压','臂屈伸'],
 '股四头肌':['股四','腿部','深蹲','腿举','腿屈伸'], '腘绳肌':['腘绳','腿后','腿弯举'],
 '臀部':['臀','臀桥','臀腿'], '小腿':['小腿','提踵'], '核心':['核心','腹','平板','卷腹']
};
const assistMap={'胸部':['三头肌','肩部'],'背部':['二头肌','肩部'],'肩部':['三头肌'],'二头肌':['背部'],'三头肌':['胸部','肩部'],'股四头肌':['臀部','核心'],'腘绳肌':['臀部','背部'],'臀部':['腘绳肌','核心'],'小腿':['股四头肌'],'核心':['臀部','背部']};
function muscleOf(label){const s=String(label||'');for(const [k,words] of Object.entries(muscleAliases))if(words.some(w=>s.includes(w)))return k;return null}
function muscleStats(){const counts=Object.fromEntries(muscleNames.map(x=>[x,0]));for(const sess of state.sessions||[])for(const ex of sess.exercises||[]){const m=muscleOf(ex.muscle)||muscleOf(ex.name);if(!m)continue;const sets=(ex.sets||[]).filter(x=>x.done).length;if(muscleMode==='main')counts[m]+=sets;else for(const a of (assistMap[m]||[]))counts[a]+=sets;}return counts}
function shade(n,max){if(!n)return '#e8ece9';const r=n/max;return r>.75?'#377df0':r>.5?'#6da4f5':r>.25?'#a8c9f8':'#d3e3fb'}
function svgRegion(id,d){const c=shade(muscleStats()[id],Math.max(1,...Object.values(muscleStats())));return `<path class="muscle-region" tabindex="0" role="button" aria-label="${id}" data-muscle="${id}" d="${d}" fill="${c}" onclick="focusMuscle('${id}')"><title>${id}：${muscleStats()[id]} 组</title></path>`}
function renderMuscleMap(){const root=document.getElementById('muscleMap');if(!root)return;const front=muscleView==='front';let regions=front?[
 ['肩部','M82 80 Q62 72 57 91 L69 112 Q84 110 91 96 Z M118 80 Q138 72 143 91 L131 112 Q116 110 109 96 Z'],
 ['胸部','M78 102 Q93 89 101 104 L100 139 Q84 141 72 128 Z M122 102 Q107 89 99 104 L100 139 Q116 141 128 128 Z'],
 ['核心','M84 139 Q100 132 116 139 L113 198 Q100 207 87 198 Z'],
 ['股四头肌','M78 208 Q91 201 98 210 L94 288 Q82 294 75 279 Z M122 208 Q109 201 102 210 L106 288 Q118 294 125 279 Z'],
 ['小腿','M78 295 Q90 289 95 300 L91 374 Q80 380 75 367 Z M122 295 Q110 289 105 300 L109 374 Q120 380 125 367 Z']
 ]:[
 ['肩部','M81 82 Q63 76 58 95 L70 116 Q84 111 92 97 Z M119 82 Q137 76 142 95 L130 116 Q116 111 108 97 Z'],
 ['背部','M82 105 Q100 94 118 105 L119 177 Q100 188 81 177 Z'],
 ['二头肌','M57 112 Q48 118 50 147 L59 158 Q67 145 67 121 Z M143 112 Q152 118 150 147 L141 158 Q133 145 133 121 Z'],
 ['三头肌','M51 161 Q44 170 51 192 L62 197 Q67 180 61 161 Z M149 161 Q156 170 149 192 L138 197 Q133 180 139 161 Z'],
 ['臀部','M82 180 Q100 170 118 180 L119 214 Q100 224 81 214 Z'],
 ['腘绳肌','M78 218 Q91 212 98 220 L94 287 Q82 294 75 279 Z M122 218 Q109 212 102 220 L106 287 Q118 294 125 279 Z'],
 ['小腿','M78 295 Q90 289 95 300 L91 374 Q80 380 75 367 Z M122 295 Q110 289 105 300 L109 374 Q120 380 125 367 Z']
 ];
 let body=`<svg viewBox="0 0 200 410" role="img" aria-label="${front?'正面':'背面'}肌群分布图"><circle cx="100" cy="28" r="18" class="muscle-silhouette"/><path class="muscle-silhouette" d="M82 49 Q100 42 118 49 L133 74 153 93 165 145 151 153 137 119 131 174 126 207 135 292 128 381 108 381 100 294 92 381 72 381 65 292 74 207 69 174 63 119 49 153 35 145 47 93 67 74Z"/>${regions.map(([id,d])=>svgRegion(id,d)).join('')}</svg>`;
 root.innerHTML=body;const stats=muscleStats();const ordered=muscleNames.slice().sort((a,b)=>stats[b]-stats[a]);document.getElementById('muscleGroups').innerHTML=ordered.map(n=>`<div class="muscle-card" data-muscle-card="${n}"><b>${n}</b><small>${stats[n]} 组 · ${stats[n]?'有训练记录':'暂无记录'}</small><div class="progress" style="margin-top:8px"><span style="width:${Math.min(100,stats[n]/Math.max(1,...Object.values(stats))*100)}%;background:${shade(stats[n],Math.max(1,...Object.values(stats)))}"></span></div></div>`).join('');
 ['muscleMainBtn','muscleAssistBtn','muscleFrontBtn','muscleBackBtn'].forEach(id=>{const el=document.getElementById(id);if(el)el.classList.toggle('primary',(id.includes('Main')&&muscleMode==='main')||(id.includes('Assist')&&muscleMode==='assist')||(id.includes('Front')&&muscleView==='front')||(id.includes('Back')&&muscleView==='back'))});}
function focusMuscle(n){document.querySelectorAll('[data-muscle-card]').forEach(x=>x.style.outline=x.dataset.muscleCard===n?'2px solid var(--accent)':'none')}
function setMuscleMode(m){muscleMode=m;renderMuscleMap()}
function setMuscleView(v){muscleView=v;renderMuscleMap()}
const _showTrainTab=showTrainTab;
function showTrainTab(t){['session','plans','library','history','muscle'].forEach(x=>{const el=$('train-'+x);if(el)el.classList.toggle('hidden',x!==t)});if(t==='muscle')renderMuscleMap()}
function saveAIEndpoint(){const v=$('aiEndpoint').value.trim();if(v&&!/^https:\/\//i.test(v)){alert('请填写 HTTPS Worker 地址');return}localStorage.setItem('bodyos-ai-endpoint',v);$('aiEndpointStatus').textContent=v?'AI 代理地址已保存在本机（不含密钥）。':'已清除 AI 代理地址。'}
async function imageToJpeg(file){const bitmap=await createImageBitmap(file);const max=1400,scale=Math.min(1,max/Math.max(bitmap.width,bitmap.height));const c=document.createElement('canvas');c.width=Math.round(bitmap.width*scale);c.height=Math.round(bitmap.height*scale);c.getContext('2d').drawImage(bitmap,0,0,c.width,c.height);bitmap.close?.();return c.toDataURL('image/jpeg',.82).split(',')[1]}
$('foodPhoto').onchange=async e=>{const f=e.target.files?.[0];if(!f)return;selectedFoodBase64='';$('photoPreview').innerHTML='';$('aiFoodStatus').textContent='正在准备照片…';try{selectedFoodBase64=await imageToJpeg(f);const url=URL.createObjectURL(f);$('photoPreview').innerHTML=`<img src="${url}" style="width:100%;max-height:220px;object-fit:contain;border-radius:12px;margin:8px 0"><div class="tiny">照片已准备好；点击 Kimi AI 识别后会发送给你配置的代理服务。</div>`;$('aiFoodStatus').textContent='照片已准备。AI 识别结果需要你核对后再保存。'}catch(err){$('aiFoodStatus').textContent='无法读取这张照片：'+err.message}}
async function analyzeFoodPhoto(){const endpoint=localStorage.getItem('bodyos-ai-endpoint');if(!endpoint){alert('请先在「我的 → AI 服务连接」中填写 Worker 地址。');return}if(!selectedFoodBase64){alert('请先选择食物照片。');return}const btn=$('analyzeFoodBtn');btn.disabled=true;btn.textContent='识别中…';$('aiFoodStatus').textContent='正在请求 Kimi 视觉模型，请稍候…';try{const r=await fetch(endpoint.replace(/\/$/, '')+'/analyze-food',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({imageBase64:selectedFoodBase64,mimeType:'image/jpeg'})});const j=await r.json();if(!r.ok)throw Error(j.error||`请求失败（${r.status}）`);const data=j.result||j;const clean=x=>x==null?'':String(x);$('mealName').value=clean(data.name||data.food_name);$('mealKcal').value=data.kcal??'';$('mealProtein').value=data.protein_g??data.protein??'';$('mealCarbs').value=data.carbs_g??data.carbs??'';$('mealFat').value=data.fat_g??data.fat??'';$('mealNote').value=clean(data.portion||data.note||'AI 估算，请核对份量');$('aiFoodStatus').innerHTML=`<div class="ai-result"><b>识别完成 · 估算结果待确认</b><div>${esc(data.name||data.food_name||'食物')} · ${data.portion?esc(data.portion):'份量未明确'}</div><div>约 ${data.kcal??'—'} kcal · 蛋白质 ${data.protein_g??data.protein??'—'}g · 碳水 ${data.carbs_g??data.carbs??'—'}g · 脂肪 ${data.fat_g??data.fat??'—'}g</div><small>视觉模型无法准确知道照片中的实际重量、配料和烹饪油量；请调整估算值再点击「保存这餐」。</small></div>`}catch(err){$('aiFoodStatus').textContent='识别失败：'+err.message+'。请检查 Worker 地址、部署状态和服务端配置。'}finally{btn.disabled=false;btn.textContent='✦ Kimi AI 识别照片'}}
