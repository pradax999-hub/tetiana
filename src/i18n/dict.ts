export type Lang = "cs" | "uk" | "en";

export const LANGS: { id: Lang; label: string; native: string }[] = [
  { id: "cs", label: "CZ", native: "Česky" },
  { id: "uk", label: "UA", native: "Українська" },
  { id: "en", label: "EN", native: "English" },
];

export const CONTACT = {
  phone: "+420773956149",
  phoneDisplay: "+420 773 956 149",
  email: "ttymkovych@icloud.com",
  whatsapp: "https://wa.me/420773956149",
};

type Dict = {
  metaTitle: string;
  brand: string;
  role: string;
  nav: {
    home: string;
    about: string;
    services: string;
    calculator: string;
    banks: string;
    contact: string;
    book: string;
  };
  hero: {
    kicker: string;
    t1: string;
    t2: string;
    sub: string;
    cta: string;
    secondary: string;
    years: string;
    yearsLabel: string;
    langs: string;
    langsLabel: string;
    clients: string;
    clientsLabel: string;
  };
  services: {
    kicker: string;
    title: string;
    lead: string;
    mortgage: { title: string; body: string; more: string };
    rent: { title: string; body: string; more: string };
    insurance: { title: string; body: string; more: string };
  };
  about: {
    kicker: string;
    title: string;
    p1: string;
    p2: string;
    p3: string;
    age: string;
    exp: string;
    city: string;
    quote: string;
    facts: { n: string; t: string; d: string }[];
  };
  how: {
    kicker: string;
    title: string;
    steps: { n: string; t: string; d: string }[];
  };
  calc: {
    kicker: string;
    title: string;
    lead: string;
    price: string;
    down: string;
    rate: string;
    term: string;
    extras: string;
    show: string;
    hide: string;
    insurance: string;
    bankFee: string;
    extraCosts: string;
    extrasNote: string;
    loan: string;
    downAmt: string;
    needNow: string;
    fullCost: string;
    monthly: string;
    plusIns: string;
    overpay: string;
    ofLoan: string;
    totalPaid: string;
    termLabel: string;
    afterYear: string;
    firstYearShare: string;
    needIncome: string;
    dsti: string;
    realCost: string;
    pricePlus: string;
    chartKicker: string;
    chartTitle: string;
    bankShare: string;
    homeShare: string;
    balance: string;
    hoverHint: string;
    yearOf: string;
    toBank: string;
    toBody: string;
    leftover: string;
    closedIn: string;
    maxYearBank: string;
    firstYearPct: string;
    tabs: Record<string, string>;
    byYear: string;
    byMonth: string;
    year: string;
    month: string;
    payment: string;
    interest: string;
    principal: string;
    share: string;
    note: string;
    empty: string;
    applyRate: string;
    apply: string;
    yearWord: string[];
    monthWord: string[];
  };
  early: {
    strategy: string;
    shorten: string;
    lowerPay: string;
    shortenHint: string;
    lowerHint: string;
    extra: string;
    fromMonth: string;
    lump: string;
    lumpMonth: string;
    holidays: string;
    holidayStart: string;
    holidayNote: string;
    newPay: string;
    firstMonth: string;
    term: string;
    overpay: string;
    ofBody: string;
    saved: string;
    ofOver: string;
    noSave: string;
    beforeAfter: string;
    monthly: string;
    interest: string;
    total: string;
    months: string;
    note: string;
  };
  compare: {
    second: string;
    rate: string;
    term: string;
    floating: string;
    after: string;
    review: string;
    floatNote: string;
    param: string;
    a: string;
    b: string;
    float: string;
    payment: string;
    overpay: string;
    total: string;
    fixTitle: string;
    fixBody: string;
    floatTitle: string;
    floatBody: string;
    shortTitle: string;
    shortBody: string;
  };
  rentVs: {
    rentNow: string;
    rentGrowth: string;
    horizon: string;
    appr: string;
    owner: string;
    ownerHint: string;
    rentTotal: string;
    mortPaid: string;
    plusDown: string;
    future: string;
    leftover: string;
    rentCost: string;
    buyCost: string;
    cheaperBuy: string;
    cheaperRent: string;
    note: string;
  };
  income: {
    dsti: string;
    yourIncome: string;
    co: string;
    other: string;
    saveTitle: string;
    saved: string;
    monthlySave: string;
    yield: string;
    need: string;
    withCo: string;
    yourDsti: string;
    pass: string;
    fail: string;
    maxLoan: string;
    maxPrice: string;
    saveTime: string;
    goal: string;
    increase: string;
    tax: string;
    taxSub: string;
    real: string;
    realSub: string;
    coTitle: string;
    coBody: string;
    taxTitle: string;
    taxBody: string;
    bufferTitle: string;
    bufferBody: string;
  };
  scenarios: {
    drop: string;
    extra: string;
    holidays: string;
    refi: string;
    newRate: string;
    refiIn: string;
    fees: string;
    market: string;
    price: string;
    rateChange: string;
    s1t: string;
    s1: string;
    s2t: string;
    s2: string;
    s3t: string;
    s3: string;
    s4t: string;
    s4: string;
    s5t: string;
    s5: string;
    s6t: string;
    s6: string;
    risk: string;
    edge: string;
    ok: string;
    worth: string;
    notWorth: string;
  };
  banksPage: {
    kicker: string;
    title: string;
    lead: string;
    all: string;
    market: string;
    green: string;
    byRate: string;
    byPay: string;
    bank: string;
    rate: string;
    payment: string;
    down: string;
    amount: string;
    term: string;
    fix: string;
    ltv: string;
    note: string;
    intoCalc: string;
    request: string;
  };
  contact: {
    kicker: string;
    title: string;
    lead: string;
    name: string;
    phone: string;
    email: string;
    service: string;
    message: string;
    time: string;
    send: string;
    sent: string;
    sentBody: string;
    or: string;
    call: string;
    write: string;
    wa: string;
    privacy: string;
    placeholderMsg: string;
    times: string[];
    services: string[];
  };
  footer: {
    blurb: string;
    legal: string;
    rights: string;
  };
  cta: {
    kicker: string;
    title: string;
    lead: string;
    button: string;
  };
};

