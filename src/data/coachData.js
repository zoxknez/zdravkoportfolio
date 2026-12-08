export const coachData = {
  sr: {
    hero: {
      name: "ZDRAVKO RAUKOVIĆ",
      role: "FUDBALSKI TRENER",
      license: "UEFA A LICENCA",
      tagline: "15 Godina Posvećenosti, Taktičke Discipline i Razvoja Vrhunskih Talenata",
      status: "Aktuelno: ŽFK Crvena Zvezda (Pomoćni trener seniorki & Glavni trener kadetkinja)",
      ctaPrimary: "Kontaktirajte Me",
      ctaSecondary: "Taktička Tabla",
      ctaCV: "Preuzmi CV",
      stats: [
        { value: "15+", label: "Godina Iskustva", desc: "Kontinuiran rad u omladinskom i seniorskom fudbalu" },
        { value: "UEFA A", label: "Najviši Trenerski Nivo", desc: "Završena 2021. godine pod okriljem UEFA/FSS" },
        { value: "7", label: "Klubova i Selekcija", desc: "Crvena Zvezda, Čukarički, FSS Reprezentacija, Kina" },
        { value: "2", label: "Kontinenta", desc: "Evropsko i Azijsko internacionalno iskustvo" }
      ]
    },
    about: {
      sectionTitle: "PROFIL & FILOZOFIJA",
      sectionSub: "Spoj moderne taktičke pripreme, posvećenosti detaljima i pobedničkog mentaliteta",
      bio: "Posvećen i ambiciozan fudbalski trener sa 15 godina iskustva u radu sa igračima različitih uzrasnih kategorija i na seniorskom nivou. Fokusiran na individualni razvoj pojedinaca, taktičku disciplinu, visoku radnu etiku i postizanje vrhunskih takmičarskih rezultata u domaćim i internacionalnim sredinama.",
      highlights: [
        "Temeljno razumevanje metodologije rada sa mlađim kategorijama i prelaska u seniorski fudbal.",
        "Iskustvo vođenja seniorskih timova kao Šef Stručnog Štaba (FK Radnički Zrenjanin, FK Sloboda).",
        "Rad u sistemima vodećih srpskih klubova (FK Crvena Zvezda, FK Čukarički) i FSS reprezentaciji.",
        "Internacionalno iskustvo u Kini (Liaoning Tieren F.C.) uz prilagođavanje globalnim fudbalskim standardima."
      ],
      educationTitle: "Obrazovanje",
      education: "Akademija Fudbala Beograd — Diplomirani fudbalski trener"
    },
    tactics: {
      sectionTitle: "INTERAKTIVNA TAKTIČKA TABLA",
      sectionSub: "Kliknite na formacije ispod i istražite kretanja, linije pasova i principe igre",
      formations: [
        {
          id: "4-3-3",
          name: "4-3-3 Ofanzivni Posed & Visoki Presing",
          description: "Dominacija kroz kontrolu prostora, trouglove u sredini terena i visoko postavljene krilne napadače. Brza re-organizacija po izgubljenoj lopti (gegenpressing u prve 4 sekunde).",
          players: [
            { num: 1, role: "GK", name: "Golman (Sweeper-Keeper)", x: 50, y: 88 },
            { num: 2, role: "RB", name: "Desni Bek (Ofanzivni)", x: 86, y: 70 },
            { num: 4, role: "CB", name: "Štoper (Organizator)", x: 63, y: 76 },
            { num: 5, role: "CB", name: "Štoper (Marker)", x: 37, y: 76 },
            { num: 3, role: "LB", name: "Levi Bek (Ofanzivni)", x: 14, y: 70 },
            { num: 6, role: "DM", name: "Zadnji Vezni (Sidraš)", x: 50, y: 58 },
            { num: 8, role: "CM", name: "Centralni Vezni (Box-to-box)", x: 68, y: 46 },
            { num: 10, role: "AM", name: "Ofanzivni Vezni (Kreator)", x: 32, y: 46 },
            { num: 7, role: "RW", name: "Desno Krilo (Inverted)", x: 82, y: 26 },
            { num: 9, role: "ST", name: "Centarfor (Meta)", x: 50, y: 18 },
            { num: 11, role: "LW", name: "Levo Krilo (Brzina)", x: 18, y: 26 }
          ],
          principles: [
            "Stvaranje brojčane nadmoći u prvoj liniji izgradnje napada (3v2 sa spuštanjem šestice).",
            "Izolacija krilnih igrača u situacijama 1-na-1.",
            "Kompaktnost među linijama: maksimalno 25-30 metara između štopera i napadača."
          ]
        },
        {
          id: "4-2-3-1",
          name: "4-2-3-1 Taktička Stabilnost & Brza Tranzicija",
          description: "Balansirana formacija sa duplim pivotom koja pruža čvrstinu u defanzivnoj fazi i munjevite kontranapade kroz eksploataciju poludistanci iza leđa protivničkih bekova.",
          players: [
            { num: 1, role: "GK", name: "Golman", x: 50, y: 88 },
            { num: 2, role: "RB", name: "Desni Bek", x: 84, y: 72 },
            { num: 4, role: "CB", name: "Štoper Desni", x: 62, y: 78 },
            { num: 5, role: "CB", name: "Štoper Levi", x: 38, y: 78 },
            { num: 3, role: "LB", name: "Levi Bek", x: 16, y: 72 },
            { num: 6, role: "DM", name: "Defanzivni Vezni", x: 38, y: 58 },
            { num: 8, role: "DM", name: "Playmaker iz dubine", x: 62, y: 58 },
            { num: 10, role: "CAM", name: "Polutka (Desetka)", x: 50, y: 40 },
            { num: 7, role: "RM", name: "Desno Krilo", x: 82, y: 35 },
            { num: 11, role: "LM", name: "Levo Krilo", x: 18, y: 35 },
            { num: 9, role: "CF", name: "Napadač", x: 50, y: 18 }
          ],
          principles: [
            "Dupli pivot zatvara centralni koridor i sprečava okomite pasove.",
            "Desetka ima potpunu slobodu kretanja između protivničkih linija.",
            "Direktna vertikalna tranzicija odmah po oduzetoj lopti."
          ]
        },
        {
          id: "3-5-2",
          name: "3-5-2 Širina Terena & Dominacija u Sredini",
          description: "Asimetrična formacija sa trojicom pozadi i 'wing-bekovima' koji kontrolišu celu aut-liniju. Napadački tandem omogućava konstantan pritisak na protivničke štopere.",
          players: [
            { num: 1, role: "GK", name: "Golman", x: 50, y: 88 },
            { num: 4, role: "RCB", name: "Desni Štoper", x: 70, y: 76 },
            { num: 5, role: "CB", name: "Centralni Štoper", x: 50, y: 79 },
            { num: 3, role: "LCB", name: "Levi Štoper", x: 30, y: 76 },
            { num: 2, role: "RWB", name: "Desni Wing-Back", x: 88, y: 50 },
            { num: 6, role: "CM", name: "Zadnji Vezni", x: 50, y: 56 },
            { num: 8, role: "RCM", name: "Desni Vezni", x: 66, y: 44 },
            { num: 10, role: "LCM", name: "Levi Vezni", x: 34, y: 44 },
            { num: 11, role: "LWB", name: "Levi Wing-Back", x: 12, y: 50 },
            { num: 9, role: "ST", name: "Glavni Špic", x: 42, y: 20 },
            { num: 19, role: "SS", name: "Drugi Napadač", x: 58, y: 22 }
          ],
          principles: [
            "Konstantna brojčana prednost 3v2 u veznom redu.",
            "Wing-bekovi razvlače protivničku zonu do aut-linija.",
            "Tandem napadača vezuje minimum trojicu defanzivaca."
          ]
        }
      ]
    },
    experience: {
      sectionTitle: "TRENERSKA KARIJERA",
      sectionSub: "15 godina kontinuiranog trenerskog usavršavanja i rada na najvišem nivou",
      currentBadge: "AKTUELNA SEZONA 2026/2027",
      items: [
        {
          period: "2026 – 2027",
          club: "ŽFK Crvena Zvezda Beograd",
          role: "Pomoćni trener seniorki & Glavni trener kadetkinja",
          type: "Omladinski & Seniorski nivo",
          tier: "Superliga Srbije / Kadetska Liga",
          color: "#E21A22",
          badgeType: "zvezda",
          description: "Dvojna odgovornost u najtrofejnijem srpskom klubu: taktička priprema i rad sa seniorskim timom uz potpuno samostalno vođenje kadetkinja i pripremu mladih igračica za seniorski sastav."
        },
        {
          period: "2024 – 2026",
          club: "Liaoning Tieren F.C. (Shenyang, Kina)",
          role: "Trener mlađih kategorija",
          type: "Internacionalno iskustvo",
          tier: "Kineska Fudbalska Asocijacija",
          color: "#C41E3A",
          badgeType: "china",
          description: "Internacionalni angažman u Shenyangu na implementaciji evropske metodologije fudbala, rad na motoričkim sposobnostima, individualnoj tehnici i taktičkom opismenjavanju talentovanih igrača."
        },
        {
          period: "2023 – 2024",
          club: "FK Radnički Zrenjanin",
          role: "Šef stručnog štaba",
          type: "Seniorski fudbal",
          tier: "Srpska Liga Vojvodina (3. Liga Srbije)",
          color: "#E63946",
          badgeType: "radnicki",
          description: "Vođenje prvog tima, osmišljavanje trenažnih ciklusa, analiza protivnika, selekcija tima i ostvarivanje takmičarskih ciljeva u seniorskoj konkurenciji."
        },
        {
          period: "2021 – 2023",
          club: "FK Crvena Zvezda Beograd",
          role: "Trener mlađih kategorija",
          type: "Elitna omladinska škola",
          tier: "Omladinske lige Srbije",
          color: "#E21A22",
          badgeType: "zvezda-fk",
          description: "Rad u jednoj od najcenjenijih fudbalskih akademija u regionu. Razvoj talentovanih igrača, usvajanje pobedničkog mentaliteta i moderna taktička obuka."
        },
        {
          period: "2018",
          club: "Ženska Seniorska Reprezentacija Srbije",
          role: "Pomoćni trener",
          type: "Nacionalni tim / FSS",
          tier: "Međunarodna scena",
          color: "#003893",
          badgeType: "fss",
          description: "Učešće u radu stručnog štaba reprezentacije, taktička priprema međunarodnih utakmica, video analiza i individualne korekcije."
        },
        {
          period: "2013 – 2021",
          club: "FK Čukarički Beograd",
          role: "Trener mlađih kategorija, Skaut i Koordinator",
          type: "Omladinski pogon & Skauting",
          tier: "Superliga omladinske selekcije",
          color: "#E5A910",
          badgeType: "cukaricki",
          description: "8 godina u sistemu poznatom po vrhunskoj produkciji talenata. Obuhvatao vođenje selekcija, koordinaciju trenažnih procesa i skauting perspektivnih igrača širom Srbije."
        },
        {
          period: "2011 – 2013",
          club: "FK Sloboda Novi Kozarci",
          role: "Šef stručnog štaba",
          type: "Seniorski fudbal",
          tier: "4. Liga Srbije (Vojvođanska Liga)",
          color: "#1D4ED8",
          badgeType: "sloboda",
          description: "Početak trenerske karijere na seniorskom nivou sa punom odgovornošću za vođenje tima, organizaciju i motivaciju svlačionice."
        }
      ]
    },
    licenses: {
      sectionTitle: "LICENCE & OBRAZOVANJE",
      sectionSub: "Zvanične UEFA sertifikacije i akademsko obrazovanje",
      items: [
        {
          code: "UEFA A",
          title: "UEFA A Licenca",
          year: "2021",
          authority: "UEFA / Fudbalski Savez Srbije",
          desc: "Ovlašćenje za vođenje vrhunskih omladinskih timova i seniorskih ekipa do najviših ligaških nivoa.",
          active: true,
          color: "gold"
        },
        {
          code: "UEFA B",
          title: "UEFA B Licenca",
          year: "2014",
          authority: "UEFA / Fudbalski Savez Srbije",
          desc: "Specijalizacija za taktičko-tehnički razvoj igrača i rad u takmičarskim mlađim selekcijama.",
          active: true,
          color: "silver"
        },
        {
          code: "UEFA C",
          title: "UEFA C Licenca",
          year: "2012",
          authority: "UEFA / Fudbalski Savez Srbije",
          desc: "Temeljna licenca za bazični rad, motoriku, osnove fudbalske igre i koordinaciju.",
          active: true,
          color: "bronze"
        },
        {
          code: "AFB",
          title: "Akademija Fudbala Beograd",
          year: "Diplomirani trener",
          authority: "Visokoškolska Ustanova Beograd",
          desc: "Teorijsko i praktično obrazovanje iz fiziologije sporta, sportske psihologije, metodike i anatomije.",
          active: true,
          color: "blue"
        }
      ]
    },
    competencies: {
      sectionTitle: "PROFESIONALNE KOMPETENCIJE",
      sectionSub: "Stručne oblasti i metodologija rada koja donosi merljive rezultate",
      items: [
        { title: "Razvoj Igrača i Talenata", score: 98, desc: "Sistematski rad na tehničko-taktičkom sazrevanju od baze do seniora." },
        { title: "Taktička Priprema i Analiza Utakmica", score: 95, desc: "Detaljan skauting protivnika, video seckanje, analiza faza igre i tranzicija." },
        { title: "Individualni Rad sa Igračima", score: 96, desc: "Specifični treninzi po pozicijama za usavršavanje deficita i jačanje prednosti." },
        { title: "Planiranje i Organizacija Treninga", score: 94, desc: "Periodizacija trenažnog procesa, mikrociklusi prilagođeni gustini rasporeda." },
        { title: "Vođenje i Motivacija Ekipe", score: 97, desc: "Kreiranje pobedničkog mentaliteta, kohezija svlačionice i psihološka stabilnost." },
        { title: "Rad u Omladinskom i Seniorskom Fudbalu", score: 96, desc: "Besprikoran prelaz iz juniorskih zahteva u zahteve seniorskog rezultata." },
        { title: "Praćenje i Skauting Igrača", score: 93, desc: "Identifikacija potencijala, izrada skauting izveštaja i procena adaptibilnosti." },
        { title: "Saradnja sa Stručnim Štabom", score: 95, desc: "Harmonija u delegiranju, koordinacija sa kondicionim trenerima i medicinskim timom." }
      ]
    },
    gallery: {
      sectionTitle: "GALERIJA & AKCIJA NA TERENU",
      sectionSub: "Momenti sa treninga, pripreme utakmica i zvanični materijali",
      photos: [
        {
          src: "/images/coach-portrait.png",
          caption: "Zdravko Rauković — Zvanični portret",
          tag: "Zvanični Portret"
        },
        {
          src: "/images/coach-poster.jpg",
          caption: "Zvanični poster: Glavni trener kadetkinja i pomoćni trener seniorki ŽFK Crvena Zvezda",
          tag: "Zvanični Poster"
        },
        {
          src: "/images/coach-pitch-walk.jpg",
          caption: "Fokus i vođenje meča na terenu",
          tag: "Dan Utakmice"
        },
        {
          src: "/images/coach-tactics.png",
          caption: "Taktičke instrukcije i pozicioniranje igrača tokom treninga",
          tag: "Taktika na Terenu"
        },
        {
          src: "/images/coach-cv-infographic.jpg",
          caption: "Pregled trenerskog iskustva i licenci",
          tag: "Zvanični CV Pregled"
        }
      ]
    },
    contact: {
      sectionTitle: "KONTAKTIRAJTE ME",
      sectionSub: "Dostupan za razgovor o novim trenerskim projektima, saradnji i angažmanima",
      phone: "+381 69 4032 703",
      email: "zdravkocoach@yahoo.com",
      location: "Kikinda / Beograd, Srbija",
      whatsapp: "https://wa.me/381694032703?text=Pozdrav%20Zdravko,%20kontaktiram%20vas%20povodom%20trenerskog%20angazmana.",
      viber: "viber://chat?number=%2B381694032703",
      formName: "Vaše Ime i Prezime",
      formEmail: "Vaš Email",
      formPhone: "Broj Telefona",
      formSubject: "Klub / Organizacija / Tema",
      formMessage: "Vaša Poruka",
      sendButton: "Pošalji Poruku",
      successMsg: "Hvala vam! Poruka je uspešno poslata. Zdravko će vam se javiti u najkraćem roku."
    },
    cvModal: {
      title: "Zvanična Trenerska Biografija — Zdravko Rauković",
      printBtn: "Štampaj / Snimi kao PDF",
      closeBtn: "Zatvori"
    }
  },

  en: {
    hero: {
      name: "ZDRAVKO RAUKOVIĆ",
      role: "FOOTBALL COACH",
      license: "UEFA A LICENCE",
      tagline: "15 Years of Dedication, Tactical Discipline and Elite Talent Development",
      status: "Current: ŽFK Red Star Belgrade (Senior Assistant Coach & Cadet Head Coach)",
      ctaPrimary: "Contact Me",
      ctaSecondary: "Tactical Board",
      ctaCV: "Download CV",
      stats: [
        { value: "15+", label: "Years Experience", desc: "Continuous coaching in youth and senior football" },
        { value: "UEFA A", label: "Top Coaching Level", desc: "Completed 2021 under UEFA / Football Association of Serbia" },
        { value: "7", label: "Clubs & National Teams", desc: "Red Star Belgrade, Čukarički, Serbia FA, China" },
        { value: "2", label: "Continents", desc: "European and Asian international coaching experience" }
      ]
    },
    about: {
      sectionTitle: "PROFILE & PHILOSOPHY",
      sectionSub: "Combining modern tactical periodization, meticulous detail and a winning mentality",
      bio: "Dedicated and ambitious football coach with 15 years of experience coaching players across various age categories and at senior level. Focused on individual player progression, tactical discipline, high work ethic, and achieving peak competitive results in domestic and international environments.",
      highlights: [
        "Profound understanding of elite youth academy methodologies and smooth transition into senior professional football.",
        "Head Coach experience at senior level (FK Radnički Zrenjanin, FK Sloboda Novi Kozarci).",
        "Experience in premier academy systems (FK Crvena Zvezda, FK Čukarički) and National Teams (FSS Serbia).",
        "International experience in China (Liaoning Tieren F.C.) with adaptability to diverse football cultures."
      ],
      educationTitle: "Education",
      education: "Belgrade Football Academy — Graduated Football Coach"
    },
    tactics: {
      sectionTitle: "INTERACTIVE TACTICAL BOARD",
      sectionSub: "Click between formations to explore movement, passing lanes and core principles",
      formations: [
        {
          id: "4-3-3",
          name: "4-3-3 Offensive Possession & High Pressing",
          description: "Dominance through spatial control, central passing triangles and high inverted wingers. Immediate counter-pressing (gegenpressing within the first 4 seconds).",
          players: [
            { num: 1, role: "GK", name: "Goalkeeper (Sweeper-Keeper)", x: 50, y: 88 },
            { num: 2, role: "RB", name: "Right Back (Overlapping)", x: 86, y: 70 },
            { num: 4, role: "CB", name: "Center Back (Ball-playing)", x: 63, y: 76 },
            { num: 5, role: "CB", name: "Center Back (Stopper)", x: 37, y: 76 },
            { num: 3, role: "LB", name: "Left Back (Overlapping)", x: 14, y: 70 },
            { num: 6, role: "DM", name: "Defensive Midfield (Anchor)", x: 50, y: 58 },
            { num: 8, role: "CM", name: "Central Midfield (Box-to-box)", x: 68, y: 46 },
            { num: 10, role: "AM", name: "Attacking Midfield (Playmaker)", x: 32, y: 46 },
            { num: 7, role: "RW", name: "Right Winger (Inverted)", x: 82, y: 26 },
            { num: 9, role: "ST", name: "Striker (Target Man)", x: 50, y: 18 },
            { num: 11, role: "LW", name: "Left Winger (Pace)", x: 18, y: 26 }
          ],
          principles: [
            "Creating numerical superiority in the first build-up phase (3v2 by dropping the pivot).",
            "Isolating wingers in dangerous 1v1 offensive duels.",
            "Compactness between lines: maximum 25-30 meters between center backs and striker."
          ]
        },
        {
          id: "4-2-3-1",
          name: "4-2-3-1 Tactical Balance & Lightning Transition",
          description: "A solid double-pivot foundation that shields the back four and unleashes rapid vertical transitions exploiting half-spaces behind opponent fullbacks.",
          players: [
            { num: 1, role: "GK", name: "Goalkeeper", x: 50, y: 88 },
            { num: 2, role: "RB", name: "Right Back", x: 84, y: 72 },
            { num: 4, role: "CB", name: "Center Back Right", x: 62, y: 78 },
            { num: 5, role: "CB", name: "Center Back Left", x: 38, y: 78 },
            { num: 3, role: "LB", name: "Left Back", x: 16, y: 72 },
            { num: 6, role: "DM", name: "Defensive Midfield", x: 38, y: 58 },
            { num: 8, role: "DM", name: "Deep-lying Playmaker", x: 62, y: 58 },
            { num: 10, role: "CAM", name: "Attacking Midfield #10", x: 50, y: 40 },
            { num: 7, role: "RM", name: "Right Midfield", x: 82, y: 35 },
            { num: 11, role: "LM", name: "Left Midfield", x: 18, y: 35 },
            { num: 9, role: "CF", name: "Center Forward", x: 50, y: 18 }
          ],
          principles: [
            "Double pivot locks down central channels and denies vertical line-breaking passes.",
            "Number 10 enjoys freedom between lines to exploit pockets of space.",
            "Direct vertical transition immediately upon winning possession."
          ]
        },
        {
          id: "3-5-2",
          name: "3-5-2 Pitch Width & Central Overloads",
          description: "An asymmetric shape with three center backs and flying wing-backs dominating the touchlines, supported by a dual striker partnership keeping opponent backlines occupied.",
          players: [
            { num: 1, role: "GK", name: "Goalkeeper", x: 50, y: 88 },
            { num: 4, role: "RCB", name: "Right Center Back", x: 70, y: 76 },
            { num: 5, role: "CB", name: "Central Sweeper", x: 50, y: 79 },
            { num: 3, role: "LCB", name: "Left Center Back", x: 30, y: 76 },
            { num: 2, role: "RWB", name: "Right Wing-Back", x: 88, y: 50 },
            { num: 6, role: "CM", name: "Defensive Midfield", x: 50, y: 56 },
            { num: 8, role: "RCM", name: "Right Central Midfield", x: 66, y: 44 },
            { num: 10, role: "LCM", name: "Left Central Midfield", x: 34, y: 44 },
            { num: 11, role: "LWB", name: "Left Wing-Back", x: 12, y: 50 },
            { num: 9, role: "ST", name: "Primary Striker", x: 42, y: 20 },
            { num: 19, role: "SS", name: "Second Striker", x: 58, y: 22 }
          ],
          principles: [
            "Persistent 3v2 overload in central midfield areas.",
            "Wing-backs stretch opposing defensive structures from sideline to sideline.",
            "Dual front strikers pin down a minimum of three opposition defenders."
          ]
        }
      ]
    },
    experience: {
      sectionTitle: "COACHING EXPERIENCE",
      sectionSub: "15 years of continuous coaching development and success at the top level",
      currentBadge: "CURRENT SEASON 2026/2027",
      items: [
        {
          period: "2026 – 2027",
          club: "ŽFK Crvena Zvezda Belgrade",
          role: "Senior Assistant Coach & Cadet Head Coach",
          type: "Youth & Senior Level",
          tier: "Serbian SuperLiga / Cadet National League",
          color: "#E21A22",
          badgeType: "zvezda",
          description: "Dual responsibility at Serbia's most prestigious club: tactical analysis and senior squad coaching while directing cadet players and bridging them into senior team."
        },
        {
          period: "2024 – 2026",
          club: "Liaoning Tieren F.C. (Shenyang, China)",
          role: "Youth Academy Coach",
          type: "International Experience",
          tier: "Chinese Football Association",
          color: "#C41E3A",
          badgeType: "china",
          description: "International coaching stint in Shenyang implementing modern European academy training curricula, developing motor abilities, technical mastery and tactical awareness."
        },
        {
          period: "2023 – 2024",
          club: "FK Radnički Zrenjanin",
          role: "Head Coach (Šef stručnog štaba)",
          type: "Senior Football",
          tier: "Serbian League Vojvodina (3rd Division)",
          color: "#E63946",
          badgeType: "radnicki",
          description: "Managing senior first team, designing macro and microcycles, opponent game scouting, squad management and achieving league performance targets."
        },
        {
          period: "2021 – 2023",
          club: "FK Crvena Zvezda Belgrade",
          role: "Youth Academy Coach",
          type: "Elite Youth Academy",
          tier: "National Youth League",
          color: "#E21A22",
          badgeType: "zvezda-fk",
          description: "Coaching in one of the premier player development academies in Europe. Fostering tactical maturity, winning ethos and technical excellence."
        },
        {
          period: "2018",
          club: "Women's Senior National Team of Serbia",
          role: "Assistant Coach",
          type: "National Team / FA Serbia",
          tier: "International Fixtures",
          color: "#003893",
          badgeType: "fss",
          description: "Member of national team coaching staff, tactical preparation for international matches, match video analytics and positional corrections."
        },
        {
          period: "2013 – 2021",
          club: "FK Čukarički Belgrade",
          role: "Youth Coach, Scout and Coordinator",
          type: "Youth Academy & Scouting",
          tier: "Superliga Youth Competitions",
          color: "#E5A910",
          badgeType: "cukaricki",
          description: "8 prominent years at a benchmark academy for youth development. Managed teams, coordinated training programs, and scouted prospective talents across the nation."
        },
        {
          period: "2011 – 2013",
          club: "FK Sloboda Novi Kozarci",
          role: "Head Coach (Šef stručnog štaba)",
          type: "Senior Football",
          tier: "4th Division Serbia (Vojvodina League)",
          color: "#1D4ED8",
          badgeType: "sloboda",
          description: "Launch of senior coaching career with comprehensive responsibility for first team match tactics, training delivery and locker room leadership."
        }
      ]
    },
    licenses: {
      sectionTitle: "LICENCES & EDUCATION",
      sectionSub: "Official UEFA certifications and academic sports education",
      items: [
        {
          code: "UEFA A",
          title: "UEFA A Licence",
          year: "2021",
          authority: "UEFA / Football Association of Serbia",
          desc: "Qualified to manage top-tier youth academies and senior squads up to elite professional leagues.",
          active: true,
          color: "gold"
        },
        {
          code: "UEFA B",
          title: "UEFA B Licence",
          year: "2014",
          authority: "UEFA / Football Association of Serbia",
          desc: "Specialized in tactical and technical development of competitive youth and semi-pro players.",
          active: true,
          color: "silver"
        },
        {
          code: "UEFA C",
          title: "UEFA C Licence",
          year: "2012",
          authority: "UEFA / Football Association of Serbia",
          desc: "Foundational license covering grassroots coaching, motor skill acquisition and coordination.",
          active: true,
          color: "bronze"
        },
        {
          code: "AFB",
          title: "Belgrade Football Academy",
          year: "Graduated Coach",
          authority: "Higher Educational Sports Institution",
          desc: "Comprehensive academic degree in sports physiology, athletic psychology, methodology and biomechanics.",
          active: true,
          color: "blue"
        }
      ]
    },
    competencies: {
      sectionTitle: "PROFESSIONAL COMPETENCIES",
      sectionSub: "Core areas of expertise and coaching methodologies delivering proven results",
      items: [
        { title: "Player & Talent Development", score: 98, desc: "Systematic progression from grassroots fundamentals to professional readiness." },
        { title: "Tactical Preparation & Match Analysis", score: 95, desc: "Comprehensive opponent scouting, video breakdown, phase management and transitions." },
        { title: "Individual Positional Training", score: 96, desc: "Tailored position-specific drills to eliminate deficiencies and amplify strengths." },
        { title: "Training Planning & Periodization", score: 94, desc: "Microcycle periodization tailored to match fixture frequency and physiological loads." },
        { title: "Team Leadership & Player Motivation", score: 97, desc: "Instilling a relentless winning mentality, dressing room unity and psychological resilience." },
        { title: "Bridging Youth to Senior Football", score: 96, desc: "Seamless adaptation of young prospects to physical and mental senior match demands." },
        { title: "Scouting & Player Profiling", score: 93, desc: "Accurate talent identification, analytical scouting dossiers and psychological appraisal." },
        { title: "Coaching Staff Synergy", score: 95, desc: "Seamless collaboration with fitness directors, video analysts and medical personnel." }
      ]
    },
    gallery: {
      sectionTitle: "GALLERY & ON-PITCH ACTION",
      sectionSub: "Moments from matchdays, training sessions and official credentials",
      photos: [
        {
          src: "/images/coach-portrait.png",
          caption: "Zdravko Rauković — Official Portrait",
          tag: "Official Portrait"
        },
        {
          src: "/images/coach-poster.jpg",
          caption: "Official Poster: Head Coach Cadets & Senior Assistant ŽFK Red Star Belgrade",
          tag: "Official Poster"
        },
        {
          src: "/images/coach-pitch-walk.jpg",
          caption: "Intense matchday focus and sideline leadership",
          tag: "Matchday"
        },
        {
          src: "/images/coach-tactics.png",
          caption: "Giving active tactical instructions and pitch positioning during training",
          tag: "Pitch Tactics"
        },
        {
          src: "/images/coach-cv-infographic.jpg",
          caption: "Career roadmap and UEFA qualifications overview",
          tag: "Official CV Roadmap"
        }
      ]
    },
    contact: {
      sectionTitle: "CONTACT ME",
      sectionSub: "Available for new coaching projects, club collaborations and managerial inquiries",
      phone: "+381 69 4032 703",
      email: "zdravkocoach@yahoo.com",
      location: "Kikinda / Belgrade, Serbia",
      whatsapp: "https://wa.me/381694032703?text=Hello%20Coach%20Zdravko,%20contacting%20you%20regarding%20a%20coaching%20opportunity.",
      viber: "viber://chat?number=%2B381694032703",
      formName: "Your Full Name",
      formEmail: "Your Email Address",
      formPhone: "Phone Number",
      formSubject: "Club / Organization / Subject",
      formMessage: "Your Message",
      sendButton: "Send Message",
      successMsg: "Thank you! Your message has been sent. Coach Zdravko will get back to you promptly."
    },
    cvModal: {
      title: "Official Coaching Curriculum Vitae — Zdravko Rauković",
      printBtn: "Print / Save as PDF",
      closeBtn: "Close"
    }
  }
};
