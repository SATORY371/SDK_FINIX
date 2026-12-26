document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('nav').forEach((nav, index) => {
        const links = Array.from(nav.querySelectorAll('div')).find(element =>
            element.classList.contains('hidden') &&
            element.classList.contains('md:flex')
        );
        if (!links) return;

        const container = links.parentElement;
        if (!container) return;

        links.id = `mobile-nav-links-${index + 1}`;
        links.classList.add('mobile-nav-links');

        const navCta = Array.from(container.children)
            .filter(element => element.tagName === 'A')
            .pop();
        if (navCta) {
            navCta.classList.add('mobile-nav-cta');
            const mobileCta = navCta.cloneNode(true);
            mobileCta.classList.remove('mobile-nav-cta');
            mobileCta.classList.add('mobile-nav-cta-link');
            links.appendChild(mobileCta);
        }

        const menuButton = document.createElement('button');
        menuButton.type = 'button';
        menuButton.className = 'mobile-menu-toggle';
        menuButton.setAttribute('aria-controls', links.id);
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Abrir menú de navegación');
        menuButton.innerHTML = '&#9776;';
        container.insertBefore(menuButton, links);

        const closeMenu = () => {
            nav.classList.remove('mobile-nav-open');
            menuButton.innerHTML = '&#9776;';
            menuButton.setAttribute('aria-expanded', 'false');
            menuButton.setAttribute('aria-label', 'Abrir menú de navegación');
        };

        menuButton.addEventListener('click', () => {
            const isOpen = nav.classList.toggle('mobile-nav-open');
            menuButton.innerHTML = isOpen ? '&#10005;' : '&#9776;';
            menuButton.setAttribute('aria-expanded', String(isOpen));
            menuButton.setAttribute(
                'aria-label',
                isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
            );
        });

        links.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('click', event => {
            if (nav.classList.contains('mobile-nav-open') && !nav.contains(event.target)) {
                closeMenu();
            }
        });

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && nav.classList.contains('mobile-nav-open')) {
                closeMenu();
                menuButton.focus();
            }
        });
    });
});
