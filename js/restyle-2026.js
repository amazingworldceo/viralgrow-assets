/* ViralGrow.io - ritocchi del 20 nov 2026: home (Sign in, FAQ) e parte interna (ordini a schede,
   istruzioni fuori dal catalogo, oggetti rapidi dei ticket, pulsante Copia). Ogni pezzo agisce solo
   se trova la sua pagina; se qualcosa non torna, lascia la pagina com'era. */
(function () {
    // Cartella del tag da cui arriva questo file (es. .../viralgrow-assets@v1.25/): serve a caricare la copertina del video
    var me = document.currentScript;
    var BASE = me && me.src ? me.src.replace(/js\/restyle-2026\.js.*$/, '') : '';

    function ready(fn) {
        if (document.readyState !== 'loading') fn();
        else document.addEventListener('DOMContentLoaded', fn);
    }

    function el(tag, className, text) {
        var e = document.createElement(tag);
        if (className) e.className = className;
        if (text) e.textContent = text;
        return e;
    }

    // Home: "Sign in" accanto a "Get Started Now!"
    function pulsanteSignIn() {
        var login = document.querySelector('.main-landing-section form');
        if (login && !login.id) login.id = 'vg-login';
        var scatola = login && login.closest('.banner-img');
        if (scatola) scatola.classList.add('vg-login-box');
        var hero = document.querySelector('.main-banner-section .started-btn');
        if (!hero || hero.querySelector('.vg-signin-btn')) return;
        var registrati = hero.querySelector('a[href="/signup"]');
        if (registrati) registrati.textContent = 'Create new account';
        var a = el('a', 'btn btn-primary vg-signin-btn', 'Sign in');
        a.href = login ? '#vg-login' : '/';
        // Il modulo di accesso arriva al centro dello schermo, non attaccato in alto
        if (login) a.addEventListener('click', function (e) {
            e.preventDefault();
            login.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
        hero.appendChild(a);
    }

    // Parte interna: in cima a ogni pagina il suo nome, preso dalla voce attiva del menu
    // (Account non e' nel menu: il nome viene dall'indirizzo)
    function titoloPagina() {
        var voce = document.querySelector('#sidenav-main .nav-item.active .nav-link-text');
        var nome = voce ? voce.textContent.trim() : (/^\/account/.test(location.pathname) ? 'Account' : '');
        var pagina = document.querySelector('.innerMainPage .container');
        if (!nome || !pagina || pagina.querySelector('.vg-page-title')) return;
        pagina.insertBefore(el('h1', 'vg-page-title', nome), pagina.firstChild);
    }

    // Pagine minori (Mirko, 20 nov 2026 22:02): Mass order con l'esempio vero; Account con un solo pulsante grande
    // (Change password), gli altri piccoli; API senza il secondo titolo e con l'esempio allineato a sinistra;
    // nei passi di pagamento "Open a ticket" diventa un pulsante
    function pagineMinori() {
        var massa = document.querySelector('.massorder-page textarea');
        if (massa) massa.placeholder = 'One order per line: service ID | link | quantity\n' +
            'Example: 12338 | https://www.instagram.com/p/... | 1000';
        if (/^\/account/.test(location.pathname)) {
            document.querySelectorAll('.innerMainPage form').forEach(function (f) {
                var tasto = f.querySelector('button[type="submit"]');
                if (tasto && !f.querySelector('input[type="password"]')) tasto.classList.add('vg-btn-small');
            });
        }
        document.querySelectorAll('.api-page pre').forEach(function (p) { p.textContent = p.textContent.replace(/^\s+/, ''); });
        bottoneTicket();
    }
    function bottoneTicket() {
        document.querySelectorAll('.vg-pay-steps li').forEach(function (passo) {
            // il metodo carta coi link ha gia' il suo pulsante sotto gli importi
            if ((passo.closest('.vg-pay') || passo).querySelector('.vg-ticket-btn') || !/open a ticket/i.test(passo.textContent)) return;
            var a = el('a', 'vg-ticket-btn', 'Open a ticket');
            a.href = '/tickets';
            passo.appendChild(a);
        });
    }

    // Home: il video Vimeo sale in cima al posto dell'animazione; la sua sezione piu' in basso sparisce
    function videoInCima() {
        var posto = document.querySelector('.main-banner-section .banner-img');
        var sezione = document.querySelector('.banner-video-section');
        var video = sezione && sezione.querySelector('.banner-video');
        if (!posto || !video) return;
        posto.textContent = '';
        posto.classList.add('vg-hero-video');
        posto.appendChild(video);
        sezione.style.display = 'none';
    }

    // Home: copertina animata sopra il video (copertina/copertina.css e .js, stesso tag di questo file)
    function caricaCopertina() {
        if (!BASE || !document.querySelector('.vg-hero-video .banner-video')) return;
        var css = el('link');
        css.rel = 'stylesheet';
        css.href = BASE + 'copertina/copertina.css';
        document.head.appendChild(css);
        var js = el('script');
        js.src = BASE + 'copertina/copertina.js';
        document.body.appendChild(js);
    }

    function dal2020() {
        var titolo = document.querySelector('.main-banner-section .banner-txt h1');
        if (titolo && !titolo.querySelector('.vg-since')) titolo.appendChild(el('span', 'vg-since', 'Since 2020'));
    }

    // Home: il secondo titolo ripeteva quello in cima; ora ne dice un'altra
    function secondoTitolo() {
        var titoli = document.querySelectorAll('.banner-txt h1');
        if (titoli.length < 2 || !/social media tool/i.test(titoli[1].textContent)) return;
        titoli[1].textContent = '';
        titoli[1].appendChild(el('span', '', 'Grow faster.'));
        titoli[1].appendChild(document.createTextNode(' Pay less.'));
    }

    // Home da laptop: le animazioni partono appena la sezione entra nello schermo e durano 0,6 s
    function animazioniPrima() {
        if (window.innerWidth < 768) return;
        document.querySelectorAll('[data-aos]').forEach(function (e) {
            e.setAttribute('data-aos-offset', '0');
            e.setAttribute('data-aos-duration', '600');
        });
        window.addEventListener('load', function () { if (window.AOS) window.AOS.refreshHard(); });
    }

    // Home: 5 domande per gruppo, le altre con "Show all questions"
    function faqCompatte() {
        document.querySelectorAll('.faq-section .accordion').forEach(function (gruppo) {
            var carte = gruppo.querySelectorAll(':scope > .card');
            if (carte.length <= 5) return;
            for (var j = 5; j < carte.length; j++) carte[j].classList.add('vg-faq-hidden');
            var b = el('button', 'vg-faq-more', 'Show all questions (' + carte.length + ')');
            b.type = 'button';
            b.addEventListener('click', function () {
                gruppo.querySelectorAll('.vg-faq-hidden').forEach(function (c) { c.classList.remove('vg-faq-hidden'); });
                b.remove();
            });
            gruppo.appendChild(b);
        });
    }

    // Ordini e Refill: ogni cella prende il nome della sua colonna, il CSS su telefono ne fa una scheda
    // (Refill come Orders: Mirko, 23 nov 2026; la tabella dei refill si riconosce dalla colonna "Order ID")
    function ordiniASchede() {
        var tabella = document.querySelector('table.table-manager');
        if (!tabella) return;
        var refill = Array.prototype.some.call(tabella.querySelectorAll('thead th'), function (th) { return /^order id$/i.test(th.textContent.trim()); });
        if (tabella.querySelector('th.orderLinkTh') || refill) aSchede(tabella);
    }

    // Orders: in ogni riquadro di stato il numero dei suoi ordini (Mirko, 22 nov 2026). Il pannello non lo dice: si leggono
    // le pagine dello stato come le apre il cliente (100 ordini per pagina, la paginazione mostra poche pagine per volta:
    // si salta all'ultima che si vede finche' non ce ne sono altre). Prima l'ultimo conto della sessione, poi quello nuovo.
    function righeOrdini(doc) {
        return [].filter.call(doc.querySelectorAll('table.table-manager tbody tr'), function (tr) {
            return tr.querySelectorAll('td').length > 4;
        }).length;
    }
    function contaStato(stato) {
        var perPagina = 0;
        function pagina(n) {
            return fetch('/orders/' + stato + '/' + n, { credentials: 'same-origin' }).then(function (r) { return r.text(); })
                .then(function (html) {
                    var doc = new DOMParser().parseFromString(html, 'text/html'), righe = righeOrdini(doc);
                    var ultima = [].reduce.call(doc.querySelectorAll('.pagination a'), function (m, a) {
                        var p = +a.textContent.trim(); return p > m ? p : m;
                    }, n);
                    if (n === 1) perPagina = righe;
                    return ultima > n ? pagina(ultima) : (n - 1) * perPagina + righe;
                });
        }
        return pagina(1);
    }
    function numeriOrdini() {
        var barra = document.getElementById('tabs-text');
        if (!barra || !barra.querySelector('a[href="/orders/pending"]') || !window.fetch || !window.DOMParser) return;
        var conti = {};
        try { conti = JSON.parse(sessionStorage.getItem('vg-ordini-n')) || {}; } catch (e) { /* senza memoria: si aspetta il conto */ }
        var link = [].filter.call(barra.querySelectorAll('a.nav-link'), function (a) { return /^\/orders(\/[a-z]+)?$/.test(a.getAttribute('href')); });
        function scrivi(a, n) {
            var s = a.querySelector('.vg-n') || a.appendChild(el('span', 'vg-n'));
            s.textContent = n;
        }
        link.forEach(function (a) {
            var stato = (a.getAttribute('href').split('/')[2]) || 'all';
            if (conti[stato] != null) scrivi(a, conti[stato]);
            contaStato(stato).then(function (n) {
                scrivi(a, n);
                conti[stato] = n;
                try { sessionStorage.setItem('vg-ordini-n', JSON.stringify(conti)); } catch (e) { /* va bene lo stesso */ }
            }).catch(function () { /* senza rete il riquadro resta senza numero */ });
        });
    }

    // Affiliates: sul telefono le tabelle a schede (la colonna dei guadagni non resta fuori) e Copy sul link referral
    function affiliatiASchede() {
        if (!document.querySelector('.affiliates_visits_table')) return;
        document.querySelectorAll('.innerMainPage table').forEach(aSchede);
        var link = document.querySelector('.innerMainPage table tbody td');
        if (link && /\/ref\//.test(link.textContent) && !link.querySelector('.vg-copy')) {
            var campo = el('span', 'vg-copy', link.textContent.trim());
            link.textContent = '';
            link.appendChild(campo);
        }
    }

    function aSchede(tabella) {
        var nomi = Array.prototype.map.call(tabella.querySelectorAll('thead th'), function (th) {
            return th.textContent.trim();
        });
        var colonnaStato = nomi.findIndex(function (n) { return /^status$/i.test(n); });
        var colonnaServizio = nomi.findIndex(function (n) { return /^service$/i.test(n); });
        var colonnaCosto = nomi.findIndex(function (n) { return /^charge$/i.test(n); });
        // Orders e Refill (Mirko, 23 nov 2026): su PC colonne a misura fissa (vg-col-<nome> nel CSS), numeri a destra
        var numeri = nomi.map(function (n) { return /^(charge|start count|quantity|remains)$/i.test(n); });
        var tipo = nomi.some(function (n) { return /^start count$/i.test(n); }) ? 'vg-orders'
            : nomi.some(function (n) { return /^order id$/i.test(n); }) ? 'vg-refill' : '';
        if (tipo) {
            tabella.classList.add(tipo);
            tabella.querySelectorAll('thead th').forEach(function (th, i) {
                th.classList.add('vg-col-' + nomi[i].toLowerCase().replace(/\W+/g, '-'));
            });
        }
        tabella.querySelectorAll('tbody tr').forEach(function (riga) {
            Array.prototype.forEach.call(riga.children, function (cella, i) {
                if (nomi[i]) cella.setAttribute('data-label', nomi[i]);
                if (numeri[i]) cella.classList.add('vg-num');
                if (i === colonnaStato) statoColorato(cella);
                if (i === colonnaServizio) servizioConNumero(cella);
                // Charge col dollaro e sempre 2 decimali: 0.05346 -> $0.05 (Mirko, 23 nov 2026)
                if (i === colonnaCosto && /^\s*\d+(\.\d+)?\s*$/.test(cella.textContent)) cella.textContent = '$' + Number(cella.textContent).toFixed(2);
            });
        });
        tabella.classList.add('vg-cards');
    }

    // Orders: "11878 | 11878 - Instagram Save" diventa il riquadro "#11878" + il nome, come in Services e New order.
    // Refill scrive "11861 - Instagram..." o "12324 ♻️ Instagram...": stesso riquadro; senza numero davanti resta com'e'
    function servizioConNumero(cella) {
        var m = cella.textContent.match(/^\s*(\d+)\s*(?:\||-|(?=[^\w\s]))\s*([\s\S]*)$/);
        if (!m || cella.querySelector('.vg-sid')) return;
        var nome = m[2].replace(new RegExp('^' + m[1] + '\\s*-\\s*'), '').trim();
        // riquadro e nome in un solo contenitore: nelle schede del telefono la cella e' flex e li separava
        var tutto = el('span', 'vg-svc');
        tutto.appendChild(el('span', 'vg-sid', '#' + m[1]));
        tutto.appendChild(document.createTextNode(nome));
        cella.textContent = '';
        cella.appendChild(tutto);
    }

    // Ordini: lo stato diventa una pillola colorata (verde Completed, rosso Canceled...)
    var STATI = { 'completed': 'ok', 'in progress': 'run', 'processing': 'proc', 'pending': 'wait',
                  'partial': 'part', 'canceled': 'stop', 'cancelled': 'stop', 'rejected': 'stop', 'error': 'stop' };
    function statoColorato(cella) {
        var testo = cella.textContent.trim();
        var tipo = STATI[testo.toLowerCase()];
        if (!tipo || cella.querySelector('.vg-status')) return;
        cella.textContent = '';
        cella.appendChild(el('span', 'vg-status vg-status-' + tipo, testo));
    }

    // I consigli di "Good to know", con testo fisso: restano anche se Mirko spegne la categoria "General Instructions"
    var CONSIGLI = [
        '⭐ We add new services all the time. In each category, order the one with the highest ID: it\'s the newest and the most stable. The date next to the category name shows the last update.',
        '⏱️ No delivery time shown? It\'s a new service, so the first orders may take a bit longer.',
        '🔎 Find a service fast: go to https://viralgrow.io/services, type its name in the search bar and order from there.',
        '❓ Can\'t find what you need? Open a ticket and we\'ll set up a custom service for you.',
        '💳 Want to pay by credit card? Open a ticket and we\'ll review your request.'
    ];
    // "Good to know" sta nel menu della campanella in alto (Mirko, 20 nov 2026, 20:48: prima stava sopra New order).
    // Pallino rosso "1" a ogni login finche' la persona non ha aperto la campanella in VOLTE_CAMPANELLA login diversi.
    // Il conto e' del browser (vg-bell-visti); vg-bell-sess si azzera da non loggati come vg-avviso-visto.
    var VOLTE_CAMPANELLA = 3;
    function memoria(chiave, valore) {
        try {
            if (valore === undefined) return localStorage.getItem(chiave);
            if (valore === null) localStorage.removeItem(chiave); else localStorage.setItem(chiave, valore);
        } catch (e) { /* senza memoria del browser il pallino si vede a ogni pagina */ }
        return null;
    }
    function campanella() {
        var bottone = document.getElementById('notification-button'), lista = document.getElementById('spam_messages');
        if (!bottone || !lista || document.querySelector('.vg-bell-tips')) return;
        var voce = el('div', 'list-group-item vg-bell-tips');
        voce.appendChild(el('p', 'vg-notice-title', 'Good to know'));
        var elenco = el('ul');
        CONSIGLI.forEach(function (t) { elenco.appendChild(el('li', '', t)); });
        voce.appendChild(elenco);
        lista.insertBefore(voce, lista.firstChild);
        var visti = parseInt(memoria('vg-bell-visti') || '0', 10) || 0;
        if (visti >= VOLTE_CAMPANELLA || memoria('vg-bell-sess') === 'visto') return;
        var pallino = el('span', 'vg-bell-dot', '1');
        var link = bottone.querySelector('a') || bottone;
        link.appendChild(pallino);
        bottone.addEventListener('click', function () {
            if (!pallino.parentNode) return;
            pallino.remove();
            memoria('vg-bell-sess', 'visto');
            memoria('vg-bell-visti', String(visti + 1));
        });
    }

    // New order: la descrizione del servizio sotto il tasto (Mirko: il modulo resta corto, chi vuole i dettagli scorre).
    // Si sposta il blocco intero: il tema continua a riempirlo e a mostrarlo/nasconderlo per id.
    // Sotto il tasto, prima della descrizione: le due avvertenze che valgono per tutti i servizi (Mirko, 20 nov 2026)
    var AVVERTENZE = ['🔓 Keep your account and link public until the order is done.',
        '⏳ One order per link at a time. Wait for it to finish before ordering again.'];
    function descrizioneSottoIlTasto() {
        var tasto = document.querySelector('#order-form button[type="submit"]');
        if (!tasto || document.querySelector('.vg-order-notes')) return;
        var note = el('div', 'vg-order-notes');
        AVVERTENZE.forEach(function (t) { note.appendChild(el('p', '', t)); });
        tasto.parentNode.insertBefore(note, tasto.nextSibling);
        var blocco = document.getElementById('service_description');
        if (blocco) note.parentNode.insertBefore(blocco, note.nextSibling);
    }

    // New order: il titolo del campo Link dice quale link incollare per il servizio scelto (stesse regole delle
    // descrizioni dei servizi), con un esempio nel campo vuoto
    function linkGiusto(n) {
        n = n.toLowerCase();
        if (/spotify/.test(n)) return /listener/.test(n) ? ['Spotify ARTIST, track, album or playlist link', 'https://open.spotify.com/artist/...']
            : ['Spotify TRACK link', 'https://open.spotify.com/track/...'];
        if (/telegram/.test(n) && !/instagram/.test(n)) return /member|automatic/.test(n) ? ['Telegram CHANNEL link', 'https://t.me/yourchannel']
            : ['Telegram POST link', 'https://t.me/yourchannel/123'];
        if (/youtube/.test(n)) {
            if (/subscriber/.test(n)) return ['YouTube CHANNEL link', 'https://www.youtube.com/@yourchannel'];
            return [/live/.test(n) ? 'YouTube LIVE STREAM link' : 'YouTube VIDEO link', 'https://www.youtube.com/watch?v=...'];
        }
        if (/tik\s?tok/.test(n)) return /follower/.test(n) ? ['TikTok PROFILE link', 'https://www.tiktok.com/@username']
            : ['TikTok VIDEO link', 'https://www.tiktok.com/@username/video/...'];
        if (/facebook/.test(n)) return [/video/.test(n) ? 'Facebook VIDEO link' : 'Facebook POST link', 'https://www.facebook.com/...'];
        if (/insta|most ordered/.test(n)) {
            if (/follower|auto|last 5 posts|story/.test(n)) return ['Instagram PROFILE link (or @username)', 'https://www.instagram.com/username'];
            if (/view/.test(n)) return ['Instagram REEL or VIDEO link', 'https://www.instagram.com/reel/...'];
            return ['Instagram POST or REEL link', 'https://www.instagram.com/p/...'];
        }
        return null;
    }
    function campoLink() {
        var servizio = document.getElementById('orderform-service');
        var categoria = document.getElementById('orderform-category');
        var campo = document.querySelector('#order-form input[name$="[link]"]');
        var gruppo = campo && campo.closest('.form-group');
        var etichetta = gruppo && gruppo.querySelector('label');
        if (!servizio || !etichetta) return;
        var originale = etichetta.textContent;
        function aggiorna() {
            var s = servizio.options[servizio.selectedIndex], c = categoria && categoria.options[categoria.selectedIndex];
            var giusto = linkGiusto((s ? s.textContent : '') + ' ' + (c ? c.textContent : ''));
            etichetta.textContent = giusto ? giusto[0] : originale;
            campo.placeholder = giusto ? giusto[1] : '';
        }
        aggiorna();
        servizio.addEventListener('change', aggiorna);
        if (window.jQuery) window.jQuery(servizio).on('change', aggiorna);  // select2 avvisa solo via jQuery
    }

    // Se la categoria "General Instructions" c'e' ancora esce dalla tendina; se era quella scelta si passa alla prossima.
    // Il pannello riempie le tendine dopo il caricamento: si riprova finche' le categorie ci sono (max ~4 s).

    function togliCategoriaIstruzioni(tentativo) {
        var categoria = document.getElementById('orderform-category');
        if (!categoria) return;
        tentativo = tentativo || 0;
        if (categoria.options.length < 2) {
            if (tentativo < 20) setTimeout(function () { togliCategoriaIstruzioni(tentativo + 1); }, 200);
            return;
        }
        var opzione = Array.prototype.find.call(categoria.options, function (o) {
            return /general instructions/i.test(o.textContent);
        });
        if (!opzione) return;
        var eraScelta = categoria.value === opzione.value;
        opzione.remove();
        var prossima = Array.prototype.find.call(categoria.options, function (o) { return o.value; });
        if (!eraScelta || !prossima) return;
        categoria.value = prossima.value;
        categoria.dispatchEvent(new Event('change', { bubbles: true }));
    }

    // Nuovo ordine: il numero del servizio in un riquadrino prima del nome (sul servizio scelto e nella lista),
    // cosi' il cliente lo ritrova nella pagina Services. Select2 ridisegna la tendina: si rimette a ogni cambio.
    function numeroServizio() {
        var servizio = document.getElementById('orderform-service');
        if (!servizio) return;
        var inCoda = false;
        // nella lista il testo sta in un blocco interno: il riquadro va li' dentro, sulla stessa riga del nome
        function metti(nodo, id, dentro) {
            if (!/^\d+$/.test(id || '')) return;
            var b = nodo.querySelector('.vg-sid');
            if (b && b.textContent === '#' + id) return;
            if (b) b.remove();
            var dove = (dentro && nodo.firstElementChild) || nodo;
            // molti nomi iniziano gia' con "11899 - ": col riquadro il numero non si ripete
            var testo = document.createTreeWalker(dove, NodeFilter.SHOW_TEXT).nextNode();
            var inizio = new RegExp('^\\s*' + id + '\\s*-\\s*');
            if (testo && inizio.test(testo.nodeValue)) testo.nodeValue = testo.nodeValue.replace(inizio, '');
            dove.insertBefore(el('span', 'vg-sid', '#' + id), dove.firstChild);
        }
        // il prezzo in fondo al nome (" - $4.455 per 1000") va su una riga sua, violetto, con 2 decimali (Mirko, 20 nov 2026 21:17)
        var PREZZO = /\s*-\s*([^\d\s]{0,4})\s?([\d.,]+)\s*(per\s+1000)\s*$/i;
        function prezzo(nodo) {
            if (!nodo || nodo.querySelector('.vg-price')) return;
            var giro = document.createTreeWalker(nodo, NodeFilter.SHOW_TEXT), t, ultimo = null;
            while ((t = giro.nextNode())) if (t.nodeValue.trim()) ultimo = t;
            var m = ultimo && ultimo.nodeValue.match(PREZZO);
            var cifra = m && parseFloat(m[2].replace(/,/g, ''));
            if (!m || isNaN(cifra)) return;
            ultimo.nodeValue = ultimo.nodeValue.replace(PREZZO, '');
            nodo.appendChild(el('span', 'vg-price', soldi(cifra, m[1]) + ' ' + m[3]));
        }
        function aggiorna() {
            inCoda = false;
            var scelto = document.getElementById('select2-orderform-service-container');
            if (scelto) { metti(scelto, servizio.value); prezzo(scelto); }
            document.querySelectorAll('[id^="select2-orderform-service-result-"]').forEach(function (li) {
                var m = li.id.match(/-(\d+)$/);
                if (m) { metti(li, m[1], true); prezzo(li.firstElementChild || li); }
            });
        }
        new MutationObserver(function () {
            if (!inCoda) { inCoda = true; requestAnimationFrame(aggiorna); }
        }).observe(document.body, { childList: true, subtree: true });
        aggiorna();
    }

    // Quadratini con il logo della piattaforma sulla riga del titolo (New order e Services): uno tocca Instagram e
    // restano solo le categorie Instagram. La piattaforma si legge dal nome della categoria; "All" sta in fondo.
    var PIATTAFORME = [
        { nome: 'Instagram', icona: 'fab fa-instagram', re: /insta|most ordered/i },  // "Most ordered" sono tutti Instagram (Mirko)
        { nome: 'TikTok', icona: 'fab fa-tiktok', re: /tik\s?tok/i },
        { nome: 'YouTube', icona: 'fab fa-youtube', re: /you\s?tube/i },
        { nome: 'Facebook', icona: 'fab fa-facebook', re: /facebook/i }
    ];
    var ALTRE = { nome: 'Other', icona: 'fas fa-ellipsis-h' }, TUTTE = { nome: 'All', icona: 'fas fa-th-large' };
    // "My favorites" in testa, lungo quanto All + Instagram (Mirko, 22 nov 2026)
    var PREFERITI = { nome: 'My favorites', icona: 'fas fa-star' };
    // "New services" subito sotto: i servizi entrati nel listino da meno di 30 giorni, che restano anche nella loro
    // categoria; l'elenco lo scrive ogni mattina il job (colori.json, campo nuovi) e dopo 30 giorni esce da solo (Mirko, 9 dic 2026)
    var NUOVI = { nome: 'New services', icona: 'fas fa-bolt' };
    function piattaformaDi(nomeCategoria) {
        return (PIATTAFORME.find(function (p) { return p.re.test(nomeCategoria); }) || ALTRE).nome;
    }

    // nomi = nomi delle categorie della pagina; scegli(nome) filtra la pagina ("All" = tutto);
    // sotto = quadratini su una riga loro sotto il titolo (Services), se no accanto al titolo (New order);
    // iniziale = piattaforma scelta all'apertura; conPreferiti = c'e' anche "My favorites" (solo da loggati)
    function barraPiattaforme(nomi, scegli, sotto, iniziale, conPreferiti) {
        if (document.querySelector('.vg-plat')) return;
        var presenti = {};
        nomi.forEach(function (n) { presenti[piattaformaDi(n)] = true; });
        var voci = PIATTAFORME.concat([ALTRE]).filter(function (p) { return presenti[p.nome]; });
        // "All" in testa, poi Instagram, TikTok, YouTube, Facebook, Other (Mirko, 20 nov 2026)
        voci = [TUTTE].concat(voci);
        if (voci.length < 3) return;  // una piattaforma sola: i quadratini non servono
        voci = [NUOVI].concat(voci);
        if (conPreferiti) voci = [PREFERITI].concat(voci);
        var riga = el('div', 'vg-plat');
        voci.forEach(function (p) {
            var b = el('button', 'vg-plat-btn' + (p === TUTTE ? ' active' : '') + (p === PREFERITI ? ' vg-fav-btn' : '') +
                (p === NUOVI ? ' vg-new-btn' : ''));
            b.type = 'button';
            b.appendChild(el('i', p.icona));
            b.appendChild(el('span', '', p.nome));
            b.addEventListener('click', function () {
                riga.querySelectorAll('.vg-plat-btn').forEach(function (x) { x.classList.toggle('active', x === b); });
                scegli(p.nome);
            });
            riga.appendChild(b);
        });
        var prima = voci.map(function (p) { return p.nome; }).indexOf(iniziale);
        if (prima >= 0) riga.children[prima].click();
        var titolo = document.querySelector('.innerMainPage .vg-page-title');
        var pagina = document.querySelector('.innerMainPage .container');
        if (sotto) {
            riga.classList.add('vg-plat-grid');
            if (titolo) titolo.parentNode.insertBefore(riga, titolo.nextSibling);
            else if (pagina) pagina.insertBefore(riga, pagina.firstChild);
            return;
        }
        var testa = el('div', 'vg-title-row');
        if (titolo) { titolo.parentNode.insertBefore(testa, titolo); testa.appendChild(titolo); }
        else if (pagina) pagina.insertBefore(testa, pagina.firstChild);
        else return;
        testa.appendChild(riga);
    }

    // New order: nella tendina Category restano solo le categorie della piattaforma scelta
    function piattaformeNuovoOrdine(tentativo) {
        var categoria = document.getElementById('orderform-category');
        if (!categoria) return;
        tentativo = tentativo || 0;
        if (categoria.options.length < 2) {
            if (tentativo < 20) setTimeout(function () { piattaformeNuovoOrdine(tentativo + 1); }, 200);
            return;
        }
        var tutte = Array.prototype.filter.call(categoria.options, function (o) {
            return o.value && !/general instructions/i.test(o.textContent);
        });
        // si apre su All, come Services (Mirko, 20 nov 2026 21:30): una categoria gia' scelta resta scelta
        var catalogo = servizi(), conPreferiti = !!catalogo;
        // si apre su My favorites se ci sono preferiti, o se la top 10 si sta caricando (Mirko, 22 nov 2026); se no su All
        var iniziale = conPreferiti && (preferiti(catalogo).length || serveTop10(catalogo)) ? PREFERITI.nome : TUTTE.nome;
        barraPiattaforme(tutte.map(function (o) { return o.textContent; }), function (nome) {
            var preferitiScelti = nome === PREFERITI.nome, nuoviScelti = nome === NUOVI.nome;
            // My favorites e New services: nella tendina tutte le categorie, cosi' ogni servizio dell'elenco si puo' scegliere
            var scelta = nome === TUTTE.nome || preferitiScelti || nuoviScelti ? tutte
                : tutte.filter(function (o) { return piattaformaDi(o.textContent) === nome; });
            var prima = categoria.value;
            categoria.textContent = '';
            scelta.forEach(function (o) { categoria.appendChild(o); });
            categoria.value = scelta.some(function (o) { return o.value === prima; }) ? prima : scelta[0].value;
            if (categoria.value !== prima) categoria.dispatchEvent(new Event('change', { bubbles: true }));
            mostraPreferiti(preferitiScelti || nuoviScelti, nuoviScelti);
        }, true, iniziale, conPreferiti);   // quadratini grandi sotto il titolo, come Services (Mirko, 22 nov 2026)
        if (conPreferiti && serveTop10(catalogo)) caricaTop10(catalogo);
    }

    // Category di New order e Method di Add funds: lo stesso menu della tendina Service (select2), non quello del sistema
    // (Mirko, 22 nov 2026). Il select2 del pannello sta su una sua copia di jQuery: qui se ne carica uno su window.jQuery.
    // La scelta passa come evento "change" vero, cosi' lo sentono gli script del pannello, qualunque jQuery usino.
    var SELECT2 = 'https://cdnjs.cloudflare.com/ajax/libs/select2/4.0.13/';
    function caricaSelect2(fatto) {
        var $ = window.jQuery;
        if ($.fn.select2) return fatto($);
        var css = el('link');
        css.rel = 'stylesheet';
        css.href = SELECT2 + 'css/select2.min.css';
        document.head.insertBefore(css, document.head.querySelector('link[rel="stylesheet"]'));   // prima dei nostri colori
        var js = document.createElement('script');
        js.src = SELECT2 + 'js/select2.min.js';
        js.onload = function () { if ($.fn.select2) fatto($); };
        document.head.appendChild(js);
    }
    function tendineUguali() {
        var campi = ['orderform-category', 'method'].map(function (id) { return document.getElementById(id); })
            .filter(function (s) { return s && s.tagName === 'SELECT'; });
        if (!campi.length || !window.jQuery) return;
        caricaSelect2(function ($) {
            campi.forEach(function (s) {
                var $s = $(s);
                if ($s.data('select2')) return;
                $s.select2({ width: '100%', minimumResultsForSearch: Infinity });
                $s.next('.select2-container').addClass('vg-s2').find('.select2-selection').addClass('form-control');
                $s.on('select2:selecting', function (e) {
                    e.preventDefault();
                    $s.select2('close');
                    if (s.value === e.params.args.data.id) return;
                    s.value = e.params.args.data.id;
                    s.dispatchEvent(new Event('change', { bubbles: true }));
                });
            });
        });
    }

    // Services: le righe (titolo della categoria e servizi) delle altre piattaforme si nascondono e nella tendina
    // "All Categories" restano solo le categorie della piattaforma scelta; la ricerca del tema resta com'e'
    function piattaformeServizi() {
        var righe = document.querySelectorAll('.services-page tr[data-index]');
        if (!righe.length) return;
        var nomi = [];
        righe.forEach(function (r) { var n = r.getAttribute('data-index'); if (nomi.indexOf(n) < 0) nomi.push(n); });
        var voci = document.querySelectorAll('#dropdown-selector .dropdown-item');
        var tutteLeCategorie = voci[0], tendina = document.getElementById('dropdown-categories');
        barraPiattaforme(nomi, function (nome) {
            schedaServizi = nome;
            var elenco = nome === PREFERITI.nome || nome === NUOVI.nome;
            var fuori = function (categoria) { return nome !== TUTTE.nome && !elenco && piattaformaDi(categoria) !== nome; };
            righe.forEach(function (r) { r.classList.toggle('vg-plat-off', fuori(r.getAttribute('data-index'))); });
            voci.forEach(function (a, i) { if (i) a.classList.toggle('vg-plat-off', fuori(a.getAttribute('data-target'))); });
            // categoria scelta di un'altra piattaforma: si torna a "All Categories"
            if (tendina && tutteLeCategorie && tendina.value !== tutteLeCategorie.getAttribute('data-target') &&
                (fuori(tendina.value) || elenco) && typeof window.dropdownChange === 'function') window.dropdownChange(tutteLeCategorie);
            filtraPreferitiServizi();
        }, true, TUTTE.nome, !!document.getElementById('sidenav-main'));
        stelleServizi();
    }

    // Numeri piu' umani in Services e New order (Mirko, 22 nov 2026): prezzi a 2 decimali; quantita' in K e M (il Max per
    // difetto e il Min per eccesso, cosi' non si promette mai piu' del vero; 2147483647 e' il "senza limite" del pannello);
    // tempi medi oltre le 24 ore in giorni. Cambia solo il testo: il pannello controlla l'ordine sui numeri veri.
    function soldi(cifra, simbolo) {
        // sempre 2 decimali, arrotondati a meta' (31.205 -> 31.21: toFixed da solo darebbe 31.20); sotto il mezzo
        // centesimo "< $0.01", perche' $0.00 sembrerebbe gratis (Mirko, 22 nov 2026: «solo due cifre decimali»)
        var due = (Math.round(cifra * 100 + 1e-7) / 100).toFixed(2);
        return (+due || !cifra ? '' : '< ') + simbolo + (+due || !cifra ? due : '0.01');
    }
    function quantita(testo, perDifetto) {
        var cifre = String(testo).replace(/\D/g, ''), n = +cifre;
        if (!cifre) return null;
        if (n >= 2147483647) return 'Unlimited';
        if (n < 1000) return String(n);
        var mille = n >= 1e6 ? 1e6 : 1e3, v = n / mille, passo = v >= 100 ? 1 : 10;
        v = Math.round(v * passo * 1e6) / 1e6;   // niente 12.000000001 dai decimali del computer
        v = (perDifetto ? Math.floor(v) : Math.ceil(v)) / passo;
        if (mille === 1e3 && v >= 1000) return '1M';
        return v + (mille === 1e6 ? 'M' : 'K');
    }
    function tempo(testo) {
        var ore = (/(\d+)\s*hour/i.exec(testo) || [0, 0])[1], minuti = (/(\d+)\s*minute/i.exec(testo) || [0, 0])[1];
        var totale = +ore + minuti / 60;
        if (totale <= 24) return null;
        var giorni = Math.round(totale / 24);
        return '~' + giorni + (giorni === 1 ? ' day' : ' days');
    }
    function cambiaTesto(nodo, nuovo) { if (nuovo !== null && nodo.textContent !== nuovo) nodo.textContent = nuovo; }
    function numeriUmani() {
        document.querySelectorAll('.services-page tr[data-index]').forEach(function (r) {
            var c = r.children;
            if (c.length < 6) return;   // titolo della categoria
            var p = /^(\D*)([\d][\d.,]*)(.*)$/.exec(c[2].textContent.trim());
            if (p) cambiaTesto(c[2], soldi(parseFloat(p[2].replace(/,/g, '')), p[1]) + p[3]);
            cambiaTesto(c[3], quantita(c[3].textContent, false));
            cambiaTesto(c[4], quantita(c[4].textContent, true));
            cambiaTesto(c[5], tempo(c[5].textContent));
        });
        var servizio = document.getElementById('orderform-service');
        if (!servizio) return;
        var MINMAX = /^\s*Min:\s*([\d\s  .,]+?)\s+-\s+Max:\s*([\d\s  .,]+?)\s*$/;
        function nuovoOrdine() {
            document.querySelectorAll('#order-form small.min-max').forEach(function (s) {
                var m = MINMAX.exec(s.textContent);
                if (m) cambiaTesto(s, 'Min: ' + quantita(m[1], false) + ' - Max: ' + quantita(m[2], true));
            });
            var t = document.getElementById('field-orderform-fields-average_time'), nuovo = t && tempo(t.value);
            if (nuovo) t.value = nuovo;
        }
        document.querySelectorAll('#order-form small.min-max').forEach(function (s) {
            new MutationObserver(nuovoOrdine).observe(s, { childList: true, characterData: true, subtree: true });
        });
        if (window.jQuery) window.jQuery(servizio).on('change', function () { setTimeout(nuovoOrdine, 0); setTimeout(nuovoOrdine, 400); });
        nuovoOrdine();
    }

    // Descrizione del servizio (Services e New order): in testa il numero e il nome, poi la descrizione, cosi' si sa
    // sempre di quale servizio si parla (Mirko, 22 nov 2026). Il riquadro #ID prende il colore dello stato (stato-servizi.js).
    function testaDescrizione(id, nome) {
        id = String(id).replace(/\D/g, '');
        var testa = el('div', 'vg-desc-head');
        testa.setAttribute('data-id', id);
        testa.appendChild(el('span', 'vg-sid', '#' + id));
        testa.appendChild(el('span', '', nome.replace(/\s+/g, ' ').replace(new RegExp('^\\s*' + id + '\\s*-\\s*'), '').trim()));
        return testa;
    }
    function testaNuovoOrdine() {
        var servizio = document.getElementById('orderform-service'), blocco = document.getElementById('service_description');
        if (!servizio || !blocco) return;
        function aggiorna() {
            var box = blocco.querySelector('.rounded-sm'), opzione = servizio.options[servizio.selectedIndex];
            if (!box) return;
            var vecchia = box.querySelector('.vg-desc-head');
            if (vecchia && vecchia.getAttribute('data-id') === servizio.value) return;
            if (vecchia) vecchia.remove();
            if (opzione && /^\d+$/.test(servizio.value))
                box.insertBefore(testaDescrizione(servizio.value, opzione.getAttribute('data-name') || opzione.text), box.firstChild);
        }
        new MutationObserver(aggiorna).observe(blocco, { childList: true, subtree: true });
        if (window.jQuery) window.jQuery(servizio).on('change', function () { setTimeout(aggiorna, 0); });   // select2 avvisa via jQuery
        aggiorna();
    }

    // Services: "View" apre una finestra con la descrizione e Order now, staccata dalla barra in alto, con la X sempre
    // visibile; si chiude con la X, toccando fuori o con Esc. Sostituisce la finestra del tema, che sul telefono finiva
    // sotto la barra e senza X raggiungibile.
    function finestraDescrizione() {
        if (!document.querySelector('.services-page td.service-description')) return;
        var velo = el('div', 'vg-pop'), scatola = el('div', 'vg-pop-box'), chiudi = el('button', 'vg-pop-x', '×');
        var testo = el('div', 'vg-pop-body');
        chiudi.type = 'button';
        chiudi.setAttribute('aria-label', 'Close');
        scatola.appendChild(chiudi);
        scatola.appendChild(testo);
        velo.appendChild(scatola);
        document.body.appendChild(velo);
        function chiudiFinestra() { velo.classList.remove('open'); document.body.classList.remove('vg-pop-open'); }
        chiudi.addEventListener('click', chiudiFinestra);
        velo.addEventListener('click', function (e) { if (e.target === velo) chiudiFinestra(); });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') chiudiFinestra(); });
        // in cattura: il clic non arriva al tema (modalShow) ne' a Bootstrap
        window.addEventListener('click', function (e) {
            var pulsante = e.target.closest && e.target.closest('.services-page td.service-description .btn');
            if (!pulsante || pulsante.closest('.vg-pop')) return;
            e.preventDefault();
            e.stopPropagation();
            var nascosto = pulsante.querySelector('.hidden');
            testo.innerHTML = nascosto ? nascosto.innerHTML : '';
            var ordina = testo.querySelector('.order-btn');
            if (ordina) ordina.remove();
            if (!testo.textContent.trim()) testo.textContent = 'At the moment details for this service is not available.';
            if (ordina) testo.appendChild(ordina);
            var riga = pulsante.closest('tr'), nome = riga && riga.querySelector('td.service-name');
            if (nome) testo.insertBefore(testaDescrizione(riga.firstElementChild.textContent, nome.textContent), testo.firstChild);
            testo.scrollTop = 0;
            velo.classList.add('open');
            document.body.classList.add('vg-pop-open');
        }, true);
    }

    // Ticket: oggetti rapidi sopra il campo Subject
    function oggettiTicket() {
        var oggetto = document.getElementById('subject');
        if (!oggetto || !document.getElementById('ticketsend')) return;
        var scelte = ['Order', 'Payment', 'Refill', 'Other'];
        var riga = el('div', 'vg-chips');
        scelte.forEach(function (s) {
            var b = el('button', 'vg-chip', s);
            b.type = 'button';
            b.addEventListener('click', function () {
                oggetto.value = s;
                riga.querySelectorAll('.vg-chip').forEach(function (c) { c.classList.toggle('active', c === b); });
                var messaggio = document.getElementById('message');
                if (messaggio) messaggio.focus();
            });
            riga.appendChild(b);
        });
        oggetto.parentNode.insertBefore(riga, oggetto);
    }

    // Aggiungi fondi: pulsante "Copy" accanto all'email di pagamento
    function pulsantiCopia() {
        document.querySelectorAll('.vg-copy').forEach(function (campo) {
            if (campo.querySelector('.vg-copy-btn')) return;
            var testo = campo.textContent.trim();
            var b = el('button', 'vg-copy-btn', 'Copy');
            b.type = 'button';
            b.addEventListener('click', function () {
                var fatto = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy'; }, 1500); };
                if (navigator.clipboard) navigator.clipboard.writeText(testo).then(fatto);
                else {
                    var r = document.createRange(); r.selectNodeContents(campo.firstChild);
                    var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
                    document.execCommand('copy'); fatto();
                }
            });
            campo.appendChild(b);
        });
        emailSuUnaRiga();
    }

    // Add funds: l'email di pagamento su una riga (Mirko, 10 dic 2026): parte da 18px e scende di mezzo pixel finche'
    // ci sta, minimo 13px; un indirizzo che non ci sta neanche cosi' (crypto) va a capo come prima
    function emailSuUnaRiga() {
        document.querySelectorAll('.vg-pay-steps li .vg-copy').forEach(function (c) {
            if (!c.clientWidth) return;   // metodo nascosto: si misura quando si vede
            c.classList.remove('vg-copy-wrap');
            var px = 18;
            c.style.fontSize = px + 'px';
            while (c.scrollWidth > c.clientWidth && px > 13) { px -= 0.5; c.style.fontSize = px + 'px'; }
            if (c.scrollWidth > c.clientWidth) { c.style.fontSize = ''; c.classList.add('vg-copy-wrap'); }
        });
    }

    // Barra in alto: "+ Add funds" prima del saldo; saldo giallo da $10 a $5, rosso scuro che pulsa sotto $5
    // (Mirko, 10 dic 2026). Il saldo e' gia' un link ad Add funds: il pulsante sta dentro lo stesso link.
    function saldoEAddFunds() {
        var badge = document.querySelector('.navbar-top a[href*="addfunds"] .badge');
        var link = badge && badge.closest('a');
        if (!link || link.classList.contains('vg-bal')) return;
        var bottone = el('span', 'vg-addfunds');
        bottone.appendChild(el('i', 'fas fa-plus'));
        bottone.appendChild(document.createTextNode('Add funds'));
        link.insertBefore(bottone, badge);
        link.classList.add('vg-bal');
        // "$1,234.56" o "1.234,56 €": l'ultima virgola o l'ultimo punto seguiti da 1-2 cifre sono i decimali
        var t = badge.textContent.replace(/[^0-9.,\-]/g, '').replace(/[.,](?=\d{3}(\D|$))/g, '').replace(',', '.');
        var n = parseFloat(t);
        if (n <= 5) link.classList.add('vg-bal-empty');
        else if (n <= 10) link.classList.add('vg-bal-low');
    }

    // ===== My favorites (Mirko, 22 nov 2026, regole riviste con Astra) =====
    // I preferiti sono quelli del pannello: salvati nell'account (seguono il cliente su ogni dispositivo), letti da
    // window.modules.siteOrder.services[id].favorite, cambiati con POST /services/switch-favorite-service.
    // Top 10: al primo accesso senza preferiti, i 10 servizi piu' ordinati negli ultimi 60 giorni (solo Completed e solo
    // servizi ancora attivi), aggiunti una volta sola; il pannello non ricorda le stelle tolte, quindi "fatto" lo
    // ricorda il browser (vg-fav-init). Ogni errore lascia la pagina com'era.
    var TOP = 10, GIORNI_TOP = 60, PAGINE_TOP = 10;
    var schedaServizi = TUTTE.nome;
    function servizi() { return window.modules && window.modules.siteOrder && window.modules.siteOrder.services; }
    function nomeServizio(s) { return String(s.origin_name || s.name || '').replace(/^\s*\d+\s*-\s*/, ''); }
    function preferiti(cat) {
        return Object.keys(cat).map(function (k) { return cat[k]; }).filter(function (s) { return s.favorite; })
            .sort(function (a, b) { return (a.added_to_favorite_at || 0) - (b.added_to_favorite_at || 0) || a.id - b.id; });
    }
    function cambiaPreferito(id, attivo) {
        var token = window.modules && window.modules.layouts && window.modules.layouts.csrftoken;
        return fetch('/services/switch-favorite-service?active=' + (attivo ? 1 : 0) + '&service_id=' + encodeURIComponent(id), {
            method: 'POST', credentials: 'same-origin',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'X-Requested-With': 'XMLHttpRequest' },
            body: '_csrf=' + encodeURIComponent(token || '')
        }).then(function (r) { return r.json(); }).then(function (j) {
            if (!j || j.status !== 'success') throw new Error('favorite');
            var cat = servizi();
            if (cat && cat[id]) { cat[id].favorite = !!attivo; cat[id].added_to_favorite_at = attivo ? Date.now() / 1000 : null; }
            memoria('vg-cat', null);   // il riassunto per le altre pagine si rilegge
            document.dispatchEvent(new CustomEvent('vg-preferiti'));
        });
    }
    // la stella: piena = nei preferiti. Un clic la cambia nell'account; se il pannello dice no, torna com'era
    function stella(id, attivo, conTesto) {
        var b = el('button', 'vg-star' + (attivo ? ' on' : ''));
        b.type = 'button';
        b.setAttribute('data-vg-fav', id);
        function disegna(on) {
            b.classList.toggle('on', on);
            b.innerHTML = '';
            b.appendChild(el('i', on ? 'fas fa-star' : 'far fa-star'));
            if (conTesto) b.appendChild(el('span', '', on ? 'Favorite' : 'Add to favorites'));
            b.title = on ? 'Remove from My favorites' : 'Add to My favorites';
        }
        disegna(attivo);
        b.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            if (b.disabled) return;
            var nuovo = !b.classList.contains('on');
            b.disabled = true;
            disegna(nuovo);
            cambiaPreferito(id, nuovo).catch(function () { disegna(!nuovo); }).then(function () { b.disabled = false; });
        });
        return b;
    }
    function scegliScheda(nome) {
        var b = [].find.call(document.querySelectorAll('.vg-plat-btn'), function (x) { return x.textContent.trim() === nome; });
        if (b && !b.classList.contains('active')) b.click();
    }

    // New order: l'elenco dei preferiti sotto i quadratini; un clic sceglie categoria e servizio come farebbe il cliente
    var elencoAperto = false, elencoNuovi = false, top10InCorso = false;
    // New services: gli ID da colori.json (campo nuovi), letti una volta per pagina; senza file l'elenco resta vuoto
    var nuoviIds = null, VUOTO_NUOVI = 'No new services right now. Check back soon.';
    function caricaNuovi() {
        if (nuoviIds) return Promise.resolve(nuoviIds);
        return leggiColori().then(function (d) { return ((d && d.nuovi) || []).map(String); })
            .catch(function () { return []; })
            .then(function (ids) { nuoviIds = ids; return ids; });
    }
    // i nuovi ancora in vendita, dal piu' recente
    function nuovi(cat) {
        return (nuoviIds || []).filter(function (id) { return cat[id]; }).map(function (id) { return cat[id]; })
            .sort(function (a, b) { return b.id - a.id; });
    }
    function scegliServizio(s) {
        var categoria = document.getElementById('orderform-category'), servizio = document.getElementById('orderform-service');
        if (!categoria || !servizio) return;
        if (categoria.value !== String(s.cid)) {
            categoria.value = String(s.cid);
            categoria.dispatchEvent(new Event('change', { bubbles: true }));
        }
        (function metti(volte) {
            if (![].some.call(servizio.options, function (o) { return o.value === String(s.id); })) {
                if (volte < 15) setTimeout(function () { metti(volte + 1); }, 100);
                return;
            }
            if (servizio.value !== String(s.id)) {
                servizio.value = String(s.id);
                servizio.dispatchEvent(new Event('change', { bubbles: true }));   // evento vero: lo sente ogni jQuery
            }
            disegnaPreferiti();
            // il modulo sotto l'elenco: se non si vede, ci si arriva da soli
            var campo = document.querySelector('label[for="orderform-service"]');
            if (campo && campo.getBoundingClientRect().top > window.innerHeight * 0.6) campo.scrollIntoView({ behavior: 'smooth', block: 'center' });
        })(0);
    }
    function disegnaPreferiti() {
        var cat = servizi(), barra = document.querySelector('.vg-plat');
        if (!cat || !barra) return;
        var box = document.querySelector('.vg-fav-list');
        if (!box) {
            box = el('div', 'vg-fav-list');
            barra.parentNode.insertBefore(box, barra.nextSibling);
        }
        box.hidden = !elencoAperto;
        if (!elencoAperto) return;
        box.textContent = '';
        if (elencoNuovi && !nuoviIds) {
            box.appendChild(el('p', 'vg-fav-empty', 'Loading new services…'));
            caricaNuovi().then(disegnaPreferiti);
            return;
        }
        var lista = elencoNuovi ? nuovi(cat) : preferiti(cat), scelto = (document.getElementById('orderform-service') || {}).value;
        if (!lista.length) {
            box.appendChild(el('p', 'vg-fav-empty', elencoNuovi ? VUOTO_NUOVI : top10InCorso ? 'Loading your most ordered services…'
                : 'No favorites yet. Tap ☆ next to a service to save it here.'));
            return;
        }
        lista.forEach(function (s) {
            var riga = el('div', 'vg-fav-item' + (String(s.id) === scelto ? ' active' : ''));
            riga.setAttribute('role', 'button');
            riga.tabIndex = 0;
            riga.appendChild(el('span', 'vg-sid', '#' + s.id));
            var testo = el('span', 'vg-fav-name', nomeServizio(s));
            riga.appendChild(testo);
            riga.appendChild(el('span', 'vg-fav-price', soldi(parseFloat(s.price) || 0, '$') + '/1K'));
            riga.appendChild(stella(s.id, !!s.favorite));
            riga.addEventListener('click', function () { scegliServizio(s); });
            riga.addEventListener('keydown', function (e) { if (e.key === 'Enter') scegliServizio(s); });
            box.appendChild(riga);
        });
    }
    function mostraPreferiti(aperto, soloNuovi) {
        elencoAperto = aperto;
        elencoNuovi = !!soloNuovi;
        setTimeout(disegnaPreferiti, 0);   // la barra entra nella pagina subito dopo il primo clic
    }
    // la stella accanto a "Service": segue il servizio scelto
    function stellaNuovoOrdine() {
        var servizio = document.getElementById('orderform-service'), etichetta = document.querySelector('label[for="orderform-service"]');
        if (!servizio || !etichetta || !servizi() || etichetta.querySelector('.vg-star')) return;
        etichetta.classList.add('vg-label-star');
        function aggiorna() {
            var vecchia = etichetta.querySelector('.vg-star'), s = servizi()[servizio.value];
            if (vecchia) vecchia.remove();
            if (s) etichetta.appendChild(stella(s.id, !!s.favorite, true));
        }
        aggiorna();
        var dopo = function () { setTimeout(function () { aggiorna(); disegnaPreferiti(); }, 0); };
        servizio.addEventListener('change', dopo);
        if (window.jQuery) window.jQuery(servizio).on('change', dopo);   // il pannello cambia il servizio anche dal suo jQuery
        document.addEventListener('vg-preferiti', function () { aggiorna(); disegnaPreferiti(); });
    }

    // Top 10 dagli ordini Completed degli ultimi 60 giorni (pagine /orders/completed/N, 100 righe, dal piu' recente)
    function serveTop10(cat) {
        if (preferiti(cat).length) return false;
        var fatto = memoria('vg-fav-init');
        return !fatto || (/^\d+$/.test(fatto) && Date.now() > +fatto);   // numero = riprova dopo quella data
    }
    function contaOrdini() {
        var limite = Date.now() - GIORNI_TOP * 86400000, conti = {};
        function pagina(n) {
            return fetch('/orders/completed/' + n, { credentials: 'same-origin' }).then(function (r) {
                if (!r.ok || /\/signin|\/auth/.test(r.url)) throw new Error('orders');
                return r.text();
            }).then(function (html) {
                var doc = new DOMParser().parseFromString(html, 'text/html'), tab = doc.querySelector('table');
                if (!tab) throw new Error('orders');
                var nomi = [].map.call(tab.querySelectorAll('thead th'), function (th) { return th.textContent.trim().toLowerCase(); });
                var cData = nomi.indexOf('date'), cServ = nomi.indexOf('service');
                if (cData < 0 || cServ < 0) throw new Error('orders');
                var righe = tab.querySelectorAll('tbody tr'), vecchio = false;
                [].forEach.call(righe, function (tr, i) {
                    var c = tr.children, quando = c[cData] && Date.parse(c[cData].textContent.trim().replace(' ', 'T'));
                    var m = c[cServ] && /^\s*#?(\d+)/.exec(c[cServ].textContent);
                    if (!m || !quando) return;
                    if (quando < limite) { vecchio = true; return; }
                    var v = conti[m[1]] || (conti[m[1]] = { n: 0, ultimo: 0 });
                    v.n++;
                    v.ultimo = Math.max(v.ultimo, quando);
                });
                var altra = doc.querySelector('.pagination a[href$="/orders/completed/' + (n + 1) + '"]');
                if (!vecchio && altra && righe.length && n < PAGINE_TOP) return pagina(n + 1);
                return conti;
            });
        }
        return pagina(1);
    }
    function caricaTop10(cat) {
        if (top10InCorso) return;
        top10InCorso = true;
        disegnaPreferiti();
        contaOrdini().then(function (conti) {
            var scelti = Object.keys(conti).filter(function (id) { return cat[id] && !cat[id].favorite; })
                .sort(function (a, b) { return conti[b].n - conti[a].n || conti[b].ultimo - conti[a].ultimo; }).slice(0, TOP);
            if (!scelti.length) { memoria('vg-fav-init', String(Date.now() + 7 * 86400000)); return; }   // niente ordini: si riprova fra 7 giorni
            // uno alla volta, dal piu' ordinato: un errore a meta' lascia quelli gia' salvati
            return scelti.reduce(function (p, id) { return p.then(function () { return cambiaPreferito(id, true); }); }, Promise.resolve())
                .then(function () { memoria('vg-fav-init', 'fatto'); });
        }).catch(function () {
            memoria('vg-fav-init', String(Date.now() + 86400000));   // pannello o rete in errore: si riprova domani
        }).then(function () {
            top10InCorso = false;
            if (!preferiti(cat).length && elencoAperto) scegliScheda(TUTTE.nome);   // nessun preferito: si apre All
            else disegnaPreferiti();
        });
    }

    // Services: la stella in ogni riga e il filtro My favorites. Qui il pannello non ha l'elenco dei servizi: lo legge
    // da New order (un riassunto resta nel browser 10 minuti, cosi' le altre pagine restano leggere)
    function riassunto(cat) {
        var r = { t: Date.now(), ids: Object.keys(cat), fav: {} };
        preferiti(cat).forEach(function (s) { r.fav[s.id] = nomeServizio(s); });
        return r;
    }
    function leggiCatalogo(fresco) {
        var cat = servizi();
        if (cat) return Promise.resolve(riassunto(cat));
        try {
            var c = JSON.parse(memoria('vg-cat') || 'null');
            if (!fresco && c && Date.now() - c.t < 600000) return Promise.resolve(c);
        } catch (e) { /* riassunto rovinato: si rilegge */ }
        return fetch('/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (html) {
            var inizio = html.indexOf('window.modules.siteOrder = ');
            if (inizio < 0) throw new Error('catalogo');
            inizio = html.indexOf('{', inizio);
            var prof = 0, stringa = false, fine = -1;
            for (var i = inizio; i < html.length; i++) {
                var ch = html[i];
                if (stringa) { if (ch === '\\') i++; else if (ch === '"') stringa = false; continue; }
                if (ch === '"') stringa = true;
                else if (ch === '{') prof++;
                else if (ch === '}' && !--prof) { fine = i; break; }
            }
            var dati = JSON.parse(html.slice(inizio, fine + 1));
            if (!dati.services || Object.keys(dati.services).length < 10) throw new Error('catalogo');
            var r = riassunto(dati.services);
            memoria('vg-cat', JSON.stringify(r));
            return r;
        });
    }
    // Services, My favorites (servizi con la stella) e New services (servizi di colori.json -> nuovi)
    function filtraPreferitiServizi() {
        var soloPreferiti = schedaServizi === PREFERITI.nome, soloNuovi = schedaServizi === NUOVI.nome, filtro = soloPreferiti || soloNuovi;
        if (soloNuovi && !nuoviIds) { caricaNuovi().then(filtraPreferitiServizi); return; }
        var conServizi = {}, righe = document.querySelectorAll('.services-page tr[data-index]');
        function servizio(r) { return r.querySelector('td.service-name'); }
        righe.forEach(function (r) {
            if (!servizio(r)) return;
            var s = r.querySelector('.vg-star'), id = r.firstElementChild.textContent.replace(/\D/g, '');
            var dentro = soloNuovi ? nuoviIds.indexOf(id) >= 0 : !soloPreferiti || !!(s && s.classList.contains('on'));
            r.classList.toggle('vg-fav-off', !dentro);
            if (dentro) conServizi[r.getAttribute('data-index')] = true;
        });
        righe.forEach(function (r) {   // i titoli delle categorie restano solo sopra i loro servizi dell'elenco
            if (!servizio(r)) r.classList.toggle('vg-fav-off', filtro && !conServizi[r.getAttribute('data-index')]);
        });
        var vuoto = document.querySelector('.vg-fav-none');
        if (vuoto) vuoto.remove();
        if (filtro && !Object.keys(conServizi).length) {
            vuoto = el('p', 'vg-fav-none', soloNuovi ? VUOTO_NUOVI : 'No favorites yet. Tap ☆ next to a service to save it here.');
            var tab = document.querySelector('.services-page table');
            if (tab) tab.parentNode.insertBefore(vuoto, tab);
        }
    }
    // Orders e Refill: stellina gialla prima del #ID se il servizio e' nei preferiti (come in Services), niente se non
    // lo e' (Mirko, 23 nov 2026). Solo da vedere: i preferiti si cambiano in Services e New order
    function stelleOrdini() {
        if (!document.querySelector('table.vg-orders .vg-sid, table.vg-refill .vg-sid')) return;
        leggiCatalogo(false).then(function (c) {
            document.querySelectorAll('table.vg-orders .vg-svc > .vg-sid, table.vg-refill .vg-svc > .vg-sid').forEach(function (b) {
                var id = b.textContent.replace(/\D/g, '');
                if (c.fav[id] && !b.parentNode.querySelector('.vg-fav-mark')) {
                    var s = el('i', 'fas fa-star vg-fav-mark');
                    s.title = 'In My favorites';
                    b.parentNode.insertBefore(s, b);
                }
            });
        }).catch(function () { /* senza elenco niente stelline */ });
    }
    function stelleServizi() {
        if (!document.getElementById('sidenav-main') || !document.querySelector('.services-page tr[data-index]')) return;
        leggiCatalogo(true).then(function (c) {
            document.querySelectorAll('.services-page tr[data-index]').forEach(function (r) {
                var nome = r.querySelector('td.service-name'), id = r.firstElementChild && r.firstElementChild.textContent.replace(/\D/g, '');
                if (!nome || !id || nome.querySelector('.vg-star')) return;
                nome.insertBefore(stella(id, !!c.fav[id]), nome.firstChild);
            });
            filtraPreferitiServizi();
        }).catch(function () { /* senza elenco niente stelle: la pagina resta com'era */ });
        // la stessa stella in piu' categorie: si allineano tutte; il filtro si aggiorna
        document.addEventListener('vg-preferiti', function () { setTimeout(filtraPreferitiServizi, 0); });
        document.addEventListener('click', function (e) {
            var b = e.target.closest && e.target.closest('.services-page .vg-star');
            if (!b) return;
            setTimeout(function () {
                document.querySelectorAll('.services-page .vg-star[data-vg-fav="' + b.getAttribute('data-vg-fav') + '"]').forEach(function (x) {
                    if (x !== b) { x.classList.toggle('on', b.classList.contains('on')); x.firstChild.className = b.firstChild.className; }
                });
            }, 0);
        }, true);
    }

    // Campanella: lo stato dei preferiti adesso, uguale su ogni dispositivo (Mirko, 22 nov 2026). Rosso = avviso finche'
    // dura; tornato verde = "Service restored" per 24 ore; sparito dall'elenco = "currently unavailable" dopo due letture a
    // 10 minuti l'una dall'altra, finche' il cliente non toglie la stella. Dati incerti (rete, file vecchio) = niente avviso.
    var COLORI = 'https://raw.githubusercontent.com/amazingworldceo/viralgrow-assets/stato/colori.json';
    // colori.json una volta sola per pagina (campanella e New services)
    var colori = null;
    function leggiColori() {
        return colori || (colori = fetch(COLORI + '?v=' + new Date().toISOString().slice(0, 13)).then(function (r) { return r.json(); }));
    }
    function leggiJSON(chiave) { try { return JSON.parse(memoria(chiave) || '{}') || {}; } catch (e) { return {}; } }
    function avvisiPreferiti() {
        var lista = document.getElementById('spam_messages'), bottone = document.getElementById('notification-button');
        if (!lista || !bottone || !document.getElementById('sidenav-main')) return;
        Promise.all([leggiCatalogo(false), leggiColori()])
            .then(function (v) {
                var c = v[0], stati = v[1], ora = Date.now();
                var vecchi = !stati.aggiornato || ora - Date.parse(stati.aggiornato) > 3 * 86400000;
                var colori = stati.colori || {}, attivi = {}, voci = [];
                c.ids.forEach(function (id) { attivi[id] = true; });
                var visti = leggiJSON('vg-fav-visti'), mancano = leggiJSON('vg-fav-mancano');
                var rossi = leggiJSON('vg-fav-rossi'), tornati = leggiJSON('vg-fav-tornati');
                Object.keys(c.fav).forEach(function (id) { visti[id] = c.fav[id]; delete mancano[id]; });
                Object.keys(visti).forEach(function (id) {
                    if (c.fav[id]) return;
                    if (attivi[id]) { delete visti[id]; return; }    // c'e' ancora ma senza stella: tolta dal cliente
                    mancano[id] = mancano[id] || ora;                  // sparito: avviso alla seconda lettura, 10 minuti dopo
                    if (ora - mancano[id] > 600000) voci.push({ id: id, nome: visti[id], tipo: 'off' });
                });
                Object.keys(c.fav).forEach(function (id) {
                    if (vecchi) return;
                    if (colori[id] === 'r') { rossi[id] = ora; delete tornati[id]; voci.push({ id: id, nome: c.fav[id], tipo: 'r' }); }
                    else if (rossi[id]) { tornati[id] = tornati[id] || ora; delete rossi[id]; }
                    if (tornati[id] && ora - tornati[id] < 86400000) voci.push({ id: id, nome: c.fav[id], tipo: 'ok' });
                });
                Object.keys(tornati).forEach(function (id) { if (ora - tornati[id] >= 86400000 || !c.fav[id]) delete tornati[id]; });
                memoria('vg-fav-visti', JSON.stringify(visti));
                memoria('vg-fav-mancano', JSON.stringify(mancano));
                memoria('vg-fav-rossi', JSON.stringify(rossi));
                memoria('vg-fav-tornati', JSON.stringify(tornati));
                disegnaAvvisi(lista, bottone, voci);
            }).catch(function () { /* rete o dati incerti: la campanella resta com'e' */ });
    }
    var TESTI = { r: ['Having issues now', 'New orders may be slower than usual. We are on it.'],
                  ok: ['Service restored', 'It is working well again.'],
                  off: ['Currently unavailable', 'This service can’t be ordered right now.'] };
    function disegnaAvvisi(lista, bottone, voci) {
        lista.querySelectorAll('.vg-bell-alert').forEach(function (x) { x.remove(); });
        var primo = lista.firstChild;
        voci.forEach(function (v) {
            var voce = el('div', 'list-group-item vg-bell-alert vg-bell-' + v.tipo);
            var testa = el('p', 'vg-bell-alert-title');
            testa.appendChild(el('span', 'vg-sid', '#' + v.id));
            testa.appendChild(el('b', '', TESTI[v.tipo][0]));
            voce.appendChild(testa);
            voce.appendChild(el('p', 'vg-bell-alert-name', v.nome));
            voce.appendChild(el('p', 'vg-bell-alert-text', TESTI[v.tipo][1]));
            if (v.tipo === 'off') {
                var togli = el('button', 'vg-bell-remove', 'Remove from favorites');
                togli.type = 'button';
                togli.addEventListener('click', function (e) {
                    e.stopPropagation();
                    togli.disabled = true;
                    var fine = function () {
                        var visti = leggiJSON('vg-fav-visti'), mancano = leggiJSON('vg-fav-mancano');
                        delete visti[v.id]; delete mancano[v.id];
                        memoria('vg-fav-visti', JSON.stringify(visti));
                        memoria('vg-fav-mancano', JSON.stringify(mancano));
                        voce.remove();
                        contaAvvisi(bottone, lista);
                    };
                    cambiaPreferito(v.id, false).then(fine, fine);   // un servizio spento puo' non rispondere: si toglie lo stesso
                });
                voce.appendChild(togli);
            }
            lista.insertBefore(voce, primo);
        });
        contaAvvisi(bottone, lista);
    }
    function contaAvvisi(bottone, lista) {
        var n = lista.querySelectorAll('.vg-bell-alert').length, link = bottone.querySelector('a') || bottone;
        var pallino = link.querySelector('.vg-bell-dot');
        if (!n) { if (pallino && pallino.classList.contains('vg-bell-n')) pallino.remove(); return; }
        if (!pallino) { pallino = el('span', 'vg-bell-dot'); link.appendChild(pallino); }
        pallino.classList.add('vg-bell-n');
        pallino.textContent = String(n);
    }

    ready(function () {
        if (!document.getElementById('sidenav-main')) {   // il menu c'e' solo da loggati: qui si e' usciti
            memoria('vg-avviso-visto', null);   // quadro dei servizi in New order (stato-servizi.js): di nuovo al login
            memoria('vg-bell-sess', null);
        }
        // New order compatto (il CSS stringe gli spazi solo su questa pagina)
        if (document.getElementById('order-form')) document.body.classList.add('vg-neworder');
        [saldoEAddFunds, titoloPagina, videoInCima, caricaCopertina, dal2020, secondoTitolo, pulsanteSignIn, animazioniPrima, faqCompatte, ordiniASchede, stelleOrdini, numeriOrdini, affiliatiASchede, oggettiTicket, pagineMinori, pulsantiCopia].forEach(function (f) {
            try { f(); } catch (e) { /* un ritocco che non riesce non deve fermare gli altri */ }
        });
        // Dopo gli script del pannello (i loro "ready" di jQuery, registrati prima di questo): New order e Services si
        // sistemano appena la pagina c'e', senza aspettare immagini e iframe (Mirko, 20 nov 2026 21:09: «lento a
        // caricare»). La campanella resta dopo il load: il tema riempie la sua lista dopo.
        function dopoIlPannello(fn) { if (window.jQuery) window.jQuery(function () { setTimeout(fn, 0); }); else setTimeout(fn, 0); }
        function lancia(lista) {
            lista.forEach(function (f) {
                try { f(0); } catch (e) { /* pagina lasciata com'era */ }
            });
        }
        dopoIlPannello(function () {
            lancia([descrizioneSottoIlTasto, testaNuovoOrdine, numeriUmani, campoLink, togliCategoriaIstruzioni, piattaformeNuovoOrdine, tendineUguali, stellaNuovoOrdine, piattaformeServizi, finestraDescrizione, numeroServizio, pulsantiCopia, bottoneTicket]);
        });
        // le istruzioni di Add funds le scrive il tema dopo: Copy e "Open a ticket" si riprovano al load
        window.addEventListener('load', function () { setTimeout(function () { lancia([campanella, avvisiPreferiti, pulsantiCopia, bottoneTicket]); }, 300); });
        // Le istruzioni dei metodi di pagamento cambiano quando si sceglie un metodo diverso
        var metodo = document.getElementById('method');
        if (metodo) metodo.addEventListener('change', function () { setTimeout(function () { pulsantiCopia(); bottoneTicket(); }, 300); });
        // telefono girato o finestra allargata: l'email si rimisura
        window.addEventListener('resize', emailSuUnaRiga);
        // il font del sito puo' arrivare dopo: misura di nuovo quando c'e'
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(emailSuUnaRiga);
    });
})();

/* 18 dic 2026: email di contatto e link del fondo pagina. Il tema e' bloccato da Perfect Panel
   («Theme editing is temporarily disabled»), quindi la correzione passa da qui. Quando il tema si
   riapre va fatta in layout.twig (copia pronta) e questo pezzo si toglie. */
(function () {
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
