/**
 * main.js — Global UI interactions for PayCompare
 */

document.addEventListener('DOMContentLoaded', () => {

    // ── Mobile Nav Toggle ──
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // ── Highlight active nav link ──
    const currentPath = window.location.pathname;
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath || (href !== '/' && currentPath.startsWith(href))) {
            link.classList.add('active');
        }
    });

    // ── Smooth scroll for anchor links ──
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ── Animate cards on scroll ──
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.payment-card, .metric-card, .sidebar-card, .chart-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });

    // ── Toast notification helper (globally available) ──
    window.showToast = function (message, isError = false) {
        const existing = document.querySelector('.toast');
        if (existing) existing.remove();

        const toast = document.createElement('div');
        toast.className = 'toast' + (isError ? ' toast-error' : '');
        toast.innerHTML = `<i class="fas ${isError ? 'fa-exclamation-circle' : 'fa-check-circle'}"></i> ${message}`;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(20px)';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    };

    // ── Detail page radar chart ──
    if (window.__paymentMethod__ && document.getElementById('detailRadarChart')) {
        const method = window.__paymentMethod__;
        const ctx = document.getElementById('detailRadarChart').getContext('2d');
        new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['Speed', 'Security', 'Ease of Use', 'Merchant Acceptance', 'Availability', 'Low Fees'],
                datasets: [{
                    label: method.name,
                    data: [
                        method.speedNumeric,
                        method.securityNumeric,
                        method.easeOfUse,
                        method.merchantAcceptance,
                        method.availabilityNumeric,
                        10 - method.feeNumeric   // invert so lower fee = higher score
                    ],
                    backgroundColor: method.color + '33',
                    borderColor: method.color,
                    borderWidth: 2,
                    pointBackgroundColor: method.color,
                    pointRadius: 4
                }]
            },
            options: {
                responsive: true,
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 10,
                        ticks: { stepSize: 2, display: false },
                        grid: { color: 'rgba(0,0,0,0.06)' },
                        pointLabels: { font: { size: 12, weight: '600' } }
                    }
                },
                plugins: { legend: { display: false } }
            }
        });
    }
});