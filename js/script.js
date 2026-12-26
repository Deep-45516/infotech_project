const body = document.body;
const openButton = document.querySelector('.menu-open');
const links = document.querySelectorAll('[data-nav]');
const sections = document.querySelectorAll('main section[id]');
let clickLock = false;
let unlockTimer;

/* ---------- Drawer ---------- */
function setMenu(open) {
    body.classList.toggle('menu-is-open', open);
    openButton.setAttribute('aria-expanded', String(open));
}

openButton.addEventListener('click', () => setMenu(true));
document.querySelector('.menu-close').addEventListener('click', () => setMenu(false));
document.querySelector('.overlay').addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
});

/* ---------- Active link ---------- */
function setActive(id) {
    links.forEach((link) => {
        if (!link.classList.contains('btn')) {
            link.classList.toggle('active', link.dataset.nav === id);
        }
    });
}

function updateFromScroll() {
    if (clickLock) return;
    const line = window.scrollY + window.innerHeight / 3;
    let current = sections[0].id;
    sections.forEach((section) => {
        if (section.offsetTop <= line) current = section.id;
    });
    setActive(current);
}

/* Keep the clicked link active until the smooth scroll has finished */
function holdClick() {
    clearTimeout(unlockTimer);
    unlockTimer = setTimeout(() => { clickLock = false; }, 200);
}

links.forEach((link) => {
    link.addEventListener('click', () => {
        clickLock = true;
        setActive(link.dataset.nav);
        holdClick();
        setMenu(false);
    });
});

window.addEventListener('scroll', () => {
    if (clickLock) holdClick();
    else updateFromScroll();
}, { passive: true });

updateFromScroll();