export const dict: Record<Lang, Dict> = {
  cs: {
    metaTitle: "Tetiana Tymkovych — hypotéky, nájem, pojištění",
    brand: "Tetiana Tymkovych",
    role: "Hypotéky · Nájem · Pojištění",
    nav: {
      home: "Domů",
      about: "O mně",
      services: "Služby",
      calculator: "Kalkulačka",
      banks: "Banky",
      contact: "Kontakt",
      book: "Konzultace",
    },
    hero: {
      kicker: "Praha · Česká republika",
      t1: "Bydlení,",
      t2: "které dává smysl.",
      sub: "Hypotéky, nájem a pojištění v Česku — srozumitelně česky, ukrajinsky i anglicky. Spočítám splátku, porovnám banky a doprovodím vás až k podpisu.",
      cta: "Domluvit konzultaci",
      secondary: "Spočítat hypotéku",
      years: "2",
      yearsLabel: "roky praxe",
      langs: "3",
      langsLabel: "jazyky",
      clients: "34",
      clientsLabel: "let",
    },
    services: {
      kicker: "Co řeším",
      title: "Tři cesty k klidnému bydlení",
      lead: "Ať kupujete, pronajímáte, nebo chcete mít rodinu i byt pojištěné — projdeme to krok za krokem, bez žargonu a bez tlaku.",
      mortgage: {
        title: "Hypotéky",
        body: "Výběr banky, LTV, fixace, refinancování, mimořádné splátky. Spočítám, kolik opravdu zaplatíte — a která nabídka se vyplatí.",
        more: "Kalkulačka a banky",
      },
      rent: {
        title: "Nájem",
        body: "Smlouva, kauce, energie, práva nájemce i pronajímatele. Pomohu najít férový nájem a nenechat se zaskočit drobným písmem.",
        more: "Jak to probíhá",
      },
      insurance: {
        title: "Pojištění",
        body: "Nemovitost, domácnost, život, schopnost splácet. Banka často pojištění vyžaduje — já hlídám, abyste neplatili zbytečně.",
        more: "Co kryje pojistka",
      },
    },
    about: {
      kicker: "Portfolio",
      title: "Tetiana Tymkovych",
      p1: "Je mi 34 let. Dva roky pomáhám lidem v Česku s hypotékou, nájmem a pojištěním — Čechům, Ukrajincům i cizincům, kteří se v místním systému teprve orientují.",
      p2: "Vím, jaké to je číst sazebník banky v jazyce, který není váš mateřský. Proto všechno překládám do srozumitelné řeči: kolik zaplatíte teď, kolik bance, a co se stane, když se změní sazba nebo příjem.",
      p3: "Pracuji osobně. Žádný call-centr, žádný skript. Na konzultaci si sedneme — online nebo v Praze — a odcházíte s čísly, ne s pocitem.",
      age: "34 let",
      exp: "2 roky praxe",
      city: "Praha, Česko",
      quote:
        "Dobrá hypotéka není ta s nejnižší sazbou na billboardu. Je to ta, kterou unesete za pět let — i když se něco změní.",
      facts: [
        { n: "01", t: "Jazyky", d: "Česky, ukrajinsky, anglicky — stejná péče v každém z nich." },
        { n: "02", t: "Nezávislost", d: "Porovnávám nabídky bank, nejsem vázaná na jednu instituci." },
        { n: "03", t: "Poctivost", d: "Když se hypotéka nevyplatí, řeknu to. Někdy je lepší nájem." },
        { n: "04", t: "Doprovod", d: "Od prvního výpočtu po podpis u notáře a předání klíčů." },
      ],
    },
    how: {
      kicker: "Jak pracuji",
      title: "Čtyři kroky, žádné překvapení",
      steps: [
        { n: "01", t: "Konzultace", d: "Řeknete mi o příjmu, vkladu a o tom, co hledáte. 30–40 minut, zdarma." },
        { n: "02", t: "Čísla", d: "Spočítám splátku, DSTI, rezervu a porovnám sazby českých bank." },
        { n: "03", t: "Výběr", d: "Vybereme hypotéku, nájem nebo pojistku, která sedí vám — ne bance." },
        { n: "04", t: "Dotahuji", d: "Dokumenty, komunikace s bankou, pojistné smlouvy, předání." },
      ],
    },
    calc: {
      kicker: "Hypoteční kalkulačka",
      title: "Spočítejte hypotéku do koruny",
      lead: "Posuňte posuvníky — graf, přeplatek a zůstatek se přepočítají hned. Anuitní splátka, mimořádné splátky, refinancování a srovnání českých bank.",
      price: "Cena nemovitosti",
      down: "Vlastní zdroje",
      rate: "Úroková sazba",
      term: "Splatnost",
      extras: "Další náklady",
      show: "zobrazit",
      hide: "skrýt",
      insurance: "Pojištění, Kč / rok",
      bankFee: "Poplatky banky, Kč",
      extraCosts: "Odhad, právník, katastr, Kč",
      extrasNote: "Nepatří do měsíční splátky, ale ovlivňují, kolik musíte mít na začátku.",
      loan: "Výše hypotéky",
      downAmt: "Vlastní zdroje",
      needNow: "Potřeba na začátku",
      fullCost: "Celkové náklady",
      monthly: "Měsíční splátka",
      plusIns: "+ pojištění",
      overpay: "Přeplatek bance",
      ofLoan: "z jistiny",
      totalPaid: "Celkem zaplatíte",
      termLabel: "doba",
      afterYear: "Zůstatek po roce",
      firstYearShare: "podíl úroku v 1. roce",
      needIncome: "Příjem od",
      dsti: "při DSTI 40 % — interní strop většiny bank",
      realCost: "Skutečná cena bytu",
      pricePlus: "cena + úroky",
      chartKicker: "Kolik jde bance, kolik do bytu",
      chartTitle: "Splátka po letech",
      bankShare: "Úroky — bance",
      homeShare: "Jistina — do bytu",
      balance: "Zůstatek dluhu",
      hoverHint: "Najedťe na sloupec pro rozpad podle roku",
      yearOf: "Rok",
      toBank: "bance",
      toBody: "do jistiny",
      leftover: "zůstatek",
      closedIn: "Splaceno za",
      maxYearBank: "Nejvíc bance za rok",
      firstYearPct: "1. rok: podíl úroku",
      tabs: {
        schedule: "Splátkový kalendář",
        early: "Mimořádné splátky",
        compare: "Srovnání hypoték",
        banks: "Srovnání bank",
        rent: "Nájem vs. hypotéka",
        income: "Příjem a úspory",
        scenarios: "Scénáře",
      },
      byYear: "Po letech",
      byMonth: "Po měsících",
      year: "Rok",
      month: "Měsíc",
      payment: "Splátka",
      interest: "Úrok",
      principal: "Jistina",
      share: "Podíl %",
      note: "Anuitní výpočet, orientační. Skutečná sazba závisí na LTV, bonitě a pojištění.",
      empty: "Zvyšte výši hypotéky — vlastní zdroje teď pokrývají celou cenu.",
      applyRate: "Do kalkulačky",
      apply: "Poptávka",
      yearWord: ["rok", "roky", "let"],
      monthWord: ["měsíc", "měsíce", "měsíců"],
    },
    early: {
      strategy: "Strategie",
      shorten: "Zkrátit dobu",
      lowerPay: "Snížit splátku",
      shortenHint: "Splátka zůstává, zkrátí se splatnost — největší úspora na úrocích.",
      lowerHint: "Splatnost zůstává, klesne splátka — snazší, když klesne příjem.",
      extra: "Platit navíc každý měsíc",
      fromMonth: "Od měsíce",
      lump: "Jednorázová splátka",
      lumpMonth: "Měsíc jednorázové splátky",
      holidays: "Odklad splátek, měs.",
      holidayStart: "Od měsíce",
      holidayNote: "Při odkladu platíte většinou jen úrok — jistina neklesá, přeplatek roste.",
      newPay: "Nová splátka",
      firstMonth: "první měsíc",
      term: "Doba",
      overpay: "Přeplatek",
      ofBody: "z jistiny",
      saved: "Úspora na úrocích",
      ofOver: "přeplatku",
      noSave: "bez úspory",
      beforeAfter: "Bylo → je",
      monthly: "Měsíční splátka",
      interest: "Přeplatek na úrocích",
      total: "Celkem bance",
      months: "Doba",
      note: "Počítáno po měsících z aktuálního zůstatku. Mimořádná splátka mimo výročí fixace může mít poplatek — ověříme ve smlouvě.",
    },
    compare: {
      second: "Druhá varianta",
      rate: "Sazba",
      term: "Splatnost",
      floating: "Plovoucí sazba",
      after: "Po",
      review: "Moment změny",
      floatNote: "Plovoucí sazba = sazba ČNB + marže. Modelujeme šok: splátka se přepočte ze zůstatku.",
      param: "Parametr",
      a: "Varianta A",
      b: "Varianta B",
      float: "Plovoucí",
      payment: "Splátka",
      overpay: "Přeplatek",
      total: "Celkem",
      fixTitle: "Fixace",
      fixBody: "Sazba se nemění po dobu fixace. Splátka je předvídatelná.",
      floatTitle: "Plovoucí",
      floatBody: "Levnější, když ČNB sazby snižuje. Při šoku splátka stoupne.",
      shortTitle: "Kratší splatnost",
      shortBody: "Ušetříte na úrocích, ale měsíčně zaplatíte víc.",
    },
    rentVs: {
      rentNow: "Nájem teď",
      rentGrowth: "Růst nájmu / rok",
      horizon: "Horizont srovnání",
      appr: "Růst ceny bytu / rok",
      owner: "Náklady vlastníka / měs.",
      ownerHint: "daň, fond oprav, pojištění",
      rentTotal: "Nájem za období",
      mortPaid: "Splátky hypotéky",
      plusDown: "+ vklad a náklady",
      future: "Byt za období",
      leftover: "zůstatek dluhu",
      rentCost: "Nájem: čisté náklady",
      buyCost: "Hypotéka: čisté náklady (vč. růstu ceny)",
      cheaperBuy: "Za toto období vyjde hypotéka levněji o",
      cheaperRent: "Za toto období vyjde nájem levněji o",
      note: "Počítáme vklad + splátky + provoz − (budoucí cena − zůstatek). Nájem bez daňového zvýhodnění.",
    },
    income: {
      dsti: "Podíl splátky na příjmu (DSTI)",
      yourIncome: "Váš příjem, Kč/měs.",
      co: "Spolužadatel, Kč/měs.",
      other: "Jiné splátky, Kč/měs.",
      saveTitle: "Spoření na vklad",
      saved: "Už naspořeno, Kč",
      monthlySave: "Odkládám měsíčně, Kč",
      yield: "Výnos úspor",
      need: "Potřebný příjem",
      withCo: "včetně spolužadatele",
      yourDsti: "Vaše DSTI",
      pass: "banka většinou projde",
      fail: "nad limitem",
      maxLoan: "Max. hypotéka z příjmu",
      maxPrice: "max. cena cca",
      saveTime: "Spořit na vklad",
      goal: "cíl",
      increase: "zvyšte měsíční odklad",
      tax: "Daňové odpočty",
      taxSub: "úroky z hypotéky lze uplatnit v daňovém přiznání",
      real: "Skutečná cena bytu",
      realSub: "cena + úroky",
      coTitle: "Spolužadatel",
      coBody: "Druhý příjem zvyšuje dostupnou hypotéku.",
      taxTitle: "Daně",
      taxBody: "Úroky z úvěru na bydlení jdou uplatnit jako odpočet — sníží efektivní přeplatek.",
      bufferTitle: "Rezerva",
      bufferBody: "Komfortní splátka při vašem příjmu.",
    },
    scenarios: {
      drop: "Pokud klesne příjem",
      extra: "Platit navíc",
      holidays: "Odklad splátek",
      refi: "Refinancování",
      newRate: "Nová sazba",
      refiIn: "Refinancovat za",
      fees: "Náklady na vyřízení, Kč",
      market: "Výkyvy trhu",
      price: "Cena bytu",
      rateChange: "Změna sazby",
      s1t: "Příjem klesl",
      s1: "Splátka {pay} Kč při novém příjmu {inc} Kč — to je {pct} % příjmu (DSTI). {verdict}",
      s2t: "Platit +{extra} Kč měsíčně",
      s2: "Doba {from} → {to}, přeplatek {oi} → {ni}. Úspora {save} Kč.",
      s3t: "{n} odkladu",
      s3: "Platíte úrok: přeplatek {oi} → {ni} (+{d} Kč), doba {from} → {to}.",
      s4t: "Refinancování na {rate} % za {y}",
      s4: "Zůstatek {bal} Kč na {m} měs. Splátka {old} → {neu}. {verdict}",
      s5t: "Cena bytu {dir} o {n} %",
      s5: "Nová cena {price} Kč, úvěr {loan} Kč, splátka {pay} Kč.",
      s6t: "Sazba {dir} o {n} b.b.",
      s6: "Splátka {old} → {neu} Kč ({d} Kč měsíčně, {y} Kč ročně).",
      risk: "To je reálné riziko — zvažte snížení splátky nebo odklad.",
      edge: "Na hranici komfortního DSTI 40 % — držte rezervu 3–6 splátek.",
      ok: "Rezerva v příjmu zůstává.",
      worth: "Čistý přínos {n} Kč po nákladech.",
      notWorth: "Refinancování náklady nepokryje.",
    },
    banksPage: {
      kicker: "České banky · léto 2026",
      title: "Srovnání hypotečních sazeb",
      lead: "Orientační sazby podle aktuálních přehledů trhu. Konečná sazba závisí na LTV, příjmu a pojištění. Vyberte banku — dosadím sazbu do kalkulačky, nebo si rovnou domluvíme schůzku.",
      all: "Vše",
      market: "Standard",
      green: "Zelená / refix",
      byRate: "Podle sazby",
      byPay: "Podle splátky",
      bank: "Banka",
      rate: "Sazba 5 let",
      payment: "Splátka",
      down: "Vlastní zdroje",
      amount: "Výše",
      term: "Splatnost",
      fix: "Fixace 3 / 5 let",
      ltv: "LTV",
      note: "Sazby jsou orientační k létu 2026 (repo ČNB 3,75 %). Banky je mění týdně. Nejsem vázaná na jednu instituci — vybereme tu, která sedí vám.",
      intoCalc: "Do kalkulačky",
      request: "Poptávka",
    },
    contact: {
      kicker: "Konzultace",
      title: "Domluvme si termín",
      lead: "Napište, zavolejte nebo nechte zprávu. Ozvu se do jednoho pracovního dne. První konzultace je nezávazná.",
      name: "Jméno",
      phone: "Telefon",
      email: "E-mail",
      service: "Téma",
      message: "Zpráva",
      time: "Preferovaný čas",
      send: "Odeslat poptávku",
      sent: "Děkuji. Ozvu se.",
      sentBody: "Zpráva je připravená ve vašem e-mailu. Pokud se neotevřel, napište mi přímo.",
      or: "nebo rovnou",
      call: "Zavolat",
      write: "Napsat e-mail",
      wa: "WhatsApp",
      privacy: "Odesláním souhlasíte, že vás budu kontaktovat ohledně poptávky. Údaje nikomu nepředávám.",
      placeholderMsg: "Např. hledáme byt 3+kk v Praze, máme 800 tis. Kč, příjem 75 tis. Kč…",
      times: ["Ráno (8–11)", "Poledne (11–14)", "Odpoledne (14–18)", "Večer (18–20)"],
      services: ["Hypotéka", "Nájem", "Pojištění", "Refinancování", "Nájem vs. koupě", "Jiné"],
    },
    footer: {
      blurb: "Hypotéky, nájem a pojištění v České republice — srozumitelně česky, ukrajinsky a anglicky.",
      legal: "Kalkulačka je orientační a není nabídkou na uzavření smlouvy.",
      rights: "© 2026 Tetiana Tymkovych.",
    },
    cta: {
      kicker: "Začít",
      title: "Pojďme spočítat vaše bydlení.",
      lead: "30–40 minut, zdarma, bez závazku. Přinesu čísla — vy se rozhodnete.",
      button: "Domluvit konzultaci",
    },
  },
  uk: {
    metaTitle: "Тетяна Тимкович — іпотека, оренда, страхування",
    brand: "Тетяна Тимкович",
    role: "Іпотека · Оренда · Страхування",
    nav: {
      home: "Головна",
      about: "Про мене",
      services: "Послуги",
      calculator: "Калькулятор",
      banks: "Банки",
      contact: "Контакт",
      book: "Консультація",
    },
    hero: {
      kicker: "Прага · Чехія",
      t1: "Житло,",
      t2: "яке має сенс.",
      sub: "Іпотека, оренда і страхування в Чехії — зрозуміло українською, чеською та англійською. Порахую платіж, порівняю банки і проведу до підпису.",
      cta: "Записатися на консультацію",
      secondary: "Порахувати іпотеку",
      years: "2",
      yearsLabel: "роки досвіду",
      langs: "3",
      langsLabel: "мови",
      clients: "34",
      clientsLabel: "роки",
    },
    services: {
      kicker: "Що роблю",
      title: "Три шляхи до спокійного житла",
      lead: "Купуєте, винаймаєте чи хочете захистити сім’ю і квартиру — пройдемо крок за кроком, без жаргону і без тиску.",
      mortgage: {
        title: "Іпотека",
        body: "Вибір банку, LTV, фіксація ставки, рефінансування, дострокові платежі. Порахую, скільки ви насправді заплатите.",
        more: "Калькулятор і банки",
      },
      rent: {
        title: "Оренда",
        body: "Договір, застава, комінали, права орендаря і власника. Допоможу знайти чесні умови і не проґавити дрібний шрифт.",
        more: "Як це відбувається",
      },
      insurance: {
        title: "Страхування",
        body: "Нерухомість, оселя, життя, здатність платити. Банк часто вимагає поліс — я стежу, щоб ви не переплачували.",
        more: "Що покриває поліс",
      },
    },
    about: {
      kicker: "Портфоліо",
      title: "Тетяна Тимкович",
      p1: "Мені 34 роки. Два роки допомагаю людям у Чехії з іпотекою, орендою і страхуванням — чехам, українцям і тим, хто ще орієнтується в місцевій системі.",
      p2: "Знаю, як це — читати тариф банку мовою, яка не є рідною. Тому все перекладаю на зрозумілу: скільки зараз, скільки банку, і що буде, якщо зміниться ставка чи дохід.",
      p3: "Працюю особисто. Без кол-центру і скриптів. На консультації сідаємо — онлайн або в Празі — і ви йдете з цифрами, не з відчуттям.",
      age: "34 роки",
      exp: "2 роки досвіду",
      city: "Прага, Чехія",
      quote:
        "Хороша іпотека — не та, що на білборді з найнижчою ставкою. Це та, яку ви витримаєте за п’ять років, навіть якщо щось зміниться.",
      facts: [
        { n: "01", t: "Мови", d: "Українська, чеська, англійська — однакова увага кожною." },
        { n: "02", t: "Незалежність", d: "Порівнюю пропозиції банків, не прив’язана до однієї установи." },
        { n: "03", t: "Чесність", d: "Якщо іпотека невигідна — скажу. Іноді краща оренда." },
        { n: "04", t: "Супровід", d: "Від першого розрахунку до підпису в нотаріуса і ключів." },
      ],
    },
    how: {
      kicker: "Як працюю",
      title: "Чотири кроки, без сюрпризів",
      steps: [
        { n: "01", t: "Консультація", d: "Розкажете про дохід, внесок і те, що шукаєте. 30–40 хвилин, безкоштовно." },
        { n: "02", t: "Цифри", d: "Порахую платіж, DSTI, запас і порівняю ставки чеських банків." },
        { n: "03", t: "Вибір", d: "Оберемо іпотеку, оренду чи поліс, який пасує вам — не банку." },
        { n: "04", t: "Доводжу", d: "Документи, банк, страхові договори, передача ключів." },
      ],
    },
    calc: {
      kicker: "Іпотечний калькулятор",
      title: "Порахуйте іпотеку до крони",
      lead: "Рухайте повзунки — графік, переплата і залишок оновлюються миттєво. Ануїтет, дострокові платежі, рефінансування і порівняння чеських банків.",
      price: "Ціна квартири",
      down: "Власний внесок",
      rate: "Відсоткова ставка",
      term: "Строк кредиту",
      extras: "Додаткові витрати",
      show: "показати",
      hide: "сховати",
      insurance: "Страхування, Kč / рік",
      bankFee: "Комісія банку, Kč",
      extraCosts: "Оцінка, юрист, кадастр, Kč",
      extrasNote: "Не входять у щомісячний платіж, але впливають на суму на старті.",
      loan: "Сума іпотеки",
      downAmt: "Власний внесок",
      needNow: "Потрібно на старті",
      fullCost: "Повна вартість",
      monthly: "Щомісячний платіж",
      plusIns: "+ страхування",
      overpay: "Переплата банку",
      ofLoan: "від тіла кредиту",
      totalPaid: "Усього виплат",
      termLabel: "строк",
      afterYear: "Залишок через рік",
      firstYearShare: "частка відсотків у 1-й рік",
      needIncome: "Потрібен дохід від",
      dsti: "при DSTI 40 % — внутрішній ліміт більшості банків",
      realCost: "Реальна вартість квартири",
      pricePlus: "ціна + відсотки",
      chartKicker: "Скільки банку, скільки в квартиру",
      chartTitle: "Платіж за роками",
      bankShare: "Відсотки — банку",
      homeShare: "Тіло — в квартиру",
      balance: "Залишок боргу",
      hoverHint: "Наведіть на стовпчик, щоб побачити рік",
      yearOf: "Рік",
      toBank: "банку",
      toBody: "в тіло",
      leftover: "залишок",
      closedIn: "Закрито за",
      maxYearBank: "Макс. банку за рік",
      firstYearPct: "1-й рік: частка %",
      tabs: {
        schedule: "Графік платежів",
        early: "Дострокове погашення",
        compare: "Порівняння іпотек",
        banks: "Порівняння банків",
        rent: "Оренда vs іпотека",
        income: "Дохід і накопичення",
        scenarios: "Сценарії",
      },
      byYear: "По роках",
      byMonth: "По місяцях",
      year: "Рік",
      month: "Місяць",
      payment: "Платіж",
      interest: "Відсотки",
      principal: "Тіло",
      share: "Частка %",
      note: "Ануїтетний розрахунок, орієнтовний. Реальна ставка залежить від LTV, доходу і страховки.",
      empty: "Збільште суму кредиту — внесок покриває всю ціну.",
      applyRate: "У калькулятор",
      apply: "Заявка",
      yearWord: ["рік", "роки", "років"],
      monthWord: ["місяць", "місяці", "місяців"],
    },
    early: {
      strategy: "Стратегія",
      shorten: "Скоротити строк",
      lowerPay: "Зменшити платіж",
      shortenHint: "Платіж той самий, строк коротший — максимум економії на відсотках.",
      lowerHint: "Строк той самий, платіж нижчий — легше, якщо впав дохід.",
      extra: "Платити понад платіж щомісяця",
      fromMonth: "З місяця",
      lump: "Разовий внесок",
      lumpMonth: "Місяць разового внеску",
      holidays: "Кредитні канікули, міс.",
      holidayStart: "З місяця",
      holidayNote: "У канікули часто платите лише відсотки — борг не зменшується.",
      newPay: "Новий платіж",
      firstMonth: "перший місяць",
      term: "Строк",
      overpay: "Переплата",
      ofBody: "від тіла",
      saved: "Економія на відсотках",
      ofOver: "переплати",
      noSave: "без економії",
      beforeAfter: "Було → стало",
      monthly: "Щомісячний платіж",
      interest: "Переплата за відсотками",
      total: "Усього банку",
      months: "Строк",
      note: "Помісячний розрахунок із фактичного залишку. Дострокове погашення поза річницею фіксації може мати комісію.",
    },
    compare: {
      second: "Другий варіант",
      rate: "Ставка",
      term: "Строк",
      floating: "Плаваюча ставка",
      after: "Через",
      review: "Момент перегляду",
      floatNote: "Плаваюча ставка = ставка ЧНБ + маржа. Моделюємо шок: платіж перераховується із залишку.",
      param: "Параметр",
      a: "Варіант A",
      b: "Варіант B",
      float: "Плаваюча",
      payment: "Платіж",
      overpay: "Переплата",
      total: "Усього",
      fixTitle: "Фіксація",
      fixBody: "Ставка не змінюється протягом фіксації. Платіж передбачуваний.",
      floatTitle: "Плаваюча",
      floatBody: "Дешевше, коли ЧНБ знижує ставки. При шоці платіж зростає.",
      shortTitle: "Коротший строк",
      shortBody: "Економія на відсотках, але щомісяця більше.",
    },
    rentVs: {
      rentNow: "Оренда зараз",
      rentGrowth: "Зростання оренди / рік",
      horizon: "Горизонт порівняння",
      appr: "Зростання ціни квартири / рік",
      owner: "Витрати власника / міс.",
      ownerHint: "податок, фонд ремонту, страховка",
      rentTotal: "Оренда за період",
      mortPaid: "Платежі за іпотекою",
      plusDown: "+ внесок і витрати",
      future: "Квартира через період",
      leftover: "залишок боргу",
      rentCost: "Оренда: чисті витрати",
      buyCost: "Іпотека: чисті витрати (з урахуванням ціни)",
      cheaperBuy: "За цей період іпотека дешевша на",
      cheaperRent: "За цей період оренда дешевша на",
      note: "Рахуємо внесок + платежі + утримання − (майбутня ціна − залишок).",
    },
    income: {
      dsti: "Частка платежу в доході (DSTI)",
      yourIncome: "Ваш дохід, Kč/міс.",
      co: "Співпозичальник, Kč/міс.",
      other: "Інші кредити, Kč/міс.",
      saveTitle: "Накопичення на внесок",
      saved: "Уже накопичено, Kč",
      monthlySave: "Відкладаю на місяць, Kč",
      yield: "Дохідність накопичень",
      need: "Потрібен дохід",
      withCo: "з урахуванням співпозичальника",
      yourDsti: "Ваш DSTI",
      pass: "банк, ймовірно, пропустить",
      fail: "понад ліміт",
      maxLoan: "Макс. іпотека за доходом",
      maxPrice: "макс. ціна ≈",
      saveTime: "Копити на внесок",
      goal: "ціль",
      increase: "збільште щомісячні відкладення",
      tax: "Податкові відрахування",
      taxSub: "відсотки за іпотекою можна врахувати в декларації",
      real: "Реальна вартість квартири",
      realSub: "ціна + відсотки",
      coTitle: "Співпозичальник",
      coBody: "Другий дохід збільшує доступну суму кредиту.",
      taxTitle: "Податки",
      taxBody: "Відсотки за житловим кредитом можна відняти — це зменшує ефективну переплату.",
      bufferTitle: "Запас",
      bufferBody: "Комфортний платіж за вашим доходом.",
    },
    scenarios: {
      drop: "Якщо дохід упав",
      extra: "Платити додатково",
      holidays: "Кредитні канікули",
      refi: "Рефінансування",
      newRate: "Нова ставка",
      refiIn: "Рефінансувати через",
      fees: "Витрати на оформлення, Kč",
      market: "Коливання ринку",
      price: "Ціна квартири",
      rateChange: "Зміна ставки",
      s1t: "Дохід упав",
      s1: "Платіж {pay} Kč при новому доході {inc} Kč — це {pct} % доходу (DSTI). {verdict}",
      s2t: "Платити +{extra} Kč щомісяця",
      s2: "Строк {from} → {to}, переплата {oi} → {ni}. Економія {save} Kč.",
      s3t: "{n} канікул",
      s3: "Платите відсотки: переплата {oi} → {ni} (+{d} Kč), строк {from} → {to}.",
      s4t: "Рефінансування під {rate} % через {y}",
      s4: "Залишок {bal} Kč на {m} міс. Платіж {old} → {neu}. {verdict}",
      s5t: "Ціна квартири {dir} на {n} %",
      s5: "Нова ціна {price} Kč, кредит {loan} Kč, платіж {pay} Kč.",
      s6t: "Ставка {dir} на {n} п.п.",
      s6: "Платіж {old} → {neu} Kč ({d} Kč на місяць, {y} Kč на рік).",
      risk: "Це реальний ризик — розгляньте зменшення платежу або канікули.",
      edge: "На межі комфортного DSTI 40 % — тримайте подушку 3–6 платежів.",
      ok: "Запас за доходом зберігається.",
      worth: "Чиста вигода {n} Kč з урахуванням витрат.",
      notWorth: "Рефінансування не покриває витрати.",
    },
    banksPage: {
      kicker: "Чеські банки · літо 2026",
      title: "Порівняння іпотечних ставок",
      lead: "Орієнтовні ставки за ринковими оглядами. Фінальна ставка залежить від LTV, доходу і страховки. Оберіть банк — підставлю ставку в калькулятор або одразу запишемось.",
      all: "Усі",
      market: "Стандарт",
      green: "Зелена / рефікс",
      byRate: "За ставкою",
      byPay: "За платежем",
      bank: "Банк",
      rate: "Ставка 5 років",
      payment: "Платіж",
      down: "Внесок",
      amount: "Сума",
      term: "Строк",
      fix: "Фіксація 3 / 5 років",
      ltv: "LTV",
      note: "Ставки орієнтовні на літо 2026 (ставка ЧНБ 3,75 %). Банки змінюють їх щотижня. Я не прив’язана до однієї установи.",
      intoCalc: "У калькулятор",
      request: "Заявка",
    },
    contact: {
      kicker: "Консультація",
      title: "Запишемось на зустріч",
      lead: "Напишіть, зателефонуйте або залиште заявку. Відповім протягом робочого дня. Перша консультація без зобов’язань.",
      name: "Ім’я",
      phone: "Телефон",
      email: "E-mail",
      service: "Тема",
      message: "Повідомлення",
      time: "Зручний час",
      send: "Надіслати заявку",
      sent: "Дякую. Відповім.",
      sentBody: "Лист відкриється у вашій пошті. Якщо ні — напишіть мені напряму.",
      or: "або одразу",
      call: "Зателефонувати",
      write: "Написати e-mail",
      wa: "WhatsApp",
      privacy: "Надсилаючи, ви погоджуєтесь, що я зв’яжусь щодо заявки. Дані нікому не передаю.",
      placeholderMsg: "Напр. шукаємо 3+kk у Празі, маємо 800 тис. Kč, дохід 75 тис. Kč…",
      times: ["Ранок (8–11)", "Обід (11–14)", "День (14–18)", "Вечір (18–20)"],
      services: ["Іпотека", "Оренда", "Страхування", "Рефінансування", "Оренда vs купівля", "Інше"],
    },
    footer: {
      blurb: "Іпотека, оренда і страхування в Чехії — зрозуміло українською, чеською та англійською.",
      legal: "Калькулятор має довідковий характер і не є офертою.",
      rights: "© 2026 Тетяна Тимкович.",
    },
    cta: {
      kicker: "Почати",
      title: "Порахуємо ваше житло.",
      lead: "30–40 хвилин, безкоштовно, без зобов’язань. Я принесу цифри — ви вирішите.",
      button: "Записатися на консультацію",
    },
  },
  en: {
    metaTitle: "Tetiana Tymkovych — mortgages, rentals, insurance",
    brand: "Tetiana Tymkovych",
    role: "Mortgages · Rentals · Insurance",
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      calculator: "Calculator",
      banks: "Banks",
      contact: "Contact",
      book: "Book a call",
    },
    hero: {
      kicker: "Prague · Czech Republic",
      t1: "A home",
      t2: "that makes sense.",
      sub: "Mortgages, rentals and insurance in the Czech Republic — explained clearly in English, Czech and Ukrainian. I’ll run the numbers, compare banks, and stay with you through signing.",
      cta: "Book a consultation",
      secondary: "Run the calculator",
      years: "2",
      yearsLabel: "years of practice",
      langs: "3",
      langsLabel: "languages",
      clients: "34",
      clientsLabel: "years old",
    },
    services: {
      kicker: "What I do",
      title: "Three paths to a calmer home",
      lead: "Whether you are buying, renting, or protecting a family and a flat — we go step by step, without jargon and without pressure.",
      mortgage: {
        title: "Mortgages",
        body: "Bank selection, LTV, rate fixation, refinancing, extra repayments. I’ll show you what you actually pay — and which offer is worth it.",
        more: "Calculator & banks",
      },
      rent: {
        title: "Rentals",
        body: "Lease, deposit, utilities, tenant and landlord rights. I’ll help you find a fair rent and not get caught by the small print.",
        more: "How it works",
      },
      insurance: {
        title: "Insurance",
        body: "Property, household, life, ability to repay. Banks often require a policy — I make sure you are not overpaying.",
        more: "What a policy covers",
      },
    },
    about: {
      kicker: "Portfolio",
      title: "Tetiana Tymkovych",
      p1: "I’m 34. For two years I’ve been helping people in the Czech Republic with mortgages, rentals and insurance — Czechs, Ukrainians, and anyone still finding their way around the local system.",
      p2: "I know what it is like to read a bank rate sheet in a language that isn’t yours. So I translate everything into plain numbers: what you pay now, what the bank takes, and what happens if the rate or your income changes.",
      p3: "I work in person. No call centre, no script. We sit down — online or in Prague — and you leave with figures, not a feeling.",
      age: "34 years old",
      exp: "2 years of practice",
      city: "Prague, Czechia",
      quote:
        "A good mortgage is not the one with the lowest billboard rate. It is the one you can still carry in five years — even if something changes.",
      facts: [
        { n: "01", t: "Languages", d: "English, Czech, Ukrainian — the same care in each." },
        { n: "02", t: "Independence", d: "I compare bank offers. I am not tied to a single institution." },
        { n: "03", t: "Honesty", d: "If a mortgage does not pay off, I will say so. Sometimes rent is better." },
        { n: "04", t: "Follow-through", d: "From the first calculation to the notary and the keys." },
      ],
    },
    how: {
      kicker: "How I work",
      title: "Four steps, no surprises",
      steps: [
        { n: "01", t: "Consultation", d: "Income, deposit, what you are looking for. 30–40 minutes, free." },
        { n: "02", t: "The numbers", d: "Payment, DSTI, a buffer, and a comparison of Czech bank rates." },
        { n: "03", t: "The choice", d: "We pick the mortgage, rental or policy that fits you — not the bank." },
        { n: "04", t: "I close it", d: "Paperwork, the bank, insurance contracts, handover." },
      ],
    },
    calc: {
      kicker: "Mortgage calculator",
      title: "Price the mortgage to the crown",
      lead: "Move the sliders — the chart, overpayment and balance update instantly. Annuity payment, extra repayments, refinancing and a comparison of Czech banks.",
      price: "Property price",
      down: "Down payment",
      rate: "Interest rate",
      term: "Term",
      extras: "Extra costs",
      show: "show",
      hide: "hide",
      insurance: "Insurance, CZK / year",
      bankFee: "Bank fees, CZK",
      extraCosts: "Valuation, lawyer, cadastre, CZK",
      extrasNote: "Not part of the monthly payment, but they change how much you need at the start.",
      loan: "Loan amount",
      downAmt: "Down payment",
      needNow: "Needed at start",
      fullCost: "Total cost",
      monthly: "Monthly payment",
      plusIns: "+ insurance",
      overpay: "Interest to the bank",
      ofLoan: "of principal",
      totalPaid: "Total repaid",
      termLabel: "term",
      afterYear: "Balance after a year",
      firstYearShare: "interest share in year 1",
      needIncome: "Income from",
      dsti: "at 40% DSTI — the internal cap at most banks",
      realCost: "True cost of the flat",
      pricePlus: "price + interest",
      chartKicker: "How much goes to the bank, how much into the home",
      chartTitle: "Payments by year",
      bankShare: "Interest — to the bank",
      homeShare: "Principal — into the home",
      balance: "Remaining debt",
      hoverHint: "Hover a column to see the year breakdown",
      yearOf: "Year",
      toBank: "to the bank",
      toBody: "to principal",
      leftover: "balance",
      closedIn: "Paid off in",
      maxYearBank: "Peak year to the bank",
      firstYearPct: "Year 1: interest share",
      tabs: {
        schedule: "Amortisation",
        early: "Extra repayments",
        compare: "Compare mortgages",
        banks: "Compare banks",
        rent: "Rent vs buy",
        income: "Income & savings",
        scenarios: "Scenarios",
      },
      byYear: "By year",
      byMonth: "By month",
      year: "Year",
      month: "Month",
      payment: "Payment",
      interest: "Interest",
      principal: "Principal",
      share: "Share %",
      note: "Annuity calculation, indicative. The real rate depends on LTV, income and insurance.",
      empty: "Increase the loan — the down payment currently covers the whole price.",
      applyRate: "Use in calculator",
      apply: "Enquire",
      yearWord: ["year", "years", "years"],
      monthWord: ["month", "months", "months"],
    },
    early: {
      strategy: "Strategy",
      shorten: "Shorten the term",
      lowerPay: "Lower the payment",
      shortenHint: "Payment stays, term shrinks — the most interest saved.",
      lowerHint: "Term stays, payment drops — easier if income falls.",
      extra: "Pay extra every month",
      fromMonth: "Starting month",
      lump: "One-off repayment",
      lumpMonth: "Month of the lump sum",
      holidays: "Payment holiday, months",
      holidayStart: "Starting month",
      holidayNote: "On a holiday you often pay interest only — the balance does not fall.",
      newPay: "New payment",
      firstMonth: "first month",
      term: "Term",
      overpay: "Interest",
      ofBody: "of principal",
      saved: "Interest saved",
      ofOver: "of overpayment",
      noSave: "no saving",
      beforeAfter: "Before → after",
      monthly: "Monthly payment",
      interest: "Interest paid",
      total: "Total to the bank",
      months: "Term",
      note: "Month-by-month on the live balance. An extra repayment outside a fixation anniversary may carry a fee.",
    },
    compare: {
      second: "Second option",
      rate: "Rate",
      term: "Term",
      floating: "Floating rate",
      after: "After",
      review: "Review point",
      floatNote: "Floating = CNB rate + bank margin. We model a shock: the payment is recast on the remaining balance.",
      param: "Item",
      a: "Option A",
      b: "Option B",
      float: "Floating",
      payment: "Payment",
      overpay: "Interest",
      total: "Total",
      fixTitle: "Fixed",
      fixBody: "The rate does not move during the fixation. The payment is predictable.",
      floatTitle: "Floating",
      floatBody: "Cheaper when the CNB cuts. In a shock the payment rises.",
      shortTitle: "Shorter term",
      shortBody: "You save on interest, but pay more each month.",
    },
    rentVs: {
      rentNow: "Rent now",
      rentGrowth: "Rent growth / year",
      horizon: "Comparison horizon",
      appr: "Flat price growth / year",
      owner: "Owner costs / month",
      ownerHint: "tax, repairs, insurance",
      rentTotal: "Rent over the period",
      mortPaid: "Mortgage payments",
      plusDown: "+ deposit and costs",
      future: "Flat after the period",
      leftover: "remaining debt",
      rentCost: "Rent: net cost",
      buyCost: "Mortgage: net cost (incl. price growth)",
      cheaperBuy: "Over this period the mortgage is cheaper by",
      cheaperRent: "Over this period rent is cheaper by",
      note: "We count deposit + payments + running costs − (future price − remaining debt).",
    },
    income: {
      dsti: "Payment as a share of income (DSTI)",
      yourIncome: "Your income, CZK/mo",
      co: "Co-borrower, CZK/mo",
      other: "Other loans, CZK/mo",
      saveTitle: "Saving for the deposit",
      saved: "Already saved, CZK",
      monthlySave: "I put aside / month, CZK",
      yield: "Savings yield",
      need: "Income needed",
      withCo: "including co-borrower",
      yourDsti: "Your DSTI",
      pass: "most banks would pass this",
      fail: "above the limit",
      maxLoan: "Max loan from income",
      maxPrice: "max price ≈",
      saveTime: "Time to save the deposit",
      goal: "goal",
      increase: "increase the monthly saving",
      tax: "Tax relief",
      taxSub: "mortgage interest can be deducted in a Czech tax return",
      real: "True cost of the flat",
      realSub: "price + interest",
      coTitle: "Co-borrower",
      coBody: "A second income raises the loan you can get.",
      taxTitle: "Tax",
      taxBody: "Interest on a housing loan can be deducted — it lowers the effective overpayment.",
      bufferTitle: "Buffer",
      bufferBody: "A comfortable payment at your income.",
    },
    scenarios: {
      drop: "If income falls",
      extra: "Pay extra",
      holidays: "Payment holiday",
      refi: "Refinancing",
      newRate: "New rate",
      refiIn: "Refinance in",
      fees: "Arrangement costs, CZK",
      market: "Market swings",
      price: "Flat price",
      rateChange: "Rate change",
      s1t: "Income dropped",
      s1: "Payment {pay} CZK on a new income of {inc} CZK — {pct}% of income (DSTI). {verdict}",
      s2t: "Pay +{extra} CZK every month",
      s2: "Term {from} → {to}, interest {oi} → {ni}. Saved {save} CZK.",
      s3t: "{n} holiday",
      s3: "You pay interest: overpay {oi} → {ni} (+{d} CZK), term {from} → {to}.",
      s4t: "Refinance at {rate}% in {y}",
      s4: "Balance {bal} CZK over {m} mo. Payment {old} → {neu}. {verdict}",
      s5t: "Flat price {dir} by {n}%",
      s5: "New price {price} CZK, loan {loan} CZK, payment {pay} CZK.",
      s6t: "Rate {dir} by {n} pp",
      s6: "Payment {old} → {neu} CZK ({d} CZK / month, {y} CZK / year).",
      risk: "A real risk — consider lowering the payment or a holiday.",
      edge: "On the edge of a 40% DSTI — keep a 3–6 payment buffer.",
      ok: "The income buffer still holds.",
      worth: "Net gain {n} CZK after costs.",
      notWorth: "Refinancing does not cover the costs.",
    },
    banksPage: {
      kicker: "Czech banks · summer 2026",
      title: "Mortgage rate comparison",
      lead: "Indicative rates from current market surveys. The final rate depends on LTV, income and insurance. Pick a bank — I’ll drop the rate into the calculator, or we book a call.",
      all: "All",
      market: "Standard",
      green: "Green / refix",
      byRate: "By rate",
      byPay: "By payment",
      bank: "Bank",
      rate: "5-year rate",
      payment: "Payment",
      down: "Deposit",
      amount: "Amount",
      term: "Term",
      fix: "Fix 3 / 5 years",
      ltv: "LTV",
      note: "Rates are indicative as of summer 2026 (CNB repo 3.75%). Banks change them weekly. I am not tied to one institution.",
      intoCalc: "Use in calculator",
      request: "Enquire",
    },
    contact: {
      kicker: "Consultation",
      title: "Let’s pick a time",
      lead: "Call, write or leave a note. I reply within one working day. The first conversation is free and with no obligation.",
      name: "Name",
      phone: "Phone",
      email: "Email",
      service: "Topic",
      message: "Message",
      time: "Preferred time",
      send: "Send enquiry",
      sent: "Thank you. I’ll be in touch.",
      sentBody: "Your mail app should open. If it doesn’t, write to me directly.",
      or: "or right away",
      call: "Call",
      write: "Email",
      wa: "WhatsApp",
      privacy: "By sending, you agree I may contact you about this enquiry. I do not share your details.",
      placeholderMsg: "e.g. looking for a 3+kk in Prague, 800k CZK saved, income 75k CZK…",
      times: ["Morning (8–11)", "Midday (11–14)", "Afternoon (14–18)", "Evening (18–20)"],
      services: ["Mortgage", "Rental", "Insurance", "Refinancing", "Rent vs buy", "Other"],
    },
    footer: {
      blurb: "Mortgages, rentals and insurance in the Czech Republic — clearly, in English, Czech and Ukrainian.",
      legal: "The calculator is indicative and is not an offer to enter into a contract.",
      rights: "© 2026 Tetiana Tymkovych.",
    },
    cta: {
      kicker: "Start",
      title: "Let’s price your home.",
      lead: "30–40 minutes, free, no obligation. I bring the numbers — you decide.",
      button: "Book a consultation",
    },
  },
};

export function interpolate(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
}
