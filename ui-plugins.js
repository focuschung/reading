/* =========================================================================
 * 閱讀練功坊｜外部 UI 外掛模組 (ui-plugins.js)
 * 託管網址範例：https://cdn.jsdelivr.net/gh/focuschung/reading/ui-plugins.js
 * 封裝共用徽章 SVG 產生器與教師端彈窗 HTML 模板，減輕主程式體積
 * ========================================================================= */
(function (global) {
    'use strict';

    /**
     * 產生金幣 SVG 圖示
     * @param {string} sizeClass - Tailwind 尺寸類別
     * @returns {string} SVG HTML 字串
     */
    function createCoinSvg(sizeClass = 'w-4 h-4') {
        return `<svg class="${sizeClass} inline-block shrink-0 drop-shadow-[0_1px_1px_rgba(180,83,9,0.3)]" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#FACC15" stroke="#CA8A04" stroke-width="1.8"/><circle cx="12" cy="12" r="7" fill="#FDE047" stroke="#EAB308" stroke-width="1.2"/><text x="12" y="15.5" text-anchor="middle" font-size="10" font-weight="900" fill="#A16207" font-family="sans-serif">$</text></svg>`;
    }

    /**
     * 依各階勳章數量產生徽章圖示清單（銅牌、銀牌、金牌、金皇冠、白鑽、藍超鑽）
     * @param {Object} counts - 各階勳章數量物件
     * @param {string} sizeClass - 獎牌與鑽石 SVG 尺寸類別
     * @param {string} crownSizeClass - 皇冠文字尺寸類別
     * @returns {Array<{html: string, title: string}>}
     */
    function buildMedalBadgeItems(counts = {}, sizeClass = 'w-4 h-4', crownSizeClass = 'text-sm') {
        const bronzes = Number(counts.bronzes || 0);
        const silvers = Number(counts.silvers || 0);
        const golds = Number(counts.golds || 0);
        const crowns = Number(counts.crowns || 0);
        const diamonds = Number(counts.diamonds || 0);
        const superDiamonds = Number(counts.superDiamonds || 0);

        const bronzeSvg = `<svg class="${sizeClass} inline-block shrink-0" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#E68A47" stroke="#9A3412" stroke-width="1.6"/><circle cx="12" cy="12" r="6.8" fill="#D97736" stroke="#FDBA74" stroke-width="1"/><text x="12" y="15.1" text-anchor="middle" font-size="8.6" font-weight="900" fill="#FFF7ED" font-family="sans-serif">銅</text></svg>`;
        const silverSvg = `<svg class="${sizeClass} inline-block shrink-0" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#CBD5E1" stroke="#475569" stroke-width="1.6"/><circle cx="12" cy="12" r="6.8" fill="#94A3B8" stroke="#F1F5F9" stroke-width="1"/><text x="12" y="15.1" text-anchor="middle" font-size="8.6" font-weight="900" fill="#FFFFFF" font-family="sans-serif">銀</text></svg>`;
        const goldSvg = `<svg class="${sizeClass} inline-block shrink-0" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#FACC15" stroke="#A16207" stroke-width="1.6"/><circle cx="12" cy="12" r="6.8" fill="#EAB308" stroke="#FEF08A" stroke-width="1"/><text x="12" y="15.1" text-anchor="middle" font-size="8.6" font-weight="900" fill="#FFFFFF" font-family="sans-serif">金</text></svg>`;
        const whiteDiamondSvg = `<svg class="${sizeClass} inline-block shrink-0" viewBox="0 0 24 24" fill="none"><polygon points="6,3 18,3 22,9 12,21 2,9" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.6" stroke-linejoin="round"/><line x1="2" y1="9" x2="22" y2="9" stroke="#CBD5E1" stroke-width="1.2"/></svg>`;
        const blueDiamondSvg = `<svg class="${sizeClass} inline-block shrink-0" viewBox="0 0 24 24" fill="none"><polygon points="6,3 18,3 22,9 12,21 2,9" fill="#2563EB" stroke="#1D4ED8" stroke-width="1.5" stroke-linejoin="round"/><line x1="2" y1="9" x2="22" y2="9" stroke="#BFDBFE" stroke-width="1.1"/></svg>`;

        const list = [];
        for (let i = 0; i < bronzes; i++) list.push({ html: bronzeSvg, title: '銅牌勳章' });
        for (let i = 0; i < silvers; i++) list.push({ html: silverSvg, title: '銀牌勳章' });
        for (let i = 0; i < golds; i++) list.push({ html: goldSvg, title: '金牌勳章' });
        for (let i = 0; i < crowns; i++) list.push({ html: `<span class="${crownSizeClass} leading-none">👑</span>`, title: '金皇冠勳章' });
        for (let i = 0; i < diamonds; i++) list.push({ html: whiteDiamondSvg, title: '白色鑽石勳章' });
        for (let i = 0; i < superDiamonds; i++) list.push({ html: blueDiamondSvg, title: '藍色超級鑽石勳章' });
        return list;
    }

    /**
     * 掛載教師端常用彈窗模板至指定容器（若尚未掛載則建立）
     * @param {HTMLElement} targetContainer
     */
    function mountTeacherModals(targetContainer) {
        if (!targetContainer || targetContainer.dataset.uiPluginMounted === 'true') return;
        targetContainer.dataset.uiPluginMounted = 'true';

        const html = `
            <div id="pluginQuickNoticeModal" onclick="if(event.target===this) this.classList.add('hidden')" class="hidden fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-[92] flex items-center justify-center p-4">
                <div class="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 text-center space-y-3" onclick="event.stopPropagation()">
                    <div class="text-3xl">🧩</div>
                    <h4 id="pluginQuickNoticeTitle" class="text-base font-black text-slate-800">外掛模組已連線</h4>
                    <p id="pluginQuickNoticeDesc" class="text-xs text-slate-600 leading-relaxed"></p>
                    <button type="button" onclick="document.getElementById('pluginQuickNoticeModal').classList.add('hidden')" class="w-full py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black">知道了</button>
                </div>
            </div>
        `;
        targetContainer.insertAdjacentHTML('beforeend', html);
    }

    // 匯出至全域命名空間供主程式呼叫
    global.ReadingWorkshopUIPlugin = {
        version: '1.0.0',
        createCoinSvg: createCoinSvg,
        buildMedalBadgeItems: buildMedalBadgeItems,
        mountTeacherModals: mountTeacherModals
    };
})(window);
