/**
 * comparison.js — Compare page logic for PayCompare
 * Handles method selection, comparison table rendering, charts, pros/cons, and recommendations.
 */

document.addEventListener('DOMContentLoaded', () => {
    const allMethods    = window.__paymentMethods__ || [];
    const compareBtn    = document.getElementById('compare-button');
    const selectAllBtn  = document.getElementById('select-all-btn');
    const resultsSection = document.getElementById('results-section');
    const checkboxes    = document.querySelectorAll('.method-checkbox');

    if (!compareBtn) return; // not on compare page

    // ── Select All toggle ──
    let allSelected = false;
    if (selectAllBtn) {
        selectAllBtn.addEventListener('click', () => {
            allSelected = !allSelected;
            checkboxes.forEach(cb => cb.checked = allSelected);
            selectAllBtn.innerHTML = allSelected
                ? '<i class="fas fa-times"></i> Deselect All'
                : '<i class="fas fa-check-double"></i> Select All';
        });
    }

    // ── Compare button ──
    compareBtn.addEventListener('click', () => {
        const selectedIds = Array.from(checkboxes)
            .filter(cb => cb.checked)
            .map(cb => cb.value);

        if (selectedIds.length < 2) {
            window.showToast('Please select at least 2 payment methods to compare.', true);
            return;
        }

        const selected = allMethods.filter(m => selectedIds.includes(m.id));
        renderComparison(selected);
        resultsSection.style.display = 'block';
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    /**
     * Render the full comparison: table + charts + pros/cons + recommendation
     */
    function renderComparison(methods) {
        renderTable(methods);
        renderCharts(methods);
        renderProsCons(methods);
        renderRecommendation(methods);
    }

    // ────── Comparison Table ──────
    function renderTable(methods) {
        const thead = document.getElementById('comparison-thead');
        const tbody = document.getElementById('comparison-tbody');

        // Header
        thead.innerHTML = `<tr>
            <th>Feature</th>
            ${methods.map(m => `<th><i class="${m.icon}" style="color:${m.color}"></i> ${m.name}</th>`).join('')}
        </tr>`;

        // Rows
        const rows = [
            { label: '<i class="fas fa-rupee-sign"></i> Transaction Fees', key: 'fees', numKey: 'feeNumeric', lower: true },
            { label: '<i class="fas fa-bolt"></i> Transaction Speed',     key: 'transactionSpeed', numKey: 'speedNumeric', lower: false },
            { label: '<i class="fas fa-clock"></i> Availability',         key: 'availability', numKey: 'availabilityNumeric', lower: false },
            { label: '<i class="fas fa-shield-alt"></i> Security Level',  key: 'securityLevel', numKey: 'securityNumeric', lower: false },
            { label: '<i class="fas fa-wallet"></i> Daily Limit',         key: 'dailyLimit', numKey: 'limitNumeric', lower: false },
            { label: '<i class="fas fa-key"></i> Authentication',         key: 'authMethod' },
            { label: '<i class="fas fa-hand-pointer"></i> Ease of Use',   key: 'easeOfUse', numKey: 'easeOfUse', lower: false, isNum: true },
            { label: '<i class="fas fa-store"></i> Merchant Acceptance',  key: 'merchantAcceptance', numKey: 'merchantAcceptance', lower: false, isNum: true },
            { label: '<i class="fas fa-gift"></i> Cashback Offers',       key: 'cashbackOffers' },
            { label: '<i class="fas fa-undo"></i> Refund Time',           key: 'refundTime' },
            { label: '<i class="fas fa-chart-pie"></i> Market Share',     key: 'marketShare', numKey: 'marketShare', lower: false, isNum: true, suffix: '%' }
        ];

        tbody.innerHTML = rows.map(row => {
            const values = methods.map(m => row.numKey ? m[row.numKey] : null);
            const best = row.numKey ? (row.lower ? Math.min(...values) : Math.max(...values)) : null;
            const worst = row.numKey ? (row.lower ? Math.max(...values) : Math.min(...values)) : null;

            const cells = methods.map(m => {
                const val = row.isNum ? (m[row.key] + (row.suffix || '/10')) : m[row.key];
                const numVal = row.numKey ? m[row.numKey] : null;
                let cls = '';
                if (numVal !== null && values.length > 1) {
                    if (numVal === best) cls = 'cell-best';
                    else if (numVal === worst) cls = 'cell-worst';
                    else cls = 'cell-mid';
                }
                return `<td><span class="${cls}">${val}</span></td>`;
            });

            return `<tr><td><strong>${row.label}</strong></td>${cells.join('')}</tr>`;
        }).join('');
    }

    // ────── Charts ──────
    function renderCharts(methods) {
        createFeesChart('feesChart', methods);
        createRadarChart('radarChart', methods);
        createMarketShareChart('marketShareChart', methods);
        createEaseChart('easeChart', methods);
    }

    // ────── Pros & Cons ──────
    function renderProsCons(methods) {
        const grid = document.getElementById('pros-cons-grid');
        grid.innerHTML = methods.map(m => `
            <div class="pros-cons-card">
                <h3><i class="${m.icon}" style="color:${m.color}"></i> ${m.name}</h3>
                <h4 class="text-success"><i class="fas fa-thumbs-up"></i> Pros</h4>
                <ul>
                    ${m.pros.map(p => `<li><i class="fas fa-check-circle text-success"></i> ${p}</li>`).join('')}
                </ul>
                <h4 class="text-danger"><i class="fas fa-thumbs-down"></i> Cons</h4>
                <ul>
                    ${m.cons.map(c => `<li><i class="fas fa-times-circle text-danger"></i> ${c}</li>`).join('')}
                </ul>
            </div>
        `).join('');
    }

    // ────── Recommendation ──────
    function renderRecommendation(methods) {
        const box = document.getElementById('recommendation-box');

        // Score each method: weighted sum of normalized metrics
        const scored = methods.map(m => {
            const score = (
                m.speedNumeric * 2 +
                m.securityNumeric * 2 +
                m.easeOfUse * 1.5 +
                m.merchantAcceptance * 1.5 +
                m.availabilityNumeric * 1 +
                (10 - m.feeNumeric) * 2   // lower fee = better
            );
            return { ...m, score: Math.round(score * 10) / 10 };
        }).sort((a, b) => b.score - a.score);

        const winner = scored[0];

        box.innerHTML = `
            <h3><i class="fas fa-trophy"></i> Our Recommendation</h3>
            <p class="rec-winner"><i class="${winner.icon}"></i> ${winner.name}</p>
            <p>${winner.name} scores the highest overall (${winner.score} pts) across speed, security, ease of use, merchant acceptance, availability, and low fees among your selected methods.</p>
            <div style="margin-top:1rem;display:flex;justify-content:center;gap:1.5rem;flex-wrap:wrap;">
                ${scored.map(m => `<span style="opacity:${m.id === winner.id ? 1 : 0.7}">
                    <i class="${m.icon}"></i> ${m.name}: <strong>${m.score} pts</strong>
                </span>`).join('')}
            </div>
        `;
        box.style.display = 'block';
    }
});