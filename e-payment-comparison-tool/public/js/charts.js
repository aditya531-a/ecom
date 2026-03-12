/**
 * charts.js — Chart.js rendering helpers for PayCompare
 * Creates bar, radar, pie, and grouped-bar charts for comparison data.
 */

const ChartColors = {
    'upi':         '#6C63FF',
    'net-banking': '#00B894',
    'credit-card': '#E17055',
    'debit-card':  '#0984E3',
    'wallets':     '#FDCB6E'
};

/**
 * Destroy an existing chart if it exists, to allow re-rendering.
 */
const chartInstances = {};
function destroyChart(id) {
    if (chartInstances[id]) {
        chartInstances[id].destroy();
        delete chartInstances[id];
    }
}

/**
 * Create a Bar Chart — Transaction Fees
 */
function createFeesChart(canvasId, methods) {
    destroyChart(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    chartInstances[canvasId] = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: methods.map(m => m.name),
            datasets: [{
                label: 'Fee %',
                data: methods.map(m => m.feeNumeric),
                backgroundColor: methods.map(m => (ChartColors[m.id] || '#999') + 'CC'),
                borderColor: methods.map(m => ChartColors[m.id] || '#999'),
                borderWidth: 2,
                borderRadius: 8,
                barPercentage: 0.6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: ctx => `${ctx.parsed.y}% avg fee`
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: { display: true, text: 'Average Fee (%)' },
                    grid: { color: 'rgba(0,0,0,0.05)' }
                },
                x: {
                    grid: { display: false }
                }
            }
        }
    });
}

/**
 * Create a Radar Chart — Overall Rating Comparison
 */
function createRadarChart(canvasId, methods) {
    destroyChart(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const datasets = methods.map(m => ({
        label: m.name,
        data: [
            m.speedNumeric,
            m.securityNumeric,
            m.easeOfUse,
            m.merchantAcceptance,
            m.availabilityNumeric,
            10 - m.feeNumeric  // invert: lower fee = higher score
        ],
        backgroundColor: (ChartColors[m.id] || '#999') + '22',
        borderColor: ChartColors[m.id] || '#999',
        borderWidth: 2,
        pointBackgroundColor: ChartColors[m.id] || '#999',
        pointRadius: 4
    }));

    chartInstances[canvasId] = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Speed', 'Security', 'Ease of Use', 'Acceptance', 'Availability', 'Low Fees'],
            datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    beginAtZero: true,
                    max: 10,
                    ticks: { stepSize: 2, display: false },
                    grid: { color: 'rgba(0,0,0,0.06)' },
                    pointLabels: { font: { size: 11, weight: '600' } }
                }
            },
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { usePointStyle: true, padding: 16, font: { size: 12 } }
                }
            }
        }
    });
}

/**
 * Create a Pie / Doughnut Chart — Market Share
 */
function createMarketShareChart(canvasId, methods) {
    destroyChart(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    chartInstances[canvasId] = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: methods.map(m => m.name),
            datasets: [{
                data: methods.map(m => m.marketShare),
                backgroundColor: methods.map(m => (ChartColors[m.id] || '#999') + 'CC'),
                borderColor: '#fff',
                borderWidth: 3,
                hoverOffset: 12
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { usePointStyle: true, padding: 14, font: { size: 12 } }
                },
                tooltip: {
                    callbacks: {
                        label: ctx => `${ctx.label}: ${ctx.parsed}% market share`
                    }
                }
            }
        }
    });
}

/**
 * Create a Grouped Bar Chart — Ease of Use & Merchant Acceptance
 */
function createEaseChart(canvasId, methods) {
    destroyChart(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    chartInstances[canvasId] = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: methods.map(m => m.name),
            datasets: [
                {
                    label: 'Ease of Use',
                    data: methods.map(m => m.easeOfUse),
                    backgroundColor: 'rgba(108, 99, 255, 0.7)',
                    borderColor: '#6C63FF',
                    borderWidth: 2,
                    borderRadius: 6,
                    barPercentage: 0.5
                },
                {
                    label: 'Merchant Acceptance',
                    data: methods.map(m => m.merchantAcceptance),
                    backgroundColor: 'rgba(0, 184, 148, 0.7)',
                    borderColor: '#00B894',
                    borderWidth: 2,
                    borderRadius: 6,
                    barPercentage: 0.5
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { usePointStyle: true, padding: 14, font: { size: 12 } }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 10,
                    title: { display: true, text: 'Score (out of 10)' },
                    grid: { color: 'rgba(0,0,0,0.05)' }
                },
                x: {
                    grid: { display: false }
                }
            }
        }
    });
}