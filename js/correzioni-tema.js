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

    // ===== New order: bolle (ADM-47, Mirko 20 dic 2026) =====
    // Sotto i quadratini delle piattaforme si aprono le bolle delle categorie (piattaforma + tipo), sotto le bolle i
    // servizi: prezzo per 1000, tempo medio del pannello, ordini completati da tutti i clienti in 30 giorni.
    // My favorites, New services e Other aprono le bolle delle piattaforme. «All» e la tendina Category spariscono
    // solo quando le bolle ci sono: senza bolle.json (o se qualcosa manca) la pagina resta com'era.
    // Bolle e conteggi li scrive ogni mattina il job (moduli/bolle.py, bolle.json nel ramo `stato`).
    // Quando il tema si riapre questo blocco va in restyle-2026.js.
    var STATO = 'https://raw.githubusercontent.com/amazingworldceo/viralgrow-assets/stato/';
    var PIATTAFORME = ['instagram', 'tiktok', 'youtube', 'facebook'];
    var CURATE = [['🚀', 'The Perfect Post', /perfect instagram/i], ['🔥', 'Most Ordered', /most ordered/i]];
    var ITALIA = /🇮🇹|ital/i;
    var NUOVO = /new service|not available|not enough/i;

    function el(tag, classe, testo) {
        var e = document.createElement(tag);
        if (classe) e.className = classe;
        if (testo != null) e.textContent = testo;
        return e;
    }
    function leggi(file) {
        return fetch(STATO + file + '?v=' + new Date().toISOString().slice(0, 13)).then(function (r) {
            if (!r.ok) throw new Error(file);
            return r.json();
        });
    }
    function piattaformaDi(s) {
        var p = String(s.platform_name || '').toLowerCase();
        return PIATTAFORME.indexOf(p) >= 0 ? p : 'other';
    }
    function nomeDi(s) {
        return String((s.name_template && s.name_template.service_name) || s.name || '').replace(/^[^\w]*\d+\s*-\s*/, '');
    }

    var stile2 = document.createElement('style');
    stile2.textContent = [
        // senza «All»: My favorites su tutta la riga in alto, New services in fila con le piattaforme
        '.vg-bolle-on .vg-plat-grid .vg-plat-btn.vg-fav-btn{grid-column:1/-1!important}',
        '.vg-bolle-on .vg-plat-grid .vg-plat-btn.vg-new-btn,.vg-bolle-on .vg-plat-grid .vg-new-btn+.vg-plat-btn{grid-column:auto!important}',
        '.vg-bolle-on .vg-plat-btn.vg-tutte,.vg-bolle-on .vg-fav-list,.vg-bolle-on .vg-cat-group{display:none!important}',
        '.vg-bolle{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:-8px 0 16px}',
        '.vg-bolla{display:flex;align-items:center;justify-content:center;gap:6px;min-height:34px;padding:5px 10px;border-radius:999px;',
        'font-size:13px;font-weight:600;color:#e6e6f0;background:#0f1015;border:1px solid rgba(255,255,255,.12);cursor:pointer;white-space:nowrap}',
        '.vg-bolla small{color:#8a8fa3;font-weight:500}',
        '.vg-bolla.on{color:#fff;background:rgba(93,89,255,.18);border-color:#5d59ff}',
        // l'elenco e' un riquadro che si scorre col dito al suo interno, la pagina resta ferma (Mirko, 20 dic 2026 14:48);
        // in fondo una sfumatura dice che sotto ce ne sono altri
        '.vg-servizi{display:grid;align-content:start;gap:8px;margin:0 0 20px;max-height:min(420px,52vh);overflow-y:auto;',
        'overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:2px 4px 24px 0;',
        '-webkit-mask-image:linear-gradient(#000 calc(100% - 28px),transparent);mask-image:linear-gradient(#000 calc(100% - 28px),transparent)}',
        '.vg-srv{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:7px 12px;border-radius:10px;background:#0f1015;',
        'border:1px solid rgba(255,255,255,.08);cursor:pointer;text-align:left}',
        '.vg-srv:hover,.vg-srv.on{border-color:#5d59ff}.vg-srv.on{background:rgba(93,89,255,.12)}',
        '.vg-srv-n{color:#fff;font-size:14px}.vg-srv-n b{color:#a9a7ff;font-weight:600;margin-right:4px}',
        '.vg-srv-p{flex:none;text-align:right;white-space:nowrap;color:#7ee2a8;font-weight:700}',
        '.vg-srv-p span{color:#8a8fa3;font-weight:500;font-size:12px}',
        '.vg-srv-p small{display:block;font-weight:500;font-size:12px;margin-top:2px}',
        '.vg-srv-p .vg-srv-v{color:#c9c7ff;font-weight:600}.vg-srv-p .vg-srv-v.nuovo{color:#ffc43d}.vg-srv-f{color:#7ee2a8;opacity:.85}',
        '.vg-vuoto{grid-column:1/-1;color:#8a8fa3;padding:6px 2px}',
        '@media(max-width:600px){.vg-bolle{grid-template-columns:repeat(2,minmax(0,1fr))}',
        '.vg-srv{flex-direction:column;align-items:stretch;gap:3px}.vg-srv-p{text-align:left;white-space:normal}}'
    ].join('');
    (document.head || document.documentElement).appendChild(stile2);

    function bolle(tentativo) {
        var categoria = document.getElementById('orderform-category'), servizio = document.getElementById('orderform-service');
        var so = window.modules && window.modules.siteOrder, cat = so && so.services, barra = document.querySelector('.vg-plat');
        if (!categoria || !servizio || !cat) return;
        if (!barra) {   // i quadratini li costruisce restyle-2026.js quando la tendina e' pronta
            if ((tentativo || 0) < 50) setTimeout(function () { bolle((tentativo || 0) + 1); }, 200);
            return;
        }
        if (document.querySelector('.vg-bolle')) return;
        // le categorie che restyle toglie dalla tendina: servono per scegliere un servizio di un'altra piattaforma
        var nomiCat = {};
        [].forEach.call(categoria.options, function (o) { nomiCat[o.value] = o.textContent; });
        Promise.all([leggi('bolle.json'), leggi('colori.json').catch(function () { return {}; })]).then(function (v) {
            var dati = v[0], nuovi = ((v[1] && v[1].nuovi) || []).map(String);
            if (!dati || !dati.servizi || !dati.bolle) return;
            avvia(dati, nuovi, cat, categoria, servizio, barra, nomiCat);
        }).catch(function () { /* niente bolle: la pagina resta com'era */ });
    }

    function avvia(dati, nuovi, cat, categoria, servizio, barra, nomiCat) {
        var tutti = Object.keys(cat).map(function (k) { return cat[k]; });
        var box = el('div', 'vg-bolle'), lista = el('div', 'vg-servizi');
        barra.parentNode.insertBefore(lista, barra.nextSibling);
        barra.parentNode.insertBefore(box, lista);
        var gruppo = categoria.closest('.form-group');
        if (gruppo) gruppo.classList.add('vg-cat-group');
        var tutte = null;
        [].forEach.call(barra.querySelectorAll('.vg-plat-btn'), function (b) {
            if (b.textContent.trim() === 'All') { b.classList.add('vg-tutte'); tutte = b; }
        });
        document.body.classList.add('vg-bolle-on');

        function ordini(s) { var d = dati.servizi[s.id]; return d ? d[1] : 0; }
        // dentro ogni bolla dal prezzo piu' basso al piu' alto; a pari prezzo prima il piu' ordinato (Mirko, 26 dic 2026)
        function perPrezzo(a, b) { return Number(a.price) - Number(b.price) || ordini(b) - ordini(a) || b.id - a.id; }

        function scegli(s, riga) {
            var cid = String(s.cid);
            if (![].some.call(categoria.options, function (o) { return o.value === cid; })) {
                var o = el('option', '', nomiCat[cid] || '');
                o.value = cid;
                categoria.appendChild(o);
            }
            if (categoria.value !== cid) {
                categoria.value = cid;
                categoria.dispatchEvent(new Event('change', { bubbles: true }));
            }
            (function metti(volte) {
                if (![].some.call(servizio.options, function (o) { return o.value === String(s.id); })) {
                    if (volte < 20) setTimeout(function () { metti(volte + 1); }, 100);
                    return;
                }
                if (servizio.value !== String(s.id)) {
                    servizio.value = String(s.id);
                    servizio.dispatchEvent(new Event('change', { bubbles: true }));
                }
                [].forEach.call(lista.children, function (r) { r.classList.toggle('on', r === riga); });
                var campo = document.querySelector('label[for="orderform-service"]');
                if (campo && campo.getBoundingClientRect().top > window.innerHeight * 0.75) campo.scrollIntoView({ behavior: 'smooth', block: 'center' });
            })(0);
        }

        function mostra(servizi) {
            lista.textContent = '';
            servizi.forEach(function (s) {
                var riga = el('div', 'vg-srv' + (String(s.id) === servizio.value ? ' on' : ''));
                riga.setAttribute('role', 'button');
                riga.tabIndex = 0;
                var n = el('div', 'vg-srv-n');
                n.appendChild(el('b', '', String(s.id)));
                n.appendChild(document.createTextNode(nomeDi(s)));
                var p = el('div', 'vg-srv-p');
                var prezzo = String((s.name_template && s.name_template.rate_formatted) || '').split(' per ');
                p.appendChild(document.createTextNode((prezzo[0] || s.price) + ' '));
                p.appendChild(el('span', '', 'per ' + (prezzo[1] || '1000')));
                var t = String(s.average_time || ''), nuovo = !t || NUOVO.test(t);
                // la velocita' sulla riga del prezzo, scritta corta (Mirko, 20 dic 2026 14:46: righe piu' basse)
                var corto = t.replace(/\s*hours?/, 'h').replace(/\s*minutes?/, 'm').replace(/\s*days?/, 'd');
                p.appendChild(el('span', 'vg-srv-v' + (nuovo ? ' nuovo' : ''), ' · ⚡ ' + (nuovo ? 'New service · no data available' : corto)));
                if (ordini(s)) p.appendChild(el('small', 'vg-srv-f', '✓ ' + ordini(s).toLocaleString('en-US') + ' completed orders · last 30 days'));
                riga.appendChild(n);
                riga.appendChild(p);
                riga.addEventListener('click', function () { scegli(s, riga); });
                riga.addEventListener('keydown', function (e) { if (e.key === 'Enter') scegli(s, riga); });
                lista.appendChild(riga);
            });
            altezza();
        }
        // il riquadro mostra 2 servizi interi e l'inizio del terzo, sfumato: il resto si scorre (Mirko, 20 dic 2026 14:53)
        function altezza() {
            var r = lista.children;
            lista.style.maxHeight = r.length > 2 ? (r[1].offsetTop + r[1].offsetHeight - lista.offsetTop + 30) + 'px' : '';
        }
        window.addEventListener('resize', altezza);

        // voci = [[emoji, nome, servizi]]: una bolla per voce con servizi; si apre la prima
        function disegna(voci, vuoto) {
            box.textContent = '';
            lista.textContent = '';
            voci = voci.filter(function (v) { return v[2].length; });
            if (!voci.length) { box.appendChild(el('div', 'vg-vuoto', vuoto)); return; }
            voci.forEach(function (v, i) {
                var b = el('button', 'vg-bolla');
                b.type = 'button';
                b.textContent = (v[0] ? v[0] + ' ' : '') + v[1] + ' ';
                b.appendChild(el('small', '', String(v[2].length)));
                b.addEventListener('click', function () {
                    [].forEach.call(box.children, function (x) { x.classList.toggle('on', x === b); });
                    mostra(v[2]);
                });
                box.appendChild(b);
                if (!i) b.click();
            });
        }

        // My favorites, New services, Other: una bolla per piattaforma
        function perPiattaforma(servizi, vuoto) {
            var gruppi = {};
            servizi.forEach(function (s) {
                var k = String(s.platform_name || 'Other');
                (gruppi[k] = gruppi[k] || []).push(s);
            });
            disegna(Object.keys(gruppi).map(function (k) { return ['', k, gruppi[k].sort(perPrezzo)]; }), vuoto);
        }

        function apri(nome) {
            var p = nome.toLowerCase();
            if (nome === 'My favorites') return perPiattaforma(tutti.filter(function (s) { return s.favorite; }),
                'No favorites yet. Tap ☆ next to a service to save it here.');
            if (nome === 'New services') return perPiattaforma(tutti.filter(function (s) { return nuovi.indexOf(String(s.id)) >= 0; }),
                'No new services right now. Check back soon.');
            if (p === 'other') return perPiattaforma(tutti.filter(function (s) { return piattaformaDi(s) === 'other'; }), 'Nothing here yet.');
            if (PIATTAFORME.indexOf(p) < 0) return;
            var miei = tutti.filter(function (s) { return piattaformaDi(s) === p; }), voci = [];
            if (p === 'instagram') CURATE.forEach(function (c) {
                voci.push([c[0], c[1], miei.filter(function (s) { return c[2].test(nomiCat[s.cid] || ''); }).sort(perPrezzo)]);
            });
            (dati.bolle[p] || []).forEach(function (b) {
                voci.push([b[1], b[0], miei.filter(function (s) {
                    var d = dati.servizi[s.id];
                    return (d ? d[0] : 'Other') === b[0];
                }).sort(perPrezzo)]);
            });
            // servizi arrivati dopo bolle.json: in «Other», cosi' nessuno resta senza bolla
            var visti = {};
            voci.slice(p === 'instagram' ? CURATE.length : 0).forEach(function (v) { v[2].forEach(function (s) { visti[s.id] = 1; }); });
            var fuori = miei.filter(function (s) { return !visti[s.id]; });
            if (fuori.length) {
                var altro = voci.filter(function (v) { return v[1] === 'Other'; })[0];
                if (altro) altro[2] = altro[2].concat(fuori).sort(perPrezzo);
                else voci.push(['', 'Other', fuori.sort(perPrezzo)]);
            }
            if (p === 'instagram') voci.push(['🇮🇹', 'Italy', miei.filter(function (s) {
                return ITALIA.test(nomeDi(s)) || ITALIA.test(nomiCat[s.cid] || '');
            }).sort(perPrezzo)]);
            disegna(voci, 'Nothing here yet.');
        }

        function instagram() {
            var ig = [].filter.call(barra.querySelectorAll('.vg-plat-btn'), function (b) { return b.textContent.trim() === 'Instagram'; })[0];
            if (ig) ig.click();
        }
        barra.addEventListener('click', function (e) {
            var b = e.target.closest('.vg-plat-btn');
            if (!b) return;
            // «All» e' nascosto ma restyle lo clicca da solo (Top 10 senza preferiti): si va su Instagram
            setTimeout(function () { if (b === tutte) instagram(); else apri(b.textContent.trim()); }, 0);   // dopo restyle
        });
        // una stella messa o tolta (restyle-2026.js manda vg-preferiti): My favorites si ridisegna se e' aperto
        document.addEventListener('vg-preferiti', function () {
            var a = barra.querySelector('.vg-plat-btn.active');
            if (a && a.textContent.trim() === 'My favorites') apri('My favorites');
        });
        var attivo = barra.querySelector('.vg-plat-btn.active');
        if (!attivo || attivo === tutte) instagram();
        else apri(attivo.textContent.trim());
    }

    if (document.readyState !== 'loading') bolle(0);
    else document.addEventListener('DOMContentLoaded', function () { bolle(0); });
})();
