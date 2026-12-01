const categories={robot:'ロボット・機構',case:'筐体・デバイス',music:'楽器'};
const robotIds=[3,4,6,8,9,12,16],musicIds=[11,15];
const projects=window.PROJECTS.map(p=>({...Fabrication.update(p),category:robotIds.includes(p.id)?'robot':musicIds.includes(p.id)?'music':'case'}));
let filter='all', difficulty='all', activeProject=null;
const grid=document.querySelector('#grid'),search=document.querySelector('#search'),dialog=document.querySelector('#detail');
let checks={};try{checks=JSON.parse(localStorage.getItem('mechanisms-parts-v1')||'{}')||{};}catch{}
function element(tag,className,text){const e=document.createElement(tag);if(className)e.className=className;if(text!==undefined)e.textContent=text;return e;}
function price(p){const c=p.cost;return c.low===null?'要見積':c.low===c.high?'約 ¥'+c.low.toLocaleString('ja-JP'):'¥'+c.low.toLocaleString('ja-JP')+'〜'+c.high.toLocaleString('ja-JP');}
function exportList(p){const header=['プロジェクト','準備済み','品名・型番','数量・単位','価格情報（過去資料・仮予算を含む）','仕様・注意','購入先','出典','価格根拠','販売ページ掲載価格（税込・送料別、確認日時点）','販売単位','在庫（確認時）','価格確認日','確認した商品URL'];const rows=p.parts.map((x,i)=>[p.title,checks[p.id+':'+i]?'済':'未',x.name,x.qty,x.price,x.note,x.url,p.planningSource,x.priceSource||'購入予算',(x.offers||[]).map(o=>o.retailer+': '+o.priceJPY+'円').join(' / '),(x.offers||[]).map(o=>o.unitLabel||o.packSize+'個/販売単位').join(' / '),(x.offers||[]).map(o=>o.retailer+': '+o.status).join(' / '),(x.offers||[]).map(o=>o.checked).join(' / '),(x.offers||[]).map(o=>o.url).join(' / ')]);const quote=v=>'"'+String(v).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"';const csv='\ufeff'+[header,...rows].map(row=>row.map(quote).join(',')).join('\r\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=element('a');a.href=url;a.download='注文リスト-'+String(p.id).padStart(2,'0')+'.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}

function disclosure(label, ...children) {
  const details = element("details", "detail-section");
  details.append(element("summary", null, label), ...children);
  return details;
}
function planning(p) {
  const parts = disclosure("部品", Workbench.shopping(p, checks, (i, value) => {
    checks[p.id + ":" + i] = value;
    try { localStorage.setItem("mechanisms-parts-v1", JSON.stringify(checks)); } catch {}
  }, () => exportList(p)));
  parts.id = "parts";

  const purchase = disclosure("秋月で購入");
  if (p.workbench.hold) purchase.append(element("p", "hold-note", p.workbench.hold));
  purchase.append(Fabrication.cart(p, i => !!checks[p.id + ":" + i]));
  purchase.id = "purchase";
  purchase.open = true;

  const steps = element("section", "steps");
  const list = element("ol");
  p.steps.forEach(step => list.append(element("li", null, step)));
  steps.append(list);
  const making = disclosure("作り方", steps, Workbench.progress(p));
  making.id = "making";

  const status = disclosure("適合・未確認事項", Fabrication.audit(p), designStatus(p));
  const costAndLevel = disclosure("制作費・難易度", costSummary(p), Experience.panels(p));
  return [
    parts, purchase, making, status, disclosure("電子基板", Workbench.board(p)),
    costAndLevel, references(p), disclosure("購入依頼の文面", Workbench.prompts(p))
  ];
}

function designStatus(p) {
  const section = element("section", "readiness");
  const done = element("ul");
  p.readiness.done.forEach(item => done.append(element("li", null, item)));
  const remaining = element("ul");
  p.readiness.remaining.forEach(item => remaining.append(element("li", null, item)));
  section.append(
    element("h3", null, p.revision),
    element("strong", "design-state", p.readiness.status),
    done,
    element("h4", null, "残っている確認・設計"),
    remaining,
    element("p", "source", "プリンター：Ender3 Pro、220×220×250mm、ノズル0.4mmを前提。調整用試験片とスライス確認を先に行います。")
  );
  return section;
}

function costSummary(p) {
  const summary = element("div", "plan-summary");
  const cost = element("section");
  cost.append(
    element("h3", null, "制作費の目安"),
    element("p", "cost-value", price(p)),
    element("span", "basis", p.cost.basis),
    element("p", "explanation", p.cost.scope),
    element("p", "source", p.cost.date)
  );
  const level = element("section");
  level.append(
    element("h3", null, "制作難易度（推定）"),
    element("p", "level-value", p.difficulty.level + " / 5　" + p.difficulty.label),
    element("p", "explanation", p.difficulty.reason)
  );
  summary.append(cost, level);
  return summary;
}

function references(p) {
  const details = disclosure("全明細・出典");
  const section = element("section", "orders");
  const download = element("button", "download", "全明細CSVを保存");
  download.type = "button";
  download.addEventListener("click", () => exportList(p));
  section.append(download, element("p", "explanation", "未選定・要見積の部品は、仕様を確定してから調達してください。"));

  const wrap = element("div", "table-wrap");
  const table = element("table");
  const header = table.createTHead().insertRow();
  for (const name of ["準備済み", "品名・仕様", "数量", "価格・購入先"]) {
    const cell = element("th", null, name);
    cell.scope = "col";
    header.append(cell);
  }
  const body = table.createTBody();
  const preparedCells = p.parts.map(part => {
    const row = body.insertRow();
    const prepared = row.insertCell();
    const spec = row.insertCell();
    spec.append(element("strong", null, part.name));
    if (part.note) spec.append(element("p", "part-note", part.note));
    if (part.priceSource) spec.append(element("p", "part-note", "価格根拠：" + part.priceSource));
    row.insertCell().textContent = part.qty;
    const buy = row.insertCell();
    buy.textContent = part.price;
    if (part.url?.startsWith("https://")) buy.append(referenceLink("購入先・参考資料", part.url));
    return prepared;
  });
  details.addEventListener("toggle", () => {
    if (!details.open) return;
    preparedCells.forEach((cell, i) => {
      cell.textContent = checks[p.id + ":" + i] ? "済" : "未";
    });
  });
  wrap.append(table);
  section.append(wrap, element("p", "source", "出典：" + p.planningSource +
    "。部品表がある案件は元資料を収録。それ以外は制作ガイドからの主要品の抜粋です。型番・数量の確定や消耗品の追加が必要な場合があります。"));
  details.append(section);
  if (p.sources?.length) {
    const sources = element("section", "reference-links");
    sources.append(element("h3", null, "仕様・部品の一次資料"));
    p.sources.forEach(source => sources.append(referenceLink(source.title, source.url)));
    details.append(sources);
  }
  if (p.sourceImage) details.append(element("p", "source", "元の画像：" + p.sourceImage));
  details.append(element("p", "source", "使用イメージ・白背景CGは2026年10月18日作成。"));
  return details;
}

function referenceLink(label, url) {
  const link = element("a", "buy-link", label + " ↗");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function projectUrl(p) {
  const url = new URL(location.href);
  if (p) url.searchParams.set("project", p.id);
  else url.searchParams.delete("project");
  return url;
}

function openDetail(p) {
  activeProject = p;
  CardModels.suspend(true);
  document.querySelector("#detail-title").textContent = p.title;
  const state = p.readiness.status;
  document.querySelector("#detail-state").textContent =
    /実機/.test(state) ? state : state + " · 実機未確認";
  document.querySelector("#detail-note").textContent = p.note;
  const download = document.querySelector("#detail-download");
  download.hidden = !p.download;
  if (p.download) download.href = p.download;
  document.querySelector("#detail-visual").replaceChildren(Experience.media(p, "studio"));
  document.querySelector("#detail-planning").replaceChildren(...planning(p));
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

function syncLocation() {
  const id = Number(new URLSearchParams(location.search).get("project"));
  const project = projects.find(p => p.id === id);
  if (project && project !== activeProject) openDetail(project);
  if (!project && dialog.open) dialog.close();
}

function navigate(p) {
  history.pushState({ galleryProject: p.id }, "", projectUrl(p));
  syncLocation();
}

function render() {
  const query = search.value.trim().toLocaleLowerCase();
  const budgetOnly = document.querySelector("#budget-filter").checked;
  const shown = projects.filter(p => {
    const level = p.difficulty.level;
    const group = level <= 2 ? "easy" : level === 3 ? "middle" : "advanced";
    if (filter !== "all" && p.category !== filter) return false;
    if (difficulty !== "all" && group !== difficulty) return false;
    if (budgetOnly && !(p.budget.fullFunction && Number.isFinite(p.budget.high) && p.budget.high <= 10000)) return false;
    const terms = [p.title, p.note, categories[p.category], ...p.parts.map(part => part.name)];
    return terms.join(" ").toLocaleLowerCase().includes(query);
  });

  CardModels.reset();
  grid.replaceChildren();
  for (const p of shown) {
    const card = element("article", "card");
    const preview = element("div", "card-model");
    CardModels.mount(preview, p);
    const title = element("h2", "card-title");
    const link = element("a", null, p.title);
    link.href = projectUrl(p).href;
    link.addEventListener("click", event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      navigate(p);
    });
    title.append(link);
    card.append(preview, title);
    grid.append(card);
  }
  document.querySelector("#count").textContent = shown.length + "件";
  document.querySelector("#empty").hidden = shown.length !== 0;
}

document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    filter = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach(tab => {
      tab.classList.toggle("active", tab === button);
      tab.setAttribute("aria-pressed", String(tab === button));
    });
    render();
  });
});
document.querySelectorAll("[data-section]").forEach(button => {
  button.addEventListener("click", () => {
    const section = document.getElementById(button.dataset.section);
    section.open = true;
    section.querySelector("summary").focus({ preventScroll: true });
    section.scrollIntoView({ block: "start" });
  });
});
document.querySelector("#difficulty").addEventListener("change", event => {
  difficulty = event.target.value;
  render();
});
search.addEventListener("input", render);
document.querySelector("#budget-filter").addEventListener("change", render);

document.querySelector("#close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
dialog.addEventListener("close", () => {
  if (dialog.open) return;
  Experience.destroy();
  CardModels.suspend(false);
  if (Number(new URLSearchParams(location.search).get("project")) === activeProject?.id) {
    if (history.state?.galleryProject === activeProject.id) history.back();
    else history.replaceState(history.state, "", projectUrl());
  }
  activeProject = null;
});
window.addEventListener("popstate", syncLocation);
window.addEventListener("projectopen", event => navigate(projects.find(p => p.id === event.detail)));
render();
Experience.overview(projects);
syncLocation();
