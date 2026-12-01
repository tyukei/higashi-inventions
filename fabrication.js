(() => {
  const storeUrl = 'https://akizukidenshi.com/catalog/quickorder/blanketorder.aspx';
  const cartUrl = 'https://akizukidenshi.com/catalog/cart/cart.aspx';
  const date = window.FABRICATION_DATE;
  const catalog = window.AKIZUKI_CATALOG;
  const data = window.FABRICATION_AUDITS;
  const compared = {
    'https://www.switch-science.com/products/8348': { priceJPY: 1122, status: '売り切れ', available: false },
    'https://www.switch-science.com/products/8146': { priceJPY: 3069, status: '売り切れ', available: false },
    'https://www.switch-science.com/products/8969': { priceJPY: 2724, status: '売り切れ', available: false },
    'https://www.switch-science.com/products/5681': { priceJPY: 14630, status: '在庫表示あり', available: true },
    'https://www.switch-science.com/products/9833': { priceJPY: 1540, status: '在庫表示あり', available: true },
  };
  const tonariResistors = { '100': '111795', '10k': '111797', '100k': '111798' };
  const pico = ['Raspberry Pi Pico データシート', 'https://datasheets.raspberrypi.com/pico/pico-datasheet.pdf'];
  const money = value => '¥' + value.toLocaleString('ja-JP');

  function element(tag, value, className) {
    const node = document.createElement(tag);
    if (value !== undefined) node.textContent = value;
    if (className) node.className = className;
    return node;
  }

  function link(label, url) {
    const node = element('a', label + ' ↗', 'work-button');
    node.href = url;
    node.target = '_blank';
    node.rel = 'noopener noreferrer';
    return node;
  }

  function productCode(url) {
    return url?.match(/^https:\/\/akizukidenshi\.com\/catalog\/g\/g(\d{6})\/?$/)?.[1];
  }

  function withCurrentPrice(offer) {
    const code = productCode(offer.url);
    if (catalog[code]) return { ...offer, ...catalog[code], checked: date, code };
    if (compared[offer.url]) return { ...offer, ...compared[offer.url], checked: date };
    return offer;
  }

  function purchasePart(name, qty, note, code) {
    const part = { name, qty, note, price: '追加・未見積', priceSource: '製作前監査', url: '' };
    if (code) {
      const url = 'https://akizukidenshi.com/catalog/g/g' + code + '/';
      part.url = url;
      part.offers = [withCurrentPrice({ retailer: '秋月電子通商', url })];
    }
    return part;
  }

  function update(project) {
    const corrections = window.FABRICATION_BOM[project.id] || {};
    const parts = project.parts.map((part, index) => {
      const correction = corrections.replace?.[index];
      const code = corrections.codes?.[index] || (project.id === 2 && part.passiveGroup === 'resistor'
        ? tonariResistors[part.name.split(' / ').at(-1)] : null);
      const current = { ...part, ...correction };
      if (code) {
        const product = purchasePart(current.name, current.qty, current.note, code);
        current.offers = [...product.offers, ...(current.offers || []).filter(offer => !productCode(offer.url))];
        current.url = product.url;
      }
      if (current.offers) current.offers = current.offers.map(withCurrentPrice);
      return current;
    });
    parts.push(...(corrections.add || []).map(part => purchasePart(...part)));
    const candidates = project.workbench.candidates.map(candidate => ({ ...candidate, offer: withCurrentPrice(candidate.offer) }));
    return { ...project, parts, workbench: { ...project.workbench, ...corrections.workbench, candidates } };
  }

  function audit(project) {
    const result = data[project.id];
    const panel = element('section', undefined, 'board-panel');
    panel.id = 'fabrication-audit';
    panel.append(element('h3', '1台を作る前の監査'), element('p', date + ' 資料・販売ページ確認', 'source'));
    const findings = element('dl', undefined, 'fabrication-findings');
    for (const [label, value] of [['照合・修正', result.checked], ['資料不足・調達保留', result.pending], ['組立順・工具・実機確認', result.bench]]) {
      findings.append(element('dt', label), element('dd', value));
    }
    panel.append(findings);
    const references = element('div', undefined, 'work-buttons');
    const sources = result.sources || [];
    const links = [ ...sources, ...([4, 6, 8].includes(project.id) ? [pico] : []) ];
    if (!project.download && !links.some(([, url]) => url.startsWith('assets/'))) {
      const model = project.models.find(item => item.format === 'stl');
      if (model) links.push(['掲載のSTL部品（代表）', model.url]);
    }
    links.forEach(([label, url]) => references.append(link(label, url)));
    panel.append(references);
    return panel;
  }

  function plan(project, prepared) {
    const items = new Map();
    const held = [];
    project.parts.forEach((part, index) => {
      if (part.nonPurchase || prepared(index)) return;
      const offer = part.offers?.find(candidate => candidate.code && catalog[candidate.code]);
      const quantity = String(part.qty).match(/^(\d+)(?:個|枚|台|本|セット)?$/);
      const holding = part.hold || (project.workbench.cartPolicy === 'fullHold' ? '設計確定待ち'
        : !offer ? '仕様・数量・秋月商品コードのいずれかが未確認、または別店舗・製作物'
        : !offer.available ? offer.status
        : !quantity ? '一式・選択品など販売単位への換算が未確定'
        : '');
      if (holding) {
        held.push({ part, reason: holding });
        return;
      }
      const current = items.get(offer.code) || { offer, needed: 0 };
      current.needed += Number(quantity[1]);
      items.set(offer.code, current);
    });
    const ready = [...items.values()].sort((a, b) => a.offer.code.localeCompare(b.offer.code)).map(item => ({
      ...item, units: Math.ceil(item.needed / item.offer.packSize),
    }));
    return { ready, held };
  }

  function cart(project, prepared) {
    const panel = element('section', undefined, 'shopping-panel');
    panel.id = 'akizuki-order';
    panel.append(element('p', '1台分。かごに同じ品がある場合は、不足分に調整してください。', 'explanation'));

    const selection = element('div');
    const area = element('textarea');
    area.readOnly = true;
    area.setAttribute('aria-label', '秋月の販売コードと購入数量');
    const actions = element('div', undefined, 'work-buttons');
    const copy = element('button', 'コード・数量をまとめてコピー', 'work-button');
    copy.type = 'button';
    const status = element('p', undefined, 'copy-status');
    status.setAttribute('role', 'status');
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(area.value);
        status.textContent = 'コピーしました。秋月の一括入力に貼り付けてください。';
      } catch {
        area.focus();
        area.select();
        status.textContent = '選択しました。端末のコピー操作でコピーしてください。';
      }
    });
    const openOrder = link('数量入りで秋月を開く', storeUrl);
    actions.append(openOrder);
    const instructions = element('p', '秋月の入力欄を確認し、「買い物かごに入れる」を1回押して確認ダイアログを承認します。商品ごとの注意画面が出たら内容を確認します。入力欄が空なら一括コピーして貼り付けてください。送信後はかごの商品・数量・小計を確認します。同じ内容を再送信すると数量が加算されます。', 'explanation');
    const omitted = element('details', undefined, 'small-parts');
    const omittedSummary = element('summary');
    const omittedList = element('ul');
    omitted.append(omittedSummary, omittedList);
    const availability = element("p", undefined, "explanation");
    const breakdown = element("details", undefined, "small-parts");
    breakdown.append(element("summary", "購入内訳・コードと数量"), selection, area, copy, status, instructions);
    actions.append(link("秋月の買い物かごを確認", cartUrl));
    panel.append(availability, actions, omitted, breakdown);

    panel.refreshCart = () => {
      const { ready, held } = plan(project, prepared);
      area.value = ready.map(({ offer, units }) => offer.code + ' ' + units).join('\n');
      area.rows = Math.max(2, Math.min(ready.length, 10));
      const order = new URL(storeUrl);
      if (ready.length) order.searchParams.set('regist_goods', area.value);
      openOrder.href = order.href;
      openOrder.textContent = ready.length ? '数量入りで秋月を開く ↗' : '秋月の販売コード一括入力を開く ↗';
      area.hidden = !ready.length;
      copy.hidden = !ready.length;
      instructions.hidden = !ready.length;
      status.textContent = '';
      selection.replaceChildren();
      availability.hidden = ready.length > 0;
      availability.textContent = "一括入力できる確認済みの品はありません。";
      if (ready.length) {
        const list = element('ul');
        for (const { offer, needed, units } of ready) {
          const label = offer.code + ' · ' + offer.title;
          const line = element('li');
          line.append(link(label, offer.url), document.createTextNode(
            ' 必要 ' + needed + ' → 購入 ' + units + '単位（' + offer.unitLabel + '） · ' + money(units * offer.priceJPY)));
          list.append(line);
        }
        const total = ready.reduce((sum, { offer, units }) => sum + offer.priceJPY * units, 0);
        selection.append(list, element('p', '秋月で確認した品の小計 ' + money(total) + '（税込・送料別、' + date + '）', 'source'));
      }
      breakdown.hidden = !ready.length;
      omitted.hidden = !held.length;
      omittedSummary.textContent = '一括入力に含めない品（' + held.length + '行）';
      omittedList.replaceChildren(...held.map(({ part, reason }) => {
        const line = element('li', part.name + ' × ' + part.qty + ' — ' + reason);
        if (part.url?.startsWith('https://')) line.append(' ', link('販売・仕様資料', part.url));
        return line;
      }));
    };
    panel.refreshCart();
    return panel;
  }

  window.Fabrication = { update, audit, cart, plan };
})();
