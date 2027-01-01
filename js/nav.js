document.addEventListener('DOMContentLoaded', () => {
    // 1. Existing Hamburger Logic
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.main-nav ul');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');

            // Accessibility update
            const expanded = hamburger.getAttribute('aria-expanded') === 'true' || false;
            hamburger.setAttribute('aria-expanded', !expanded);
        });

        // Close menu when a link is clicked
        document.querySelectorAll('.main-nav a').forEach(link => {
            link.addEventListener('click', (e) => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                hamburger.setAttribute('aria-expanded', false);
            });
        });
    }

    // 2. Search Functionality
    const translations = {
        en: {
            placeholder: "Search...",
            contribute: "Contribute & Contact",
            types: {
                page: "Page",
                article: "Article",
                research: "Research",
                synagogue: "Synagogue",
                rabbi: "Rabbi",
                place: "Place",
                school: "School",
                event: "Event",
                company: "Company",
                kehilla: "Kehilla",
                person: "Person",
                yeshiva: "Yeshiva",
                history: "History",
                hasidic_dynasty: "Hasidic Dynasty"
            }
        },
        nl: {
            placeholder: "Zoeken...",
            contribute: "Bijdragen & Contact",
            types: {
                page: "Pagina",
                article: "Artikel",
                research: "Onderzoek",
                synagogue: "Synagoge",
                rabbi: "Rabbijn",
                place: "Plaats",
                school: "School",
                event: "Evenement",
                company: "Bedrijf",
                kehilla: "Kehilla",
                person: "Persoon",
                yeshiva: "Yeshiva",
                history: "Geschiedenis",
                hasidic_dynasty: "Chassidische dynastie"
            }
        },
        fr: {
            placeholder: "Rechercher...",
            contribute: "Contribuer & Contact",
            types: {
                page: "Page",
                article: "Article",
                research: "Recherche",
                synagogue: "Synagogue",
                rabbi: "Rabbin",
                place: "Lieu",
                school: "École",
                event: "Événement",
                company: "Entreprise",
                kehilla: "Kehilla",
                person: "Personne",
                yeshiva: "Yeshiva",
                history: "Histoire",
                hasidic_dynasty: "Dynastie hassidique"
            }
        },
        he: {
            placeholder: "חיפוש...",
            contribute: "לתרום וליצור קשר",
            types: {
                page: "דף",
                article: "מאמר",
                research: "מחקר",
                synagogue: "בית כנסת",
                rabbi: "רב",
                place: "מקום",
                school: "בית ספר",
                event: "אירוע",
                company: "חברה",
                kehilla: "קהילה",
                person: "אישיות",
                yeshiva: "ישיבה",
                history: "היסטוריה",
                hasidic_dynasty: "שושלת חסידית"
            }
        }
    };

    const currentLang = document.documentElement.lang || 'en';
    const langData = translations[currentLang] || translations['en'];

    const searchData = [
        // Main Pages
        { title: "Home", url: "index.html", type: "Page", titleNl: "Home", titleFr: "Accueil", titleHe: "בית" },
        { title: "History of Jewish Antwerp", url: "history.html", type: "Page", titleNl: "Volledige geschiedenis", titleFr: "Histoire complète", titleHe: "היסטוריה מלאה" },
        { title: "Rabbis", url: "rabbis.html", type: "Page", titleNl: "Rabbijnen", titleFr: "Rabbins", titleHe: "רבנים" },
        { title: "Chazanim", url: "chazanim.html", type: "Page", titleNl: "Chazaniem", titleFr: "Chazanim", titleHe: "חזנים" },
        { title: "Synagogues", url: "synagogues.html", type: "Page", titleNl: "Synagogen", titleFr: "Synagogues", titleHe: "בתי כנסת" },
        { title: "Contribute & Contact", url: "contribute.html", type: "Page", titleNl: "Bijdragen & Contact", titleFr: "Contribuer & Contact", titleHe: "לתרום וליצור קשר" },
        { title: "Articles", url: "articles.html", type: "Page", titleNl: "Artikelen", titleFr: "Articles", titleHe: "מאמרים" },
        { title: "Photo of the Week", url: "photo-of-the-week.html", type: "Page", titleNl: "Foto van de Week", titleFr: "Photo de la semaine", titleHe: "תמונת השבוע" },

        // Holocaust Section
        { title: "The Holocaust", url: "holocaust/holocaust.html", type: "Page", titleNl: "De Holocaust", titleFr: "La Shoah", titleHe: "השואה" },
        { title: "Testimonies", url: "holocaust/testimonies.html", type: "Page", titleNl: "Getuigenissen", titleFr: "Témoignages", titleHe: "עדויות" },
        { title: "Adele Judas, née Bogner (Testimony)", url: "holocaust/testimonies/adele-judas-bogner.html", type: "Person", titleNl: "Adele Judas, née Bogner (Getuigenis)", titleFr: "Adele Judas, née Bogner (Témoignage)", titleHe: "אדל ג'ודס לבית בוגנר (עדות)" },
        { title: "Anika Woolfson, née Ringer (Testimony)", url: "holocaust/testimonies/anika-woolfson.html", type: "Person", titleNl: "Anika Woolfson, née Ringer (Getuigenis)", titleFr: "Anika Woolfson, née Ringer (Témoignage)", titleHe: "אניקה וולפסון לבית רינגר (עדות)" },
        { title: "Rachel Strenger, née Ringer (Testimony)", url: "holocaust/testimonies/rachel-strenger.html", type: "Person", titleNl: "Rachel Strenger, née Ringer (Getuigenis)", titleFr: "Rachel Strenger, née Ringer (Témoignage)", titleHe: "רחל שטרנגר לבית רינגר (עדות)" },
        { title: "Righteous Among the Nations", url: "holocaust/righteous.html", type: "Article", titleNl: "Rechtvaardigen onder de Volkeren", titleFr: "Justes parmi les nations", titleHe: "חסידי אומות העולם" },
        { title: "Memorials & Monuments", url: "holocaust/memorials.html", type: "Article", titleNl: "Gedenktekens & Monumenten", titleFr: "Mémoriaux & Monuments", titleHe: "אנדרטאות ומונומנטים" },
        { title: "Names Database", url: "holocaust/names.html", type: "Research", titleNl: "Namen Database", titleFr: "Base de données des noms", titleHe: "מאגר שמות" },
        { title: "Jewish Orphanages", url: "holocaust/orphanages.html", type: "Article", titleNl: "Joodse Weeshuizen", titleFr: "Orphelinats juifs", titleHe: "בתי יתומים יהודיים" },
        { title: "Dossin Kazerne", url: "holocaust/dossin.html", type: "Article", titleNl: "Kazerne Dossin", titleFr: "Caserne Dossin", titleHe: "קסרקטין דוסין (מכלן)" },
        { title: "Antwerp Central Station", url: "holocaust/central-station.html", type: "Article", titleNl: "Antwerpen-Centraal", titleFr: "Gare centrale d'Anvers", titleHe: "התחנה המרכזית van Antwerpen" },
        { title: "Escape to Havana: St. Louis and Cuba's Diamond Refuge", url: "articles/cuba-connection.html", type: "Article", titleHe: "הבריחה להוואנה: סנט לואיס ומקלט היהלומים של קובה" },
        { title: "The Chida's Journey Through Antwerp, Brussels, and Mechelen in the 1770s", url: "articles/chida-journey-antwerp-belgium.html", type: "Article", titleHe: "מסע החיד\"א באנטוורפן, בריסל ומכלן בשנות ה-1770" },
        { title: "Antwerp Through the Eyes of Sholem Aleichem's Motl the Cantor's Son", url: "articles/sholem-aleichem-motl.html", type: "Article", titleNl: "Antwerpen door de ogen van Sholem Aleichems Motl de Chazans zoon", titleFr: "Anvers à travers les yeux de Motl, fils du chantre de Sholem Aleichem", titleHe: "אנטוורפן בעיניו של מוטל בן החזן של שלום עליכם" },
        { title: "The 1980 Antwerp Attack on Jewish Children", url: "articles/1980-terrorist-attack.html", type: "Article", titleNl: "De Antwerpse aanval op Joodse kinderen in 1980", titleFr: "L'attaque d'Anvers contre des enfants juifs en 1980", titleHe: "הפיגוע באנטוורפן ב-1980 על ילדים יהודים" },
        { title: "1981 Antwerp Synagogue Bombing", url: "articles/1981-synagogue-bombing.html", type: "Article", titleNl: "1981 Bombardement op de Antwerpse synagoge", titleFr: "Attentat à la bombe contre la synagogue d'Anvers en 1981", titleHe: "1981 הפצצת בית הכנסת באנטוורפן" },
        { title: "45 Years Later: 1981 Synagogue Bombing Memorial", url: "articles/1981-bombing-45-years-memorial.html", type: "Article", titleNl: "45 jaar later: Herdenking bomaanslag synagoge 1981", titleFr: "45 ans plus tard : Commémoration de l'attentat de 1981 contre la synagogue", titleHe: "45 שנה אחרי: אזכרה לפיגוע בבית הכנסת ב-1981" },
        { title: "Daisy Lieberman: Memories of a Jewish Childhood in Antwerp", url: "articles/daisy-lieberman-childhood-antwerp.html", type: "Article", titleNl: "Daisy Lieberman: Herinneringen aan een Joodse jeugd in Antwerpen", titleFr: "Daisy Lieberman : Souvenirs d'une enfance juive à Anvers", titleHe: "דייזי ליברמן: זיכרונות מילדות יהודית באנטוורפן" },
        { title: "A Rabbi, a Queen and a Forbidden Journey: Menasseh ben Israel and Christina of Sweden in Antwerp (1654)", url: "articles/menasseh-ben-israel-christina-sweden-antwerp-1654.html", type: "Article", titleNl: "Een rabbijn, een koningin en een verboden reis: Menasseh ben Israel en Christina van Zweden in Antwerpen (1654)", titleFr: "Un rabbin, une reine et un voyage interdit : Menasseh ben Israël et Christine de Suède à Anvers (1654)", titleHe: "רב, מלכה ומסע אסור: רבי מנשה בן ישראל וכריסטינה משוודיה באנטוורפן (1654)" },

        // Orphanages & Homes
        { title: "Home de la Glacière (Orphanage)", url: "holocaust/home-de-la-glaciere.html", type: "Article", titleNl: "Home de la Glacière (Weeshuis)", titleFr: "Home de la Glacière (Orphelinat)", titleHe: "בית הילדים בבריסל (Home de la Glacière)" },
        { title: "Jongenshuis (Boys' Home Orphanage)", url: "holocaust/jongenshuis.html", type: "Article", titleNl: "Jongenshuis (Jongensweeshuis)", titleFr: "Jongenshuis (Foyer pour garçons)", titleHe: "בית הבנים (Jongenshuis)" },
        { title: "Jewish Orphanage (Lange Leemstraat)", url: "holocaust/lange-leemstraat-orphanage.html", type: "Article", titleNl: "Joods Weeshuis (Lange Leemstraat)", titleFr: "Orphelinat Juif (Lange Leemstraat)", titleHe: "בית היתומים היהודי (Lange Leemstraat)" },
        { title: "Meisjeshuis (Girls' Home Orphanage)", url: "holocaust/meisjeshuis.html", type: "Article", titleNl: "Meisjeshuis (Meisjesweeshuis)", titleFr: "Meisjeshuis (Foyer pour filles)", titleHe: "בית הבנות (Meisjeshuis)" },
        { title: "Pennsylvania Foundation", url: "holocaust/pennsylvania-foundation.html", type: "Article", titleNl: "Pennsylvania Foundation", titleFr: "Pennsylvania Foundation", titleHe: "קרן פנסילבניה (Pennsylvania Foundation)" },

        // Synagogues
        { title: "Chabad Lubavitch", url: "synagogues/chabad-lubavitch.html", type: "Synagogue", titleHe: "חב\"ד ליובאוויטש" },
        { title: "Eisenmann Synagogue", url: "synagogues/eisenmann-synagogue.html", type: "Synagogue", titleHe: "בית הכנסת אייזנמן" },
        { title: "Hollandse Synagoge", url: "synagogues/hollandse-synagoge.html", type: "Synagogue", titleHe: "בית הכנסת של הולנד" },

        { title: "Moryah Terlist", url: "synagogues/moryah-terlist.html", type: "Synagogue", titleHe: "מוריה טרליסט" },
        { title: "Oosten Synagogue", url: "synagogues/oosten-synagogue.html", type: "Synagogue", titleHe: "בית הכנסת אוסטן" },
        { title: "Portuguese Synagogue", url: "synagogues/portuguese-synagogue.html", type: "Synagogue", titleHe: "בית כנסת פורטוגלי" },
        { title: "Pshevorsk Synagogue", url: "synagogues/pshevorsk-synagogue.html", type: "Synagogue", titleHe: "בית הכנסת פשבורסק" },
        { title: "Van Den Nestlei Synagogue", url: "synagogues/van-den-nestlei-synagogue.html", type: "Synagogue", titleHe: "ואן דן נסטליי" },

        // Rabbis
        { title: "Dayan Schmal", url: "rabbis/dayan-schmal.html", type: "Rabbi", titleHe: "דיין שמאל" },
        { title: "Mizrachi - Beth Hamedrash Rav Amiel", url: "rabbis/mizrachi-rav-amiel.html", type: "Rabbi", titleHe: "מזרחי - בית המדרש הרב עמיאל" },
        { title: "Rabbi Chaim Kreiswirth", url: "rabbis/rabbi-chaim-kreiswirth.html", type: "Rabbi", titleHe: "הרב חיים קרייזווירט" },
        { title: "Rav Aaron Schiff", url: "rabbis/rav-aaron-schiff.html", type: "Rabbi", titleHe: "הרב אהרן שיף" },
        { title: "Rav Dovid Moshe Lieberman", url: "rabbis/rav-dovid-moshe-lieberman.html", type: "Rabbi", titleHe: "הרב דוד משה ליברמן" },
        { title: "Rav Hillel Medalie", url: "rabbis/rav-hillel-medalie.html", type: "Rabbi", titleHe: "הרב הלל מדליה" },
        { title: "Rav Markus Mordechai Rottenberg", url: "rabbis/rav-markus-mordechai-rottenberg.html", type: "Rabbi", titleHe: "הרב מרדכי רוטנברג" },
        { title: "Rav Moshe Avigdor Amiel", url: "rabbis/rav-moshe-avigdor-amiel.html", type: "Rabbi", titleHe: "הרב משה אבגדור עמיאל" },
        { title: "Rav Pinchas Padwa", url: "rabbis/rav-pinchas-padwa.html", type: "Rabbi", titleHe: "הרב פנחס פדווה" },
        { title: "Rav Eliyahu Shternbuch", url: "rabbis/rav-eliyahu-shternbuch.html", type: "Rabbi", titleHe: "הרב אליהו שטרנבוך" },
        { title: "Rabbi Chaim Aryeh Leibish Leizer (Reb Leibish)", url: "rabbis/reb-leibish.html", type: "Rabbi", titleHe: "הרב חיים אריה לייביש לייזר" },
        { title: "Rabbi Yaakov Leizer (Reb Yankele)", url: "rabbis/rabbi-yaakov-leizer.html", type: "Rabbi", titleHe: "הרב יעקב לייזר" },
        { title: "Rabbi Moshe Yitzchak Gewirtzman (Reb Itzikel)", url: "rabbis/rabbi-moshe-yitzchak-gewirtzman.html", type: "Rabbi", titleHe: "הרב משה יצחק גבירצמן" },
        { title: "Shemu’el Brodt", url: "rabbis/shemuel-brodt.html", type: "Rabbi", titleHe: "שמואל ברודט" },
        { title: "Rabbi Yehuda Aryeh Treger", url: "rabbis/rabbi-yehuda-aryeh-treger.html", type: "Rabbi", titleHe: "הרב יהודה אריה טרגר" },
        { title: "Rabbi Shraga Feivel Shapira", url: "rabbis/rabbi-shraga-feivel-shapira.html", type: "Rabbi", titleNl: "Rabbijn Shraga Feivel Shapira", titleFr: "Rabbin Shraga Feivel Shapira", titleHe: "הרב שרגא פייבל שפירא" },
        { title: "Rabbi Noah Zvi Ullmann", url: "rabbis/rabbi-noah-zvi-ullman.html", type: "Rabbi", titleNl: "Rabbi Noah Zvi Ullmann", titleFr: "Rabbi Noah Zvi Ullmann", titleHe: "הרב נח צבי אולמן" },
        { title: "Hershel Krengel", url: "rabbis/hershel-krengel.html", type: "Rabbi", titleNl: "Hershel Krengel", titleFr: "Hershel Krengel", titleHe: "הרשל קרנגל" },
        { title: "Rabbi Yitzchok Zvi Ratzersdorfer", url: "rabbis/rabbi-yitzchok-zvi-ratzersdorfer.html", type: "Rabbi", titleNl: "Rabbi Yitzchok Zvi Ratzersdorfer", titleFr: "Rabbi Yitzchok Zvi Ratzersdorfer", titleHe: "הרב יצחק צבי רצסדורפר" },
        { title: "Rabbi Chayim Yaakov Rottenberg", url: "rabbis/chayim-yaakov-rottenberg.html", type: "Rabbi", titleNl: "Rabbi Chayim Yaakov Rottenberg", titleFr: "Rabbi Chayim Yaakov Rottenberg", titleHe: "הרב חיים יעקב רוטנברג" },

        // Places
        { title: "Heide, Kalmthout", url: "places/heide.html", type: "Place", titleNl: "Heide, Kalmthout", titleFr: "Heide, Kalmthout", titleHe: "היידה, קלמטהאוט", keywords: "heide kalmthout map timeline photos archive overview kaart tijdlijn fotoarchief היידה קלמטהאוט מפה" },
        { title: "Yeshivat Eitz Chaim (Heide)", url: "places/yeshivat-heide.html", type: "Yeshiva", titleNl: "Jesjiva Ets Chajiem (Heide)", titleFr: "Yeshiva Ets Chaim (Heide)", titleHe: "ישיבת עץ חיים (היידה)", keywords: "yeshiva yeshivat yeshivas jesjiva eitz chaim etz chaim ets chajiem heide kalmthout 1929 shapira sapiro masel burack wachstock pogramansky bigon koppelman hotel meyer station nid aiglons kapellen wilrijk susskind ישיבת עץ חיים היידה שפירא" },
        { title: "The Students of Yeshivat Eitz Chaim – Heide", url: "places/heide-students.html", type: "Research", titleNl: "De Studenten van Jesjiva Ets Chajiem – Heide", titleFr: "Les Élèves de la Yeshiva Ets Chaim – Heide", titleHe: "תלמידי ישיבת עץ חיים – היידה", keywords: "heide kalmthout students database register alumni yeshiva eitz chaim etz chaim 1938 lieberman susskind reich glatt nussbaum moscowitch weichselbaum silberstein broner stein rosenberg bronner sussholz kirschenbaum birnbaum katz singer תלמידים מאגר היידה" },
        { title: "Personal Testimonies & Family Histories of Heide", url: "places/heide-testimonies.html", type: "Article", titleNl: "Persoonlijke Getuigenissen & Familiegeschiedenissen – Heide", titleFr: "Témoignages et histoires familiales de Heide", titleHe: "עדויות אישיות וזיכרונות משפחה – היידה", keywords: "heide kalmthout testimonies memoirs oral history family families susskind daisy lieberman sonia fischler rivka hershowitz judah jonah reich ginzach kiddush hashem getuigenissen עדויות היידה" },
        { title: "Jewish Life in Heide, Kalmthout", url: "places/jewish-life-in-heide.html", type: "Article", titleNl: "Joods Leven in Heide, Kalmthout", titleFr: "Vie juive à Heide, Kalmthout", titleHe: "חיי הקהילה היהודית בהיידה, קלמטהאוט", keywords: "heide kalmthout jewish life community family families gezinnen familles משפחות hotels pensions luftig regina mozes mangel wolfsberg pension brunner acaciahof villa felicie helene hotel meyer hotel de la station nid aiglons kapelhof rosenberghof de zwaan kornreich orgel wachstock grunberger railway diamond לופטיג היידה" },
        { title: "The Synagogue of Heide (Leopoldstraat 58)", url: "places/synagogue-heide.html", type: "Synagogue", titleNl: "De Synagoge van Heide (Leopoldstraat 58)", titleFr: "La Synagogue de Heide (Leopoldstraat 58)", titleHe: "בית הכנסת של היידה (רחוב לאופולד 58)", keywords: "heide kalmthout synagogue synagoge leopoldstraat 58 1927 1928 1929 mendel kornreich jan frans beirens weinman lieberman freides apsel stern liebmann spira morgenstein vzw synagoge heide monument restoration בית הכנסת היידה קורנרייך" },
        { title: "Yeshivat Wilrijk", url: "places/yeshivat-wilrijk.html", type: "Yeshiva", titleNl: "Yeshivat Wilrijk", titleFr: "Yeshivat Wilrijk", titleHe: "ישיבת וילריק", keywords: "wilrijk eitz chaim etz chaim yeshiva 1961 steytelinckstraat trager treger kreiswirth shpitz heide ווילרייק עץ חיים" },
        { title: "Jesode Hatorah School", url: "places/jesode-hatorah.html", type: "School", titleHe: "בית הספר יסודי התורה" },
        { title: "Yavne School", url: "places/yavne.html", type: "School", titleHe: "בית הספר יבנה" },
        { title: "Tachkemoni School", url: "places/tachkemoni.html", type: "School", titleHe: "בית הספר תחכמוני" },
        { title: "Belz School", url: "places/belz-school.html", type: "School", titleHe: "בית הספר בעלז" },
        { title: "Heide-Kalmthout Holocaust Victims Database", url: "places/heide-victims.html", type: "Research", titleNl: "Heide-Kalmthout Holocaust Slachtoffers Databank", titleFr: "Base de données des victimes de la Shoah de Heide-Kalmthout", titleHe: "מאגר קורבנות השואה של היידה-קלמטהוט", keywords: "heide kalmthout holocaust victims deportees weggevoerden slachtoffers orgel akst kornreich schiff wolfsberg mangel luftig delmonte bryl frankental קורבנות השואה היידה" },

        // History Events & Organizations
        { title: "Belgian Revolution of 1830", url: "history/belgian-revolution-1830.html", type: "Event", titleNl: "Belgische Revolutie van 1830", titleFr: "Révolution belge de 1830", titleHe: "המהפכה הבלגית של 1830" },
        { title: "Antwerp Pogrom", url: "history/antwerp-pogrom.html", type: "Event", titleNl: "Antwerpse pogrom", titleFr: "Pogrom d'Anvers", titleHe: "פוגרום אנטוורפן" },
        { title: "Red Star Line", url: "history/red-star-line.html", type: "Company", titleNl: "Red Star Line", titleFr: "Red Star Line", titleHe: "רד סטאר ליין" },

        // History Periods
        { title: "Medieval Period (History)", url: "history/medieval-period.html", type: "History", titleNl: "Middeleeuwse periode (Geschiedenis)", titleFr: "Période médiévale (Histoire)", titleHe: "ימי הביניים (היסטוריה)" },
        { title: "Early Modern Period (History)", url: "history/early-modern-period.html", type: "History", titleNl: "Vroegmoderne tijd (Geschiedenis)", titleFr: "Période moderne (Histoire)", titleHe: "העת החדשה המוקדמת (היסטוריה)" },
        { title: "19th Century (History)", url: "history/19th-century.html", type: "History", titleNl: "19e eeuw (Geschiedenis)", titleFr: "XIXe siècle (Histoire)", titleHe: "המאה ה-19 (היסטוריה)" },
        { title: "Pre-War Era (History)", url: "history/pre-war.html", type: "History", titleNl: "Vooroorlogse periode (Geschiedenis)", titleFr: "L'époque d'avant-guerre (Histoire)", titleHe: "תקופת טרום המלחמה (היסטוריה)" },
        { title: "World War II (History)", url: "history/wwii.html", type: "History", titleNl: "Wereldoorlog II (Geschiedenis)", titleFr: "Seconde Guerre mondiale (Histoire)", titleHe: "מלחמת העולם השנייה (היסטוריה)" },
        { title: "Post-War Rebuilding (History)", url: "history/post-war.html", type: "History", titleNl: "Naoorlogse wederopbouw (Geschiedenis)", titleFr: "Reconstruction d'après-guerre (Histoire)", titleHe: "שיקום שלאחר המלחמה (היסטוריה)" },
        { title: "Modern Antwerp (History)", url: "history/modern-antwerp.html", type: "History", titleNl: "Modern Antwerpen (Geschiedenis)", titleFr: "Anvers moderne (Histoire)", titleHe: "אנטוורפן המודרנית (היסטוריה)" },
        { title: "Full History Timeline", url: "history/full-history.html", type: "History", titleNl: "Volledige geschiedenis tijdlijn", titleFr: "Chronologie complète de l'histoire", titleHe: "ציר זמן היסטורי מלא" },

        // Communal Bodies (Kehilles)
        { title: "Machsike Hadass", url: "organizations/machsike-hadass.html", type: "kehilla", titleHe: "מחזיקי הדת" },
        { title: "Shomre Hadas", url: "organizations/shomre-hadas.html", type: "kehilla", titleHe: "שומרי הדת" },
        { title: "Sephardic Community", url: "organizations/sephardic-community.html", type: "kehilla", titleHe: "הקהילה הספרדית" },
        { title: "Pshevorsk", url: "organizations/pshevorsk.html", type: "hasidic_dynasty", titleHe: "פשבורסק" },

        // New pages added in June 2026 / People
        { title: "Jozef Sterngold", url: "people/jozef-sterngold.html", type: "Person", titleNl: "Jozef Sterngold", titleFr: "Jozef Sterngold", titleHe: "יוזף שטרנגולד" },
        { title: "April 1943 attack", url: "history/april-1943-attack.html", type: "Event", titleNl: "De aanval van april 1943", titleFr: "L'attaque d'avril 1943", titleHe: "ההתקפה של אפריל 1943" },

        // Chazanim
        { title: "Benjamin Muller", url: "chazanim/benjamin-muller.html", type: "Person", titleHe: "בנימין מולר" },
        { title: "Yehoshua Heshil Lehrer", url: "chazanim/joshua-lehrer.html", type: "Person", titleNl: "Yehoshua Heshil Lehrer", titleFr: "Yehoshua Heshil Lehrer", titleHe: "יהושע העשיל לרר" },
        { title: "Yossi Muller", url: "chazanim/yossi-muller.html", type: "Person", titleHe: "יוסי מילר" },
        { title: "Abraham Jelenko", url: "chazanim/abraham-jelenko.html", type: "Person", titleHe: "אברהם ילנקו" },
        { title: "Simon Davidovic", url: "chazanim/simon-davidovic.html", type: "Person", titleHe: "שמעון דוידוביץ" },
        { title: "Uscher Felder", url: "chazanim/uscher-felder.html", type: "Person", titleHe: "אשר פלדר" },
        { title: "Jacob Feldinger", url: "chazanim/jacob-feldinger.html", type: "Person", titleHe: "יעקב פלדינגר" }
    ];

    const headerContent = document.querySelector('.header-content');

    // Inject Search HTML if header exists
    if (headerContent) {
        // 1. Header-only search wrapper (visible on desktop, hidden on mobile)
        const searchWrapper = document.createElement('div');
        searchWrapper.className = 'search-wrapper header-only';
        searchWrapper.innerHTML = `
            <input type="text" placeholder="${langData.placeholder}" autocomplete="off">
            <div class="search-results"></div>
        `;

        const hamburgerBtn = headerContent.querySelector('.hamburger');
        
        // 1b. Header-only Contribute button (visible on desktop, hidden on mobile)
        let pathToContribute = '';
        const headerLogoLink = headerContent.querySelector('.logo a');
        if (headerLogoLink) {
            const href = headerLogoLink.getAttribute('href');
            const pathPrefix = href.replace('index.html', '');
            pathToContribute = pathPrefix + 'contribute.html';
        } else {
            pathToContribute = 'contribute.html';
        }

        const contributeBtn = document.createElement('a');
        contributeBtn.href = pathToContribute;
        contributeBtn.className = 'btn contribute-btn header-only';
        contributeBtn.textContent = langData.contribute;

        if (hamburgerBtn) {
            headerContent.insertBefore(searchWrapper, hamburgerBtn);
            headerContent.insertBefore(contributeBtn, hamburgerBtn);
        } else {
            headerContent.appendChild(searchWrapper);
            headerContent.appendChild(contributeBtn);
        }

        // Inject header language switcher directly under header-content
        const langWrapper = document.createElement('div');
        langWrapper.className = 'lang-switcher-wrapper header-only';
        langWrapper.innerHTML = `
            <div class="lang-switcher">
                <button class="lang-btn" aria-expanded="false">
                    <span class="lang-current">EN</span>
                    <span class="lang-arrow">▼</span>
                </button>
                <ul class="lang-dropdown">
                    <li><a href="#" class="lang-option active" data-lang="en">English</a></li>
                    <li><a href="#" class="lang-option" data-lang="nl">Nederlands</a></li>
                    <li><a href="#" class="lang-option" data-lang="fr">Français</a></li>
                    <li><a href="#" class="lang-option" data-lang="he">עברית</a></li>
                </ul>
            </div>
        `;
        if (hamburgerBtn) {
            headerContent.insertBefore(langWrapper, hamburgerBtn);
        } else {
            headerContent.appendChild(langWrapper);
        }

        // Inject mobile drawer language switcher under nav list
        const navUl = document.querySelector('.main-nav ul');
        if (navUl) {
            // Calculate prefix for Contribute link on mobile
            let pathToContribute = '';
            const logoLink = document.querySelector('.logo a');
            if (logoLink) {
                const href = logoLink.getAttribute('href');
                const pathPrefix = href.replace('index.html', '');
                pathToContribute = pathPrefix + 'contribute.html';
            } else {
                pathToContribute = 'contribute.html';
            }

            // Detect if we are on the contribute page to mark it active
            const isContributePage = window.location.pathname.endsWith('contribute.html');
            const activeClass = isContributePage ? ' class="active"' : '';

            const contributeLi = document.createElement('li');
            contributeLi.className = 'mobile-only';
            contributeLi.innerHTML = `<a href="${pathToContribute}"${activeClass}>${langData.contribute}</a>`;
            navUl.appendChild(contributeLi);

            const langLi = document.createElement('li');
            langLi.className = 'lang-switcher-item mobile-only';
            langLi.innerHTML = `
                <div class="lang-switcher">
                    <button class="lang-btn" aria-expanded="false">
                        <span class="lang-current">EN</span>
                        <span class="lang-arrow">▼</span>
                    </button>
                    <ul class="lang-dropdown">
                        <li><a href="#" class="lang-option active" data-lang="en">English</a></li>
                        <li><a href="#" class="lang-option" data-lang="nl">Nederlands</a></li>
                        <li><a href="#" class="lang-option" data-lang="fr">Français</a></li>
                        <li><a href="#" class="lang-option" data-lang="he">עברית</a></li>
                    </ul>
                </div>
            `;
            navUl.appendChild(langLi);

            // 2. Mobile-only drawer search wrapper (inserted at the very top of drawer list)
            const searchLi = document.createElement('li');
            searchLi.className = 'mobile-search-item mobile-only';
            const mobileSearchWrapper = document.createElement('div');
            mobileSearchWrapper.className = 'search-wrapper';
            mobileSearchWrapper.innerHTML = `
                <input type="text" placeholder="${langData.placeholder}" autocomplete="off">
                <div class="search-results"></div>
            `;
            searchLi.appendChild(mobileSearchWrapper);
            navUl.insertBefore(searchLi, navUl.firstChild);
        }

        // Dynamic Search Logic for both wrappers
        const setupSearch = (wrapper) => {
            const searchInput = wrapper.querySelector('input');
            const searchResults = wrapper.querySelector('.search-results');
            if (!searchInput || !searchResults) return;

            searchInput.addEventListener('input', (e) => {
                const query = e.target.value.trim().toLowerCase();
                searchResults.innerHTML = '';

                if (query.length < 2) {
                    searchResults.classList.remove('active');
                    return;
                }

                const tokens = query.split(/\s+/).filter(Boolean);

                const filtered = searchData.filter(item => {
                    const itemTypeKey = item.type.toLowerCase();
                    const EnglishType = item.type.toLowerCase();
                    const localizedType = (langData.types[itemTypeKey] || item.type).toLowerCase();

                    const haystack = [
                        item.title,
                        item.titleHe,
                        item.titleNl,
                        item.titleFr,
                        item.keywords,
                        EnglishType,
                        localizedType
                    ].filter(Boolean).join(' ').toLowerCase();

                    return tokens.every(tok => haystack.includes(tok));
                });

                if (filtered.length > 0) {
                    // Calculate relative path prefix based on home link
                    let pathPrefix = '';
                    const homeLink = document.querySelector('.main-nav a[href$="index.html"]');
                    if (homeLink) {
                        const href = homeLink.getAttribute('href');
                        pathPrefix = href.replace('index.html', '');
                    }

                    filtered.forEach(item => {
                        const div = document.createElement('a');
                        div.className = 'search-item';
                        div.href = pathPrefix + item.url;

                        let displayTitle = item.title;
                        if (currentLang === 'he' && item.titleHe) {
                            displayTitle = item.titleHe;
                        } else if (currentLang === 'nl' && item.titleNl) {
                            displayTitle = item.titleNl;
                        } else if (currentLang === 'fr' && item.titleFr) {
                            displayTitle = item.titleFr;
                        }

                        const itemTypeKey = item.type.toLowerCase();
                        const displayType = langData.types[itemTypeKey] || item.type;

                        div.innerHTML = `
                            <span class="search-item-title">${displayTitle}</span>
                            <span class="search-item-type">${displayType}</span>
                        `;
                        div.addEventListener('click', (e) => {
                            searchResults.classList.remove('active');
                            searchInput.value = '';
                        });
                        searchResults.appendChild(div);
                    });
                    searchResults.classList.add('active');
                } else {
                    searchResults.classList.remove('active');
                }
            });

            // Close when clicking outside
            document.addEventListener('click', (e) => {
                if (!wrapper.contains(e.target)) {
                    searchResults.classList.remove('active');
                }
            });
        };

        // Setup all search wrappers on the page
        document.querySelectorAll('.search-wrapper').forEach(setupSearch);

        // 3. Language Switcher Logic (runs on all .lang-switcher instances on the page)
        const logoLink = document.querySelector('.logo a');
        let depth = 0;
        let pathToLangRoot = '';
        if (logoLink) {
            const href = logoLink.getAttribute('href');
            const matches = href.match(/\.\.\//g);
            depth = matches ? matches.length : 0;
            pathToLangRoot = href.replace('index.html', '');
        }

        let pathToSiteRoot = '';
        if (currentLang === 'en') {
            pathToSiteRoot = pathToLangRoot;
        } else {
            pathToSiteRoot = '../' + pathToLangRoot;
        }

        // Get current page filename relative to language root
        const segments = window.location.pathname.split('/').filter(Boolean);
        let relativePagePath = 'index.html';
        if (segments.length > 0) {
            const lastSegment = segments[segments.length - 1];
            if (lastSegment === 'nl' || lastSegment === 'fr' || lastSegment === 'he' || lastSegment === 'en') {
                relativePagePath = 'index.html';
            } else {
                const startIdx = Math.max(0, segments.length - (depth + 1));
                const pageSegments = segments.slice(startIdx);
                if (pageSegments.length > 0 && ['nl', 'fr', 'he', 'en'].includes(pageSegments[0])) {
                    pageSegments.shift();
                }
                relativePagePath = pageSegments.join('/') || 'index.html';
            }
        }

        document.querySelectorAll('.lang-switcher').forEach(switcher => {
            const langBtn = switcher.querySelector('.lang-btn');
            const langDropdown = switcher.querySelector('.lang-dropdown');
            if (!langBtn || !langDropdown) return;

            // Set current language display
            langBtn.querySelector('.lang-current').textContent = currentLang === 'he' ? 'עב' : currentLang.toUpperCase();

            // Update each option's href
            langDropdown.querySelectorAll('.lang-option').forEach(option => {
                const targetLang = option.getAttribute('data-lang');
                
                // Set active class
                if (targetLang === currentLang) {
                    option.classList.add('active');
                } else {
                    option.classList.remove('active');
                }

                // Calculate target relative URL
                let targetUrl = '';
                if (targetLang === 'en') {
                    targetUrl = pathToSiteRoot + relativePagePath;
                } else {
                    targetUrl = pathToSiteRoot + targetLang + '/' + relativePagePath;
                }
                
                option.setAttribute('href', targetUrl);
            });

            langBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const isExpanded = langBtn.getAttribute('aria-expanded') === 'true';
                langBtn.setAttribute('aria-expanded', !isExpanded);
                langDropdown.classList.toggle('active');
            });

            // Close when clicking outside
            document.addEventListener('click', (e) => {
                if (!switcher.contains(e.target)) {
                    langDropdown.classList.remove('active');
                    langBtn.setAttribute('aria-expanded', 'false');
                }
            });
        });
    }


    // 5. Historical Tooltip Logic
    const tooltipData = {
        'henry-iii': {
            image: 'images/brabant.jpg',
            en: {
                title: 'Henry III, Duke of Brabant',
                years: '(c. 1230–1261)',
                desc: 'was Duke of Brabant from 1248 until his death. A patron of the arts and a trouvère (poet-composer), he ruled during a period of growing political influence for Brabant. Shortly before his death, he signed a will containing a provision that would have expelled the Jews of Brabant unless they abandoned moneylending. The measure was never enforced, as he died two days later and his widow, Adelaide of Burgundy, acting as regent, did not implement the policy. Consequently, the Jewish communities of Brabant remained in the duchy.'
            },
            nl: {
                title: 'Hendrik III, Hertog van Brabant',
                years: '(ca. 1230–1261)',
                desc: 'was hertog van Brabant van 1248 tot zijn dood. Als beschermheer van de kunsten en trouvère (dichter-componist) regeerde hij in een periode van groeiende politieke invloed voor Brabant. Kort voor zijn dood ondertekende hij een testament met een bepaling die de Joden uit Brabant zou hebben verdreven, tenzij ze stopten met het uitlenen van geld. De maatregel werd nooit ten uitvoer gelegd, aangezien hij twee dagen later stierf en zijn weduwe, Aleidis van Bourgondië, die optrad als regentes, het beleid niet uitvoerde. Bijgevolg bleven de Joodse gemeenschappen van Brabant in het hertogdom.'
            },
            fr: {
                title: 'Henri III, duc de Brabant',
                years: '(v. 1230–1261)',
                desc: "fut duc de Brabant de 1248 jusqu'à sa mort. Protecteur des arts et trouvère (poète-compositeur), il régna durant une période d'influence politique croissante pour le Brabant. Peu avant sa mort, il signa un testament contenant une disposition qui aurait expulsé les Juifs du Brabant à moins qu'ils n'abandonnent le prêt d'argent. La mesure ne fut jamais appliquée, car il mourut deux jours plus tard et sa veuve, Adélaïde de Bourgogne, agissant en tant que régente, ne mit pas en œuvre cette politique. Par conséquent, les communautés juives du Brabant restèrent dans le duché."
            },
            he: {
                title: 'הנרי השלישי, דוכס בראבנט',
                years: '(1230–1261 בקירוב)',
                desc: 'היה דוכס בראבנט משנת 1248 ועד מותו. כפטרון האמנויות וטרובר (משורר-מלחין), הוא שלט בתקופה של השפעה פוליטית גוברת של בראבנט. זמן קצר לפני מותו, הוא חתם על צוואה המכילה הוראה שהייתה מגרשת את יהודי בראבנט אלא אם כן ינטשו את עיסוק ההלוואה בריבית. הגזירה מעולם לא נאכפה, כיוון שהוא נפטר כעבור יומיים ואלמנתו, אדלייד מבורגונדי, ששימשה כעוצרת, לא יישמה את המדיניות. כתוצאה מכך, הקהילות היהודיות של בראבנט נותרו בדוכסות.'
            }
        },
        'jacob-ben-jekuthiel': {
            image: '',
            en: {
                title: 'Jacob ben Jekuthiel',
                years: '(d. 1023)',
                desc: 'was a Jewish scholar from Rouen who became known for his efforts to protect Jewish communities during the persecutions in France and Lorraine around 1007. He traveled to Rome to petition Pope John XVII for intervention against anti-Jewish violence, securing papal support that helped halt the persecutions. After spending years in Rome and Lorraine, he accepted an invitation from Baldwin IV, Count of Flanders to settle in Arras, where he died shortly after arriving in 1023. Because Arras had no Jewish cemetery, he was buried in Reims.'
            },
            nl: {
                title: 'Jacob ben Jekuthiel',
                years: '(d. 1023)',
                desc: 'was een Joodse geleerde uit Rouen die bekend werd om zijn inspanningen om Joodse gemeenschappen te beschermen tijdens de vervolgingen in Frankrijk en Lotharingen rond 1007. Hij reisde naar Rome om paus Johannes XVII te verzoeken om tussenbeide te komen tegen het anti-Joodse geweld, waarmee hij pauselijke steun verwierf die hielp de vervolgingen te stoppen. Na jaren in Rome en Lotharingen te hebben doorgebracht, accepteerde hij een uitnodiging van Boudewijn IV, graaf van Vlaanderen om zich in Arras te vestigen, waar hij kort na zijn aankomst in 1023 stierf. Omdat Arras geen Joodse begraafplaats had, werd hij begraven in Reims.'
            },
            fr: {
                title: 'Jacob ben Jekuthiel',
                years: '(m. 1023)',
                desc: "était un érudit juif de Rouen qui s'est fait connaître pour ses efforts visant à protéger les communautés juives lors des persécutions en France et en Lorraine vers 1007. Il s'est rendu à Rome pour demander l'intervention du pape Jean XVII contre les violences anti-juives, obtenant un soutien papal qui a contribué à stopper les persécutions. Après avoir passé des années à Rome et en Lorraine, il accepta l'invitation de Baudouin IV, comte de Flandre, à s'installer à Arras, où il mourut peu après son arrivée en 1023. Arras n'ayant pas de cimetière juif, il fut enterré à Reims."
            },
            he: {
                title: 'יעקב בן יקותיאל',
                years: '(נפטר ב-1023)',
                desc: 'היה למדן יהודי מרואן שהתפרסם במאמציו להגן על הקהילות היהודיות במהלך הרדיפות בצרפת ובלורן בסביבות שנת 1007. הוא נסע לרומא כדי לבקש מהאפיפיור יוחנן השבעה עשר להתערב נגד האלימות האנטי-יהודית, והשיג תמיכה אפיפיורית שסייעה לעצור את הרדיפות. לאחר שבילה שנים ברומא ובלורן, נענה להזמנתו של בלדווין הרביעי, רוזן פלנדריה להתיישב באראס, שם נפטר זמן קצר לאחר הגעתו בשנת 1023. מכיוון שבאראס לא היה בית קברות יהודי, הוא נקבר בריימס.'
            }
        },
        'jozef-sterngold': {
            image: '',
            en: { title: 'Jozef Sterngold', years: '', desc: 'Jozef Sterngold was a key figure in the Belgian Jewish resistance (CDJ) during WWII, saving children and hiding refugees, and subsequently led the post-war rebuilding of Antwerp\'s Jewish institutions.' },
            nl: { title: 'Jozef Sterngold', years: '', desc: 'Jozef Sterngold was een sleutelfiguur in het Belgisch-joodse verzet (CDJ) tijdens de Tweede Wereldoorlog. Hij redde kinderen en hielp onderduikers, en leidde daarna de naoorlogse wederopbouw van joodse instellingen.' },
            fr: { title: 'Jozef Sterngold', years: '', desc: 'Jozef Sterngold fut une figure clé de la résistance juive belge (CDJ) pendant la guerre, sauvant des enfants et cachant des réfugiés, puis dirigea la reconstruction d\'après-guerre des institutions juives d\'Anvers.' },
            he: { title: 'יוזף שטרנגולד', years: '', desc: 'יוזף שטרנגולד היה דמות מפתח במחתרת היהודית בבלגיה (CDJ) במהלך מלחמת העולם השנייה, והציל ילדים ופליטים במקומות מסתור, ובהמשך הוביל את שיקום המוסדות היהודיים באנטוורפן לאחר המלחמה.' }
        },
        'april-1943-attack': {
            image: '',
            en: { title: 'The April 1943 Attack', years: '', desc: 'On April 19, 1943, three Belgian resistance members stopped the Twentieth Convoy transport train carrying Jewish deportees from Dossin Barracks to Auschwitz, enabling 233 prisoners to escape.' },
            nl: { title: 'De aanval van april 1943', years: '', desc: 'Op 19 april 1943 hielden drie Belgische verzetsleden de trein van het Twintigste Transport tegen, die joodse gedeporteerden van de Dossinkazerne naar Auschwitz vervoerde, waardoor 233 gevangenen konden ontsnappen.' },
            fr: { title: 'L\'attaque d\'avril 1943', years: '', desc: 'Le 19 avril 1943, trois résistants belges ont arrêté le train du XXe convoi transportant des déportés juifs de la caserne Dossin vers Auschwitz, permettant à 233 prisonniers de s\'échapper.' },
            he: { title: 'ההתקפה של אפריל 1943', years: '', desc: 'ב-19 באפריל 1943, שלושה חברי מחתרת בלגים עצרו את רכבת המשלוח של השיירה העשרים שהובילה מגורשים יהודים מקסרקטין דוסין לאושוויץ, ואפשרו ל-233 אסירים להימלט.' }
        },
        'dossin-barracks': {
            image: '',
            en: { title: 'Dossin Barracks', years: '', desc: '' },
            nl: { title: 'Kazerne Dossin', years: '', desc: '' },
            fr: { title: 'Caserne Dossin', years: '', desc: '' },
            he: { title: 'קסרקטין דוסין', years: '', desc: '' }
        },
        'vnv': {
            image: '',
            en: { title: 'VNV (Flemish National Union)', years: '', desc: '' },
            nl: { title: 'VNV (Vlaamse Nationale Unie)', years: '', desc: '' },
            fr: { title: 'VNV (Union nationale flamande)', years: '', desc: '' },
            he: { title: 'VNV (לאומית פלמית איחוד)', years: '', desc: '' }
        },
        'consistoire': {
            image: '',
            en: { title: 'Consistoire Central Israélite de Belgique', years: '', desc: '' },
            nl: { title: 'Consistoire Central Israélite de Belgique', years: '', desc: '' },
            fr: { title: 'Consistoire Central Israélite de Belgique', years: '', desc: '' },
            he: { title: 'Consistoire Central Israélite de Belgique', years: '', desc: '' }
        },
        'edict-of-tolerance': {
            image: '',
            en: { title: 'Edict of Tolerance', years: '', desc: '' },
            nl: { title: 'Edict van tolerantie', years: '', desc: '' },
            fr: { title: 'Édit de tolérance', years: '', desc: '' },
            he: { title: 'צו הסובלנות', years: '', desc: '' }
        },
        'bubonic-plague': {
            image: '',
            en: { title: 'Bubonic Plague', years: '', desc: '' },
            nl: { title: 'Builenpest', years: '', desc: '' },
            fr: { title: 'Peste bubonique', years: '', desc: '' },
            he: { title: 'הדבר הבובוני', years: '', desc: '' }
        },
        'baldwin-iv': {
            image: '',
            en: { title: 'Baldwin IV, Count of Flanders', years: '', desc: '' },
            nl: { title: 'Boudewijn IV, graaf van Vlaanderen', years: '', desc: '' },
            fr: { title: 'Baudouin IV, comte de Flandre', years: '', desc: '' },
            he: { title: 'בולדווין הרביעי, רוזן פלנדריה', years: '', desc: '' }
        },
        'red-star-line': {
            image: '',
            en: { title: 'Red Star Line', years: '', desc: 'The Red Star Line was a shipping line founded in 1871 operating between Antwerp and America. It served as a gateway to the New World for over two million passengers, including hundreds of thousands of Eastern European Jewish emigrants.' },
            nl: { title: 'Red Star Line', years: '', desc: 'De Red Star Line was een in 1871 opgerichte rederij tussen Antwerpen en Amerika. Het diende als toegangspoort tot de Nieuwe Wereld voor meer dan twee miljoen passagiers, onder wie honderdduizenden Oost-Europese joodse emigranten.' },
            fr: { title: 'Red Star Line', years: '', desc: 'La Red Star Line était une compagnie maritime fondée en 1871 reliant Anvers à l\'Amérique. Elle a servi de porte d\'entrée vers le Nouveau Monde pour plus de deux millions de passagers, dont des centaines de milliers d\'émigrants juifs d\'Europe de l\'Est.' },
            he: { title: 'רד סטאר ליין', years: '', desc: 'רד סטאר ליין הייתה חברת ספנות שנוסדה בשנת 1871 וקישרה בין אנטוורפן לאמריקה. היא שימשה שער לעולם החדש עבור למעלה משני מיליון נוסעים, בהם מאות אלפי מהגרים יהודים ממזרח אירופה.' }
        },
        'antwerp-pogrom': {
            image: '',
            en: { title: 'Antwerp Pogrom', years: '', desc: 'The Antwerp Pogrom occurred on Easter Monday, April 14, 1941, when violent pro-Nazi collaborators attacked the Jewish quarter, setting fire to the Eisenmann and Van Den Nestlei synagogues and assaulting Jewish residents.' },
            nl: { title: 'Antwerpse pogrom', years: '', desc: 'De Antwerpse Pogrom vond plaats op paasmaandag 14 april 1941, toen pro-nazicollaborateurs de joodse wijk aanvielen, de synagogen Eisenmann en Van Den Nestlei in brand staken en joodse bewoners mishandelden.' },
            fr: { title: 'Pogrom d\'Anvers', years: '', desc: 'Le pogrom d\'Anvers a eu lieu le lundi de Pâques 14 avril 1941, lorsque des collaborateurs pro-nazis ont attaqué le quartier juif, incendiant les synagogues Eisenmann et Van Den Nestlei et agressant des résidents juifs.' },
            he: { title: 'פוגרום אנטוורפן', years: '', desc: 'פוגרום אנטוורפן התרחש ביום שני של פסחא, 14 באפריל 1941, כאשר משתפי פעולה פרו-נאצים תקפו את הרובע היהודי, הציתו את בתי הכנסת אייזנמן וואן דן נסטליי ותקפו תושבים יהודים.' }
        },
        'belgian-revolution-1830': {
            image: '',
            en: { title: 'Belgian Revolution', years: '', desc: 'The Belgian Revolution of 1830 led to the secession of the southern provinces from the Netherlands, establishing an independent Kingdom of Belgium. For the Jewish community, the 1831 Constitution brought full civic emancipation and official state recognition of Judaism.' },
            nl: { title: 'Belgische Revolutie', years: '', desc: 'De Belgische Revolutie van 1830 leidde tot de afscheiding van de zuidelijke provincies van de Nederlanden, waardoor een onafhankelijk België ontstond. Voor de joodse gemeenschap bracht de grondwet van 1831 volledige burgerlijke emancipatie en staatserkenning.' },
            fr: { title: 'Révolution belge', years: '', desc: 'La Révolution belge de 1830 a conduit à la sécession des provinces du Sud des Pays-Bas, créant une Belgique indépendante. Pour la communauté juive, la Constitution de 1831 a apporté une pleine émancipation civique et la reconnaissance de l\'État.' },
            he: { title: 'המהפכה הבלגית', years: '', desc: 'המהפכה הבלגית של 1830 הובילה לפרישת המחוזות הדרומיים מארצות השפלה ולהקמת בלגיה העצמאית. עבור הקהילה היהודית, חוקת 1831 הביאה לאמנציפציה אזרחית מלאה ולהכרה רשמית ביהדות על ידי המדינה.' }
        },
        'hollandse-synagoge': {
            image: '',
            en: { title: 'Hollandse Synagoge', years: '', desc: '' },
            nl: { title: 'Hollandse Synagoge', years: '', desc: '' },
            fr: { title: 'Synagogue Hollandse', years: '', desc: '' },
            he: { title: 'בית הכנסת של הולנד', years: '', desc: '' }
        },
        'romi-goldmuntz-synagogue': {
            image: '',
            en: { title: 'Romi Goldmuntz Synagogue', years: '', desc: '' },
            nl: { title: 'Romi Goldmuntz-synagoge', years: '', desc: '' },
            fr: { title: 'Synagogue Romi Goldmuntz', years: '', desc: '' },
            he: { title: 'בית הכנסת רומי גולדמונץ', years: '', desc: '' }
        },
        'jesode-hatorah': {
            image: '',
            en: { title: 'Jesode Hatorah', years: '', desc: 'Founded in 1895, Jesode Hatorah is the oldest Jewish day school in Antwerp. Closed during WWII and reopened in May 1945, it today serves as a large educational cornerstone for the Haredi community.' },
            nl: { title: 'Jesode Hatorah', years: '', desc: 'Jesode Hatorah, opgericht in 1895, is de oudste joodse dagschool in Antwerpen. Gesloten tijdens de Tweede Wereldoorlog en heropend in mei 1945, fungeert het vandaag als een grote onderwijshoeksteen voor de Haredi-gemeenschap.' },
            fr: { title: 'Jesode Hatora', years: '', desc: 'Fondée en 1895, Jesode Hatorah est la plus ancienne école juive d\'Anvers. Fermée pendant la Seconde Guerre mondiale et rouverte en mai 1945, elle est aujourd\'hui un pilier éducatif majeur pour la communauté Haredi.' },
            he: { title: 'ישודה התורה', years: '', desc: 'יסודי התורה, שנוסד בשנת 1895, הוא בית הספר היומי היהודי הוותיק ביותר באנטוורפן. הוא נסגר במהלך מלחמת העולם השנייה ונפתח מחדש במאי 1945, וכיום משמש כאבן יסוד חינוכית גדולה לקהילה החרדית.' }
        },
        'tachkemoni': {
            image: '',
            en: { title: 'Tachkemoni', years: '', desc: 'Founded in 1920, the Tachkemoni school in Antwerp was established under the Religious Zionist Mizrachi movement, combining modern Hebrew, Zionist philosophy, traditional religious texts, and secular studies.' },
            nl: { title: 'Tachkemoni', years: '', desc: 'De in 1920 opgerichte Tachkemoni-school in Antwerpen werd opgezet onder de religieus-zionistische Mizrachi-beweging en combineert modern Hebreeuws, zionistische filosofie, religieuze teksten en seculiere studies.' },
            fr: { title: 'Tachkémoni', years: '', desc: 'Fondée en 1920, l\'école Tachkemoni d\'Anvers a été créée sous l\'égide du mouvement sioniste religieux Mizrachi, combinant l\'hébreu moderne, la philosophie sioniste, les textes religieux et les études profanes.' },
            he: { title: 'תחכמוני', years: '', desc: 'בית ספר תחכמוני באנטוורפן, שנוסד בשנת 1920, הוקם מטעם תנועת המזרחי (הציונות הדתית), ומשלב עברית מודרנית, פילוסופיה ציונית, לימודי קודש ולימודי חול.' }
        },
        'heide': {
            image: 'images/old-heide-synagogue.jpeg',
            en: { title: 'Heide, Kalmthout', years: '(Interwar – Present)', desc: 'Forested district 20 km north of Antwerp that became a major interwar Jewish summer resort and residential community (700+ registered residents, 1930–1942), home to Belgium’s only surviving rural synagogue and Yeshivat Eitz Chaim.' },
            nl: { title: 'Heide, Kalmthout', years: '(Interbellum – Heden)', desc: 'Bosrijke wijk op 20 km ten noorden van Antwerpen die in het interbellum uitgroeide tot een bloeiende Joodse vakantie- en woongemeenschap (700+ ingeschreven inwoners, 1930–1942), met de enige bewaard gebleven plattelandssynagoge van België en Jesjiva Ets Chajiem.' },
            fr: { title: 'Heide, Kalmthout', years: '(Entre-deux-guerres – Présent)', desc: 'Quartier boisé à 20 km au nord d’Anvers devenu un important lieu de villégiature et de résidence juive durant l’entre-deux-guerres (plus de 700 résidents enregistrés, 1930–1942), abritant la seule synagogue rurale conservée de Belgique et la Yeshiva Ets Chaim.' },
            he: { title: 'היידה, קלמטהאוט', years: '(בין המלחמות – כיום)', desc: 'רובע מיוער כ-20 ק"מ מצפון לאנטוורפן שהפך בין שתי מלחמות העולם לעיירת נופש וקהילה יהודית תוססת (מעל 700 תושבים רשומים, 1930–1942), ובה בית הכנסת הכפרי היחיד ששרד בבלגיה וישיבת עץ חיים.' }
        },
        'yeshivat-heide': {
            image: 'images/1938.%20yeshiva%20heide.PNG',
            en: { title: 'Yeshivat Eitz Chaim (Heide)', years: '(est. August 1929)', desc: 'Belgium’s first higher Talmudic academy, founded in August 1929 in Heide, Kalmthout. Led by Rosh Yeshiva Rabbi Shraga Feivel Shapira, it grew to 120–140 students before the Holocaust and was later re-established in Kapellen (1946) and Wilrijk (1961).' },
            nl: { title: 'Jesjiva Ets Chajiem (Heide)', years: '(opgericht augustus 1929)', desc: 'De eerste Talmoedhogeschool van België, opgericht in augustus 1929 in Heide, Kalmthout. Onder leiding van Rosj Jesjiva Rabbijn Shraga Feivel Shapira groeide zij tot 120–140 studenten vóór de Holocaust en werd zij voortgezet in Kapellen (1946) en Wilrijk (1961).' },
            fr: { title: 'Yeshiva Ets Chaim (Heide)', years: '(fondée en août 1929)', desc: 'Première académie talmudique supérieure de Belgique, fondée en août 1929 à Heide, Kalmthout. Dirigée par le rabbin Shraga Feivel Shapira, elle compta 120 à 140 élèves avant la Shoah et fut rétablie à Kapellen (1946) puis à Wilrijk (1961).' },
            he: { title: 'ישיבת עץ חיים (היידה)', years: '(נוסדה באוגוסט 1929)', desc: 'הישיבה הגבוהה הראשונה בבלגיה, שנוסדה באוגוסט 1929 בהיידה שבקלמטהאוט. בראשות הרב שרגא פייבל שפירא הי"ד מנתה כ-120–140 תלמידים לפני השואה, ולאחר המלחמה חודשה בקאפלן (1946) ובווילרייק (1961).' }
        },
        'heide-students': {
            image: 'images/1938.%20yeshiva%20heide.PNG',
            en: { title: 'Students of Yeshivat Eitz Chaim – Heide', years: '(Ongoing Register)', desc: 'Standalone searchable archival register reconstructing the documented student population of Yeshivat Eitz Chaim in Heide (1929–1940), including biographies, wartime fates, photographs, and source citations.' },
            nl: { title: 'Studenten van Jesjiva Ets Chajiem – Heide', years: '(Lopend Register)', desc: 'Zelfstandig doorzoekbaar historisch register dat de gedocumenteerde studentenpopulatie van Jesjiva Ets Chajiem in Heide (1929–1940) reconstrueert, inclusief biografieën, oorlogslot en archiefbronnen.' },
            fr: { title: 'Élèves de la Yeshiva Ets Chaim – Heide', years: '(Registre en cours)', desc: 'Registre historique indépendant et consultable reconstituant la population étudiante documentée de la Yeshiva Ets Chaim à Heide (1929–1940), leurs parcours pendant la guerre et leurs sources.' },
            he: { title: 'מאגר תלמידי ישיבת עץ חיים – היידה', years: '(מחקר מתמשך)', desc: 'מאגר מידע היסטורי עצמאי וניתן לחיפוש המשחזר את רשימת תלמידי ישיבת עץ חיים בהיידה (1929–1940), תולדות חייהם, גורלם בשואה ותצלומיהם.' }
        },
        'synagogue-heide': {
            image: 'images/synagoge_heide_kalmthout.jpeg',
            en: { title: 'The Synagogue of Heide', years: '(Built 1927–1928; Inaugurated 1929)', desc: 'Located at Leopoldstraat 58, Kalmthout, designed by Jan Frans Beirens and funded primarily by Mendel Kornreich with eight co-founders. Belgium’s only surviving rural synagogue, protected as a monument since 2007 and preserved by VZW Synagoge Heide.' },
            nl: { title: 'De Synagoge van Heide', years: '(Gebouwd 1927–1928; Ingewijd 1929)', desc: 'Gelegen aan de Leopoldstraat 58 in Kalmthout, ontworpen door Jan Frans Beirens en vooral gefinancierd door Mendel Kornreich met acht mede-oprichters. De enige bewaard gebleven plattelandssynagoge van België, beschermd monument sinds 2007.' },
            fr: { title: 'La Synagogue de Heide', years: '(Construite 1927–1928 ; Inaugurée 1929)', desc: 'Située Leopoldstraat 58 à Kalmthout, conçue par Jan Frans Beirens et financée principalement par Mendel Kornreich et huit cofondateurs. Seule synagogue rurale conservée de Belgique, monument protégé depuis 2007.' },
            he: { title: 'בית הכנסת של היידה', years: '(נבנה 1927–1928; נחנך 1929)', desc: 'ממוקם ברחוב לאופולד 58 בקלמטהאוט, תוכנן בידי יאן פראנס בירנס ומומן בעיקר על ידי מנדל קורנרייך ושמונה שותפים. בית הכנסת הכפרי היחיד ששרד בבלגיה ומוכרז כאנדרטה מוגנת משנת 2007.' }
        },
        'heide-synagogue': {
            image: 'images/synagoge_heide_kalmthout.jpeg',
            en: { title: 'The Synagogue of Heide', years: '(Built 1927–1928; Inaugurated 1929)', desc: 'Located at Leopoldstraat 58, Kalmthout, designed by Jan Frans Beirens and funded primarily by Mendel Kornreich with eight co-founders. Belgium’s only surviving rural synagogue, protected as a monument since 2007.' },
            nl: { title: 'De Synagoge van Heide', years: '(Gebouwd 1927–1928; Ingewijd 1929)', desc: 'Gelegen aan de Leopoldstraat 58 in Kalmthout, ontworpen door Jan Frans Beirens en vooral gefinancierd door Mendel Kornreich met acht mede-oprichters. De enige bewaard gebleven plattelandssynagoge van België.' },
            fr: { title: 'La Synagogue de Heide', years: '(Construite 1927–1928 ; Inaugurée 1929)', desc: 'Située Leopoldstraat 58 à Kalmthout, conçue par Jan Frans Beirens et financée principalement par Mendel Kornreich. Seule synagogue rurale conservée de Belgique, monument protégé depuis 2007.' },
            he: { title: 'בית הכנסת של היידה', years: '(נבנה 1927–1928; נחנך 1929)', desc: 'בית הכנסת ברחוב לאופולד 58 בקלמטהאוט, יוזמת מנדל קורנרייך ושמונה שותפים. בית הכנסת הכפרי היחיד ששרד בבלגיה ומוכרז כאנדרטה מוגנת משנת 2007.' }
        },
        'jewish-life-in-heide': {
            image: 'images/old-heide-synagogue.jpeg',
            en: { title: 'Jewish Life in Heide, Kalmthout', years: '(1920s – 1942)', desc: 'Community history of interwar Heide: daily railway commuting to Antwerp’s diamond district, kosher hotels and pensions (Pension Brunner, Acaciahof, Villa Felicie Helene, Hotel Meyer), and documented Jewish families including Kornreich, Orgel, and Luftig.' },
            nl: { title: 'Joods Leven in Heide, Kalmthout', years: '(Jaren 1920 – 1942)', desc: 'Gemeenschapsgeschiedenis van Heide tijdens het interbellum: de spoorlijn naar de Antwerpse diamantwijk, koosjere pensions en hotels (Pension Brunner, Acaciahof, Villa Felicie Helene, Hotel Meyer) en gedocumenteerde families waaronder Kornreich, Orgel en Luftig.' },
            fr: { title: 'Vie juive à Heide, Kalmthout', years: '(Années 1920 – 1942)', desc: 'Histoire communautaire de Heide durant l’entre-deux-guerres : navettes ferroviaires vers Anvers, hôtels et pensions cacher (Pension Brunner, Acaciahof, Villa Felicie Helene, Hôtel Meyer) et familles documentées dont Kornreich, Orgel et Luftig.' },
            he: { title: 'חיי הקהילה היהודית בהיידה', years: '(שנות ה-20 – 1942)', desc: 'ההיסטוריה הקהילתית של היידה: קו הרכבת לאנטוורפן, מלונות ופנסיונים כשרים (פנסיון ברונר, אקאציהוף, וילה פליסי הלן, מלון מאייר) ומשפחות הקהילה כולל קורנרייך, אורגל ולופטיג.' }
        },
        'heide-testimonies': {
            image: 'images/1938.%20yeshiva%20heide.PNG',
            en: { title: 'Personal Testimonies & Family Histories – Heide', years: '(Oral & Written Accounts)', desc: 'First-hand human accounts of Jewish Heide and Yeshivat Eitz Chaim, including David Susskind’s video interview, Daisy Lieberman’s childhood recollections, Sonia Fischler’s testimony on Rabbi Shapira, and archival memoir leads.' },
            nl: { title: 'Persoonlijke Getuigenissen – Heide', years: '(Mondelinge & Schriftelijke Bronnen)', desc: 'Eerstepersoonsgetuigenissen uit Joods Heide en Jesjiva Ets Chajiem, waaronder de video-opname van David Susskind, jeugdherinneringen van Daisy Lieberman, de getuigenis van Sonia Fischler en lopend memoires-onderzoek.' },
            fr: { title: 'Témoignages et histoires familiales – Heide', years: '(Récits oraux et écrits)', desc: 'Témoignages de première main sur la vie juive à Heide et la Yeshiva Ets Chaim : entretien vidéo de David Susskind, souvenirs de Daisy Lieberman, récit de Sonia Fischler et pistes de recherche archivistique.' },
            he: { title: 'עדויות אישיות וזיכרונות משפחה – היידה', years: '(עדויות שבעל פה ובכתב)', desc: 'עדויות ממקור ראשון מיהדות היידה וישיבת עץ חיים, בהן עדות הווידאו של דוד זוסקינד, זיכרונות דייזי ליברמן, עדות סוניה פישלר וכיוון המחקר על יהודה יונה רייך.' }
        },
        'heide-victims': {
            image: 'images/dossin-courtyard.jpg',
            en: { title: 'Heide-Kalmthout Holocaust Victims Database', years: '(1942–1944)', desc: 'Memorial register documenting the 40 Jewish residents of Kalmthout who were deported and murdered in the Holocaust (out of approx. 230 registered wartime residents), along with survivor Lea Orgel, organized by family.' },
            nl: { title: 'Heide-Kalmthout Holocaust Slachtoffers Databank', years: '(1942–1944)', desc: 'Herdenkingsregister met de 40 Joodse inwoners van Kalmthout die tijdens de Holocaust werden gedeporteerd en vermoord (op ca. 230 ingeschreven inwoners), evenals overlevende Lea Orgel, gerangschikt per familie.' },
            fr: { title: 'Victimes de la Shoah de Heide-Kalmthout', years: '(1942–1944)', desc: 'Registre mémoriel documentant les 40 résidents juifs de Kalmthout déportés et assassinés durant la Shoah (sur environ 230 résidents enregistrés), ainsi que la survivante Lea Orgel, regroupés par famille.' },
            he: { title: 'מאגר קורבנות השואה של היידה-קלמטהאוט', years: '(1942–1944)', desc: 'מאגר הנצחה המתעד את 40 התושבים היהודים מקלמטהאוט שגורשו ונרצחו בשואה (מתוך כ-230 תושבים רשומים), לצד הניצולה לאה אורגל, בחלוקה למשפחות.' }
        },
        'yeshivat-wilrijk': {
            image: 'images/yeshive%20wilrijk.jpg',
            en: { title: 'Yeshivat Wilrijk (Yeshivas Eitz Chaim)', years: '(Relocated 1961 – Present)', desc: 'Lithuanian-style Orthodox yeshiva on Steytelinckstraat in Wilrijk, Antwerp, serving as the direct postwar continuation of the pre-war Yeshivat Eitz Chaim originally founded in Heide in 1929.' },
            nl: { title: 'Yeshivat Wilrijk (Jesjiva Ets Chajiem)', years: '(Sinds 1961 – Heden)', desc: 'Orthodoxe jesjiva in Litouwse traditie aan de Steytelinckstraat in Wilrijk (Antwerpen), de rechtstreekse naoorlogse voortzetting van de in 1929 in Heide opgerichte Jesjiva Ets Chajiem.' },
            fr: { title: 'Yeshivat Wilrijk (Yeshiva Ets Chaim)', years: '(Depuis 1961 – Présent)', desc: 'Yeshiva orthodoxe de tradition lituanienne située à Wilrijk (Anvers), continuation directe d’après-guerre de la Yeshiva Ets Chaim fondée à Heide en 1929.' },
            he: { title: 'ישיבת ווילרייק (ישיבת עץ חיים)', years: '(משנת 1961 – כיום)', desc: 'ישיבה גבוהה בסגנון ליטאי ברובע ווילרייק שבאנטוורפן, המהווה את ההמשך הישיר לאחר השואה של ישיבת עץ חיים שנוסדה בהיידה בשנת 1929.' }
        },
        'rabbi-shraga-feivel-shapira': {
            image: 'images/rabbi-shraga-feivel-shapiro.png',
            en: { title: 'Rabbi Shraga Feivel Shapira', years: '(1901 – c. 1942)', desc: 'Alumnus of the Kelm Talmud Torah and founding Rosh Yeshiva of Yeshivat Eitz Chaim in Heide (recorded in Belgian files as Faivelis Sapiro). Refused to abandon his students during the Nazi occupation, was betrayed in 1942, and perished in the Holocaust.' },
            nl: { title: 'Rabbijn Shraga Feivel Shapira', years: '(1901 – ca. 1942)', desc: 'Leerling van de Talmoed Tora van Kelm en eerste Rosj Jesjiva van Jesjiva Ets Chajiem in Heide (in Belgische archieven Faivelis Sapiro). Weigerde zijn studenten te verlaten, werd in 1942 verraden en kwam om in de Holocaust.' },
            fr: { title: 'Rabbin Shraga Feivel Shapira', years: '(1901 – env. 1942)', desc: 'Ancien élève du Talmud Torah de Kelm et premier Rosh Yeshiva de la Yeshiva Ets Chaim à Heide (Faivelis Sapiro). Il refusa d’abandonner ses élèves sous l’occupation, fut trahi en 1942 et périt dans la Shoah.' },
            he: { title: 'הרב שרגא פייבל שפירא הי"ד', years: '(1901 – 1942 בקירוב)', desc: 'חניך תלמוד תורה קלם וראש הישיבה המייסד של ישיבת עץ חיים בהיידה. סירב לנטוש את תלמידיו תחת הכיבוש הנאצי, הוסגר ב-1942 ונספה בשואה יחד עם עשרות מתלמידיו.' }
        },
        'rav-dovid-moshe-lieberman': {
            image: 'images/rav-lieberman.jpg',
            en: { title: 'Rav Dovid Moshe Lieberman', years: '(1925–2022)', desc: 'Former student of Yeshivat Eitz Chaim in Heide (entered at age 10; photographed in the 1938 cohort). Survived the Holocaust and served for decades as Chief Rabbi and Av Beit Din of Antwerp’s Shomrei Hadass community and co-founder of the Rabbinical Centre of Europe.' },
            nl: { title: 'Rabbijn Dovid Moshe Lieberman', years: '(1925–2022)', desc: 'Oud-student van Jesjiva Ets Chajiem in Heide (opgenomen op 10-jarige leeftijd; afgebeeld op de groepsfoto van 1938). Overleefde de Holocaust en diende decennialang als opperrabbijn en Av Beit Din van Shomrei Hadass in Antwerpen.' },
            fr: { title: 'Rabbin Dovid Moshe Lieberman', years: '(1925–2022)', desc: 'Ancien élève de la Yeshiva Ets Chaim de Heide (entré à l’âge de 10 ans ; présent sur la photo de 1938). Survivant de la Shoah, il fut pendant des décennies grand rabbin de la communauté Shomrei Hadass d’Anvers.' },
            he: { title: 'הרב דוד משה ליברמן', years: '(1925–2022)', desc: 'מתלמידי ישיבת עץ חיים בהיידה (נכנס בגיל עשר ומופיע בתצלום 1938). שרד את השואה וכיהן במשך עשורים כרבה הראשי ואב בית הדין של קהילת שומרי הדת באנטוורפן וממייסדי מרכז רבני אירופה.' }
        },
        'rabbi-chaim-kreiswirth': {
            image: 'images/rabbi-chaim-kreiswirth.jpg',
            en: { title: 'Rabbi Chaim Kreiswirth', years: '(1918–2001)', desc: 'Distinguished Chief Rabbi of Antwerp’s Machsike Hadass community who played a pivotal role in rebuilding postwar Orthodox life and strengthening Yeshivat Eitz Chaim in Wilrijk, appointing Rabbi Yehuda Aryeh Trager as Rosh Yeshiva in 1962.' },
            nl: { title: 'Rabbijn Chaim Kreiswirth', years: '(1918–2001)', desc: 'Gerenommeerd opperrabbijn van de Antwerpse gemeenschap Machsike Hadass, die een sleutelrol speelde in de naoorlogse versterking van Jesjiva Ets Chajiem in Wilrijk en in 1962 Rabbijn Yehuda Aryeh Trager benoemde.' },
            fr: { title: 'Rabbin Chaim Kreiswirth', years: '(1918–2001)', desc: 'Éminent grand rabbin de la communauté Machsike Hadass d’Anvers, acteur majeur de la renaissance d’après-guerre de la Yeshiva Ets Chaim à Wilrijk, où il nomma le rabbin Yehuda Aryeh Trager en 1962.' },
            he: { title: 'הרב חיים קרייזווירט', years: '(1918–2001)', desc: 'גאב"ד קהילת מחזיקי הדת באנטוורפן, אשר מילא תפקיד מרכזי בחיזוק ישיבת עץ חיים בווילרייק לאחר השואה ומינה את הרב יהודה אריה טרגר לראש הישיבה בשנת 1962.' }
        },
        'rabbi-yehuda-aryeh-treger': {
            image: 'images/Rabbi%20Yehuda%20Aryeh%20Treger.jpg',
            en: { title: 'Rabbi Yehuda Aryeh Trager', years: '(1933–2015)', desc: 'Appointed Rosh Yeshiva of Yeshivas Eitz Chaim in Wilrijk in 1962 by Chief Rabbi Chaim Kreiswirth, leading the postwar continuation of Yeshivat Heide for more than fifty years.' },
            nl: { title: 'Rabbijn Yehuda Aryeh Trager', years: '(1933–2015)', desc: 'In 1962 door opperrabbijn Chaim Kreiswirth benoemd tot Rosj Jesjiva van Jesjiva Ets Chajiem in Wilrijk, waar hij meer dan vijftig jaar de naoorlogse voortzetting van Jesjiva Heide leidde.' },
            fr: { title: 'Rabbin Yehuda Aryeh Trager', years: '(1933–2015)', desc: 'Nommé Rosh Yeshiva de la Yeshiva Ets Chaim à Wilrijk en 1962 par le grand rabbin Chaim Kreiswirth, dirigeant pendant plus de cinquante ans la continuation de la Yeshiva de Heide.' },
            he: { title: 'הרב יהודה אריה טרגר', years: '(1933–2015)', desc: 'מונה בשנת 1962 בידי הגאב"ד הרב חיים קרייזווירט לראש ישיבת עץ חיים בווילרייק, והנהיג את המשך ישיבת היידה במשך למעלה מחמישים שנה.' }
        },
        'daisy-lieberman-childhood-antwerp': {
            image: 'images/Daisy%20-%20Antwerp-Prewar.jpg',
            en: { title: 'Daisy Lieberman: Memories of Pre-War Antwerp & Heide', years: '(Childhood Recollections)', desc: 'First-hand memories of Jewish life in pre-war Antwerp and summer stays in Heide—including daily railway commuting, kosher food deliveries, Shabbat without an eruv, and Josef Lieberman’s role in building the Heide Synagogue.' },
            nl: { title: 'Daisy Lieberman: Herinneringen aan Antwerpen & Heide', years: '(Jeugdherinneringen)', desc: 'Eerstepersoonsherinneringen aan het vooroorlogse Joodse leven in Antwerpen en zomers in Heide, met dagelijkse treinreizen, koosjere leveringen, Sjabbat zonder eroev en de bouw van de synagoge.' },
            fr: { title: 'Daisy Lieberman : Souvenirs d’Anvers et de Heide', years: '(Souvenirs d’enfance)', desc: 'Souvenirs de première main de la vie juive à Anvers avant-guerre et des étés à Heide : navettes ferroviaires, livraisons cacher, Chabbat sans érouv et construction de la synagogue.' },
            he: { title: 'דייזי ליברמן: זיכרונות מאנטוורפן ומהיידה', years: '(זיכרונות ילדות)', desc: 'זיכרונות ממקור ראשון מהחיים היהודיים באנטוורפן שלפני השואה ומחופשות הקיץ בהיידה: הנסיעה היומית ברכבת, משלוחי מזון כשר, שבת ללא עירוב ובניית בית הכנסת.' }
        },
        'student-lieberman-dovid-moshe': {
            image: 'images/rav-lieberman.jpg',
            en: { title: 'Dovid Moshe Lieberman (Student Profile)', years: '(1925–2022 · Survived)', desc: 'Born in Cologne and raised in Antwerp; entered Yeshivat Eitz Chaim in Heide at age 10 under Rabbi Shraga Feivel Shapira and appears in the 1938 group photograph. Later Chief Rabbi of Shomrei Hadass in Antwerp.' },
            nl: { title: 'Dovid Moshe Lieberman (Studentenprofiel)', years: '(1925–2022 · Overleefd)', desc: 'Geboren in Keulen, opgegroeid in Antwerpen; studeerde vanaf zijn 10e aan Jesjiva Ets Chajiem in Heide en staat op de foto van 1938. Later opperrabbijn van Shomrei Hadass in Antwerpen.' },
            fr: { title: 'Dovid Moshe Lieberman (Profil d’élève)', years: '(1925–2022 · A survécu)', desc: 'Né à Cologne et élevé à Anvers ; entré à la Yeshiva Ets Chaim de Heide à l’âge de 10 ans et identifié sur la photo de 1938. Devenu grand rabbin de Shomrei Hadass à Anvers.' },
            he: { title: 'דוד משה ליברמן (פרופיל תלמיד)', years: '(1925–2022 · שרד)', desc: 'יליד קלן שגדל באנטוורפן; החל ללמוד בישיבת עץ חיים בהיידה בגיל עשר ומופיע בתצלום 1938. לימים רבה הראשי של קהילת שומרי הדת באנטוורפן.' }
        },
        'student-susskind-david': {
            image: 'images/1938.%20yeshiva%20heide.PNG',
            en: { title: 'David Susskind (Student Profile)', years: '(1925–2011 · Escaped to Switzerland)', desc: 'Antwerp-born former student of Yeshivat Eitz Chaim in Heide who escaped to Switzerland during the Holocaust. Later founded the CCLJ in Brussels and recorded an important video testimony on pre-war life at Yeshivat Heide.' },
            nl: { title: 'David Susskind (Studentenprofiel)', years: '(1925–2011 · Gevlucht naar Zwitserland)', desc: 'In Antwerpen geboren oud-student van Jesjiva Ets Chajiem in Heide, die tijdens de Holocaust naar Zwitserland vluchtte. Oprichter van het CCLJ in Brussel en auteur van een videogetuigenis over de jesjiva.' },
            fr: { title: 'David Susskind (Profil d’élève)', years: '(1925–2011 · Échappé en Suisse)', desc: 'Ancien élève anversois de la Yeshiva Ets Chaim de Heide, réfugié en Suisse pendant la Shoah. Fondateur du CCLJ à Bruxelles, auteur d’un précieux témoignage vidéo sur la yeshiva.' },
            he: { title: 'דוד זוסקינד (פרופיל תלמיד)', years: '(1925–2011 · נמלט לשווייץ)', desc: 'יליד אנטוורפן שלמד בישיבת עץ חיים בהיידה ונמלט לשווייץ בשואה. לימים ממנהיגי יהדות בלגיה ומייסד ה-CCLJ בבריסל, שהותיר עדות מצולמת על הישיבה.' }
        },
        'student-reich-judah-jonah': {
            image: 'images/1938.%20yeshiva%20heide.PNG',
            en: { title: 'Judah Jonah Reich (Student Profile)', years: '(1920–2007 · Escaped Belgium)', desc: 'Born in Manchester, England; identified seated far right ("J. Reich") in the 1938 Yeshivat Eitz Chaim photograph. Escaped Belgium during WWII; his story is documented in a memoir by his daughter, Rivka Hershowitz (Ginzach Kiddush Hashem).' },
            nl: { title: 'Judah Jonah Reich (Studentenprofiel)', years: '(1920–2007 · Ontsnapt uit België)', desc: 'Geboren in Manchester; geïdentificeerd uiterst rechts op de voorste rij ("J. Reich") op de jesjivafoto van 1938. Ontsnapte tijdens WO II uit België; beschreven in een memoires van zijn dochter Rivka Hershowitz.' },
            fr: { title: 'Judah Jonah Reich (Profil d’élève)', years: '(1920–2007 · Échappé de Belgique)', desc: 'Né à Manchester ; identifié au premier rang à droite (« J. Reich ») sur la photo de 1938. Échappé de Belgique durant la guerre ; son parcours est documenté par sa fille Rivka Hershowitz.' },
            he: { title: 'יהודה יונה רייך (פרופיל תלמיד)', years: '(1920–2007 · נמלט מבלגיה)', desc: 'נולד במנצ׳סטר; מזוהה בקצה הימני של השורה הראשונה ("J. Reich") בתצלום 1938 של ישיבת היידה. נמלט מבלגיה במלחמה וקורותיו תועדו בזיכרונות בתו רבקה הרשוביץ (גנזך קידוש השם).' }
        },
        'testimonies': {
            image: '',
            en: { title: 'Antwerp Holocaust Testimonies', years: '(Oral & Written Archive)', desc: 'Collection of personal stories, video and audio interviews, and written accounts from Holocaust survivors, witnesses, and families from Antwerp and surrounding communities.' },
            nl: { title: 'Holocaust Getuigenissen Antwerpen', years: '(Mondeling & Schriftelijk Archief)', desc: 'Verzameling persoonlijke verhalen, video- en audio-interviews en geschreven getuigenissen van Holocaustoverlevenden en gezinnen uit Antwerpen en omgeving.' },
            fr: { title: 'Témoignages de la Shoah à Anvers', years: '(Archives orales et écrites)', desc: 'Collection de récits personnels, d’entretiens vidéo et audio et de témoignages écrits de survivants et de familles juives d’Anvers.' },
            he: { title: 'עדויות מהשואה באנטוורפן', years: '(ארכיון שבעל פה ובכתב)', desc: 'אוסף סיפורים אישיים, ראיונות וידאו ואודיו ועדויות כתובות של ניצולי שואה, עדים ובני משפחות מאנטוורפן והסביבה.' }
        },
        'history': {
            image: 'images/background-archives.jpg',
            en: { title: 'Full History of Jewish Antwerp', years: '(Medieval – Modern Era)', desc: 'Chronological history of Jewish life in Antwerp and the surrounding region across seven centuries, from medieval Brabant through the interwar golden age, the Holocaust, and postwar rebuilding.' },
            nl: { title: 'Volledige Geschiedenis van Joods Antwerpen', years: '(Middeleeuwen – Heden)', desc: 'Chronologische geschiedenis van het Joodse leven in Antwerpen en omgeving over zeven eeuwen, van middeleeuws Brabant tot het interbellum, de Holocaust en de naoorlogse heropbouw.' },
            fr: { title: 'Histoire complète de l’Anvers juif', years: '(Moyen Âge – Époque moderne)', desc: 'Histoire chronologique de la vie juive à Anvers et sa région sur sept siècles, du Brabant médiéval à l’entre-deux-guerres, la Shoah et la reconstruction d’après-guerre.' },
            he: { title: 'ההיסטוריה המלאה של יהדות אנטוורפן', years: '(ימי הביניים – העת החדשה)', desc: 'היסטוריה כרונולוגית של החיים היהודיים באנטוורפן והסביבה לאורך שבע מאות שנים, מימי הביניים ועד תקופת בין המלחמות, השואה והשיקום שלאחר המלחמה.' }
        },
        'contribute': {
            image: '',
            en: { title: 'Contribute & Contact the Archive', years: '', desc: 'Submit historical photographs, family documents, student records, corrections, or personal testimonies to help expand and verify the Jewish Antwerp Historical Archive.' },
            nl: { title: 'Bijdragen & Contact', years: '', desc: 'Bezorg historische foto’s, familiedocumenten, studentengegevens, correcties of persoonlijke getuigenissen om het Joods Historisch Archief Antwerpen verder aan te vullen.' },
            fr: { title: 'Contribuer et contacter l’archive', years: '', desc: 'Partagez des photographies historiques, documents familiaux, dossiers d’élèves, corrections ou témoignages pour enrichir les Archives historiques juives d’Anvers.' },
            he: { title: 'לתרום וליצור קשר עם הארכיון', years: '', desc: 'שתפו תצלומים היסטוריים, מסמכים משפחתיים, מידע על תלמידים, תיקונים או עדויות אישיות כדי לסייע בהרחבת הארכיון ההיסטורי.' }
        },
        'rav-markus-mordechai-rottenberg': {
            image: '',
            en: { title: 'Marcus Rottenberg', years: '', desc: 'Marcus (Mordechai) Rottenberg served as the Chief Rabbi of Antwerp\'s Orthodox community (Machsike Hadas) from 1912. He refused to abandon his congregation during the war and was murdered in Auschwitz in 1943.' },
            nl: { title: 'Marcus Rottenberg', years: '', desc: 'Marcus (Mordechai) Rottenberg was vanaf 1912 opperrabbijn van de Antwerps-orthodoxe gemeenschap (Machsike Hadas). Hij weigerde zijn gemeente tijdens de oorlog te verlaten en werd in 1943 vermoord in Auschwitz.' },
            fr: { title: 'Marcus Rottenberg', years: '', desc: 'Marcus (Mordechai) Rottenberg a été le grand rabbin de la communauté orthodoxe d\'Anvers (Machsike Hadas) à partir de 1912. Il refusa d\'abandonner sa congrégation pendant la guerre et fut assassiné à Auschwitz en 1943.' },
            he: { title: 'מרקוס רוטנברג', years: '', desc: 'הרב מרדכי (מרקוס) רוטנברג כיהן כרבה הראשי של הקהילה החרדית "מחזיקי הדת" באנטוורפן משנת 1912. הוא סירב לנטוש את קהילתו במהלך המלחמה ונרצח באושוויץ בשנת 1943.' }
        },
        'machsike-hadass': {
            image: '',
            en: { title: 'Machsike Hadass', years: '', desc: 'Machsike Hadass is the central Orthodox Jewish community of Antwerp and one of the most established Haredi communities in Western Europe.' },
            nl: { title: 'Machsike Hadass', years: '', desc: 'De Machsike Hadass-gemeente (kehillah) is de centrale orthodox-Joodse gemeenschap van Antwerpen en een van de meest gevestigde charedische gemeenschappen in West-Europa.' },
            fr: { title: 'Machsike Hadass', years: '', desc: 'La communauté Machsike Hadass est la communauté juive orthodoxe centrale d\'Anvers et l\'une des communautés ultra-orthodoxes (haredi) les plus établies d\'Europe occidentale.' },
            he: { title: 'מחזיקי הדת', years: '', desc: 'קהילת מחזיקי הדת היא הקהילה היהודית האורתודוקסית המרכזית באנטוורפן ואחת הקהילות החרדיות המבוססות ביותר במערב אירופה.' }
        },
        'shomre-hadas': {
            image: 'images/shomre-hadass-logo.jpg',
            imageFit: 'contain',
            en: { title: 'Shomre Hadas', years: '(est. 1920; roots to 1816)', desc: 'Shomre Hadas (שומרי הדת) is one of Antwerp\'s oldest and most influential Orthodox Jewish communities, serving the city\'s Modern Orthodox population and operating the historic Hollandse Synagoge (1893) and Romi-Goldmuntz Synagogue (Van den Nestlei).' },
            nl: { title: 'Shomre Hadas', years: '(opgericht 1920; wortels tot 1816)', desc: 'Shomre Hadas (שומרי הדת) is een van de oudste en invloedrijkste orthodox-Joodse gemeenschappen van Antwerpen, die de modern-orthodoxe bevolking dient en de historische Hollandse Synagoge (1893) en de Romi-Goldmuntz-synagoge (Van den Nestlei) beheert.' },
            fr: { title: 'Shomre Hadas', years: '(fondée en 1920 ; origines dès 1816)', desc: 'Shomre Hadas (שומרי הדת) est l\'une des communautés juives orthodoxes les plus anciennes et influentes d\'Anvers, au service de la population orthodoxe moderne et gérant la Hollandse Synagoge (1893) et la synagogue Romi-Goldmuntz (Van den Nestlei).' },
            he: { title: 'שומרי הדת', years: '(נוסדה 1920; שורשים מ-1816)', desc: 'קהילת שומרי הדת היא מהקהילות היהודיות האורתודוקסיות הוותיקות והמשפיעות באנטוורפן, המשרתת את הציבור האורתודוקסי-מודרני ומפעילה את בית הכנסת ההולנדי (1893) ואת בית הכנסת רומי גולדמונץ (ואן דן נסטליי).' }
        },
        'benjamin-muller': {
            image: 'images/Benjamin%20Muller%20profile.jpg',
            en: { title: 'Cantor Benjamin Muller', years: '(b. 1947)', desc: 'Renowned tenor cantor, composer, and orchestrator who has served since 1975 as Chief Cantor of Antwerp\'s Shomre Hadass congregation. Celebrated for his preservation of classical Ashkenazi nusach, televised first-night Selichos services, and extensive liturgical compositions.' },
            nl: { title: 'Voorzanger Benjamin Muller', years: '(geb. 1947)', desc: 'Vermaarde tenor-voorzanger, componist en orchestrator die sinds 1975 dient als oppervoorzanger van de Antwerpse gemeenschap Shomre Hadass. Geroemd om zijn klassieke Asjkenazische noesach, op televisie uitgezonden Selichot-diensten en uitgebreide liturgische composities.' },
            fr: { title: 'Hazzan Benjamin Muller', years: '(né en 1947)', desc: 'Célèbre ministre-officiant ténor, compositeur et orchestrateur qui officie depuis 1975 comme ministre-officiant en chef de Shomre Hadass à Anvers. Reconnu pour sa fidélité au noussa\'h ashkénaze classique, ses Seli\'hot télévisées et ses nombreuses compositions liturgiques.' },
            he: { title: 'החזן בנימין מולר', years: '(נולד 1947)', desc: 'חזן טנור נודע, מלחין ומתזמר, המכהן מאז 1975 כחזן הראשי של קהילת שומרי הדת באנטוורפן. ידוע בשמירת הנוסח האשכנזי המסורתי, שידורי תפילת הסליחות בטלוויזיה הבלגית ויצירותיו והקלטותיו הליטורגיות הרבות.' }
        },
        'joshua-lehrer': {
            image: 'images/yehoshua-Lerer.jpg',
            en: { title: 'Cantor Yehoshua Heshil Lehrer', years: '(1915–2004)', desc: 'Fourth-generation cantor, Torah scholar, and composer born in the Old City of Jerusalem who served for fifteen years (c. 1960–1975) as Chief Cantor of Antwerp\'s Shomre Hadass congregation, celebrated for his extraordinary soprano voice and Belgian TV Selichos broadcasts.' },
            nl: { title: 'Voorzanger Yehoshua Heshil Lehrer', years: '(1915–2004)', desc: 'Vierde generatie voorzanger, Torageleerde en componist geboren in de Oude Stad van Jeruzalem, die vijftien jaar (ca. 1960–1975) diende als oppervoorzanger van Shomre Hadass in Antwerpen en bekendstond om zijn sopraanstem en Belgische tv-uitzendingen van de Selichot.' },
            fr: { title: 'Hazzan Yehoshua Heshil Lehrer', years: '(1915–2004)', desc: 'Hazzan de quatrième génération, érudit de la Torah et compositeur né dans la Vieille Ville de Jérusalem, qui fut pendant quinze ans (env. 1960–1975) ministre-officiant en chef de Shomre Hadass à Anvers, célèbre pour sa voix de soprano et ses Seli\'hot télévisées.' },
            he: { title: 'החזן הרב יהושע העשיל לרר', years: '(1915–2004)', desc: 'חזן דור רביעי, תלמיד חכם ומלחין יליד העיר העתיקה בירושלים, שכיהן כחמש-עשרה שנים (בקירוב 1960–1975) כחזן הראשי של קהילת שומרי הדת באנטוורפן ונודע בקול הסופרן שלו ובשידורי הסליחות בטלוויזיה הבלגית.' }
        },
        'sephardic-community': {
            image: '',
            en: { title: 'Sephardic Community', years: '', desc: 'The Sephardic community in Antwerp dates back to 16th-century Crypto-Jews, with later waves arriving from the Ottoman Empire for the diamond trade, establishing the Portuguese Synagogue following the Portuguese rite.' },
            nl: { title: 'Sefardische Gemeenschap', years: '', desc: 'De Sefardische gemeenschap in Antwerpen stamt uit de 16e-eeuwse cryptojoden. Latere golven arriveerden uit het Ottomaanse Rijk voor de diamanthandel en stichtten de Portugese Synagoge volgens de Portugese ritus.' },
            fr: { title: 'Communauté sépharade', years: '', desc: 'La communauté sépharade d\'Anvers remonte aux marranes du XVIe siècle. Des vagues ultérieures arrivèrent de l\'Empire ottoman pour le commerce du diamant, fondant la synagogue portugaise selon le rite portugais.' },
            he: { title: 'קהילה ספרדית', years: '', desc: 'הקהילה הספרדית באנטוורפן מתחילה באנוסים מהמאה ה-16, כאשר גלים מאוחרים יותר הגיעו מהאימפריה העות\'מאנית לצורך ענף היהלומים והקימו את בית הכנסת הפורטוגזי בנוסח פורטוגל.' }
        },
        'yavne': {
            image: '',
            en: { title: 'Yavne', years: '', desc: 'Established in the post-WWII era, the Yavne school serves Orthodox Zionist families in Antwerp, integrating Torah study with secular knowledge (Torah u-Madda) from kindergarten through secondary school.' },
            nl: { title: 'Yavne', years: '', desc: 'De na de Tweede Wereldoorlog opgerichte Yavne-school bedient orthodox-zionistische gezinnen in Antwerpen en integreert Tora-studie met seculiere kennis (Torah u-Madda) van kleuter- tot secundair onderwijs.' },
            fr: { title: 'Yavné', years: '', desc: 'Créée après la Seconde Guerre mondiale, l\'école Yavné s\'adresse aux familles orthodoxes sionistes d\'Anvers, intégrant l\'étude de la Torah et les connaissances profanes (Torah u-Madda) de la maternelle au secondaire.' },
            he: { title: 'יבנה', years: '', desc: 'בית ספר יבנה, שהוקם בתקופה שלאחר מלחמת העולם השנייה, משרת משפחות דתיות-לאומיות באנטוורפן, ומשלב לימודי קודש עם ידע כללי (תורה ומדע) מגיל הגן ועד לתיכון.' }
        },
        'menasseh-ben-israel-christina-sweden-antwerp-1654': {
            image: 'images/article%20menashe/menashe%20ben%20israel.jpg',
            en: { title: 'Menasseh ben Israel & Queen Christina', years: '(Antwerp, 1654)', desc: 'In the summer of 1654, Amsterdam\'s leading Portuguese-Jewish rabbi travelled to Habsburg Antwerp to meet the recently abdicated Queen Christina of Sweden, seeking royal patronage amid the complex world of Sephardic communal ordinances.' },
            nl: { title: 'Menasseh ben Israel & Koningin Christina', years: '(Antwerpen, 1654)', desc: 'In de zomer van 1654 reisde de vooraanstaande Amsterdamse Portugees-Joodse rabbijn naar het Habsburgse Antwerpen om de afgetreden koningin Christina van Zweden te ontmoeten en koninklijk mecenaat te zoeken.' },
            fr: { title: 'Menasseh ben Israël & la reine Christine', years: '(Anvers, 1654)', desc: 'À l\'été 1654, l\'éminent rabbin juif portugais d\'Amsterdam se rendit à Anvers, sous domination des Habsbourg, pour rencontrer l\'ancienne reine Christine de Suède et solliciter son mécénat royal.' },
            he: { title: 'רבי מנשה בן ישראל והמלכה כריסטינה', years: '(אנטוורפן, 1654)', desc: 'בקיץ 1654 נסע רבה הדגול של הקהילה היהודית-פורטוגזית באמסטרדם לאנטוורפן ההבסבורגית כדי להיפגש עם כריסטינה, מלכת שוודיה לשעבר, ולבקש חסות מלכותית למפעלו הספרותי.' }
        }
    };

    // Scan the page for all internal article links and convert them to tooltip triggers dynamically
    const articleLinks = document.querySelectorAll(
        '.wiki-main-content a, .wiki-content a, .catalogue-index a, .heide-sidebar a, .archival-note a, .testimony-record-card a, .bibliography-section a'
    );
    articleLinks.forEach(link => {
        if (link.classList.contains('historical-tooltip-trigger')) {
            return;
        }

        const href = link.getAttribute('href');
        if (!href) return;

        // Allow links inside editorial text containers, headings, sidebars, and catalogue entries
        if (!link.closest('p') && !link.closest('li') && !link.closest('h3') &&
            !link.closest('.catalogue-entry') && !link.closest('.heide-sidebar') &&
            !link.closest('.testimony-record-header')) {
            return;
        }

        // Skip buttons, cards, or other non-text UI components
        if (link.classList.contains('btn') || link.closest('.btn') || 
            link.classList.contains('card') || link.closest('.card') ||
            link.classList.contains('card-link')) {
            return;
        }

        // Skip breadcrumbs and subnav
        if (link.closest('.breadcrumb-nav') || link.classList.contains('breadcrumb-link') ||
            link.closest('.heide-subnav')) {
            return;
        }

        // Skip anchors, mailto, tel, external, and javascript links
        if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || 
            href.startsWith('http') || href.startsWith('javascript:')) {
            return;
        }

        // Match static tooltipData by hash key (e.g. #student-...) or page filename slug so previews work offline and include curated images
        const hashPart = href.includes('#') ? href.split('#')[1].split('?')[0] : '';
        const cleanHref = href.split('#')[0].split('?')[0];
        const filename = cleanHref.split('/').pop() || '';
        const slug = filename.replace(/\.html$/i, '');
        const hashEntry = hashPart && tooltipData[hashPart];
        const hasHashDesc = hashEntry && ((hashEntry.en && hashEntry.en.desc) || (hashEntry.nl && hashEntry.nl.desc) || (hashEntry.fr && hashEntry.fr.desc) || (hashEntry.he && hashEntry.he.desc));
        const staticEntry = tooltipData[slug];
        const hasStaticDesc = staticEntry && ((staticEntry.en && staticEntry.en.desc) || (staticEntry.nl && staticEntry.nl.desc) || (staticEntry.fr && staticEntry.fr.desc) || (staticEntry.he && staticEntry.he.desc));

        link.classList.add('historical-tooltip-trigger');
        if (hasHashDesc) {
            link.setAttribute('data-person', hashPart);
        } else if (hasStaticDesc) {
            link.setAttribute('data-person', slug);
        } else {
            link.setAttribute('data-dynamic-preview', 'true');
        }
    });

    const tooltipTriggers = document.querySelectorAll('.historical-tooltip-trigger');
    if (tooltipTriggers.length > 0) {
        let tooltip = document.querySelector('.historical-tooltip');
        let backdrop = document.querySelector('.historical-tooltip-backdrop');

        if (!tooltip) {
            tooltip = document.createElement('div');
            tooltip.className = 'historical-tooltip';
            tooltip.setAttribute('role', 'tooltip');
            tooltip.setAttribute('aria-hidden', 'true');
            tooltip.innerHTML = `
                <button class="historical-tooltip-close" aria-label="Close tooltip">&times;</button>
                <div class="historical-tooltip-text">
                    <div class="historical-tooltip-title">
                        <span class="historical-tooltip-name"></span>
                        <span class="historical-tooltip-years"></span>
                    </div>
                    <div class="historical-tooltip-desc"></div>
                </div>
                <div class="historical-tooltip-image-container">
                    <img class="historical-tooltip-image" src="" alt="">
                </div>
            `;
            document.body.appendChild(tooltip);
        }

        if (!backdrop) {
            backdrop = document.createElement('div');
            backdrop.className = 'historical-tooltip-backdrop';
            document.body.appendChild(backdrop);
        }

        const closeBtn = tooltip.querySelector('.historical-tooltip-close');

        const currentLang = document.documentElement.lang || 'en';
        let matchedLang = 'en';
        if (currentLang.startsWith('nl')) matchedLang = 'nl';
        else if (currentLang.startsWith('fr')) matchedLang = 'fr';
        else if (currentLang.startsWith('he')) matchedLang = 'he';

        let hideTimeout;
        let hoverTimeout;
        let activeTrigger = null;
        const previewCache = {};

        const getSummaryText = (text) => {
            if (!text) return '';
            let cleaned = text.replace(/\s+/g, ' ').trim();
            if (cleaned.length <= 240) return cleaned;
            let truncated = cleaned.substring(0, 240);
            const lastSpace = truncated.lastIndexOf(' ');
            if (lastSpace > 180) {
                truncated = truncated.substring(0, lastSpace);
            }
            return truncated + '...';
        };

        const fitTooltipWidthToImageHeight = () => {
            if (window.innerWidth < 1024 || tooltip.classList.contains('no-image')) {
                tooltip.style.width = '';
                return;
            }
            const targetHeight = 200;
            const minWidth = 450;
            const maxWidth = Math.min(760, window.innerWidth - 32);
            let width = minWidth;
            tooltip.style.width = `${width}px`;

            while (tooltip.offsetHeight > targetHeight + 4 && width < maxWidth) {
                width = Math.min(maxWidth, width + 36);
                tooltip.style.width = `${width}px`;
            }
        };

        const positionTooltip = (trigger) => {
            fitTooltipWidthToImageHeight();
            const rect = trigger.getBoundingClientRect();
            const tooltipWidth = tooltip.offsetWidth;
            const tooltipHeight = tooltip.offsetHeight;
            const offset = 12;

            tooltip.classList.remove('arrow-top', 'arrow-bottom');

            let top = rect.top + window.scrollY - tooltipHeight - offset;
            let left = rect.left + window.scrollX + (rect.width - tooltipWidth) / 2;
            tooltip.classList.add('arrow-bottom');

            if (rect.top - tooltipHeight - offset < 0) {
                top = rect.bottom + window.scrollY + offset;
                tooltip.classList.remove('arrow-bottom');
                tooltip.classList.add('arrow-top');
            }

            let clampedLeft = left;
            if (clampedLeft < 10) {
                clampedLeft = 10;
            } else if (clampedLeft + tooltipWidth > window.innerWidth - 10) {
                clampedLeft = window.innerWidth - tooltipWidth - 10;
            }

            tooltip.style.top = `${top}px`;
            tooltip.style.left = `${clampedLeft}px`;

            const triggerCenter = rect.left + window.scrollX + rect.width / 2;
            const arrowOffset = triggerCenter - clampedLeft;

            const clampedArrowOffset = Math.max(20, Math.min(tooltipWidth - 20, arrowOffset));
            tooltip.style.setProperty('--arrow-left', `${clampedArrowOffset}px`);
        };

        const show = (trigger, person) => {
            activeTrigger = trigger;
            clearTimeout(hideTimeout);
            const data = tooltipData[person];
            if (!data) return;

            const localized = data[matchedLang] || data['en'];
            if (!localized) return;

            tooltip.querySelector('.historical-tooltip-name').textContent = localized.title;
            tooltip.querySelector('.historical-tooltip-years').textContent = localized.years || '';
            tooltip.querySelector('.historical-tooltip-desc').textContent = localized.desc;
            
            const imgContainer = tooltip.querySelector('.historical-tooltip-image-container');
            const imgEl = tooltip.querySelector('.historical-tooltip-image');

            if (data.image) {
                tooltip.classList.remove('no-image');
                let rootPrefix = '';
                const navScript = document.querySelector('script[src*="js/nav.js"], script[src*="nav.js"]');
                if (navScript) {
                    const src = navScript.getAttribute('src');
                    rootPrefix = src.replace(/js\/nav\.js$/, '').replace(/nav\.js$/, '');
                } else {
                    const logoLink = document.querySelector('.logo a');
                    if (logoLink) {
                        const href = logoLink.getAttribute('href');
                        rootPrefix = href.replace('index.html', '');
                    }
                }
                const imgPath = `${rootPrefix}${data.image}`;
                
                imgEl.src = imgPath;
                imgEl.alt = localized.title;
                if (imgContainer) {
                    imgContainer.style.display = '';
                    imgContainer.classList.toggle('tooltip-image-contain', data.imageFit === 'contain');
                }
            } else {
                tooltip.classList.add('no-image');
                imgEl.src = '';
                imgEl.alt = '';
                if (imgContainer) {
                    imgContainer.style.display = 'none';
                    imgContainer.classList.remove('tooltip-image-contain');
                }
            }

            tooltip.setAttribute('aria-hidden', 'false');

            const isMobile = window.innerWidth < 1024;
            if (isMobile) {
                tooltip.style.top = '';
                tooltip.style.left = '';
                tooltip.classList.remove('arrow-top', 'arrow-bottom');
                backdrop.classList.add('show');
            } else {
                tooltip.classList.add('show');
                positionTooltip(trigger);
            }
            tooltip.classList.add('show');
        };

        const showDynamic = (trigger, href) => {
            activeTrigger = trigger;
            const targetAbsoluteUrl = new URL(href, window.location.href).href;

            if (previewCache[targetAbsoluteUrl]) {
                renderDynamic(trigger, previewCache[targetAbsoluteUrl]);
                return;
            }

            // Set dynamic loading preview card layout
            tooltip.classList.remove('no-image');
            tooltip.querySelector('.historical-tooltip-name').textContent = 'Loading...';
            tooltip.querySelector('.historical-tooltip-years').textContent = '';
            tooltip.querySelector('.historical-tooltip-desc').textContent = 'Fetching page preview...';
            
            const imgContainer = tooltip.querySelector('.historical-tooltip-image-container');
            const imgEl = tooltip.querySelector('.historical-tooltip-image');
            tooltip.classList.add('no-image');
            imgEl.src = '';
            imgEl.alt = '';
            if (imgContainer) imgContainer.style.display = 'none';

            tooltip.setAttribute('aria-hidden', 'false');
            tooltip.classList.add('show');
            positionTooltip(trigger);

            fetch(targetAbsoluteUrl)
                .then(response => {
                    if (!response.ok) throw new Error('Preview load failed');
                    return response.text();
                })
                .then(html => {
                    const parser = new DOMParser();
                    const doc = parser.parseFromString(html, 'text/html');

                    const h1 = doc.querySelector('.editorial-masthead h1, .wiki-header h1, .wiki-main-content h1, h1');
                    const title = h1 ? h1.textContent.trim() : '';

                    const p = doc.querySelector('.editorial-standfirst, .intro-text, .wiki-content p, .wiki-main-content p, p');
                    let desc = p ? p.textContent.trim() : '';
                    desc = getSummaryText(desc);

                    const img = doc.querySelector('.editorial-plate-single img, .editorial-plate-figure img, .profile-image-container img, .wiki-main-content img, .wiki-image-container img, article img');
                    let image = '';
                    if (img) {
                        const src = img.getAttribute('src');
                        if (src) {
                            image = new URL(src, targetAbsoluteUrl).href;
                        }
                    }

                    const pageData = { title, desc, image };
                    previewCache[targetAbsoluteUrl] = pageData;

                    renderDynamic(trigger, pageData);
                })
                .catch(err => {
                    console.error('Dynamic preview error:', err);
                    if (activeTrigger === trigger) {
                        tooltip.querySelector('.historical-tooltip-name').textContent = 'Preview Unavailable';
                        tooltip.querySelector('.historical-tooltip-desc').textContent = 'Could not load page preview.';
                    }
                });
        };

        const renderDynamic = (trigger, data) => {
            if (activeTrigger !== trigger) return;
            tooltip.querySelector('.historical-tooltip-name').textContent = data.title;
            tooltip.querySelector('.historical-tooltip-years').textContent = '';
            tooltip.querySelector('.historical-tooltip-desc').textContent = data.desc;

            const imgContainer = tooltip.querySelector('.historical-tooltip-image-container');
            const imgEl = tooltip.querySelector('.historical-tooltip-image');

            if (data.image) {
                tooltip.classList.remove('no-image');
                imgEl.src = data.image;
                imgEl.alt = data.title;
                if (imgContainer) {
                    imgContainer.style.display = '';
                    imgContainer.classList.remove('tooltip-image-contain');
                }
            } else {
                tooltip.classList.add('no-image');
                imgEl.src = '';
                imgEl.alt = '';
                if (imgContainer) {
                    imgContainer.style.display = 'none';
                    imgContainer.classList.remove('tooltip-image-contain');
                }
            }

            tooltip.classList.add('show');
            positionTooltip(trigger);
        };

        const hide = () => {
            hideTimeout = setTimeout(() => {
                tooltip.classList.remove('show');
                tooltip.setAttribute('aria-hidden', 'true');
                backdrop.classList.remove('show');
                activeTrigger = null;
            }, 200);
        };

        tooltipTriggers.forEach(trigger => {
            const person = trigger.getAttribute('data-person');
            const href = trigger.getAttribute('href');
            const isDynamic = trigger.getAttribute('data-dynamic-preview') === 'true';

            trigger.addEventListener('mouseenter', () => {
                if (window.innerWidth >= 1024) { // Only on PC
                    clearTimeout(hideTimeout);
                    clearTimeout(hoverTimeout);
                    hoverTimeout = setTimeout(() => {
                        if (isDynamic) {
                            showDynamic(trigger, href);
                        } else {
                            show(trigger, person);
                        }
                    }, 250);
                }
            });

            trigger.addEventListener('mouseleave', () => {
                if (window.innerWidth >= 1024) {
                    clearTimeout(hoverTimeout);
                    hide();
                }
            });

            trigger.addEventListener('click', (e) => {
                if (href === '#' || href === 'javascript:void(0)' || !href) {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    const isMobile = window.innerWidth < 1024;
                    if (isMobile) {
                        if (tooltip.classList.contains('show')) {
                            tooltip.classList.remove('show');
                            tooltip.setAttribute('aria-hidden', 'true');
                            backdrop.classList.remove('show');
                        } else {
                            show(trigger, person);
                        }
                    }
                }
            });
        });

        tooltip.addEventListener('mouseenter', () => {
            if (window.innerWidth >= 1024) {
                clearTimeout(hideTimeout);
            }
        });
        tooltip.addEventListener('mouseleave', () => {
            if (window.innerWidth >= 1024) {
                hide();
            }
        });

        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            tooltip.classList.remove('show');
            tooltip.setAttribute('aria-hidden', 'true');
            backdrop.classList.remove('show');
        });

        backdrop.addEventListener('click', () => {
            tooltip.classList.remove('show');
            tooltip.setAttribute('aria-hidden', 'true');
            backdrop.classList.remove('show');
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && tooltip.classList.contains('show')) {
                tooltip.classList.remove('show');
                tooltip.setAttribute('aria-hidden', 'true');
                backdrop.classList.remove('show');
            }
        });

        window.addEventListener('resize', () => {
            tooltip.classList.remove('show');
            tooltip.setAttribute('aria-hidden', 'true');
            backdrop.classList.remove('show');
        });
    }
});
