document.addEventListener('DOMContentLoaded', () => {
    const cards = Array.from(document.querySelectorAll('.potw-card'));
    if (cards.length === 0) return;

    const lang = document.documentElement.lang || 'en';
    const labels = {
        en: { close: 'Close details', prev: '← Previous', next: 'Next →' },
        nl: { close: 'Sluit details', prev: '← Vorige', next: 'Volgende →' },
        fr: { close: 'Fermer les détails', prev: '← Précédente', next: 'Suivante →' },
        he: { close: 'סגור פרטים', prev: '→ הקודמת', next: 'הבאה ←' }
    };
    const t = labels[lang] || labels.en;

    const modal = document.createElement('div');
    modal.className = 'potw-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = `
        <div class="potw-modal-dialog">
            <button type="button" class="potw-modal-close" aria-label="${t.close}">&times;</button>
            <div class="potw-modal-body">
                <div class="potw-modal-media">
                    <img class="potw-modal-img" src="" alt="">
                </div>
                <div class="potw-modal-info"></div>
            </div>
            <div class="potw-modal-nav" hidden>
                <button type="button" class="potw-modal-nav-btn potw-modal-prev">${t.prev}</button>
                <button type="button" class="potw-modal-nav-btn potw-modal-next">${t.next}</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    const modalImg = modal.querySelector('.potw-modal-img');
    const modalInfo = modal.querySelector('.potw-modal-info');
    const closeBtn = modal.querySelector('.potw-modal-close');
    const navBar = modal.querySelector('.potw-modal-nav');
    const prevBtn = modal.querySelector('.potw-modal-prev');
    const nextBtn = modal.querySelector('.potw-modal-next');

    let activeIndex = -1;
    let lastFocused = null;

    const renderModal = (index) => {
        const card = cards[index];
        if (!card) return;
        activeIndex = index;

        const img = card.querySelector('.potw-card-image');
        const details = card.querySelector('.potw-card-details');

        if (img) {
            modalImg.src = img.getAttribute('src');
            modalImg.alt = img.getAttribute('alt') || '';
        }
        modalInfo.innerHTML = details ? details.innerHTML : '';

        if (cards.length > 1) {
            navBar.hidden = false;
        } else {
            navBar.hidden = true;
        }
    };

    const openModal = (index) => {
        lastFocused = document.activeElement;
        renderModal(index);
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        closeBtn.focus();
    };

    const closeModal = () => {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (lastFocused && typeof lastFocused.focus === 'function') {
            lastFocused.focus();
        }
    };

    cards.forEach((card, index) => {
        card.addEventListener('click', () => openModal(index));
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal(index);
            }
        });
    });

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    prevBtn.addEventListener('click', () => {
        const nextIdx = (activeIndex - 1 + cards.length) % cards.length;
        renderModal(nextIdx);
    });

    nextBtn.addEventListener('click', () => {
        const nextIdx = (activeIndex + 1) % cards.length;
        renderModal(nextIdx);
    });

    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('open')) return;
        if (e.key === 'Escape') {
            closeModal();
        } else if (cards.length > 1 && e.key === 'ArrowLeft') {
            const nextIdx = (activeIndex - 1 + cards.length) % cards.length;
            renderModal(nextIdx);
        } else if (cards.length > 1 && e.key === 'ArrowRight') {
            const nextIdx = (activeIndex + 1) % cards.length;
            renderModal(nextIdx);
        }
    });
});
