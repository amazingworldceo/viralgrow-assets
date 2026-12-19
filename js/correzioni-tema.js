/* 18 dic 2026: email di contatto e link del fondo pagina. Il tema e' bloccato da Perfect Panel
   («Theme editing is temporarily disabled»), quindi la correzione passa da qui. Quando il tema si
   riapre va fatta in layout.twig (copia pronta in backup-tema) e questo file si toglie. Caricato dal
   campo codice di Google Analytics (admin > Settings > Integrations), visibilita' All. */
(function () {
    // 20 dic 2026: da telefono i loghi «As seen on» e i bottoni restavano invisibili (la pagina carica due
    // copie di AOS). Si spegne solo l'animazione d'entrata: ogni [data-aos] e' sempre visibile e al suo posto.
    // Quando il tema si riapre la stessa regola va in restyle-2026.css.
    var stile = document.createElement('style');
    stile.textContent = '[data-aos]{opacity:1!important;transform:none!important}';
    (document.head || document.documentElement).appendChild(stile);

    var MAIL = 'viralgrowrevolution@gmail.com';
    var VECCHIA = 'info@viralgrow.io';

    function sistema() {
        // link email rotti (mailto:contact@info@viralgrow.io e .io.com)
        document.querySelectorAll('a[href^="mailto:"]').forEach(function (a) {
            if (/viralgrow\.io/i.test(a.getAttribute('href'))) a.setAttribute('href', 'mailto:' + MAIL);
        });
        // l'indirizzo scritto nel testo
        var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
        while ((n = w.nextNode())) {
            var p = n.parentNode && n.parentNode.nodeName;
            if (p === 'SCRIPT' || p === 'STYLE' || p === 'TEXTAREA') continue;
            if (n.nodeValue.indexOf(VECCHIA) !== -1) n.nodeValue = n.nodeValue.split(VECCHIA).join(MAIL);
        }
        // fondo pagina, colonna «Services»: niente piu' link a «#», TikTok sotto Instagram
        document.querySelectorAll('h2').forEach(function (h) {
            if (h.textContent.trim() !== 'Services') return;
            var ul = h.nextElementSibling;
            if (!ul || ul.nodeName !== 'UL') return;
            ul.querySelectorAll('a[href="#"]').forEach(function (a) {
                if (a.textContent.trim() === 'Youtube') a.textContent = 'YouTube';
                a.setAttribute('href', '/services');
            });
            var ig = ul.querySelector('a[href="/instagram-smm-panel"]');
            if (ig && !ul.querySelector('a[href="/tiktok-smm-panel"]')) {
                var li = document.createElement('li'), a = document.createElement('a');
                a.href = '/tiktok-smm-panel';
                a.textContent = 'TikTok';
                li.appendChild(a);
                ig.parentNode.parentNode.insertBefore(li, ig.parentNode.nextSibling);
            }
        });
    }

    if (document.readyState !== 'loading') sistema();
    else document.addEventListener('DOMContentLoaded', sistema);
})();
