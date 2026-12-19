// Table of contents for runbooks, built from the page's # and ## headings
// and shown in the sidebar next to the content (see css/article.css)

// "Quick Fix" -> "quick-fix"
function slugify(text) {
    return text
        .toLowerCase()
        .normalize('NFD').replace(/[̀-ͯ]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
}

const article = document.querySelector('.article-content');
const toc = document.querySelector('.runbook-toc');
// # and ## of the runbook content (the page title sits outside of it)
const headings = [...article.querySelectorAll('h1, h2')];

if (headings.length < 2) {
    toc.remove();
} else {
    const list = document.createElement('ul');
    const usedIds = new Set();

    for (const heading of headings) {
        // give every heading an id so it can be linked to, e.g. /runbooks/nvim_runbook/#quick-fix
        let id = slugify(heading.textContent) || 'section';
        for (let i = 2; usedIds.has(id); i++) id = `${slugify(heading.textContent)}-${i}`;
        usedIds.add(id);
        heading.id = id;

        const item = document.createElement('li');
        item.className = heading.tagName === 'H2' ? 'toc-sub' : '';
        const link = document.createElement('a');
        link.href = `#${id}`;
        link.textContent = heading.textContent;
        item.appendChild(link);
        list.appendChild(item);
    }
    toc.appendChild(list);

    // ids didn't exist when the page loaded: jump to the section in the URL now
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();

    // highlight the section currently being read: the last heading above the top of the screen
    const links = [...toc.querySelectorAll('a')];
    function highlightCurrent() {
        let current = 0;
        headings.forEach((heading, i) => {
            if (heading.getBoundingClientRect().top < 120) current = i;
        });
        links.forEach((link, i) => link.classList.toggle('active', i === current));
    }
    window.addEventListener('scroll', highlightCurrent, { passive: true });
    highlightCurrent();
}
