/* Reuses selected imagery from the user's original 智焕绣纹 material archive. */
const sourceMedia = [
  {file:'heritage-02.webp',label:'刺梨花与八锁纹',kind:'实物苗绣'},
  {file:'heritage-04.webp',label:'雷云纹藏刺梨花',kind:'实物苗绣'},
  {file:'heritage-03.webp',label:'桃夭花鸟苗绣',kind:'实物苗绣'},
  {file:'extracted-01.webp',label:'几何中心纹单元',kind:'提取纹样'},
  {file:'extracted-03.webp',label:'多色几何纹单元',kind:'提取纹样'},
  {file:'extracted-06.webp',label:'粉绿八角团花',kind:'提取纹样'},
  {file:'lora-02.webp',label:'植物创新纹样',kind:'原站 LoRA 创作示例'},
  {file:'lora-03.webp',label:'鸟纹创新方案',kind:'原站 LoRA 创作示例'}
];
const motifPhotos={butterfly:'heritage-02.webp',flower:'heritage-03.webp',geometry:'extracted-01.webp',bird:'lora-03.webp',cloud:'heritage-04.webp',spiral:'extracted-03.webp'};
function mediaImage(file,alt,extra=''){return `<img src="/assets/${file}" alt="${alt}" ${extra}>`}
function enhanceMedia(){
  document.title='智焕绣纹';
  const brandTitle=document.querySelector('.brand strong');if(brandTitle)brandTitle.textContent='智焕绣纹';
  const footerTitle=document.querySelector('.footer span');if(footerTitle)footerTitle.textContent='智焕绣纹 · 数字苗绣文化共创工作台';
  if(state.screen==='home'){
    const home=document.querySelector('.hero');
    if(home)home.innerHTML=`<div class="cover-glow" aria-hidden="true"></div><div class="cover-pattern-layer" aria-hidden="true">${mediaImage('extracted-03.webp','')}</div><div class="cover-pattern-echo" aria-hidden="true">${mediaImage('extracted-02.webp','')}</div><div class="cover-center"><div class="cover-monogram">✺</div><h1>智焕绣纹</h1><div class="cover-english">DIGITAL MIAO EMBROIDERY WORKBENCH</div><div class="cover-rule"></div><button class="cover-enter" onclick="go('theme')">START <span>⌄</span></button></div><div class="cover-corner top-left">MIAO EMBROIDERY · 2026</div><div class="cover-corner bottom-right">CULTURAL CO-CREATION STUDIO</div>`;
  }
  if(state.screen==='theme'){
    document.querySelectorAll('.theme-card .art').forEach((node,i)=>{const file=['heritage-02.webp','heritage-03.webp','extracted-03.webp'][i];if(file)node.insertAdjacentHTML('beforeend',mediaImage(file,'原站纹样参考素材'))});
    const grid=document.querySelector('.theme-grid');if(grid)grid.insertAdjacentHTML('afterend','<p class="media-credit">图像来自原版「智焕绣纹」素材库，用于主题联想；情感主题与传统纹样的对应关系仅供体验引导，不代表固定的文化释义。</p>');
  }
  if(state.screen==='explore'||state.screen==='create'){
    document.querySelectorAll('.motif-list .motif').forEach((node,i)=>{const m=motifs[i];if(m)node.insertAdjacentHTML('afterbegin',mediaImage(motifPhotos[m.id]||'heritage-02.webp','原站档案中的苗绣素材参考图'))});
  }
  if(state.screen==='explore'){
    const big=document.querySelector('.large-motif');if(big)big.insertAdjacentHTML('beforeend',mediaImage(motifPhotos[state.motif]||'heritage-02.webp','原站素材库中相关风格的图像资料'));
    const detail=document.querySelector('.pane.detail');if(detail)detail.insertAdjacentHTML('beforeend',`<p class="media-credit">当前主图为原站档案风格参考图，尚未建立与本页抽象纹样分类的一一对应证据，请勿将其当作对应母题的确证实例。</p><div class="record"><label>原站素材延展</label><div class="gallery-strip">${sourceMedia.slice(0,3).map(x=>mediaImage(x.file,x.label)).join('')}</div><p class="media-credit">以上为原站素材档案中的实物影像。现阶段沿用图片及档案名称；具体地域、年代、作者与文化释义需要继续补足来源证据。</p></div>`);
    const work=document.querySelector('.workspace');if(work)work.insertAdjacentHTML('afterend',`<section class="asset-archive"><div class="tag">FROM THE ORIGINAL MATERIAL ARCHIVE</div><h2>真实绣品与数字纹样档案</h2><p>参考原版智焕绣纹的素材组织逻辑，把实物、提取纹样和生成示例清晰区分，帮助普通用户形成来源意识。</p><div class="asset-gallery">${sourceMedia.map(x=>`<figure>${mediaImage(x.file,x.label)}<figcaption><span>${x.kind}</span><strong>${x.label}</strong></figcaption></figure>`).join('')}</div><p class="media-credit">以上名称和分类沿用原版项目的素材标注，未额外推断具体地域、时代、文化寓意或审核状态。</p></section>`);
  }
  if(state.screen==='create'){
    const side=document.querySelector('.composer > .pane:last-child');
    if(side)side.insertAdjacentHTML('beforeend',`<div class="record"><label>真实素材参考</label><div class="gallery-strip">${[sourceMedia[0],sourceMedia[3],sourceMedia[6]].map(x=>mediaImage(x.file,x.label)).join('')}</div><p class="media-credit">实物 · 提取纹样 · 原站 LoRA 示例。请观察不同资料类型，保留来源判断。</p></div>`);
    const can=document.querySelector('.canvas-wrap');if(can)can.insertAdjacentHTML('beforeend','<div class="media-credit">绣布中的可移动单元为矢量交互示意；周围素材来源于原站真实图像档案。后续可扩展为图片裁切、形态矢量化及真实纹样图层编辑。</div>');
  }
}
const renderCore=render;
render=function(){renderCore();enhanceMedia()};
render();
