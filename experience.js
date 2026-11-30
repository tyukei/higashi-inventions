(()=>{
const E=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
const yen=(lo,hi)=>!Number.isFinite(lo)||!Number.isFinite(hi)?'要見積':lo===hi?'約 ¥'+lo.toLocaleString('ja-JP'):'¥'+lo.toLocaleString('ja-JP')+'〜'+hi.toLocaleString('ja-JP');
const link=(label,url)=>{const a=E('a','buy-link',label+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;};
let dispose=null,mediaGeneration=0;
function destroy(){mediaGeneration++;dispose?.();dispose=null;}
function media(p,initial){destroy();const outer=E('div','media-browser'),bar=E('div','media-tabs'),view=E('div','media-view');bar.setAttribute('role','group');bar.setAttribute('aria-label','詳細画像と3D表示');
 const modes=[['usage','使用シーン'],['studio','白背景CG'],['assembly','組立スライダー'],['model','3D・STL部品'],['original','元の画像']];
 const buttons=new Map();
 async function show(mode){destroy();const generation=mediaGeneration;buttons.forEach((b,k)=>{b.classList.toggle('active',mode===k);b.setAttribute('aria-pressed',String(mode===k));});view.replaceChildren();const source=document.querySelector('#detail-source');if(source)source.textContent=mode==='usage'?'表示：AI生成の使用イメージ':mode==='assembly'?'表示：CADから作成した閲覧用の組立イメージ':mode==='model'?'表示：CAD／STLから変換した閲覧用3D':mode==='studio'?'表示：Blenderの白背景CG':'表示：元資料の設計プレビュー';
  if(mode==='model'||mode==='assembly'){
   const caption=E('p','media-caption',mode==='assembly'?(p.id===12?'コントローラー筐体の組立のみ。扉・搬送・加熱機構の設計完了を示すものではありません。':p.id===19?'ヒンジ付きのふたは開いた取付状態で保持し、内部機器とパネルの組立を表示します。':'スライダーを左右に動かすと、部品が離れた状態から組立状態まで確認できます。'):p.id===12?'元R0案のCAD配置と、CFM-CM174の採寸用STLを表示します。機種適合済みの完成機ではありません。':'CADの配置と、実際のSTL部品を切り替えて確認できます。');view.append(caption);
   const host=E('div','viewer-host');view.append(host);
   try{const module=await import('./viewer3d.js');if(generation===mediaGeneration)dispose=module.mountViewer(host,mode==='assembly'?[p.assemblyModel]:p.models,{assembly:mode==='assembly',nativeFasteners:p.id===20,scope:p.id===12?'コントローラー筐体のみ。ふたを筐体に重ねる組立イメージです。':p.id===20?'元CADの基板・画面・電池・筐体と締結部品を分け、元の組立位置へ集める表示です。ネジは元CADの簡略形状です。':p.assemblyInfo.illustrativeFasteners?'内部部品 → ふた → 金色の説明用ネジが上から入り、回転して締結されます。':'部品を分けてから、段階的に組立位置へ集めます。このモデルには説明用ネジを追加していません。'});}catch(e){host.append(E('p','model-status','3D表示を読み込めませんでした。画像表示・設計ZIPをご覧ください。'));}return;
  }
  const path=mode==='usage'?p.usageImage:mode==='studio'?p.studioImage:p.originalImage;
  if(path){const img=E('img');img.src=path;img.alt=p.title+(mode==='usage'?'のAI生成使用イメージ':mode==='studio'?'の白背景CG':'の元の設計画像');view.append(img);}else view.append(E('p','media-caption','この元画像は未収録です。ほかの表示を選んでください。'));
  view.append(E('p','media-caption',mode==='usage'?'AI生成の使用イメージ。人物・周辺機器・装着や配線は説明用の表現で、実機写真や実装・動作の検証結果ではありません。':mode==='studio'?'Blenderの形状を表示したCG。電子部品は簡略形状を含みます。':'元資料に収録された設計プレビュー。'));
 }
 for(const [key,label] of modes){const b=E('button',null,label);b.type='button';b.addEventListener('click',()=>show(key));bar.append(b);buttons.set(key,b);}outer.append(bar,view);show(initial||'usage');return outer;
}
function panels(p){const host=E('div','experience-panels'),b=p.budget;
 const budget=E('section','budget-panel');budget.append(E('p','eyebrow','BUDGET / 目標 ¥10,000'),E('h3',null,'1万円以下に近づける案'),E('strong','budget-status',b.status),E('p','budget-value',yen(b.low,b.high)),E('span','basis',b.kind+'・未確定の購入予算'),E('p','explanation',b.action),E('p','explanation',b.tradeoff));
 if(!b.fullFunction)budget.append(E('p','scope-change','この価格は機能を縮小した別構成の案です。現在の設計と同じ完成品の価格ではありません。'));
 if(b.starter)budget.append(E('p','starter-note','1万円以内から始めるなら：'+b.starter));
 budget.append(E('p','source',b.scope+' '+b.estimate));
 const details=E('details','alternative-bom');details.append(E('summary',null,'代替案の部品・行合計予算を見る'));
 const wrap=E('div','table-wrap'),table=E('table'),head=E('thead'),header=E('tr');for(const t of ['品名・仕様','数量','行合計予算']){const th=E('th',null,t);th.scope='col';header.append(th);}head.append(header);const body=E('tbody');
 b.parts.forEach(x=>{const tr=E('tr'),name=E('td');name.append(E('strong',null,x.name),E('p','part-note',x.note),E('p','part-note',x.priceSource));if(x.url)name.append(link('購入先・資料',x.url));tr.append(name,E('td',null,x.qty),E('td',null,yen(x.lineLow,x.lineHigh)));body.append(tr);});table.append(head,body);wrap.append(table);details.append(wrap);budget.append(details);
 const csv=E('a','download','代替案のCSV ↓');csv.href='downloads/'+String(p.id).padStart(2,'0')+'-budget-option.csv';csv.download='';budget.append(csv);host.append(budget);
 const patent=E('section','patent-panel'),ip=p.patent;patent.append(E('p','eyebrow','PATENT / 特許の検討'),E('h3',null,'特許を検討するためのチェック'),E('strong','design-state',ip.status),E('p','explanation','検討の着眼点：'+ip.angle));
 const progress=E('div','ip-progress');for(const [name,done] of [['キーワードで公開文献を予備調査',ip.searched],['請求項と具体的な構成を比較',ip.claimComparison],['日本の対応出願・権利状態を確認',ip.japaneseFamilyChecked],['差分による技術的効果を実測',ip.technicalEffectTested]]){const label=E('label'),check=E('input');check.type='checkbox';check.disabled=true;check.checked=done;label.append(check,E('span',null,name+(done?'（実施）':'（未実施）')));progress.append(label);}patent.append(progress);
 if(ip.url)patent.append(link(ip.reference+' — '+ip.title,ip.url));patent.append(E('p','source','調査語：'+ip.query+' / '+ip.date),E('p','source',ip.note));
 patent.append(link('特許庁：新規性・進歩性の基準','https://www.jpo.go.jp/system/laws/rule/guideline/patent/tukujitu_kijun/ht/03_0200.html'),link('J-PlatPatで追加調査','https://www.j-platpat.inpit.go.jp/'),link('外観を保護する意匠制度','https://www.jpo.go.jp/system/design/gaiyo/seidogaiyo/chizai05.html'));
 host.append(patent);return host;
}
function overview(projects){const host=document.querySelector('#budget-overview'),count=projects.filter(p=>p.budget.fullFunction&&Number.isFinite(p.budget.high)&&p.budget.high<=10000).length;host.append(E('p','eyebrow',`COMPARE / ${projects.length} PROJECTS`),E('h2',null,'1万円の目標と、必要な見直し'),E('p','explanation',`同じ機能範囲で予算上限が1万円以内なのは${count}件。下限だけが1万円以内のものは「購入条件付き」です。代替案は提案段階を含み、元の注文リストと印刷データを勝手に置換していません。`));
 const details=E('details');details.append(E('summary',null,`${projects.length}件の費用比較表を開く`));const wrap=E('div','table-wrap'),table=E('table'),header=E('tr');for(const t of ['案件','現設計の予算','節約案の予算','条件'])header.append(E('th',null,t));const head=E('thead');head.append(header);const body=E('tbody');
 for(const p of projects){const tr=E('tr'),td=E('td'),button=E('button','project-link',p.title);button.type='button';button.addEventListener('click',()=>window.dispatchEvent(new CustomEvent('projectopen',{detail:p.id})));td.append(button);tr.append(td,E('td',null,yen(p.cost.low,p.cost.high)),E('td',null,yen(p.budget.low,p.budget.high)),E('td',null,p.budget.kind+' / '+p.budget.status));body.append(tr);}table.append(head,body);wrap.append(table);details.append(wrap);host.append(details);
 host.append(E('p','source','見積済み案件の費用は部品行を加算。ポケベルは総額未算出のため要見積です。手持ち機器・楽器・工具の扱いは案件ごとに明記。特許は予備調査で、取得可否・他者権利への抵触は未判定です。'));
}
window.Experience={media,panels,destroy,overview,yen};
})();
