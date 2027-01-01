/**
 * Jewish Antwerp Historical Archive
 * Standalone Controller for "The Students of Yeshivat Eitz Chaim – Heide" Database
 * Supports EN, NL, HE (RTL), FR and dynamically loads data/heide-students.json.
 */

document.addEventListener('DOMContentLoaded', () => {
    const root = document.getElementById('heide-students-app');
    if (!root) return;

    const lang = document.documentElement.lang || 'en';
    const isSubLang = window.location.pathname.includes('/nl/') ||
                      window.location.pathname.includes('/fr/') ||
                      window.location.pathname.includes('/he/') ||
                      ['nl', 'fr', 'he'].includes(lang);

    const dataPath = isSubLang ? '../../data/heide-students.json' : '../data/heide-students.json';
    const imgPrefix = isSubLang ? '../' : '';

    const i18n = {
        en: {
            searchPlaceholder: 'Search by name, Hebrew name, family name, birthplace, country, or wartime fate…',
            countryAll: 'All origins / countries',
            sortNameAsc: 'Sort: Surname (A–Z)',
            sortNameDesc: 'Sort: Surname (Z–A)',
            sortStatus: 'Sort: Status',
            statusAll: 'All documented students',
            statuses: {
                survived: 'Survived',
                murdered: 'Murdered during the Holocaust',
                escaped: 'Escaped persecution',
                deported_unknown: 'Deportation documented; fate unknown',
                fate_unknown: 'Fate not yet established'
            },
            showing: 'Showing',
            of: 'of',
            documented: 'documented students',
            resetFilters: 'Reset filters',
            viewProfile: 'View Student Profile',
            noResultsTitle: 'No matching student records found',
            noResultsBody: 'Try broadening your search or clearing filters. Because this register is an ongoing historical research project, many former students are not yet documented.',
            emptyDbTitle: 'No documented records currently loaded',
            emptyDbBody: 'Archival research is ongoing to verify student records for Yeshivat Eitz Chaim in Heide.',
            loadError: 'Unable to load the student register data file. Please ensure the archive is accessed over HTTP/HTTPS.',
            notRecorded: 'Not yet documented',
            fields: {
                altSpellings: 'Alternative Spellings',
                hebrewName: 'Hebrew Name',
                dob: 'Date of Birth',
                pob: 'Place of Birth',
                origin: 'Country of Origin',
                parents: 'Parents',
                familyBg: 'Family Background',
                yearsHeide: 'Years in Heide',
                teachers: 'Known Teachers / Rabbis',
                peers: 'Documented Fellow Students',
                status: 'Documented Status',
                wartime: 'Wartime Experiences',
                deportation: 'Deportation Information',
                postwar: 'Postwar Life',
                postwarRes: 'Postwar Residence',
                death: 'Date & Place of Death',
                photos: 'Associated Photographs',
                testimonies: 'Testimonies & Related Pages',
                external: 'External Archival Records',
                sources: 'Sources & References'
            },
            secIdentity: 'Biographical & Family Details',
            secYeshiva: 'Yeshivat Eitz Chaim (Heide)',
            secWar: 'Holocaust & Wartime Record',
            secPostwar: 'Postwar Life & Legacy',
            secEvidence: 'Photographs, Links & Sources',
            close: 'Close',
            statTotal: 'Documented Students',
            statKnownOutcome: 'Verified Survival / Escape',
            statResearch: 'Fate Under Research'
        },
        nl: {
            searchPlaceholder: 'Zoek op naam, Hebreeuwse naam, familienaam, geboorteplaats, land of lot…',
            countryAll: 'Alle landen / herkomsten',
            sortNameAsc: 'Sorteren: Achternaam (A–Z)',
            sortNameDesc: 'Sorteren: Achternaam (Z–A)',
            sortStatus: 'Sorteren: Status',
            statusAll: 'Alle gedocumenteerde studenten',
            statuses: {
                survived: 'Overleefd',
                murdered: 'Vermoord tijdens de Holocaust',
                escaped: 'Ontsnapt aan vervolging',
                deported_unknown: 'Deportatie gedocumenteerd; lot onbekend',
                fate_unknown: 'Lot nog niet vastgesteld'
            },
            showing: 'Toont',
            of: 'van',
            documented: 'gedocumenteerde studenten',
            resetFilters: 'Filters wissen',
            viewProfile: 'Bekijk studentenprofiel',
            noResultsTitle: 'Geen overeenkomende studenten gevonden',
            noResultsBody: 'Probeer een bredere zoekterm of wis de filters. Dit register is een lopend historisch onderzoeksproject; veel voormalige studenten zijn nog niet gedocumenteerd.',
            emptyDbTitle: 'Momenteel geen gedocumenteerde records geladen',
            emptyDbBody: 'Archiefonderzoek is gaande om studentengegevens van Jesjiva Ets Chajiem in Heide te verifiëren.',
            loadError: 'Kan het gegevensbestand van het studentenregister niet laden.',
            notRecorded: 'Nog niet gedocumenteerd',
            fields: {
                altSpellings: 'Alternatieve spellingen',
                hebrewName: 'Hebreeuwse naam',
                dob: 'Geboortedatum',
                pob: 'Geboorteplaats',
                origin: 'Land van herkomst',
                parents: 'Ouders',
                familyBg: 'Familieachtergrond',
                yearsHeide: 'Jaren in Heide',
                teachers: 'Bekende leraren / rabbijnen',
                peers: 'Gedocumenteerde medestudenten',
                status: 'Gedocumenteerde status',
                wartime: 'Oorlogservaringen',
                deportation: 'Deportatiegegevens',
                postwar: 'Naoorlogs leven',
                postwarRes: 'Naoorlogse woonplaats',
                death: 'Datum & plaats van overlijden',
                photos: 'Gekoppelde foto’s',
                testimonies: 'Getuigenissen & verwante pagina’s',
                external: 'Externe archiefbronnen',
                sources: 'Bronnen & referenties'
            },
            secIdentity: 'Biografische & familiegegevens',
            secYeshiva: 'Jesjiva Ets Chajiem (Heide)',
            secWar: 'Holocaust & oorlogsperiode',
            secPostwar: 'Naoorlogs leven & nalatenschap',
            secEvidence: 'Foto’s, links & bronnen',
            close: 'Sluiten',
            statTotal: 'Gedocumenteerde studenten',
            statKnownOutcome: 'Overleving / vlucht bevestigd',
            statResearch: 'Lot nog in onderzoek'
        },
        he: {
            searchPlaceholder: 'חיפוש לפי שם, שם עברי, שם משפחה, מקום לידה, ארץ מוצא או גורל במלחמה…',
            countryAll: 'כל ארצות המוצא',
            sortNameAsc: 'מיון: שם משפחה (א–ת / A–Z)',
            sortNameDesc: 'מיון: שם משפחה (ת–א / Z–A)',
            sortStatus: 'מיון: סטטוס',
            statusAll: 'כל התלמידים המתועדים',
            statuses: {
                survived: 'שרד',
                murdered: 'נרצח בשואה',
                escaped: 'נמלט מהרדיפות',
                deported_unknown: 'גירוש מתועד; הגורל אינו ידוע',
                fate_unknown: 'הגורל טרם הוברר'
            },
            showing: 'מציג',
            of: 'מתוך',
            documented: 'תלמידים מתועדים',
            resetFilters: 'איפוס מסננים',
            viewProfile: 'הצג פרופיל תלמיד',
            noResultsTitle: 'לא נמצאו תלמידים תואמים',
            noResultsBody: 'נסו להרחיב את החיפוש או לנקות את המסננים. מאגר זה הוא פרויקט מחקר היסטורי מתמשך, ותלמידים רבים נוספים טרם תועדו.',
            emptyDbTitle: 'לא נטענו רשומות מתועדות כעת',
            emptyDbBody: 'המחקר הארכיוני נמשך לאימות שמות ותולדות תלמידי ישיבת עץ חיים בהיידה.',
            loadError: 'לא ניתן לטעון את קובץ נתוני התלמידים.',
            notRecorded: 'טרם תועד',
            fields: {
                altSpellings: 'איותים חלופיים',
                hebrewName: 'שם עברי',
                dob: 'תאריך לידה',
                pob: 'מקום לידה',
                origin: 'ארץ מוצא',
                parents: 'הורים',
                familyBg: 'רקע משפחתי',
                yearsHeide: 'שנות לימוד בהיידה',
                teachers: 'רבנים ומורים מוכרים',
                peers: 'חברים ללימודים מתועדים',
                status: 'סטטוס מתועד',
                wartime: 'קורות בתקופת המלחמה',
                deportation: 'נתוני גירוש',
                postwar: 'חיים לאחר המלחמה',
                postwarRes: 'מקום מגורים לאחר המלחמה',
                death: 'תאריך ומקום פטירה',
                photos: 'תצלומים מקושרים',
                testimonies: 'עדויות ודפים קשורים',
                external: 'רשומות ארכיון חיצוניות',
                sources: 'מקורות וסימוכין'
            },
            secIdentity: 'פרטים ביוגרפיים ומשפחתיים',
            secYeshiva: 'ישיבת עץ חיים (היידה)',
            secWar: 'תיעוד מתקופת השואה',
            secPostwar: 'חיים ומורשת לאחר המלחמה',
            secEvidence: 'תצלומים, קישורים ומקורות',
            close: 'סגור',
            statTotal: 'תלמידים מתועדים',
            statKnownOutcome: 'הישרדות / הימלטות מאומתת',
            statResearch: 'גורל בבדיקה מחקרית'
        },
        fr: {
            searchPlaceholder: 'Rechercher par nom, nom hébreu, famille, lieu de naissance, pays ou sort…',
            countryAll: 'Toutes origines / pays',
            sortNameAsc: 'Tri : Nom (A–Z)',
            sortNameDesc: 'Tri : Nom (Z–A)',
            sortStatus: 'Tri : Statut',
            statusAll: 'Tous les élèves documentés',
            statuses: {
                survived: 'A survécu',
                murdered: 'Assassiné durant la Shoah',
                escaped: 'Échappé aux persécutions',
                deported_unknown: 'Déportation documentée ; sort inconnu',
                fate_unknown: 'Sort non encore établi'
            },
            showing: 'Affichage de',
            of: 'sur',
            documented: 'élèves documentés',
            resetFilters: 'Réinitialiser les filtres',
            viewProfile: 'Voir le profil complet',
            noResultsTitle: 'Aucun dossier correspondant trouvé',
            noResultsBody: 'Essayez d’élargir la recherche ou de réinitialiser les filtres. Ce registre est un projet de recherche historique en cours.',
            emptyDbTitle: 'Aucun dossier chargé actuellement',
            emptyDbBody: 'Les recherches d’archives se poursuivent pour documenter les élèves de la yeshiva Ets Chaim à Heide.',
            loadError: 'Impossible de charger les données du registre des élèves.',
            notRecorded: 'Non encore documenté',
            fields: {
                altSpellings: 'Orthographes alternatives',
                hebrewName: 'Nom hébreu',
                dob: 'Date de naissance',
                pob: 'Lieu de naissance',
                origin: 'Pays d’origine',
                parents: 'Parents',
                familyBg: 'Contexte familial',
                yearsHeide: 'Années à Heide',
                teachers: 'Maîtres / Rabbins connus',
                peers: 'Camarades documentés',
                status: 'Statut documenté',
                wartime: 'Parcours pendant la guerre',
                deportation: 'Informations de déportation',
                postwar: 'Vie d’après-guerre',
                postwarRes: 'Résidence après-guerre',
                death: 'Date et lieu de décès',
                photos: 'Photographies associées',
                testimonies: 'Témoignages et pages liées',
                external: 'Archives externes',
                sources: 'Sources et références'
            },
            secIdentity: 'Données biographiques et familiales',
            secYeshiva: 'Yeshiva Ets Chaim (Heide)',
            secWar: 'Shoah et période de guerre',
            secPostwar: 'Vie d’après-guerre et héritage',
            secEvidence: 'Photographies, liens et sources',
            close: 'Fermer',
            statTotal: 'Élèves documentés',
            statKnownOutcome: 'Survie / évasion vérifiée',
            statResearch: 'Sort en cours de recherche'
        }
    };

    const t = i18n[lang] || i18n.en;

    let students = [];
    let state = {
        query: '',
        status: 'all',
        country: 'all',
        sort: 'name_asc'
    };

    const pickLocalized = (val) => {
        if (!val) return '';
        if (typeof val === 'string') return val;
        return val[lang] || val.en || '';
    };

    const escapeHtml = (str) => String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    const resolveAsset = (relPath) => {
        if (!relPath) return '';
        if (relPath.startsWith('http://') || relPath.startsWith('https://')) return relPath;
        if (isSubLang && relPath.startsWith('../images/')) {
            return '../' + relPath;
        }
        return relPath;
    };

    async function init() {
        try {
            const resp = await fetch(dataPath);
            if (!resp.ok) throw new Error('HTTP ' + resp.status);
            const payload = await resp.json();
            students = Array.isArray(payload.students) ? payload.students : [];
            renderShell();
            renderList();
            checkUrlProfileHash();
        } catch (err) {
            console.error('Failed to load Heide student register:', err);
            root.innerHTML = `<div class="archival-note note-caution"><p>${escapeHtml(t.loadError)}</p></div>`;
        }
    }

    function renderShell() {
        const countries = Array.from(new Set(students.map(s => s.countryOfOrigin).filter(Boolean))).sort();
        const verifiedSafeCount = students.filter(s => s.status === 'survived' || s.status === 'escaped').length;
        const unknownCount = students.filter(s => s.status === 'fate_unknown' || s.status === 'deported_unknown').length;

        root.innerHTML = `
            <div class="archive-ledger-strip" style="grid-template-columns: repeat(3, 1fr);" aria-label="Database summary statistics">
                <div class="archive-ledger-item">
                    <div class="archive-ledger-value">${students.length}</div>
                    <div class="archive-ledger-label">${escapeHtml(t.statTotal)}</div>
                </div>
                <div class="archive-ledger-item">
                    <div class="archive-ledger-value">${verifiedSafeCount}</div>
                    <div class="archive-ledger-label">${escapeHtml(t.statKnownOutcome)}</div>
                </div>
                <div class="archive-ledger-item">
                    <div class="archive-ledger-value">${unknownCount}</div>
                    <div class="archive-ledger-label">${escapeHtml(t.statResearch)}</div>
                </div>
            </div>

            <div class="students-db-controls">
                <div class="students-search-row">
                    <input type="search" id="student-search-input" class="students-input"
                           placeholder="${escapeHtml(t.searchPlaceholder)}" aria-label="${escapeHtml(t.searchPlaceholder)}">
                    <select id="student-country-select" class="students-select" aria-label="${escapeHtml(t.countryAll)}">
                        <option value="all">${escapeHtml(t.countryAll)}</option>
                        ${countries.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('')}
                    </select>
                    <select id="student-sort-select" class="students-select" aria-label="Sort students">
                        <option value="name_asc">${escapeHtml(t.sortNameAsc)}</option>
                        <option value="name_desc">${escapeHtml(t.sortNameDesc)}</option>
                        <option value="status">${escapeHtml(t.sortStatus)}</option>
                    </select>
                </div>

                <div class="students-status-pills" role="group" aria-label="Filter by documented status">
                    <button type="button" class="status-pill-btn active" data-status="all">${escapeHtml(t.statusAll)}</button>
                    ${Object.entries(t.statuses).map(([key, label]) => `
                        <button type="button" class="status-pill-btn" data-status="${key}">${escapeHtml(label)}</button>
                    `).join('')}
                </div>
            </div>

            <div class="students-stats-bar">
                <span id="students-result-count"></span>
                <button type="button" id="students-reset-btn" class="student-dossier-link">
                    ${escapeHtml(t.resetFilters)}
                </button>
            </div>

            <div id="students-cards-container" class="students-ledger-wrap"></div>

            <div id="student-modal-overlay" class="student-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="student-modal-title">
                <div class="student-modal-dialog">
                    <div class="student-modal-header">
                        <div>
                            <h2 id="student-modal-title" style="margin:0; font-size:1.45rem; color:var(--color-gold);"></h2>
                            <div id="student-modal-hebrew" class="student-ledger-hebrew"></div>
                        </div>
                        <button type="button" class="student-modal-close" id="student-modal-close" aria-label="${escapeHtml(t.close)}">&times;</button>
                    </div>
                    <div id="student-modal-body" class="student-modal-body"></div>
                </div>
            </div>
        `;

        document.getElementById('student-search-input').addEventListener('input', (e) => {
            state.query = e.target.value.trim().toLowerCase();
            renderList();
        });

        document.getElementById('student-country-select').addEventListener('change', (e) => {
            state.country = e.target.value;
            renderList();
        });

        document.getElementById('student-sort-select').addEventListener('change', (e) => {
            state.sort = e.target.value;
            renderList();
        });

        root.querySelectorAll('.status-pill-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                root.querySelectorAll('.status-pill-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                state.status = btn.getAttribute('data-status');
                renderList();
            });
        });

        document.getElementById('students-reset-btn').addEventListener('click', () => {
            state = { query: '', status: 'all', country: 'all', sort: 'name_asc' };
            document.getElementById('student-search-input').value = '';
            document.getElementById('student-country-select').value = 'all';
            document.getElementById('student-sort-select').value = 'name_asc';
            root.querySelectorAll('.status-pill-btn').forEach(b => {
                b.classList.toggle('active', b.getAttribute('data-status') === 'all');
            });
            renderList();
        });

        const overlay = document.getElementById('student-modal-overlay');
        document.getElementById('student-modal-close').addEventListener('click', closeModal);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && overlay.classList.contains('open')) closeModal();
        });
    }

    function getFilteredStudents() {
        let list = students.filter(s => {
            if (state.status !== 'all' && s.status !== state.status) return false;
            if (state.country !== 'all' && s.countryOfOrigin !== state.country) return false;
            if (state.query) {
                const haystack = [
                    s.fullName,
                    s.familyName,
                    s.hebrewName,
                    ...(s.alternativeSpellings || []),
                    s.placeOfBirth,
                    s.countryOfOrigin,
                    s.parents,
                    s.yearsInHeide,
                    pickLocalized(s.familyBackground),
                    pickLocalized(s.wartimeExperiences),
                    pickLocalized(s.postwarLife),
                    t.statuses[s.status] || ''
                ].join(' ').toLowerCase();
                if (!haystack.includes(state.query)) return false;
            }
            return true;
        });

        const statusOrder = { survived: 1, escaped: 2, murdered: 3, deported_unknown: 4, fate_unknown: 5 };
        list.sort((a, b) => {
            if (state.sort === 'name_desc') {
                return (b.familyName || b.fullName).localeCompare(a.familyName || a.fullName);
            }
            if (state.sort === 'status') {
                const diff = (statusOrder[a.status] || 9) - (statusOrder[b.status] || 9);
                return diff !== 0 ? diff : (a.familyName || a.fullName).localeCompare(b.familyName || b.fullName);
            }
            return (a.familyName || a.fullName).localeCompare(b.familyName || b.fullName);
        });

        return list;
    }

    function renderList() {
        const container = document.getElementById('students-cards-container');
        const countEl = document.getElementById('students-result-count');
        const filtered = getFilteredStudents();

        countEl.textContent = `${t.showing} ${filtered.length} ${t.of} ${students.length} ${t.documented}`;

        if (students.length === 0) {
            container.innerHTML = `
                <div class="photo-archive-empty">
                    <h3 style="color:var(--color-gold); margin-bottom:0.5rem;">${escapeHtml(t.emptyDbTitle)}</h3>
                    <p>${escapeHtml(t.emptyDbBody)}</p>
                </div>
            `;
            return;
        }

        if (filtered.length === 0) {
            container.innerHTML = `
                <div class="photo-archive-empty">
                    <h3 style="color:var(--color-gold); margin-bottom:0.5rem;">${escapeHtml(t.noResultsTitle)}</h3>
                    <p>${escapeHtml(t.noResultsBody)}</p>
                </div>
            `;
            return;
        }

        const colName = lang === 'nl' ? 'Naam' : lang === 'he' ? 'שם' : lang === 'fr' ? 'Nom' : 'Name';
        container.innerHTML = `
            <table class="students-ledger-table">
                <thead>
                    <tr>
                        <th>${colName}</th>
                        <th>${escapeHtml(t.fields.yearsHeide)}</th>
                        <th>${escapeHtml(t.fields.origin)}</th>
                        <th>${escapeHtml(t.fields.status)}</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    ${filtered.map(s => {
                        const statusLabel = t.statuses[s.status] || s.status;
                        return `
                            <tr>
                                <td data-label="${colName}">
                                    <div class="student-ledger-name">${escapeHtml(s.fullName)}</div>
                                    ${s.hebrewName ? `<div class="student-ledger-hebrew">${escapeHtml(s.hebrewName)}</div>` : ''}
                                    ${s.dateOfBirth ? `<div style="font-size:0.8rem; color:var(--color-text-muted); margin-top:2px;">b. ${escapeHtml(s.dateOfBirth)}${s.placeOfBirth ? ', ' + escapeHtml(s.placeOfBirth) : ''}</div>` : ''}
                                </td>
                                <td data-label="${escapeHtml(t.fields.yearsHeide)}">${escapeHtml(s.yearsInHeide || t.notRecorded)}</td>
                                <td data-label="${escapeHtml(t.fields.origin)}">${escapeHtml(s.countryOfOrigin || '—')}</td>
                                <td data-label="${escapeHtml(t.fields.status)}"><span class="student-status-label status-${escapeHtml(s.status)}">${escapeHtml(statusLabel)}</span></td>
                                <td class="student-ledger-action">
                                    <button type="button" class="student-dossier-link student-profile-btn" data-student-id="${escapeHtml(s.id)}">
                                        ${escapeHtml(t.viewProfile)}
                                    </button>
                                </td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        `;

        container.querySelectorAll('.student-profile-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const student = students.find(st => st.id === btn.getAttribute('data-student-id'));
                if (student) openModal(student);
            });
        });
    }

    function openModal(s) {
        const overlay = document.getElementById('student-modal-overlay');
        document.getElementById('student-modal-title').textContent = s.fullName;
        const hebEl = document.getElementById('student-modal-hebrew');
        hebEl.textContent = s.hebrewName || '';
        hebEl.style.display = s.hebrewName ? 'block' : 'none';

        const statusLabel = t.statuses[s.status] || s.status;
        const field = (label, value) => `
            <div>
                <div class="profile-field-label">${escapeHtml(label)}</div>
                <div class="profile-field-value">${value ? escapeHtml(value) : `<span style="color:var(--color-text-muted); font-style:italic;">${escapeHtml(t.notRecorded)}</span>`}</div>
            </div>
        `;

        const teachersHtml = (s.teachers && s.teachers.length)
            ? s.teachers.map(tc => tc.url ? `<a href="${escapeHtml(tc.url)}" style="color:var(--color-gold); text-decoration:underline;">${escapeHtml(tc.name)}</a>` : escapeHtml(tc.name)).join(', ')
            : `<span style="color:var(--color-text-muted); font-style:italic;">${escapeHtml(t.notRecorded)}</span>`;

        const peersHtml = (s.fellowStudents && s.fellowStudents.length)
            ? s.fellowStudents.map(p => escapeHtml(p)).join(', ')
            : `<span style="color:var(--color-text-muted); font-style:italic;">${escapeHtml(t.notRecorded)}</span>`;

        const photosHtml = (s.photos && s.photos.length)
            ? `<div class="profile-photo-strip">${s.photos.map(ph => `
                <figure style="margin:0;">
                    <img src="${escapeHtml(resolveAsset(ph.src))}" alt="${escapeHtml(ph.caption || s.fullName)}">
                    <figcaption style="font-size:0.78rem; color:var(--color-text-muted); max-width:240px; margin-top:0.25rem;">${escapeHtml(ph.caption || '')}</figcaption>
                </figure>
              `).join('')}</div>`
            : `<span style="color:var(--color-text-muted); font-style:italic;">${escapeHtml(t.notRecorded)}</span>`;

        const allLinks = [...(s.testimonies || []), ...(s.internalLinks || []), ...(s.externalRecords || [])];
        const linksHtml = allLinks.length
            ? `<ul style="padding-inline-start:1.25rem; margin:0;">${allLinks.map(lk => {
                const isExt = lk.url && lk.url.startsWith('http');
                return `<li><a href="${escapeHtml(lk.url)}" ${isExt ? 'target="_blank" rel="noopener noreferrer"' : ''} style="color:var(--color-gold); text-decoration:underline;">${escapeHtml(lk.label)}</a></li>`;
              }).join('')}</ul>`
            : `<span style="color:var(--color-text-muted); font-style:italic;">${escapeHtml(t.notRecorded)}</span>`;

        const sourcesHtml = (s.sources && s.sources.length)
            ? `<ol style="padding-inline-start:1.25rem; margin:0; font-size:0.88rem; color:var(--color-text-muted);">${s.sources.map(src => `<li>${escapeHtml(src)}</li>`).join('')}</ol>`
            : `<span style="color:var(--color-text-muted); font-style:italic;">${escapeHtml(t.notRecorded)}</span>`;

        document.getElementById('student-modal-body').innerHTML = `
            <div style="padding-bottom:0.75rem; border-bottom:1px solid rgba(255,255,255,0.08);">
                <span class="profile-field-label" style="display:inline; margin-inline-end:0.6rem;">${escapeHtml(t.fields.status)}:</span>
                <span class="student-status-label status-${escapeHtml(s.status)}" style="font-weight:600;">${escapeHtml(statusLabel)}</span>
            </div>

            <section>
                <h3 class="profile-section-heading">${escapeHtml(t.secIdentity)}</h3>
                <div class="profile-fields-grid">
                    ${field(t.fields.altSpellings, (s.alternativeSpellings || []).join('; '))}
                    ${field(t.fields.dob, s.dateOfBirth)}
                    ${field(t.fields.pob, s.placeOfBirth)}
                    ${field(t.fields.origin, s.countryOfOrigin)}
                    ${field(t.fields.parents, s.parents)}
                </div>
                ${pickLocalized(s.familyBackground) ? `<div style="margin-top:0.85rem;"><div class="profile-field-label">${escapeHtml(t.fields.familyBg)}</div><div class="profile-field-value">${escapeHtml(pickLocalized(s.familyBackground))}</div></div>` : ''}
            </section>

            <section>
                <h3 class="profile-section-heading">${escapeHtml(t.secYeshiva)}</h3>
                <div class="profile-fields-grid">
                    ${field(t.fields.yearsHeide, s.yearsInHeide)}
                    <div>
                        <div class="profile-field-label">${escapeHtml(t.fields.teachers)}</div>
                        <div class="profile-field-value">${teachersHtml}</div>
                    </div>
                    <div>
                        <div class="profile-field-label">${escapeHtml(t.fields.peers)}</div>
                        <div class="profile-field-value">${peersHtml}</div>
                    </div>
                </div>
            </section>

            <section>
                <h3 class="profile-section-heading">${escapeHtml(t.secWar)}</h3>
                <div class="profile-fields-grid">
                    ${field(t.fields.wartime, pickLocalized(s.wartimeExperiences))}
                    ${field(t.fields.deportation, s.deportationInfo)}
                </div>
            </section>

            <section>
                <h3 class="profile-section-heading">${escapeHtml(t.secPostwar)}</h3>
                <div class="profile-fields-grid">
                    ${field(t.fields.postwar, pickLocalized(s.postwarLife))}
                    ${field(t.fields.postwarRes, s.postwarResidence)}
                    ${field(t.fields.death, s.dateAndPlaceOfDeath)}
                </div>
            </section>

            <section>
                <h3 class="profile-section-heading">${escapeHtml(t.secEvidence)}</h3>
                <div style="margin-bottom:0.85rem;">
                    <div class="profile-field-label">${escapeHtml(t.fields.photos)}</div>
                    ${photosHtml}
                </div>
                <div style="margin-bottom:0.85rem;">
                    <div class="profile-field-label">${escapeHtml(t.fields.testimonies)}</div>
                    ${linksHtml}
                </div>
                <div>
                    <div class="profile-field-label">${escapeHtml(t.fields.sources)}</div>
                    ${sourcesHtml}
                </div>
            </section>
        `;

        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
        if (history.replaceState) {
            history.replaceState(null, '', '#student-' + s.id);
        }
    }

    function closeModal() {
        const overlay = document.getElementById('student-modal-overlay');
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    function checkUrlProfileHash() {
        const hash = window.location.hash || '';
        if (hash.startsWith('#student-')) {
            const id = hash.replace('#student-', '');
            const found = students.find(s => s.id === id);
            if (found) openModal(found);
        }
    }

    init();
});
