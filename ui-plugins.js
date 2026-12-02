/**
 * 閱讀練功坊｜UI 外掛模組 (SVG 徽章產生器 + 教師端 6 大功能彈窗 HTML 模板)
 * 適用掛載網址：https://cdn.jsdelivr.net/gh/focuschung/reading/ui-plugins.js
 * 
 * 使用方式：
 * 1. 靜態載入：在 index.html 的 <head> 或 <body> 底部加入
 *    <script src="https://cdn.jsdelivr.net/gh/focuschung/reading/ui-plugins.js" defer></script>
 * 2. 動態按需載入（推薦）：學生端完全不下載此檔，僅當教師端解鎖或呼叫 UIPlugins.ensureTeacherModals() 時才動態載入與注入 DOM。
 */
(function (global) {
    'use strict';

    // =========================================================================
    // 一、SVG 徽章產生器（金幣 ＋ 銅／銀／金／金皇冠／白鑽／藍超鑽）
    // =========================================================================
    const BadgeFactory = {
        /**
         * 產生金幣 SVG 圖示
         * @param {string} sizeClass Tailwind 尺寸類別（預設 'w-4 h-4'）
         * @param {string} extraClass 額外樣式類別（如陰影）
         */
        coin(sizeClass = 'w-4 h-4', extraClass = 'inline-block shrink-0') {
            return `<svg class="${sizeClass} ${extraClass}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="10" fill="#FACC15" stroke="#CA8A04" stroke-width="1.8"/>
                <circle cx="12" cy="12" r="7" fill="#FDE047" stroke="#EAB308" stroke-width="1.2"/>
                <text x="12" y="15.5" text-anchor="middle" font-size="10" font-weight="900" fill="#A16207" font-family="sans-serif">$</text>
            </svg>`;
        },

        /**
         * 產生銅牌勳章 SVG 圖示
         */
        bronze(sizeClass = 'w-4 h-4') {
            return `<svg class="${sizeClass} inline-block shrink-0 drop-shadow-[0_1px_1px_rgba(120,53,15,0.35)]" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9.5" fill="#E68A47" stroke="#9A3412" stroke-width="1.6"/>
                <circle cx="12" cy="12" r="6.8" fill="#D97736" stroke="#FDBA74" stroke-width="1"/>
                <text x="12" y="15.1" text-anchor="middle" font-size="8.6" font-weight="900" fill="#FFF7ED" font-family="'Noto Sans TC', sans-serif">銅</text>
            </svg>`;
        },

        /**
         * 產生銀牌勳章 SVG 圖示（支援小徽章與大螢幕慶祝放大樣式）
         */
        silver(sizeClass = 'w-4 h-4', isHero = false) {
            const outerStroke = isHero ? '#F8FAFC' : '#475569';
            const innerStroke = isHero ? '#E2E8F0' : '#F1F5F9';
            const shadowCls = isHero ? '' : 'inline-block shrink-0 drop-shadow-[0_1px_1px_rgba(51,65,85,0.35)]';
            return `<svg class="${sizeClass} ${shadowCls}" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9.5" fill="#CBD5E1" stroke="${outerStroke}" stroke-width="1.6"/>
                <circle cx="12" cy="12" r="6.8" fill="#94A3B8" stroke="${innerStroke}" stroke-width="${isHero ? '1.2' : '1'}"/>
                <text x="12" y="15.1" text-anchor="middle" font-size="8.6" font-weight="900" fill="#FFFFFF" font-family="'Noto Sans TC', sans-serif">銀</text>
            </svg>`;
        },

        /**
         * 產生金牌勳章 SVG 圖示（支援小徽章與大螢幕慶祝放大樣式）
         */
        gold(sizeClass = 'w-4 h-4', isHero = false) {
            const outerStroke = isHero ? '#FEF08A' : '#A16207';
            const innerStroke = isHero ? '#FFFFFF' : '#FEF08A';
            const shadowCls = isHero ? '' : 'inline-block shrink-0 drop-shadow-[0_1px_1px_rgba(146,64,14,0.35)]';
            return `<svg class="${sizeClass} ${shadowCls}" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9.5" fill="#FACC15" stroke="${outerStroke}" stroke-width="1.6"/>
                <circle cx="12" cy="12" r="6.8" fill="#EAB308" stroke="${innerStroke}" stroke-width="${isHero ? '1.2' : '1'}"/>
                <text x="12" y="15.1" text-anchor="middle" font-size="8.6" font-weight="900" fill="#FFFFFF" font-family="'Noto Sans TC', sans-serif">金</text>
            </svg>`;
        },

        /**
         * 產生金皇冠勳章圖示
         */
        crown(crownSizeClass = 'text-sm') {
            return `<span class="${crownSizeClass} leading-none">👑</span>`;
        },

        /**
         * 產生白色鑽石勳章 SVG 圖示（支援小徽章與大螢幕慶祝放大樣式）
         */
        whiteDiamond(sizeClass = 'w-4 h-4', isHero = false) {
            if (isHero) {
                return `<svg class="${sizeClass}" viewBox="0 0 24 24" fill="none">
                    <polygon points="6,3 18,3 22,9 12,21 2,9" fill="#FFFFFF" stroke="#BAE6FD" stroke-width="1.5" stroke-linejoin="round"/>
                    <polygon points="6,3 12,9 2,9" fill="#F8FAFC"/>
                    <polygon points="18,3 22,9 12,9" fill="#E0F2FE"/>
                    <polygon points="12,9 22,9 12,21" fill="#F1F5F9"/>
                    <line x1="2" y1="9" x2="22" y2="9" stroke="#7DD3FC" stroke-width="1.3"/>
                </svg>`;
            }
            return `<svg class="${sizeClass} inline-block shrink-0 drop-shadow-[0_1px_1px_rgba(15,23,42,0.35)]" viewBox="0 0 24 24" fill="none">
                <polygon points="6,3 18,3 22,9 12,21 2,9" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.6" stroke-linejoin="round"/>
                <polygon points="6,3 12,9 2,9" fill="#F8FAFC"/>
                <polygon points="18,3 22,9 12,9" fill="#E2E8F0"/>
                <polygon points="12,9 22,9 12,21" fill="#F1F5F9"/>
                <line x1="2" y1="9" x2="22" y2="9" stroke="#CBD5E1" stroke-width="1.2"/>
            </svg>`;
        },

        /**
         * 產生藍色超級鑽石勳章 SVG 圖示（支援小徽章與大螢幕慶祝放大樣式）
         */
        blueSuperDiamond(sizeClass = 'w-4 h-4', isHero = false) {
            if (isHero) {
                return `<svg class="${sizeClass}" viewBox="0 0 24 24" fill="none">
                    <polygon points="6,3 18,3 22,9 12,21 2,9" fill="#2563EB" stroke="#93C5FD" stroke-width="1.5" stroke-linejoin="round"/>
                    <polygon points="6,3 12,9 2,9" fill="#60A5FA"/>
                    <polygon points="18,3 22,9 12,9" fill="#3B82F6"/>
                    <polygon points="12,9 22,9 12,21" fill="#1D4ED8"/>
                    <polygon points="6,3 18,3 12,9" fill="#DBEAFE"/>
                    <line x1="2" y1="9" x2="22" y2="9" stroke="#FFFFFF" stroke-width="1.2"/>
                </svg>`;
            }
            return `<svg class="${sizeClass} inline-block shrink-0 drop-shadow-[0_1px_2px_rgba(37,99,235,0.45)]" viewBox="0 0 24 24" fill="none">
                <polygon points="6,3 18,3 22,9 12,21 2,9" fill="#2563EB" stroke="#1D4ED8" stroke-width="1.5" stroke-linejoin="round"/>
                <polygon points="6,3 12,9 2,9" fill="#60A5FA"/>
                <polygon points="18,3 22,9 12,9" fill="#3B82F6"/>
                <polygon points="12,9 22,9 12,21" fill="#1D4ED8"/>
                <polygon points="6,3 18,3 12,9" fill="#93C5FD"/>
                <line x1="2" y1="9" x2="22" y2="9" stroke="#BFDBFE" stroke-width="1.1"/>
            </svg>`;
        },

        /**
         * 依據各階勳章數量組裝完整徽章陣列
         * @param {Object} inventory { bronzes, silvers, golds, crowns, diamonds, superDiamonds }
         * @param {string} sizeClass SVG 尺寸類別
         * @param {string} crownSizeClass 皇冠字級類別
         */
        buildListFromInventory(inventory, sizeClass = 'w-4 h-4', crownSizeClass = 'text-sm') {
            const {
                bronzes = 0,
                silvers = 0,
                golds = 0,
                crowns = 0,
                diamonds = 0,
                superDiamonds = 0
            } = inventory || {};

            const badgeIcons = [];
            for (let i = 0; i < bronzes; i++) badgeIcons.push({ html: this.bronze(sizeClass), title: '銅牌勳章' });
            for (let i = 0; i < silvers; i++) badgeIcons.push({ html: this.silver(sizeClass, false), title: '銀牌勳章' });
            for (let i = 0; i < golds; i++) badgeIcons.push({ html: this.gold(sizeClass, false), title: '金牌勳章' });
            for (let i = 0; i < crowns; i++) badgeIcons.push({ html: this.crown(crownSizeClass), title: '金皇冠勳章' });
            for (let i = 0; i < diamonds; i++) badgeIcons.push({ html: this.whiteDiamond(sizeClass, false), title: '白色鑽石勳章' });
            for (let i = 0; i < superDiamonds; i++) badgeIcons.push({ html: this.blueSuperDiamond(sizeClass, false), title: '藍色超級鑽石勳章' });
            return badgeIcons;
        },

        /**
         * 取得大螢幕慶祝畫面的對應等級放大勳章 HTML
         * @param {number} tierLevel 1:銀牌, 2:金牌, 3:金皇冠, 4:白鑽, 5:藍超鑽
         */
        getHeroMedalHtml(tierLevel) {
            switch (Number(tierLevel)) {
                case 1: return this.silver('w-32 h-32 sm:w-40 sm:h-40', true);
                case 2: return this.gold('w-36 h-36 sm:w-44 sm:h-44', true);
                case 3: return this.crown('text-[110px] sm:text-[136px]');
                case 4: return this.whiteDiamond('w-36 h-36 sm:w-48 sm:h-48', true);
                case 5: return this.blueSuperDiamond('w-40 h-40 sm:w-52 sm:h-52', true);
                default: return this.silver('w-32 h-32 sm:w-40 sm:h-40', true);
            }
        }
    };

    // =========================================================================
    // 二、教師端 6 大功能彈窗 HTML 模板集合
    // =========================================================================
    const TEACHER_MODALS_HTML = `
    <!-- 1. 教師端：分享網址與自動生成 QR Code 彈窗 -->
    <div id="shareQrModal" onclick="if(event.target===this) closeShareModal()" class="hidden fixed inset-0 bg-slate-900/55 backdrop-blur-xs z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden border border-slate-200 animate-pop">
            <div class="bg-gradient-to-r from-indigo-600 to-sky-600 text-white p-5 flex items-center justify-between">
                <div>
                    <h3 class="text-lg font-black flex items-center gap-2"><span>🔗</span> 課堂網址分享與 QR Code</h3>
                    <p class="text-xs text-indigo-100 mt-0.5">輸入或貼上平台網址，系統將自動生成 QR Code 並永久儲存</p>
                </div>
                <button type="button" onclick="closeShareModal()" class="w-8 h-8 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center font-black">✕</button>
            </div>
            <div class="p-6 space-y-5">
                <div>
                    <label for="shareUrlInput" class="block text-xs font-bold text-slate-600 mb-1.5">🌐 請輸入要分享給學生的網址</label>
                    <div class="flex gap-2">
                        <input type="url" id="shareUrlInput" oninput="handleShareUrlChange(this.value)" onchange="handleShareUrlChange(this.value)" placeholder="https://..." class="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-indigo-500 outline-none text-sm font-bold text-slate-800">
                        <button type="button" onclick="fillCurrentPageUrl()" class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-black shrink-0 transition" title="填入目前網頁網址">
                            目前網址
                        </button>
                    </div>
                </div>

                <!-- QR Code 顯示區塊 -->
                <div class="bg-slate-50 rounded-2xl p-5 border border-slate-200 flex flex-col items-center justify-center min-h-[240px]">
                    <div id="shareQrCanvasBox" class="bg-white p-3.5 rounded-2xl shadow-xs border border-slate-200 flex items-center justify-center">
                        <span class="text-xs font-bold text-slate-400">請於上方輸入網址以產生 QR Code</span>
                    </div>
                    <p id="shareQrHintText" class="text-xs font-bold text-slate-500 mt-3 text-center break-all max-w-full"></p>
                </div>

                <div class="flex items-center justify-between gap-2 pt-1">
                    <button type="button" onclick="copyShareUrl()" class="px-4 py-2.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 font-black text-xs transition">
                        📋 複製網址
                    </button>
                    <div class="flex items-center gap-2">
                        <button type="button" onclick="saveShareUrlExplicitly()" class="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs shadow-xs transition active:scale-95">
                            💾 儲存網址
                        </button>
                        <button type="button" onclick="closeShareModal()" class="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-black text-xs transition">
                            完成關閉
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- 2. 教師端：整合「匯出/匯入」功能選擇彈窗（最上方為匯入學生名單） -->
    <div id="exportImportModal" onclick="if(event.target===this) closeExportImportModal()" class="hidden fixed inset-0 bg-slate-900/55 backdrop-blur-xs z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden border border-slate-200 animate-pop">
            <div class="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-5 flex items-center justify-between">
                <div>
                    <h3 class="text-lg font-black flex items-center gap-2"><span>📦</span> 資料匯出與匯入中心</h3>
                    <p class="text-xs text-emerald-100 mt-0.5">管理班級學生名單、題庫與作答資料備份</p>
                </div>
                <button type="button" onclick="closeExportImportModal()" class="w-8 h-8 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center font-black">✕</button>
            </div>
            <div class="p-6 space-y-4">
                <!-- 最上方選項：匯入學生名單 -->
                <div class="bg-amber-50/70 rounded-2xl p-4 border-2 border-amber-200 space-y-2.5">
                    <div class="flex items-start justify-between gap-3">
                        <div>
                            <h4 class="text-sm font-black text-amber-900 flex items-center gap-1.5">
                                <span>🧑‍🎓</span> 匯入學生名單（切換班級專用）
                            </h4>
                            <p class="text-xs text-amber-800/80 mt-1 leading-relaxed">
                                支援 Excel（.xlsx / .xls）或 CSV 檔，表格需包含「<strong>座號</strong>」與「<strong>姓名</strong>」兩欄（第 1 列為標題列，第 2 列起為學生資料）。
                            </p>
                        </div>
                    </div>
                    <div class="flex items-center justify-between gap-2 pt-1">
                        <span id="currentRosterCountBadge" class="text-[11px] font-black text-amber-800 bg-white/80 px-2.5 py-1 rounded-lg border border-amber-200">
                            目前名單：15 人
                        </span>
                        <button type="button" onclick="triggerImportRosterFile()" class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black text-xs shadow-xs transition active:scale-95">
                            📂 選擇名單檔案匯入
                        </button>
                    </div>
                </div>

                <!-- 選項二：匯出完整備份資料 -->
                <button type="button" onclick="closeExportImportModal(); exportAllTeacherData();" class="w-full text-left bg-emerald-50/70 hover:bg-emerald-100/80 border border-emerald-200 rounded-2xl p-4 flex items-center justify-between gap-3 transition group">
                    <div>
                        <h4 class="text-sm font-black text-emerald-900 flex items-center gap-1.5">
                            <span>📤</span> 匯出完整資料備份（JSON）
                        </h4>
                        <p class="text-xs text-emerald-700 mt-0.5">將自訂文章題庫、學生名單、卷別設定與全班作答紀錄匯出保存。</p>
                    </div>
                    <span class="w-8 h-8 rounded-xl bg-white text-emerald-700 font-black flex items-center justify-center shrink-0 shadow-2xs group-hover:translate-x-0.5 transition">→</span>
                </button>

                <!-- 選項三：匯入完整備份資料 -->
                <button type="button" onclick="closeExportImportModal(); triggerImportBackupFile();" class="w-full text-left bg-sky-50/70 hover:bg-sky-100/80 border border-sky-200 rounded-2xl p-4 flex items-center justify-between gap-3 transition group">
                    <div>
                        <h4 class="text-sm font-black text-sky-900 flex items-center gap-1.5">
                            <span>📥</span> 匯入完整資料備份（JSON）
                        </h4>
                        <p class="text-xs text-sky-700 mt-0.5">從先前匯出的備份 JSON 檔案還原文章題庫、名單與作答紀錄。</p>
                    </div>
                    <span class="w-8 h-8 rounded-xl bg-white text-sky-700 font-black flex items-center justify-center shrink-0 shadow-2xs group-hover:translate-x-0.5 transition">→</span>
                </button>

                <div class="flex justify-end pt-1">
                    <button type="button" onclick="closeExportImportModal()" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs">
                        關閉
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- 3. 教師端：題庫匯入彈窗（精簡單一 Excel 檔匯入，自動擷取篇名） -->
    <div id="questionImportModal" onclick="if(event.target===this) closeQuestionImportModal(true)" class="hidden fixed inset-0 bg-slate-900/55 backdrop-blur-xs z-[60] flex items-center justify-center p-4">
        <div class="bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden border border-slate-200 animate-pop relative" onclick="event.stopPropagation()">
            <div class="bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-5 py-4 flex items-center justify-between">
                <h3 class="text-lg font-black flex items-center gap-2"><span>📥</span> 題庫匯入</h3>
                <button id="btnCloseQuestionImportX" type="button" onclick="closeQuestionImportModal(true)" class="w-8 h-8 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center font-black cursor-pointer">✕</button>
            </div>
            <div class="p-6 space-y-4">
                <div id="waygroundDropZone" ondragover="event.preventDefault(); this.classList.add('border-indigo-500','bg-indigo-100/60')" ondragleave="this.classList.remove('border-indigo-500','bg-indigo-100/60')" ondrop="handleWaygroundDrop(event)" class="border-2 border-dashed border-indigo-200 rounded-2xl p-6 bg-indigo-50/40 text-center space-y-3 transition">
                    <div class="text-3xl">📂</div>
                    <p class="text-xs font-bold text-slate-600">請選擇或拖曳題庫 Excel 檔（.xlsx）</p>
                    <div class="flex flex-col items-center gap-2">
                        <label for="waygroundFilesInput" onclick="triggerWaygroundFilePicker(event)" class="inline-flex items-center gap-1.5 py-2.5 px-5 rounded-xl text-xs font-black bg-indigo-600 text-white hover:bg-indigo-700 shadow-xs cursor-pointer transition active:scale-95">
                            <span>📁</span> 選擇 Excel 檔案
                        </label>
                        <input type="file" id="waygroundFilesInput" accept=".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel" onchange="updateSelectedWaygroundFilesUI()" class="sr-only">
                        <div id="selectedWaygroundFilesLabel" class="text-xs font-bold text-slate-500">尚未選擇任何檔案</div>
                    </div>
                </div>
                <div class="flex justify-end gap-2 pt-1">
                    <button id="btnCancelQuestionImport" type="button" onclick="closeQuestionImportModal(true)" class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer">取消</button>
                    <button id="btnConfirmQuestionImport" type="button" onclick="processWaygroundImport()" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs shadow-sm cursor-pointer">確認匯入</button>
                </div>
            </div>
        </div>
    </div>

    <!-- 4. 教師端：卷別設定彈窗 -->
    <div id="tierAssignModal" onclick="if(event.target===this) closeTierAssignModal()" class="hidden fixed inset-0 bg-slate-900/55 backdrop-blur-xs z-50 flex items-center justify-center p-3">
        <div class="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-200 animate-pop">
            <div class="bg-gradient-to-r from-teal-600 to-emerald-600 text-white px-4 py-3 flex items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-x-3 gap-y-0.5">
                    <h3 class="text-base font-black flex items-center gap-1.5"><span>🎯</span> 學生個別卷別設定</h3>
                    <span class="text-xs text-teal-100">設定後自動派發對應題目，可調整公開畫面最低顯示卷別以保護自尊</span>
                </div>
                <button onclick="closeTierAssignModal()" class="w-7 h-7 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center text-sm font-black shrink-0">✕</button>
            </div>
            <div class="p-3.5 space-y-2.5">
                <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200">
                    <div class="flex flex-wrap items-center gap-1.5">
                        <span class="text-xs font-bold text-slate-600">全班批次：</span>
                        <button type="button" onclick="batchSetStudentTiers('tier0')" class="px-2 py-1 rounded-md bg-emerald-100 text-emerald-800 text-xs font-black hover:bg-emerald-200 transition">全設中等卷</button>
                        <button type="button" onclick="batchSetStudentTiers('tier1')" class="px-2 py-1 rounded-md bg-sky-100 text-sky-800 text-xs font-black hover:bg-sky-200 transition">全設認真卷</button>
                        <button type="button" onclick="batchSetStudentTiers('tier2')" class="px-2 py-1 rounded-md bg-violet-100 text-violet-800 text-xs font-black hover:bg-violet-200 transition">全設挑戰卷</button>
                        <button type="button" onclick="batchSetStudentTiers('tier3')" class="px-2 py-1 rounded-md bg-amber-100 text-amber-800 text-xs font-black hover:bg-amber-200 transition">全設高手卷</button>
                    </div>
                    <div class="flex items-center gap-1.5">
                        <label for="minDisplayTierSelect" class="text-xs font-black text-teal-800 flex items-center gap-1">
                            <span>🛡️ 最低顯示：</span>
                        </label>
                        <select id="minDisplayTierSelect" class="text-xs font-black px-2.5 py-1 rounded-lg border border-teal-300 bg-white text-slate-800 outline-none focus:border-teal-500">
                            <option value="tier0">中等卷</option>
                            <option value="tier1" selected>認真卷</option>
                            <option value="tier2">挑戰卷</option>
                            <option value="tier3">高手卷</option>
                        </select>
                    </div>
                </div>

                <div id="tierAssignGrid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-1.5 max-h-[65vh] overflow-y-auto pr-0.5"></div>

                <div class="flex justify-end gap-2 pt-2 border-t border-slate-100">
                    <button type="button" onclick="closeTierAssignModal()" class="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs">取消</button>
                    <button type="button" onclick="saveTierAssignments()" class="px-4 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-black text-xs shadow-sm">💾 儲存卷別設定</button>
                </div>
            </div>
        </div>
    </div>

    <!-- 5. 教師端：派發設定彈窗（第一區藍色系模擬區、第二區橘色系刪除此篇紀錄、第三區紅色系刪除此篇文章和紀錄） -->
    <div id="dispatchSettingsModal" onclick="if(event.target===this) closeDispatchSettingsModal()" class="hidden fixed inset-0 bg-slate-900/55 backdrop-blur-xs z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden border border-slate-200 animate-pop">
            <div class="bg-gradient-to-r from-amber-500 to-orange-500 text-white p-5 flex items-center justify-between">
                <div>
                    <h3 class="text-lg font-black flex items-center gap-2"><span>📡</span> 派發設定與場次管理</h3>
                    <p class="text-xs text-amber-100 mt-0.5">執行課堂模擬展示或清空目前選取文章的作答數據</p>
                </div>
                <button type="button" onclick="closeDispatchSettingsModal()" class="w-8 h-8 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center font-black">✕</button>
            </div>
            <div class="p-6 space-y-4">
                <!-- 第一區：模擬區（藍色系） -->
                <div class="bg-sky-50/80 rounded-2xl p-4 border border-sky-200 flex items-center justify-between gap-3">
                    <div>
                        <h4 class="text-sm font-black text-sky-900">模擬全班即時作答（展示用）</h4>
                        <p class="text-xs text-sky-700 mt-0.5">為目前選取的文章產生全班模擬作答數據，或新增模擬專用文章進行展示測試。</p>
                    </div>
                    <div class="flex flex-col gap-2 shrink-0">
                        <button id="btnSimulateWholeClass" type="button" onclick="closeDispatchSettingsModal(); handleStartSimulateCurrentStory();" class="px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-black text-xs shadow-xs transition active:scale-95 whitespace-nowrap">
                            ⚡ 開始模擬作答
                        </button>
                        <button id="btnAddSimulatedStory" type="button" onclick="closeDispatchSettingsModal(); addSimulatedStory();" class="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs shadow-xs transition active:scale-95 whitespace-nowrap">
                            ✨ 新增模擬文章
                        </button>
                    </div>
                </div>

                <!-- 第二區：清空區（橘色系，標題：刪除此篇紀錄，按鈕：確定刪除） -->
                <div class="bg-orange-50/80 rounded-2xl p-4 border border-orange-200 flex items-center justify-between gap-3">
                    <div>
                        <h4 class="text-sm font-black text-orange-900">刪除此篇紀錄</h4>
                        <p class="text-xs text-orange-700 mt-0.5">僅清除目前左上方所選文章的全班作答紀錄（其他文章數據將完整保留）。</p>
                    </div>
                    <button type="button" onclick="closeDispatchSettingsModal(); openClearConfirm();" class="px-3.5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs shrink-0 shadow-xs transition active:scale-95">
                        🗑️ 確定刪除
                    </button>
                </div>

                <!-- 第三區：刪除區（紅色系，標題：刪除此篇文章和紀錄，按鈕：確定刪除） -->
                <div class="bg-red-50/80 rounded-2xl p-4 border-2 border-red-200 flex items-center justify-between gap-3">
                    <div>
                        <h4 class="text-sm font-black text-red-900">刪除此篇文章和紀錄</h4>
                        <p class="text-xs text-red-700 mt-0.5">將目前選取的文章題庫與全班在該篇文章的作答資料一併永久刪除。</p>
                    </div>
                    <button type="button" onclick="closeDispatchSettingsModal(); openDeleteStoryConfirm();" class="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-xs shrink-0 shadow-xs transition active:scale-95">
                        ❌ 確定刪除
                    </button>
                </div>

                <div class="flex justify-end pt-2 border-t border-slate-100">
                    <button type="button" onclick="closeDispatchSettingsModal()" class="px-5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs">
                        關閉
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- 6. 教師端：系統設定彈窗（含暫停自動上鎖開關 + 清除資料管理） -->
    <div id="teacherSettingsModal" onclick="if(event.target===this) closeTeacherSettingsModal()" class="hidden fixed inset-0 bg-slate-900/55 backdrop-blur-xs z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden border border-slate-200 animate-pop">
            <div class="bg-slate-800 text-white p-5 flex items-center justify-between">
                <h3 class="text-lg font-black flex items-center gap-2"><span>⚙️</span> 教師端系統設定</h3>
                <button onclick="closeTeacherSettingsModal()" class="w-8 h-8 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center font-black">✕</button>
            </div>
            <div class="p-6 space-y-5">
                <!-- 選項 1：暫停自動上鎖 -->
                <div class="bg-indigo-50/80 rounded-2xl p-4 border border-indigo-200 flex items-center justify-between gap-3">
                    <div>
                        <h4 class="text-sm font-black text-indigo-950">暫停自動上鎖</h4>
                        <p class="text-xs text-indigo-700/90 mt-0.5">開啟後停止下午 4:00 後與跨日自動上鎖（手動連按兩下鎖頭仍可上鎖）。</p>
                    </div>
                    <label class="relative inline-flex items-center cursor-pointer shrink-0">
                        <input type="checkbox" id="settingPauseAutoLock" class="sr-only peer">
                        <div class="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                    </label>
                </div>

                <!-- 選項 2（橘色基底）：模擬作答與模擬文章管理 -->
                <div class="bg-amber-50/80 rounded-2xl p-4 border border-amber-200 space-y-3">
                    <div>
                        <h4 class="text-sm font-black text-amber-900">模擬資料管理</h4>
                        <p class="text-xs text-amber-700 mt-0.5">可單獨清空模擬產生的作答紀錄並保留模擬文章，或一併移除所有模擬文章。</p>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <button type="button" onclick="triggerDeleteSimulatedRecordsOnly()" class="px-3 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-black text-xs shadow-xs transition active:scale-95">
                            🧹 刪除模擬作答資料
                        </button>
                        <button type="button" onclick="triggerDeleteAllSimulatedStories()" class="px-3 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-black text-xs shadow-xs transition active:scale-95">
                            ❌ 刪除所有模擬文章
                        </button>
                    </div>
                </div>

                <!-- 選項 3（紅色基底）：正式作答資料與匯入文章管理 -->
                <div class="bg-rose-50/80 rounded-2xl p-4 border border-rose-200 space-y-3">
                    <div>
                        <h4 class="text-sm font-black text-rose-900">作答資料與匯入文章管理</h4>
                        <p class="text-xs text-rose-700 mt-0.5">可清空全班作答資料並保留匯入文章，或永久刪除所有匯入的文章題庫。</p>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <button type="button" onclick="triggerDeleteAllRecordsKeepImported()" class="px-3 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-black text-xs shadow-xs transition active:scale-95">
                            🗑️ 刪除所有作答資料
                        </button>
                        <button type="button" onclick="triggerDeleteAllImportedStories()" class="px-3 py-2.5 rounded-xl bg-red-700 hover:bg-red-800 text-white font-black text-xs shadow-xs transition active:scale-95">
                            🔥 刪除所有匯入文章
                        </button>
                    </div>
                </div>

                <div class="flex justify-end gap-2 pt-2 border-t border-slate-100">
                    <button type="button" onclick="closeTeacherSettingsModal()" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs">取消</button>
                    <button type="button" onclick="saveTeacherSettings()" class="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-black text-xs">儲存設定</button>
                </div>
            </div>
        </div>
    </div>
    `;

    // =========================================================================
    // 三、DOM 注入與初始化控制器（支援冪等防重複掛載 + 自動替換金幣佔位符）
    // =========================================================================
    let teacherModalsInjected = false;

    /**
     * 將教師端 6 個彈窗注入至 document.body（僅執行一次，安全防重複）
     * @returns {boolean} 是否成功就緒
     */
    function ensureTeacherModals() {
        if (teacherModalsInjected || document.getElementById('shareQrModal')) {
            teacherModalsInjected = true;
            return true;
        }
        if (!document.body) return false;

        const container = document.createElement('div');
        container.id = 'uiPluginsTeacherModalsRoot';
        container.innerHTML = TEACHER_MODALS_HTML;
        document.body.appendChild(container);
        teacherModalsInjected = true;
        return true;
    }

    /**
     * 自動渲染主程式中標記有 `data-coin-icon` 的金幣圖示佔位元素
     * 用法範例：<span data-coin-icon="w-4 h-4"></span>
     */
    function hydrateCoinIcons(rootEl = document) {
        if (!rootEl || !rootEl.querySelectorAll) return;
        rootEl.querySelectorAll('[data-coin-icon]').forEach(el => {
            const sizeCls = el.getAttribute('data-coin-icon') || 'w-4 h-4';
            const extraCls = el.getAttribute('data-coin-extra') || 'inline-block shrink-0';
            el.innerHTML = BadgeFactory.coin(sizeCls, extraCls);
            el.removeAttribute('data-coin-icon');
        });
    }

    // 匯出全域命名空間 UIPlugins
    global.UIPlugins = {
        version: '1.0.0',
        badges: BadgeFactory,
        teacherModalsHtml: TEACHER_MODALS_HTML,
        ensureTeacherModals,
        hydrateCoinIcons,
        isReady: () => true
    };

    // 若採用一般 <script defer> 載入，DOM 就緒時自動初始化金幣圖示（教師彈窗可等解鎖教師端時再呼叫 ensureTeacherModals() 注入）
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => hydrateCoinIcons(document));
    } else {
        hydrateCoinIcons(document);
    }

})(typeof window !== 'undefined' ? window : this);
