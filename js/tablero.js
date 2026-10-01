/**
 * tablero.js — Lógica interactiva del Monitor de Gestión Territorial
 * Equipo de Estadísticas — Gobierno de Río Cuarto
 */

(function () {
  'use strict';

  // Registros para identificar cada institución o grupo clickeado
  let ITEM_REGISTRY = [];
  let GROUP_REGISTRY = [];
  let CURRENT_GROUP = null;

  function renderNpsPill(sat) {
    if (!sat) return '';
    if (sat.hasData) {
      return '<span class="nps-tile-pill nps-pill-high"><span class="icono">verified</span>NPS ' + sat.npsFormatted + '</span>';
    } else {
      return '<span class="nps-tile-pill nps-pill-survey"><span class="icono">rate_review</span>Encuesta Activa</span>';
    }
  }

  function getRegimenPillHTML(item) {
    if (!item.isNonMunicipal || !item.regimen) return '';
    let cls = 'tile-regimen-comunitario';
    let iconHTML = '<span class="icono" style="font-size:12px;margin:0">elderly</span>';
    if (item.categories.includes('educacion')) {
      if (item.regimen.includes('Provincial')) {
        cls = 'tile-regimen-provincial-educacion';
        iconHTML = '<span class="icono" style="font-size:12px;margin:0">school</span>';
      } else {
        cls = 'tile-regimen-privado-educacion';
        iconHTML = '<span class="icono" style="font-size:12px;margin:0">school</span>';
      }
    } else if (item.categories.includes('seguridad')) {
      cls = 'tile-regimen-provincial';
      iconHTML = '<span class="icono" style="font-size:12px;margin:0">local_police</span>';
    } else if (item.categories.includes('gobierno') && item.regimen.includes('Provincial')) {
      cls = 'tile-regimen-provincial-gobierno';
      iconHTML = '<span class="icono" style="font-size:12px;margin:0">account_balance</span>';
    } else if (item.regimen.includes('Provincial')) {
      cls = 'tile-regimen-provincial';
      iconHTML = '<span class="icono" style="font-size:12px;margin:0">account_balance</span>';
    } else if (item.categories.includes('confesionales') || item.regimen.includes('Confesional')) {
      cls = 'tile-regimen-confesional';
      const hasTeosofica = typeof TEOSOFICA_ICON_SVG !== 'undefined';
      iconHTML = (item.name && item.name.toLowerCase().includes('teos') && hasTeosofica)
        ? '<span class="meta-icon-svg" style="font-size:13px;margin:0">' + TEOSOFICA_ICON_SVG + '</span>'
        : '<span class="icono" style="font-size:12px;margin:0">church</span>';
    } else if (item.categories.includes('adultos_mayores') || item.regimen.includes('Comunitario')) {
      cls = 'tile-regimen-comunitario';
      iconHTML = '<span class="icono" style="font-size:12px;margin:0">elderly</span>';
    }
    return '<span class="tile-regimen-pill ' + cls + '">' + iconHTML + '<span>' + escapeHTML(item.regimen) + '</span></span>';
  }

  function tileHTML(item, categoryKey) {
    const idx = ITEM_REGISTRY.push(item) - 1;
    const sub = item.address || item.barrio || '';
    const pick = pickIcon(item, categoryKey);
    const nameSub = item.nameSubtitle ? '<div class="tile-name-sub">' + escapeHTML(item.nameSubtitle) + '</div>' : '';
    const sat = typeof getInstitutionSatisfaction === 'function' ? getInstitutionSatisfaction(item) : null;
    const npsPill = renderNpsPill(sat);
    const regimenPill = getRegimenPillHTML(item);
    const pillsRow = (npsPill || regimenPill)
      ? '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;margin-bottom:6px;">' + (regimenPill || '<span></span>') + (npsPill || '') + '</div>'
      : '';
    return '<div class="tile' + (item.isNonMunicipal ? ' tile-non-municipal' : '') + '" data-item-idx="' + idx + '" tabindex="0" role="button" aria-haspopup="dialog">' +
      pillsRow +
      '<div class="tile-num">' + iconSpanHTML(pick) + '<span>' + escapeHTML(item.name) + '</span></div>' + nameSub +
      '<div class="tile-sub">' + escapeHTML(sub) + '</div></div>';
  }

  function groupTileHTML(group) {
    const idx = GROUP_REGISTRY.push(group) - 1;
    const meta = CATEGORY_META[group.category];
    const color = meta ? meta.color : 'var(--texto-suave)';
    const pick = group.text ? { type: 'text', value: group.text, color } : { type: 'material', value: group.icon, color };
    return '<div class="tile tile-group" data-group-idx="' + idx + '" tabindex="0" role="button" aria-haspopup="dialog">' +
      '<div class="tile-num">' + iconSpanHTML(pick) + '<span>' + escapeHTML(group.label) + '</span></div>' +
      '<div class="tile-sub">' + group.count + ' sedes en la ciudad — ver detalle</div></div>';
  }

  function searchTileHTML(item) {
    const idx = ITEM_REGISTRY.push(item) - 1;
    const sub = item.address || item.barrio || '';
    const meta = CATEGORY_META[item.categories[0]];
    const pick = pickIcon(item);
    const badge = meta ? '<span class="chip search-result-chip ' + meta.chip + '">' + categoryIconHTML(meta, item) + meta.label + '</span>' : '';
    const nameSub = item.nameSubtitle ? '<div class="tile-name-sub">' + escapeHTML(item.nameSubtitle) + '</div>' : '';
    const sat = typeof getInstitutionSatisfaction === 'function' ? getInstitutionSatisfaction(item) : null;
    const npsPill = renderNpsPill(sat);
    const regimenPill = getRegimenPillHTML(item);
    const topPillRow = (badge || npsPill || regimenPill)
      ? '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;margin-bottom:6px;">' + badge + (regimenPill || '') + (npsPill || '') + '</div>'
      : '';
    return '<div class="tile' + (item.isNonMunicipal ? ' tile-non-municipal' : '') + '" data-item-idx="' + idx + '" tabindex="0" role="button" aria-haspopup="dialog">' +
      topPillRow +
      '<div class="tile-num">' + iconSpanHTML(pick) + '<span>' + escapeHTML(item.name) + '</span></div>' + nameSub +
      '<div class="tile-sub">' + escapeHTML(sub) + '</div></div>';
  }

  const emptyHTML = '<div class="tile empty-tile"><span class="icono">info</span>Sin espacios relevados todavía en esta categoría.</div>';
  const noResultsHTML = '<div class="tile empty-tile" style="grid-column:1/-1"><span class="icono">search_off</span>No encontramos instituciones que coincidan con tu búsqueda.</div>';

  function applyGroups(categoryKey, items) {
    const rules = (typeof GROUP_RULES !== 'undefined') ? GROUP_RULES.filter(r => r.category === categoryKey) : [];
    const used = new Set();
    const groupTiles = [];
    rules.forEach(rule => {
      const matched = items.filter(it => !used.has(it) && rule.match(it.name));
      if (matched.length > 1) {
        matched.forEach(it => used.add(it));
        groupTiles.push({
          isGroup: true,
          category: categoryKey,
          label: rule.label,
          icon: rule.icon,
          text: rule.text,
          count: matched.length,
          items: matched
        });
      }
    });
    const individual = items.filter(it => !used.has(it));
    return { groupTiles, individual };
  }

  function groupDetailHTML(group) {
    CURRENT_GROUP = group;
    const cards = group.items.map((item, i) => {
      const pick = pickIcon(item, group.category);
      const sub = item.address || item.barrio || '';
      const nameSub = item.nameSubtitle ? '<div class="tile-name-sub">' + escapeHTML(item.nameSubtitle) + '</div>' : '';
      const sat = typeof getInstitutionSatisfaction === 'function' ? getInstitutionSatisfaction(item) : null;
      const npsPill = renderNpsPill(sat);
      const regimenPill = getRegimenPillHTML(item);
      const pillsRow = (npsPill || regimenPill)
        ? '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;margin-bottom:6px;">' + (regimenPill || '<span></span>') + (npsPill || '') + '</div>'
        : '';
      return '<div class="tile' + (item.isNonMunicipal ? ' tile-non-municipal' : '') + '" data-group-item-idx="' + i + '" tabindex="0" role="button" aria-haspopup="dialog">' +
        pillsRow +
        '<div class="tile-num">' + iconSpanHTML(pick) + '<span>' + escapeHTML(item.name) + '</span></div>' + nameSub +
        '<div class="tile-sub">' + escapeHTML(sub) + '</div></div>';
    }).join('');
    return '<h2 class="detail-name">' + escapeHTML(group.label) + '</h2>' +
      '<div class="modal-groupsub">' + group.count + ' sedes en la ciudad — elegí una para ver el detalle</div>' +
      '<div class="tile-grid">' + cards + '</div>';
  }

  function groupMemberDetailHTML(item, group) {
    return '<button type="button" class="modal-back-btn"><span class="icono">arrow_back</span>Volver a ' + escapeHTML(group.label) + '</button>' +
      institutionDetailHTML(item);
  }

  const modalOverlay = document.getElementById('modalOverlay');
  const modalCard = document.getElementById('modalCard');

  function openModal(html) {
    if (!modalCard || !modalOverlay) return;
    modalCard.innerHTML = '<button type="button" class="modal-close" id="modalCloseBtn" aria-label="Cerrar"><span class="icono">close</span></button>' + html;
    modalCard.scrollTop = 0;
    modalOverlay.style.display = 'flex';
    modalOverlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    void modalOverlay.offsetWidth;
    modalOverlay.classList.add('open');
  }

  function closeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('open');
    modalOverlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    setTimeout(() => {
      modalOverlay.style.display = 'none';
    }, 220);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  if (modalCard) {
    modalCard.addEventListener('click', (e) => {
      const closeBtn = e.target.closest('#modalCloseBtn, .modal-close');
      if (closeBtn) {
        closeModal();
        return;
      }
      const backBtn = e.target.closest('.modal-back-btn');
      if (backBtn && CURRENT_GROUP) {
        openModal(groupDetailHTML(CURRENT_GROUP));
        return;
      }
      const memberTile = e.target.closest('[data-group-item-idx]');
      if (memberTile && CURRENT_GROUP) {
        const item = CURRENT_GROUP.items[+memberTile.dataset.groupItemIdx];
        openModal(groupMemberDetailHTML(item, CURRENT_GROUP));
      }
    });

    modalCard.addEventListener('keydown', (e) => {
      const memberTile = e.target.closest('[data-group-item-idx]');
      if (memberTile && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        memberTile.click();
      }
    });
  }

  function handleTileActivate(tile) {
    if (tile.dataset.itemIdx != null) {
      CURRENT_GROUP = null;
      openModal(institutionDetailHTML(ITEM_REGISTRY[+tile.dataset.itemIdx]));
    } else if (tile.dataset.groupIdx != null) {
      openModal(groupDetailHTML(GROUP_REGISTRY[+tile.dataset.groupIdx]));
    }
  }

  function toggleSection(secOrEl) {
    const sec = secOrEl.closest('.cat-section');
    if (!sec) return;
    const btn = sec.querySelector('.collapse-btn');
    const isCollapsed = sec.classList.toggle('collapsed');
    if (btn) btn.setAttribute('aria-expanded', String(!isCollapsed));
  }

  function setAllSectionsExpanded(expand) {
    document.querySelectorAll('#categorySections .cat-section').forEach(sec => {
      const btn = sec.querySelector('.collapse-btn');
      if (expand) {
        sec.classList.remove('collapsed');
        if (btn) btn.setAttribute('aria-expanded', 'true');
      } else {
        sec.classList.add('collapsed');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const categorySectionsEl = document.getElementById('categorySections');
  if (categorySectionsEl) {
    categorySectionsEl.addEventListener('click', (e) => {
      const head = e.target.closest('.cat-head');
      if (head) {
        toggleSection(head);
        return;
      }
      const tile = e.target.closest('.tile');
      if (tile) handleTileActivate(tile);
    });

    categorySectionsEl.addEventListener('keydown', (e) => {
      const head = e.target.closest('.cat-head');
      if (head && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        toggleSection(head);
        return;
      }
      const tile = e.target.closest('.tile');
      if (tile && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        handleTileActivate(tile);
      }
    });
  }

  const btnExpandAll = document.getElementById('btnExpandAllSections');
  if (btnExpandAll) {
    btnExpandAll.addEventListener('click', () => setAllSectionsExpanded(true));
  }
  const btnCollapseAll = document.getElementById('btnCollapseAllSections');
  if (btnCollapseAll) {
    btnCollapseAll.addEventListener('click', () => setAllSectionsExpanded(false));
  }

  async function initDashboard() {
    let allData = [];
    let isExample = false;

    if (typeof loadInstitutions === 'function') {
      const result = await loadInstitutions();
      allData = result.data || [];
      isExample = result.isExample;
    } else if (typeof EXAMPLE_DATA !== 'undefined') {
      allData = (typeof rowsToInstitutions === 'function') ? rowsToInstitutions(EXAMPLE_DATA) : EXAMPLE_DATA;
    }

    let showNonMunicipal = false;
    const toggleEl = document.getElementById('toggleNonMuni');
    const nonMuniCount = allData.filter(it => it.isNonMunicipal).length;
    const badgeEl = document.getElementById('nonMuniBadge');
    if (badgeEl) badgeEl.textContent = (nonMuniCount || 0) + ' disponibles';

    function updateBadgeNote() {
      const badgeNoteEl = document.getElementById('badgeNote');
      if (!badgeNoteEl) return;
      if (!isExample) {
        badgeNoteEl.innerHTML =
          '<span class="icono">cloud_done</span>' +
          '<span>Datos conectados en vivo desde Google Sheets' +
          (showNonMunicipal ? ' (incluyendo instituciones provinciales y comunitarias).' : ', acotados a espacios de gestión municipal.') +
          '</span>';
      }
    }
    updateBadgeNote();

    // Texto normalizado para búsqueda
    allData.forEach(item => {
      item._search = slugify([
        item.name,
        item.categories.map(c => (CATEGORY_META[c] || {}).label || '').join(' '),
        item.address, item.barrio, item.sector, item.services, item.programs,
        item.phone, item.whatsapp, item.email, item.instagram,
        item.regimen || ''
      ].join(' '));
    });

    function getActiveData() {
      return showNonMunicipal ? allData : allData.filter(it => !it.isNonMunicipal);
    }

    function getActiveCatKeys() {
      return Object.keys(CATEGORY_META).filter(k => showNonMunicipal || !CATEGORY_META[k].isNonMunicipal);
    }

    function renderStats() {
      const heroStatsEl = document.getElementById('heroStats');
      if (!heroStatsEl) return;
      const activeData = getActiveData();
      const activeCatKeys = getActiveCatKeys();
      const grouped = {};
      activeCatKeys.forEach(key => grouped[key] = []);
      activeData.forEach(item => item.categories.forEach(cat => { if (grouped[cat]) grouped[cat].push(item); }));

      heroStatsEl.innerHTML =
        '<div class="hero-stat hero-stat-total"><span class="icono">location_on</span><strong>' + activeData.length + '</strong><span>instituciones relevadas</span></div>' +
        activeCatKeys.map((key) => {
          const meta = CATEGORY_META[key];
          const count = (grouped[key] || []).length;
          const iconHTML = categoryIconHTML(meta);
          return '<a class="hero-stat hero-stat-clickable" href="#cat-' + key + '" data-cat-target="' + key + '" role="button" tabindex="0" title="Ver espacios de ' + escapeHTML(meta.label) + '" aria-label="Ir a categoría ' + escapeHTML(meta.label) + '">' +
            iconHTML +
            '<strong>' + count + '</strong>' +
            '<span>' + escapeHTML(meta.label.toLowerCase()) + '</span>' +
          '</a>';
        }).join('');
    }

    function scrollToCategory(catKey) {
      const searchInput = document.getElementById('searchInput');
      const searchClear = document.getElementById('searchClear');
      if (searchInput && searchInput.value.trim()) {
        searchInput.value = '';
        if (searchClear) searchClear.hidden = true;
        renderCategorized();
      }

      const targetSec = document.getElementById('cat-' + catKey);
      if (targetSec) {
        targetSec.classList.remove('collapsed');
        const btn = targetSec.querySelector('.collapse-btn');
        if (btn) btn.setAttribute('aria-expanded', 'true');
        targetSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    const heroStatsEl = document.getElementById('heroStats');
    if (heroStatsEl) {
      heroStatsEl.addEventListener('click', (e) => {
        const link = e.target.closest('[data-cat-target]');
        if (link) {
          e.preventDefault();
          scrollToCategory(link.dataset.catTarget);
        }
      });
      heroStatsEl.addEventListener('keydown', (e) => {
        const link = e.target.closest('[data-cat-target]');
        if (link && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          scrollToCategory(link.dataset.catTarget);
        }
      });
    }

    function renderCategorized() {
      if (!categorySectionsEl) return;
      ITEM_REGISTRY = [];
      GROUP_REGISTRY = [];
      const activeData = getActiveData();
      const activeCatKeys = getActiveCatKeys();
      const grouped = {};
      activeCatKeys.forEach(key => grouped[key] = []);
      activeData.forEach(item => item.categories.forEach(cat => { if (grouped[cat]) grouped[cat].push(item); }));

      categorySectionsEl.innerHTML = activeCatKeys.map(key => {
        const meta = CATEGORY_META[key];
        const items = grouped[key] || [];
        const { groupTiles, individual } = applyGroups(key, items);
        const tilesHTML = individual.map(it => tileHTML(it, key)).join('') + groupTiles.map(groupTileHTML).join('');
        const nonMuniNotice = meta.isNonMunicipal ? ' <span style="font-size:0.75em;opacity:0.8;font-weight:normal;">(Régimen no municipal)</span>' : '';
        return '<section class="cat-section collapsed" id="cat-' + key + '">' +
          '<div class="cat-head"><span class="chip ' + meta.chip + '">' + categoryIconHTML(meta) + meta.label + '</span>' +
          '<h3>' + meta.sectionDesc + nonMuniNotice + '</h3>' +
          '<button type="button" class="collapse-btn" aria-expanded="false" aria-label="Contraer o expandir ' + meta.label + '"><span class="icono">expand_more</span></button>' +
          '</div>' +
          '<div class="tile-grid-wrap"><div class="tile-grid">' + (items.length ? tilesHTML : emptyHTML) + '</div></div>' +
          '</section>';
      }).join('');
    }

    function renderSearch(query, rawQuery) {
      if (!categorySectionsEl) return;
      ITEM_REGISTRY = [];
      GROUP_REGISTRY = [];
      const activeData = getActiveData();
      const results = activeData.filter(item => item._search.includes(query));
      const countText = results.length + (results.length === 1 ? ' resultado' : ' resultados') + ' para "' + escapeHTML(rawQuery) + '"';
      categorySectionsEl.innerHTML =
        '<section class="cat-section" id="cat-search">' +
          '<div class="cat-head"><span class="chip"><span class="icono">search</span>Búsqueda</span>' +
          '<h3>' + countText + '</h3></div>' +
          '<div class="tile-grid">' + (results.length ? results.map(searchTileHTML).join('') : noResultsHTML) + '</div>' +
        '</section>';
    }

    if (toggleEl) {
      toggleEl.addEventListener('change', (e) => {
        showNonMunicipal = e.target.checked;
        updateBadgeNote();
        renderStats();
        const raw = searchInput ? searchInput.value.trim() : '';
        const q = slugify(raw);
        if (q) renderSearch(q, raw); else renderCategorized();
      });
    }

    renderStats();
    renderCategorized();

    const searchInput = document.getElementById('searchInput');
    const searchClear = document.getElementById('searchClear');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        const raw = searchInput.value.trim();
        if (searchClear) searchClear.hidden = !raw;
        const q = slugify(raw);
        if (q) renderSearch(q, raw); else renderCategorized();
      });
    }
    if (searchClear && searchInput) {
      searchClear.addEventListener('click', () => {
        searchInput.value = '';
        searchClear.hidden = true;
        renderCategorized();
        searchInput.focus();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDashboard);
  } else {
    initDashboard();
  }
})();
