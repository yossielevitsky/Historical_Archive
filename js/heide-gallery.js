/**
 * Jewish Antwerp Historical Archive
 * Filterable Heide Photographic Archive Controller
 * Organizes verified archival photographs into institutional categories with full provenance metadata.
 */

document.addEventListener('DOMContentLoaded', () => {
    const mount = document.getElementById('heide-photo-archive');
    if (!mount) return;

    const lang = document.documentElement.lang || 'en';
    const isSubLang = window.location.pathname.includes('/nl/') ||
                      window.location.pathname.includes('/fr/') ||
                      window.location.pathname.includes('/he/') ||
                      ['nl', 'fr', 'he'].includes(lang);
    const imgBase = isSubLang ? '../../images/' : '../images/';

    const ui = {
        en: {
            cats: {
                all: 'All Photographs',
                yeshiva: 'The Yeshiva',
                students: 'Students',
                rabbis: 'Rabbis & Teachers',
                synagogue: 'The Synagogue',
                families: 'Jewish Families',
                hotels: 'Hotels & Pensions',
                historic: 'Historic Heide',
                holocaust: 'Holocaust & Deportations',
                postwar: 'Postwar History'
            },
            labels: {
                date: 'Date / Period',
                location: 'Location',
                people: 'People Shown',
                source: 'Source / Credit',
                rights: 'Rights & Status'
            },
            emptyTitle: 'Photographs Sought for This Category',
            emptyBody: 'No verified, cleared photographs are currently digitized in this category. The archive is actively collaborating with family collections, Kalmthout municipal archives, VZW Synagoge Heide, FelixArchief, Kazerne Dossin, and Ginzach Kiddush Hashem to preserve additional images.',
            contribute: 'Contribute a historical photograph →'
        },
        nl: {
            cats: {
                all: 'Alle foto’s',
                yeshiva: 'De Jesjiva',
                students: 'Studenten',
                rabbis: 'Rabbijnen & leraren',
                synagogue: 'De Synagoge',
                families: 'Joodse gezinnen',
                hotels: 'Hotels & pensions',
                historic: 'Historisch Heide',
                holocaust: 'Holocaust & deportaties',
                postwar: 'Naoorlogse geschiedenis'
            },
            labels: {
                date: 'Datum / periode',
                location: 'Locatie',
                people: 'Afgebeelde personen',
                source: 'Bron / fotograaf',
                rights: 'Rechten & status'
            },
            emptyTitle: 'Foto’s gezocht voor deze categorie',
            emptyBody: 'In deze categorie zijn momenteel nog geen geverifieerde, vrijgegeven foto’s gedigitaliseerd. Het archief zoekt actief materiaal uit familiecollecties, gemeentearchief Kalmthout, vzw Synagoge Heide, FelixArchief, Kazerne Dossin en Ginzach Kiddush Hashem.',
            contribute: 'Draag een historische foto bij →'
        },
        he: {
            cats: {
                all: 'כל התצלומים',
                yeshiva: 'הישיבה',
                students: 'תלמידים',
                rabbis: 'רבנים ומורים',
                synagogue: 'בית הכנסת',
                families: 'משפחות יהודיות',
                hotels: 'מלונות ופנסיונים',
                historic: 'היידה ההיסטורית',
                holocaust: 'השואה והגירושים',
                postwar: 'היסטוריה לאחר המלחמה'
            },
            labels: {
                date: 'תאריך / תקופה',
                location: 'מיקום',
                people: 'מצולמים מזוהים',
                source: 'מקור / צלם',
                rights: 'זכויות ומעמד'
            },
            emptyTitle: 'מבוקשים תצלומים לקטגוריה זו',
            emptyBody: 'טרם הועלו תצלומים מאומתים לקטגוריה זו. הארכיון פועל לאיתור ושיתוף תצלומים מאוספים משפחתיים, ארכיון קלמטהאוט, עמותת בית הכנסת היידה, פליקס-ארכיב, קסרקטין דוסין וגנזך קידוש השם.',
            contribute: 'תרמו תצלום היסטורי לארכיון ←'
        },
        fr: {
            cats: {
                all: 'Toutes les photos',
                yeshiva: 'La Yeshiva',
                students: 'Élèves',
                rabbis: 'Rabbins & Maîtres',
                synagogue: 'La Synagogue',
                families: 'Familles juives',
                hotels: 'Hôtels & Pensions',
                historic: 'Heide historique',
                holocaust: 'Shoah & Déportations',
                postwar: 'Après-guerre'
            },
            labels: {
                date: 'Date / Période',
                location: 'Lieu',
                people: 'Personnes identifiées',
                source: 'Source / Crédit',
                rights: 'Droits et statut'
            },
            emptyTitle: 'Photographies recherchées pour cette catégorie',
            emptyBody: 'Aucune photographie vérifiée n’est encore numérisée dans cette catégorie. L’archive collabore avec des familles et institutions pour enrichir ce fonds.',
            contribute: 'Contribuer une photographie historique →'
        }
    };

    const t = ui[lang] || ui.en;
    const contributeUrl = isSubLang ? '../contribute.html' : '../contribute.html';

    const photos = [
        {
            id: 'yeshiva-1938-group',
            src: imgBase + '1938. yeshiva heide.PNG',
            categories: ['yeshiva', 'students', 'historic'],
            title: {
                en: 'Students of Yeshivat Eitz Chaim, Heide-Kalmthout (1938)',
                nl: 'Studenten van Jesjiva Ets Chajiem, Heide-Kalmthout (1938)',
                he: 'תלמידי ישיבת עץ חיים, היידה-קלמטהאוט (1938)',
                fr: 'Élèves de la Yeshiva Ets Chaim, Heide-Kalmthout (1938)'
            },
            date: '1938',
            location: 'Heide, Kalmthout, Belgium',
            people: 'Sign reads "ישיבת עץ חיים". Printed caption identifies 17 students in the front two rows, including N. Glatt, M. Nussbaum, Moscowitch, Weichselbaum, J. Silberstein, J. Reich, D.M. Lieberman, I. Broner, S. Stein, B. Rosenberg, V. Bronner, D. Süssholz, O. Nussbaum, Kirschenbaum, H. Birnbaum, Willy Katz, and H. Singer.',
            source: 'Historical Belgian-Jewish archival reproduction (preserved in Jewish Antwerp Historical Archive)',
            rights: 'Archival / educational documentation; original photographer unknown.'
        },
        {
            id: 'synagogue-historic',
            src: imgBase + 'old-heide-synagogue.jpeg',
            categories: ['synagogue', 'historic'],
            title: {
                en: 'The Heide Synagogue Among the Pine Trees (Historical View)',
                nl: 'De synagoge van Heide tussen de dennenbomen (historisch beeld)',
                he: 'בית הכנסת של היידה בין עצי האורן (תצלום היסטורי)',
                fr: 'La synagogue de Heide parmi les pins (vue historique)'
            },
            date: 'c. 1928–1930s (interwar period)',
            location: 'Leopoldstraat 58, Heide, Kalmthout',
            people: 'Architectural view (no individuals shown)',
            source: 'Historical photograph preserved via local Kalmthout & Jewish Antwerp heritage collections',
            rights: 'Historical archival image; original photographer unattributed.'
        },
        {
            id: 'synagogue-modern',
            src: imgBase + 'synagoge_heide_kalmthout.jpeg',
            categories: ['synagogue', 'postwar'],
            title: {
                en: 'Facade of the Protected Heide Synagogue Monument',
                nl: 'Gevel van het beschermde monument Synagoge Heide',
                he: 'חזית מבנה בית הכנסת המוגן בהיידה',
                fr: 'Façade du monument protégé de la synagogue de Heide'
            },
            date: 'Contemporary / Preservation era (2000s–2020s)',
            location: 'Leopoldstraat 58, Heide, Kalmthout',
            people: 'Architectural view',
            source: '© Marleen Van Landeghem (VZW Synagoge Heide documentation)',
            rights: 'Copyright © Marleen Van Landeghem; credited as marked on image.'
        },
        {
            id: 'rabbi-shapira',
            src: imgBase + 'rabbi-shraga-feivel-shapiro.png',
            categories: ['rabbis', 'yeshiva', 'holocaust'],
            title: {
                en: 'Rabbi Shraga Feivel Shapira (Faivelis Sapiro), Rosh Yeshiva of Heide',
                nl: 'Rabbijn Shraga Feivel Shapira (Faivelis Sapiro), Rosj Jesjiva van Heide',
                he: 'הרב שרגא פייבל שפירא הי"ד, ראש ישיבת עץ חיים בהיידה',
                fr: 'Rabbin Shraga Feivel Shapira (Faivelis Sapiro), Rosh Yeshiva de Heide'
            },
            date: 'Interwar period (pre-1940)',
            location: 'Belgium / Lithuania (exact studio unknown)',
            people: 'Rabbi Shraga Feivel Shapira (1901 – perished in the Holocaust, c. 1942)',
            source: 'Community archival portrait (Jewish Antwerp Historical Archive)',
            rights: 'Historical portrait; photographer unknown.'
        },
        {
            id: 'rav-lieberman',
            src: imgBase + 'rav-lieberman.jpg',
            categories: ['students', 'rabbis', 'postwar'],
            title: {
                en: 'Rabbi Dovid Moshe Lieberman (Former Student of Yeshivat Heide)',
                nl: 'Rabbijn Dovid Moshe Lieberman (oud-student van Jesjiva Heide)',
                he: 'הרב דוד משה ליברמן (מתלמידי ישיבת היידה)',
                fr: 'Rabbin Dovid Moshe Lieberman (ancien élève de la Yeshiva de Heide)'
            },
            date: 'Postwar period (Antwerp)',
            location: 'Antwerp, Belgium',
            people: 'Rabbi Dovid Moshe Lieberman (1925–2022), Chief Rabbi of Shomrei Hadass',
            source: 'Jewish Antwerp Historical Archive',
            rights: 'Archival / communal documentation.'
        },
        {
            id: 'yeshiva-wilrijk',
            src: imgBase + 'yeshive wilrijk.jpg',
            categories: ['yeshiva', 'postwar'],
            title: {
                en: 'Yeshivas Eitz Chaim in Wilrijk (Postwar Continuation, Est. 1961)',
                nl: 'Jesjiva Ets Chajiem in Wilrijk (naoorlogse voortzetting, sinds 1961)',
                he: 'ישיבת עץ חיים בווילרייק (המשך הישיבה לאחר השואה, 1961)',
                fr: 'Yeshiva Ets Chaim à Wilrijk (continuation d’après-guerre, 1961)'
            },
            date: 'Post-1961 (modern campus)',
            location: 'Steytelinckstraat, Wilrijk, Antwerp',
            people: 'Exterior of the Wilrijk yeshiva building',
            source: 'Jewish Antwerp Historical Archive',
            rights: 'Archival documentation.'
        },
        {
            id: 'rav-trager-students',
            src: imgBase + 'Rav trager 3.jpg',
            categories: ['rabbis', 'postwar', 'yeshiva'],
            title: {
                en: 'Rabbi Yehuda Aryeh Trager with Students of Yeshivas Eitz Chaim',
                nl: 'Rabbijn Yehuda Aryeh Trager met studenten van Jesjiva Ets Chajiem',
                he: 'הרב יהודה אריה טרגר עם תלמידי ישיבת עץ חיים',
                fr: 'Rabbin Yehuda Aryeh Trager avec des élèves de la Yeshiva Ets Chaim'
            },
            date: 'Postwar era (1962–2015 tenure)',
            location: 'Wilrijk, Antwerp, Belgium',
            people: 'Rabbi Yehuda Aryeh Trager (1933–2015), Rosh Yeshiva of Yeshivas Eitz Chaim, with students',
            source: 'Jewish Antwerp Historical Archive',
            rights: 'Archival / communal documentation.'
        },
        {
            id: 'reb-eliezer-freifeld',
            src: imgBase + 'reb eliezer freifeld yeshiva.jpg',
            categories: ['rabbis', 'postwar', 'yeshiva'],
            title: {
                en: 'Study in the Beit Midrash of Yeshivas Eitz Chaim (Rabbi Eliezer Freifeld)',
                nl: 'Studie in het Beet Midrasj van Jesjiva Ets Chajiem (Rabbijn Eliezer Freifeld)',
                he: 'לימוד בבית המדרש של ישיבת עץ חיים (הרב אליעזר פרייפלד)',
                fr: 'Étude au Beit Midrash de la Yeshiva Ets Chaim (Rabbin Eliezer Freifeld)'
            },
            date: 'Contemporary / Postwar continuation',
            location: 'Yeshivas Eitz Chaim, Wilrijk, Antwerp',
            people: 'Rabbi Eliezer Freifeld studying with a yeshiva student',
            source: 'Jewish Antwerp Historical Archive',
            rights: 'Archival / communal documentation.'
        }
    ];

    let activeCat = 'all';

    function render() {
        const filtered = activeCat === 'all'
            ? photos
            : photos.filter(p => p.categories.includes(activeCat));

        mount.innerHTML = `
            <div class="photo-archive-filters" role="group" aria-label="Filter photographs by category">
                ${Object.entries(t.cats).map(([key, label]) => `
                    <button type="button" class="photo-filter-btn ${activeCat === key ? 'active' : ''}" data-cat="${key}">
                        ${label}
                    </button>
                `).join('')}
            </div>

            <div class="photo-archive-grid">
                ${filtered.length ? filtered.map(p => {
                    const title = p.title[lang] || p.title.en;
                    const primaryCat = t.cats[p.categories[0]] || p.categories[0];
                    const fullCaption = `${title} — ${p.date} (${p.location}). ${p.source}`;
                    return `
                        <figure class="photo-archive-card" style="margin:0;">
                            <div class="photo-archive-thumb">
                                <img src="${p.src}" alt="${title}" class="lightbox-trigger" data-caption="${fullCaption}">
                            </div>
                            <figcaption class="photo-archive-meta">
                                <span class="photo-archive-cat">${primaryCat}</span>
                                <h4>${title}</h4>
                                <dl class="photo-meta-dl">
                                    <dt>${t.labels.date}:</dt><dd>${p.date}</dd>
                                    <dt>${t.labels.location}:</dt><dd>${p.location}</dd>
                                    <dt>${t.labels.people}:</dt><dd>${p.people}</dd>
                                    <dt>${t.labels.source}:</dt><dd>${p.source}</dd>
                                    <dt>${t.labels.rights}:</dt><dd>${p.rights}</dd>
                                </dl>
                            </figcaption>
                        </figure>
                    `;
                }).join('') : `
                    <div class="photo-archive-empty">
                        <h4 style="font-family:var(--font-serif); color:var(--color-parchment); margin-bottom:0.5rem;">${t.emptyTitle}</h4>
                        <p style="margin-bottom:0.85rem; max-width:640px; margin-inline:auto; line-height:1.65;">${t.emptyBody}</p>
                        <a href="${contributeUrl}" style="color:var(--color-gold); text-decoration:underline;">${t.contribute}</a>
                    </div>
                `}
            </div>
        `;

        mount.querySelectorAll('.photo-filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                activeCat = btn.getAttribute('data-cat');
                render();
            });
        });

        // Wire lightbox dynamically for re-rendered photos
        mount.querySelectorAll('img.lightbox-trigger').forEach(img => {
            img.addEventListener('click', () => {
                const lb = document.getElementById('lightbox');
                const lbImg = document.getElementById('lightbox-img');
                const lbCap = document.getElementById('lightbox-caption');
                if (lb && lbImg && lbCap) {
                    lb.style.display = 'block';
                    lbImg.src = img.src;
                    lbCap.textContent = img.dataset.caption || img.alt;
                    document.body.style.overflow = 'hidden';
                }
            });
        });
    }

    render();
});
