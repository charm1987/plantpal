// PlantPal — Plant Care & Watering Reminder PWA
(function() {
    'use strict';

    const STORE_KEY = 'plantpal_data';
    const LANG_KEY = 'plantpal_lang';

    const TYPE_EMOJI = {
        flower: '🌸', succulent: '🌵', fern: '🌿',
        tropical: '🌴', herb: '🍃', tree: '🌳', other: '🌱'
    };

    const I18N = {
        en: {
            selectLanguage: 'Select Language', cancel: 'Cancel',
            addPlant: 'Add Plant', editPlant: 'Edit Plant',
            plantName: 'Plant Name', plantType: 'Type', location: 'Location',
            waterEvery: 'Water Every', daysHint: 'days',
            lastWatered: 'Last Watered', notes: 'Notes (optional)', save: 'Save',
            plants: 'plants', needWater: 'need water', wateredToday: 'watered today',
            all: 'All', thirsty: 'Thirsty!', happy: 'Happy',
            emptyState: 'No plants yet. Tap + to add your first plant!',
            added: 'Plant added!', updated: 'Plant updated!',
            watered: '💧 Watered!', deleteConfirm: 'Delete plant?',
            daysAgo: 'days ago', today: 'today', tomorrow: 'tomorrow',
            overdue: 'Overdue', soon: 'Soon', ok: 'Happy',
            water: 'Water'
        },
        zh: {
            selectLanguage: '选择语言', cancel: '取消',
            addPlant: '添加植物', editPlant: '编辑植物',
            plantName: '植物名称', plantType: '类型', location: '位置',
            waterEvery: '浇水间隔', daysHint: '天',
            lastWatered: '上次浇水', notes: '备注（可选）', save: '保存',
            plants: '棵植物', needWater: '需要浇水', wateredToday: '今天浇过',
            all: '全部', thirsty: '渴了！', happy: '状态好',
            emptyState: '暂无植物。点击 + 添加第一棵！',
            added: '植物已添加！', updated: '植物已更新！',
            watered: '💧 已浇水！', deleteConfirm: '删除植物？',
            daysAgo: '天前', today: '今天', tomorrow: '明天',
            overdue: '逾期', soon: '即将', ok: '健康',
            water: '浇水'
        },
        es: {
            selectLanguage: 'Seleccionar Idioma', cancel: 'Cancelar',
            addPlant: 'Agregar Planta', editPlant: 'Editar Planta',
            plantName: 'Nombre', plantType: 'Tipo', location: 'Ubicación',
            waterEvery: 'Regar Cada', daysHint: 'días',
            lastWatered: 'Último Riego', notes: 'Notas (opcional)', save: 'Guardar',
            plants: 'plantas', needWater: 'necesitan agua', wateredToday: 'regadas hoy',
            all: 'Todas', thirsty: '¡Sedienta!', happy: 'Feliz',
            emptyState: 'Sin plantas. ¡Toca + para agregar!',
            added: '¡Planta agregada!', updated: '¡Planta actualizada!',
            watered: '💧 ¡Regada!', deleteConfirm: '¿Eliminar planta?',
            daysAgo: 'días atrás', today: 'hoy', tomorrow: 'mañana',
            overdue: 'Atrasada', soon: 'Pronto', ok: 'Feliz',
            water: 'Regar'
        },
        ja: {
            selectLanguage: '言語を選択', cancel: 'キャンセル',
            addPlant: '植物を追加', editPlant: '植物を編集',
            plantName: '植物名', plantType: '種類', location: '場所',
            waterEvery: '水やり間隔', daysHint: '日ごと',
            lastWatered: '最後の水やり', notes: 'メモ（任意）', save: '保存',
            plants: '植物', needWater: '水が必要', wateredToday: '今日水やり',
            all: 'すべて', thirsty: '喉が渇いた！', happy: '元気',
            emptyState: '植物がありません。+ をタップして追加！',
            added: '植物を追加しました！', updated: '植物を更新しました！',
            watered: '💧 水やり完了！', deleteConfirm: '植物を削除しますか？',
            daysAgo: '日前', today: '今日', tomorrow: '明日',
            overdue: '期限切れ', soon: 'もうすぐ', ok: '元気',
            water: '水やり'
        },
        de: {
            selectLanguage: 'Sprache wählen', cancel: 'Abbrechen',
            addPlant: 'Pflanze Hinzufügen', editPlant: 'Pflanze Bearbeiten',
            plantName: 'Name', plantType: 'Typ', location: 'Standort',
            waterEvery: 'Gießen Alle', daysHint: 'Tage',
            lastWatered: 'Zuletzt Gegossen', notes: 'Notizen (optional)', save: 'Speichern',
            plants: 'Pflanzen', needWater: 'brauchen Wasser', wateredToday: 'heute gegossen',
            all: 'Alle', thirsty: 'Durstig!', happy: 'Glücklich',
            emptyState: 'Keine Pflanzen. Tippe + zum Hinzufügen!',
            added: 'Pflanze hinzugefügt!', updated: 'Pflanze aktualisiert!',
            watered: '💧 Gegossen!', deleteConfirm: 'Pflanze löschen?',
            daysAgo: 'Tage her', today: 'heute', tomorrow: 'morgen',
            overdue: 'Überfällig', soon: 'Bald', ok: 'Glücklich',
            water: 'Gießen'
        },
        fr: {
            selectLanguage: 'Choisir la langue', cancel: 'Annuler',
            addPlant: 'Ajouter une Plante', editPlant: 'Modifier la Plante',
            plantName: 'Nom', plantType: 'Type', location: 'Emplacement',
            waterEvery: 'Arroser Tous Les', daysHint: 'jours',
            lastWatered: 'Dernier Arrosage', notes: 'Notes (facultatif)', save: 'Enregistrer',
            plants: 'plantes', needWater: 'besoin d\'eau', wateredToday: 'arrosées aujourd\'hui',
            all: 'Toutes', thirsty: 'Soif !', happy: 'Heureuse',
            emptyState: 'Aucune plante. Appuyez sur + pour ajouter !',
            added: 'Plante ajoutée !', updated: 'Plante mise à jour !',
            watered: '💧 Arrosée !', deleteConfirm: 'Supprimer la plante ?',
            daysAgo: 'jours', today: 'aujourd\'hui', tomorrow: 'demain',
            overdue: 'En retard', soon: 'Bientôt', ok: 'Heureuse',
            water: 'Arroser'
        }
    };

    let plants = [];
    let currentLang = 'en';
    let currentFilter = 'all';

    const $ = id => document.getElementById(id);

    function load() {
        try { plants = JSON.parse(localStorage.getItem(STORE_KEY)) || []; }
        catch { plants = []; }
    }
    function save() { localStorage.setItem(STORE_KEY, JSON.stringify(plants)); }
    function loadLang() {
        const s = localStorage.getItem(LANG_KEY);
        if (s && I18N[s]) currentLang = s;
    }
    function t(k) { return I18N[currentLang][k] || I18N.en[k] || k; }
    function genId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

    function applyI18n() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            el.textContent = t(el.getAttribute('data-i18n'));
        });
    }

    function daysSince(dateStr) {
        const now = new Date(); now.setHours(0,0,0,0);
        const d = new Date(dateStr); d.setHours(0,0,0,0);
        return Math.floor((now - d) / 86400000);
    }

    function getStatus(plant) {
        const days = daysSince(plant.lastWatered);
        if (days >= plant.freq) return 'overdue';
        if (days >= plant.freq - 1) return 'soon';
        return 'ok';
    }

    function render() {
        // Stats
        const total = plants.length;
        const thirsty = plants.filter(p => getStatus(p) !== 'ok').length;
        const todayStr = new Date().toISOString().split('T')[0];
        const wateredToday = plants.filter(p => p.lastWatered === todayStr).length;

        $('total-plants').textContent = total;
        $('need-water').textContent = thirsty;
        $('watered-today').textContent = wateredToday;

        // Filter
        let filtered = plants;
        if (currentFilter === 'thirsty') filtered = plants.filter(p => getStatus(p) !== 'ok');
        else if (currentFilter === 'okay') filtered = plants.filter(p => getStatus(p) === 'ok');

        if (filtered.length === 0) {
            $('plant-grid').innerHTML = '';
            $('empty-state').style.display = 'block';
            $('plant-grid').appendChild($('empty-state'));
            return;
        }

        $('empty-state').style.display = 'none';

        // Sort: overdue first, then soon, then ok
        filtered.sort((a, b) => {
            const sa = getStatus(a), sb = getStatus(b);
            const order = { overdue: 0, soon: 1, ok: 2 };
            return order[sa] - order[sb];
        });

        $('plant-grid').innerHTML = filtered.map(p => {
            const status = getStatus(p);
            const days = daysSince(p.lastWatered);
            const emoji = TYPE_EMOJI[p.type] || '🌱';

            let statusText, statusClass, cardClass;
            if (status === 'overdue') {
                statusText = `${days - p.freq + 1}d ${t('overdue')}`;
                statusClass = 'status-late'; cardClass = 'overdue';
            } else if (status === 'soon') {
                statusText = t('tomorrow');
                statusClass = 'status-soon'; cardClass = 'thirsty';
            } else {
                const remaining = p.freq - days;
                statusText = remaining === 0 ? t('today') : `${remaining}d`;
                statusClass = 'status-ok'; cardClass = '';
            }

            return `
                <div class="plant-card ${cardClass}" data-id="${p.id}">
                    <span class="plant-emoji">${emoji}</span>
                    <div class="plant-name">${escHtml(p.name)}</div>
                    <div class="plant-location">${p.location}</div>
                    <span class="plant-status ${statusClass}">${statusText}</span>
                    <button class="water-btn" data-action="water">${t('water')} 💧</button>
                </div>
            `;
        }).join('');
    }

    function escHtml(s) {
        const d = document.createElement('div'); d.textContent = s; return d.innerHTML;
    }

    function showToast(msg) {
        const t = $('toast'); t.textContent = msg; t.classList.add('show');
        setTimeout(() => t.classList.remove('show'), 2500);
    }

    function openModal(id) { $(id).classList.add('active'); }
    function closeModal(id) { $(id).classList.remove('active'); }

    function openAdd() {
        $('plant-modal-title').textContent = t('addPlant');
        $('plant-id').value = '';
        $('plant-form').reset();
        $('p-last').value = new Date().toISOString().split('T')[0];
        $('p-freq').value = 7;
        openModal('plant-modal');
    }

    function openEdit(plant) {
        $('plant-modal-title').textContent = t('editPlant');
        $('plant-id').value = plant.id;
        $('p-name').value = plant.name;
        $('p-type').value = plant.type;
        $('p-location').value = plant.location;
        $('p-freq').value = plant.freq;
        $('p-last').value = plant.lastWatered;
        $('p-notes').value = plant.notes || '';
        openModal('plant-modal');
    }

    function savePlant(e) {
        e.preventDefault();
        const id = $('plant-id').value;
        const data = {
            id: id || genId(),
            name: $('p-name').value.trim(),
            type: $('p-type').value,
            location: $('p-location').value,
            freq: parseInt($('p-freq').value),
            lastWatered: $('p-last').value,
            notes: $('p-notes').value.trim()
        };

        if (id) {
            const idx = plants.findIndex(p => p.id === id);
            if (idx !== -1) plants[idx] = data;
            showToast(t('updated'));
        } else {
            plants.push(data);
            showToast(t('added'));
        }

        save(); closeModal('plant-modal'); render();
    }

    function waterPlant(id) {
        const p = plants.find(p => p.id === id);
        if (p) {
            p.lastWatered = new Date().toISOString().split('T')[0];
            save(); showToast(t('watered')); render();
        }
    }

    function init() {
        loadLang(); load(); applyI18n(); render();

        $('add-btn').addEventListener('click', openAdd);
        $('plant-form').addEventListener('submit', savePlant);

        $('plant-grid').addEventListener('click', e => {
            const card = e.target.closest('.plant-card');
            if (!card) return;
            const id = card.dataset.id;

            if (e.target.dataset.action === 'water') {
                waterPlant(id);
            } else {
                const p = plants.find(p => p.id === id);
                if (p) openEdit(p);
            }
        });

        // Long press to delete
        let pressTimer;
        $('plant-grid').addEventListener('touchstart', e => {
            const card = e.target.closest('.plant-card');
            if (!card) return;
            pressTimer = setTimeout(() => {
                if (confirm(t('deleteConfirm'))) {
                    plants = plants.filter(p => p.id !== card.dataset.id);
                    save(); render();
                }
            }, 600);
        });
        $('plant-grid').addEventListener('touchend', () => clearTimeout(pressTimer));
        $('plant-grid').addEventListener('touchmove', () => clearTimeout(pressTimer));

        $('plant-grid').addEventListener('contextmenu', e => {
            const card = e.target.closest('.plant-card');
            if (!card) return;
            e.preventDefault();
            if (confirm(t('deleteConfirm'))) {
                plants = plants.filter(p => p.id !== card.dataset.id);
                save(); render();
            }
        });

        // Filters
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentFilter = btn.dataset.filter;
                render();
            });
        });

        // Language
        $('lang-btn').addEventListener('click', () => openModal('lang-modal'));
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                currentLang = btn.dataset.lang;
                localStorage.setItem(LANG_KEY, currentLang);
                applyI18n(); render(); closeModal('lang-modal');
            });
        });

        // Close modals
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.modal-overlay').forEach(m => closeModal(m.id));
            });
        });
        document.querySelectorAll('.modal-overlay').forEach(overlay => {
            overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(overlay.id); });
        });
    }

    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('sw.js').catch(() => {});
        });
    }

    document.addEventListener('DOMContentLoaded', init);
})();
