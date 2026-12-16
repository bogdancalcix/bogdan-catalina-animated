// Bogdan & Cătălina · 28 May 2027
(() => {
  "use strict";


  const RSVP_API_URL = "https://gfkpxyxgrfaumyqalgpg.supabase.co/functions/v1/mywedding-api";
  const WEDDING_SLUG = "bogdan-catalina";
  const I18N = {
    ro: {
      heroKicker: "Ne căsătorim",
      menu: "Meniu",
      invitation: "Invitația",
      replay: "Înapoi la început",
      open: "Descoperă invitația",
      skip: "Continuă",
      backup: "Deschide formularul online",
      photoLine: "Povestea noastră continuă cu voi",
      intro1: "Fiecare dintre voi a lăsat ceva în povestea noastră.",
      intro2: "Unii ne-ați văzut crescând, alții ați crescut alături de noi.",
      intro3: "De aceea, cea mai importantă pagină vrem s-o scriem împreună cu voi.",
      couple: "Mirii",
      invite: "vă invităm să ne fiți aproape în ziua în care dragostea noastră devine o promisiune pentru o viață.",
      dateLong: "Vineri, 28 Mai 2027",
      hour: "Ora 16:30",
      withLove: "Cu drag vă așteptăm!",
      scroll: "Derulează",
      countdownTitle: "Numărăm zilele",
      days: "zile",
      hours: "ore",
      minutes: "minute",
      seconds: "secunde",
      dayTitle: "Programul zilei",
      dayKicker: "Vineri, 28 mai",
      s1t: "Plecarea autocarului",
      s1d: "Din centrul orașului Padova (punctul exact de întâlnire va fi anunțat).",
      s2t: "Cununia religioasă",
      s2d: "Biserica Ortodoxă „Nașterea Maicii Domnului”, Padova.",
      s3t: "Spre Dal Contadino",
      s3d: "Autocarul vă duce de la biserică la locul petrecerii, pe dealurile Colli Euganei.",
      s4t: "Petrecerea",
      s4d: "Aperitiv, cină și dans sub cerul liber.",
      s5t: "Întoarcerea",
      s5d: "Autocarul vă aduce înapoi în centrul orașului Padova.",
      lateNight: "La final",
      outTitle: "Totul, sub cerul liber",
      outBody: "Întreaga petrecere va avea loc în aer liber, iar o parte se va desfășura în grădină, pe iarbă.",
      outTip: "Doamnelor, vă recomandăm încălțăminte comodă.",
      placesTitle: "Locațiile",
      mapSources: "Sursele hărții",
      church: "Cununia",
      churchName: "Biserica Ortodoxă „Nașterea Maicii Domnului”",
      churchAddr: "Brusegana, Padova",
      venue: "Petrecerea",
      navigate: "Deschide în hărți",
      travelTitle: "Drum & cazare",
      arriveTitle: "Sosirea",
      arriveBody: "Cei mai mulți dintre voi care veniți din afara Italiei veți ateriza pe Aeroportul Veneția Marco Polo. De acolo, autobuzul direct Busitalia ajunge la Autogara din Padova în aproximativ 45 de minute.",
      arriveStep1: "Aeroportul Veneția Marco Polo",
      arriveStep1d: "Autobuzul Busitalia „Padova – Venezia Aeroporto” pleacă cam la fiecare 40 de minute, între 06:30 și 23:50.",
      arriveStep2: "Autogara Padova",
      arriveStep2d: "Aproximativ 45 de minute de drum. Biletul se cumpără online sau în aeroport.",
      arriveStep3d: "Cam 15 minute de mers pe jos până la hotel, pe Corso Milano.",
      timetable: "Vezi orarul autobuzului",
      stayTitle: "Cazarea recomandată",
      stayBody: "În inima orașului, aproape de autogară și de punctul de plecare al autocarului.",
      stayLink: "Vezi hotelul",
      shuttleTitle: "Transport asigurat",
      shuttleBody: "Pentru invitații fără transport propriu, ne vom ocupa noi de drum în ziua nunții: din centrul Padovei la biserică, apoi la Dal Contadino și înapoi în oraș.",
      rsvpKicker: "Ne-ar bucura să știm dacă veți fi alături de noi.",
      rsvpTitle: "Confirmă prezența",
      fName: "Nume și prenume",
      fAttend: "Veți fi alături de noi?",
      yes: "Da, cu drag",
      no: "Din păcate, nu",
      fCount: "Câte persoane (inclusiv tu)?",
      fGuests: "Numele însoțitorilor",
      fDiet: "Restricții alimentare sau alergii",
      fShuttle: "Veți folosi autocarul?",
      shuttleYes: "Da",
      shuttleNo: "Nu, venim singuri",
      fMsg: "Un gând pentru miri (opțional)",
      send: "Trimite confirmarea",
      sending: "Se trimite…",
      thanks: "Mulțumim!",
      thanksYes: "Abia așteptăm să sărbătorim împreună.",
      thanksNo: "Ne va fi dor de voi. Vă mulțumim că ne-ați anunțat.",
      again: "Trimite încă un răspuns",
      error: "Nu am putut trimite. Te rugăm să încerci din nou.",
      required: "Te rugăm să completezi numele și răspunsul.",
      calTitle: "Salvează data",
      calBody: "Adaugă ambele momente ale zilei în calendarul tău.",
      calApple: "Apple / Outlook",
      calGoogleC: "Google · Cununia",
      calGoogleR: "Google · Petrecerea",
      evCeremony: "Cununia religioasă · Bogdan & Cătălina",
      evReception: "Nunta Bogdan & Cătălina · Dal Contadino",
      closing: "Cu drag,",
      createdBy: "Creat de"
    },
    en: {
      heroKicker: "We're getting married",
      menu: "Menu",
      invitation: "Invitation",
      replay: "Back to top",
      open: "Explore invitation",
      skip: "Skip",
      backup: "Open the online RSVP form",
      photoLine: "Our story continues with you",
      intro1: "Each of you has left something in our story.",
      intro2: "Some of you watched us grow up, others grew up alongside us.",
      intro3: "That is why we want to write its most important page together with you.",
      couple: "The couple",
      invite: "invite you to be close to us on the day our love becomes a promise for a lifetime.",
      dateLong: "Friday, 28 May 2027",
      hour: "At 4:30 pm",
      withLove: "We can't wait to see you!",
      scroll: "Scroll",
      countdownTitle: "Counting the days",
      days: "days",
      hours: "hours",
      minutes: "minutes",
      seconds: "seconds",
      dayTitle: "The day",
      dayKicker: "Friday, 28 May",
      s1t: "Shuttle departs",
      s1d: "From Padova city centre (exact meeting point to be announced).",
      s2t: "Religious ceremony",
      s2d: "Orthodox Church of the Nativity of the Most Holy Virgin Mary, Padova.",
      s3t: "On to Dal Contadino",
      s3d: "The shuttle takes you from the church to the venue in the Euganean Hills.",
      s4t: "The celebration",
      s4d: "Aperitivo, dinner and dancing under the open sky.",
      s5t: "Ride home",
      s5d: "The shuttle brings you back to Padova city centre.",
      lateNight: "Late",
      outTitle: "All under the open sky",
      outBody: "The whole celebration takes place outdoors, and part of it will be in the garden, on the grass.",
      outTip: "Ladies, we recommend comfortable shoes.",
      placesTitle: "The places",
      mapSources: "Map credits",
      church: "Ceremony",
      churchName: "Orthodox Church of the Nativity of the Virgin Mary",
      churchAddr: "Brusegana, Padova",
      venue: "Celebration",
      navigate: "Open in maps",
      travelTitle: "Travel & stay",
      arriveTitle: "Getting there",
      arriveBody: "Most of you travelling from outside Italy will land at Venice Marco Polo Airport. From there, the direct Busitalia bus reaches Padova bus station in about 45 minutes.",
      arriveStep1: "Venice Marco Polo Airport",
      arriveStep1d: "The Busitalia “Padova – Venezia Aeroporto” bus leaves about every 40 minutes, from 6:30 am to 11:50 pm.",
      arriveStep2: "Padova bus station",
      arriveStep2d: "About 45 minutes on the road. Buy your ticket online or at the airport.",
      arriveStep3d: "About a 15-minute walk to the hotel on Corso Milano.",
      timetable: "See the bus timetable",
      stayTitle: "Where to stay",
      stayBody: "In the heart of the city, close to the bus station and the shuttle pickup.",
      stayLink: "View the hotel",
      shuttleTitle: "Transport provided",
      shuttleBody: "For guests without their own transport, we'll take care of the journey on the day: from Padova centre to the church, then to Dal Contadino and back to town.",
      rsvpKicker: "We would love to know if you'll be with us.",
      rsvpTitle: "Kindly reply",
      fName: "Full name",
      fAttend: "Will you join us?",
      yes: "Joyfully accepts",
      no: "Regretfully declines",
      fCount: "How many people (including you)?",
      fGuests: "Names of your companions",
      fDiet: "Dietary needs or allergies",
      fShuttle: "Will you use the shuttle?",
      shuttleYes: "Yes",
      shuttleNo: "No, we'll drive",
      fMsg: "A note for the couple (optional)",
      send: "Send reply",
      sending: "Sending…",
      thanks: "Thank you!",
      thanksYes: "We can't wait to celebrate together.",
      thanksNo: "We'll miss you. Thank you for letting us know.",
      again: "Send another reply",
      error: "We couldn't send your reply. Please try again.",
      required: "Please fill in your name and your answer.",
      calTitle: "Save the date",
      calBody: "Add both parts of the day to your calendar.",
      calApple: "Apple / Outlook",
      calGoogleC: "Google · Ceremony",
      calGoogleR: "Google · Celebration",
      evCeremony: "Religious ceremony · Bogdan & Cătălina",
      evReception: "Bogdan & Cătălina's wedding · Dal Contadino",
      closing: "With love,",
      createdBy: "Created by"
    },
    it: {
      heroKicker: "Ci sposiamo",
      menu: "Menu",
      invitation: "Invito",
      replay: "Torna in alto",
      open: "Scopri l’invito",
      skip: "Salta",
      backup: "Apri il modulo online",
      photoLine: "La nostra storia continua con voi",
      intro1: "Ognuno di voi ha lasciato qualcosa nella nostra storia.",
      intro2: "Alcuni ci hanno visti crescere, altri sono cresciuti accanto a noi.",
      intro3: "Per questo vogliamo scriverne la pagina più importante insieme a voi.",
      couple: "Gli sposi",
      invite: "vi invitano a starci vicino nel giorno in cui il nostro amore diventa una promessa per la vita.",
      dateLong: "Venerdì, 28 maggio 2027",
      hour: "Ore 16:30",
      withLove: "Vi aspettiamo con affetto!",
      scroll: "Scorri",
      countdownTitle: "Contiamo i giorni",
      days: "giorni",
      hours: "ore",
      minutes: "minuti",
      seconds: "secondi",
      dayTitle: "Il programma",
      dayKicker: "Venerdì, 28 maggio",
      s1t: "Partenza della navetta",
      s1d: "Dal centro di Padova (il punto d'incontro esatto sarà comunicato).",
      s2t: "Cerimonia religiosa",
      s2d: "Chiesa Ortodossa della Natività di Santissima Vergine Maria, Padova.",
      s3t: "Verso Dal Contadino",
      s3d: "La navetta vi porta dalla chiesa alla location, sui Colli Euganei.",
      s4t: "Il ricevimento",
      s4d: "Aperitivo, cena e balli all'aria aperta.",
      s5t: "Rientro",
      s5d: "La navetta vi riporta nel centro di Padova.",
      lateNight: "A fine serata",
      outTitle: "Tutto all'aria aperta",
      outBody: "L'intera festa si svolgerà all'aperto e in parte nel giardino, sul prato.",
      outTip: "Care signore, vi consigliamo scarpe comode.",
      placesTitle: "I luoghi",
      mapSources: "Fonti della mappa",
      church: "Cerimonia",
      churchName: "Chiesa Ortodossa della Natività di Santissima Vergine Maria",
      churchAddr: "Brusegana, Padova",
      venue: "Ricevimento",
      navigate: "Apri nelle mappe",
      travelTitle: "Viaggio & alloggio",
      arriveTitle: "Come arrivare",
      arriveBody: "Molti di voi che arrivano dall'estero atterreranno all'aeroporto Venezia Marco Polo. Da lì, l'autobus diretto Busitalia raggiunge l'Autostazione di Padova in circa 45 minuti.",
      arriveStep1: "Aeroporto Venezia Marco Polo",
      arriveStep1d: "L'autobus Busitalia “Padova – Venezia Aeroporto” parte circa ogni 40 minuti, dalle 6:30 alle 23:50.",
      arriveStep2: "Autostazione di Padova",
      arriveStep2d: "Circa 45 minuti di viaggio. Il biglietto si compra online o in aeroporto.",
      arriveStep3d: "Circa 15 minuti a piedi fino all'hotel, in Corso Milano.",
      timetable: "Vedi gli orari dell'autobus",
      stayTitle: "Dove alloggiare",
      stayBody: "Nel cuore della città, vicino all'autostazione e alla partenza della navetta.",
      stayLink: "Vedi l'hotel",
      shuttleTitle: "Trasporto incluso",
      shuttleBody: "Per gli ospiti senza un mezzo proprio, il giorno delle nozze penseremo noi agli spostamenti: dal centro di Padova alla chiesa, poi a Dal Contadino e ritorno in città.",
      rsvpKicker: "Ci farebbe piacere sapere se sarete con noi.",
      rsvpTitle: "Conferma la presenza",
      fName: "Nome e cognome",
      fAttend: "Sarai con noi?",
      yes: "Sì, con gioia",
      no: "Purtroppo no",
      fCount: "Quante persone (te incluso)?",
      fGuests: "Nomi degli accompagnatori",
      fDiet: "Esigenze alimentari o allergie",
      fShuttle: "Userai la navetta?",
      shuttleYes: "Sì",
      shuttleNo: "No, arriviamo da soli",
      fMsg: "Un pensiero per gli sposi (facoltativo)",
      send: "Invia la conferma",
      sending: "Invio…",
      thanks: "Grazie!",
      thanksYes: "Non vediamo l'ora di festeggiare insieme.",
      thanksNo: "Ci mancherai. Grazie per avercelo fatto sapere.",
      again: "Invia un'altra risposta",
      error: "Non siamo riusciti a inviare. Riprova, per favore.",
      required: "Inserisci il nome e la tua risposta.",
      calTitle: "Salva la data",
      calBody: "Aggiungi entrambi i momenti al tuo calendario.",
      calApple: "Apple / Outlook",
      calGoogleC: "Google · Cerimonia",
      calGoogleR: "Google · Ricevimento",
      evCeremony: "Cerimonia religiosa · Bogdan & Cătălina",
      evReception: "Matrimonio di Bogdan & Cătălina · Dal Contadino",
      closing: "Con affetto,",
      createdBy: "Creato da"
    }
  };

  const EVENTS = {
    ceremony: {
      start: "20270528T120000Z",
      end: "20270528T133000Z",
      location: "Chiesa Ortodossa della Natività di Santissima Vergine Maria, Brusegana, Padova"
    },
    reception: {
      start: "20270528T143000Z",
      end: "20270528T220000Z",
      location: "Dal Contadino, Via Monte Venda 3135, 35030 Vò (PD)"
    }
  };

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TARGET_MS = Date.UTC(2027, 4, 28, 12, 0, 0);
  let currentLang = "ro";
  let lastSubmittedAttending = true;

  const esc = (s) =>
    String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const renderTitleWithAmp = (str) =>
    str
      .split("&")
      .map((part, idx) =>
        idx > 0
          ? `<span class="title-amp">&amp;</span>${esc(part)}`
          : esc(part)
      )
      .join("");

  const gcalUrl = (title, ev) =>
    `https://calendar.google.com/calendar/render?${new URLSearchParams({
      action: "TEMPLATE",
      text: title,
      dates: `${ev.start}/${ev.end}`,
      location: ev.location,
      details: "Bogdan & Cătălina"
    }).toString()}`;

  const resolveLang = () => {
    try {
      const p = new URLSearchParams(window.location.search).get("lang");
      if (p && I18N[p.toLowerCase()]) return p.toLowerCase();
    } catch {}
    return "ro";
  };

  /* #6 · Silky 150ms Language Crossfade */
  const applyLanguage = (lang, { animate = false, updateUrl = true } = {}) => {
    const t = I18N[lang] || I18N.ro;
    currentLang = lang;

    const commit = () => {
      document.documentElement.lang = lang;
      const root = document.getElementById("app-root");
      if (root) root.setAttribute("lang", lang);

      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const k = el.getAttribute("data-i18n");
        if (t[k] !== undefined) el.textContent = t[k];
      });

      document.querySelectorAll("[data-i18n-title]").forEach((el) => {
        const k = el.getAttribute("data-i18n-title");
        if (t[k] !== undefined) el.innerHTML = renderTitleWithAmp(t[k]);
      });

      document.querySelectorAll("[data-lang]").forEach((a) => {
        const active = a.getAttribute("data-lang") === lang;
        a.setAttribute("aria-current", active ? "true" : "false");
      });

      document.querySelector('.backup').href='https://bogdan-catalina.mywedding.art/?lang='+lang+'#rsvp';
      const gc = document.getElementById("btn-gcal-c");
      const gr = document.getElementById("btn-gcal-r");
      if (gc) gc.href = gcalUrl(t.evCeremony, EVENTS.ceremony);
      if (gr) gr.href = gcalUrl(t.evReception, EVENTS.reception);

      const successEl = document.getElementById("rsvp-success");
      if (successEl && !successEl.hidden) {
        document.getElementById("rsvp-thanks").textContent = t.thanks;
        document.getElementById("rsvp-thanks-body").textContent = lastSubmittedAttending ? t.thanksYes : t.thanksNo;
      }

      if (updateUrl && window.history && typeof window.history.replaceState === "function") {
        try {
          const u = new URL(window.location.href);
          u.searchParams.set("lang", lang);
          window.history.replaceState(null, "", u.toString());
        } catch {}
      }
    };

    if (animate && !prefersReducedMotion) {
      document.body.classList.add("is-lang-switching");
      window.setTimeout(() => {
        commit();
        document.body.classList.remove("is-lang-switching");
      }, 150);
    } else {
      commit();
    }
  };

  document.querySelectorAll("[data-lang]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      const target = a.getAttribute("data-lang");
      if (target && target !== currentLang) {
        applyLanguage(target, { animate: true, updateUrl: true });
      }
    });
  });

  applyLanguage(resolveLang(), { animate: false, updateUrl: false });

  /* #3 · Floating Hairline Language Bar Scroll Tone Transition */
  const langBar = document.getElementById("lang-bar");
  if (langBar) {
    const syncLangBar = () => {
      const heroThreshold = Math.max(240, window.innerHeight * 0.72);
      langBar.classList.toggle("is-scrolled", window.scrollY > heroThreshold);
    };
    syncLangBar();
    window.addEventListener("scroll", syncLangBar, { passive: true });
    window.addEventListener("resize", syncLangBar, { passive: true });
  }

  /* Scroll reveals */
  const revealEls = document.querySelectorAll(".reveal");
  const closingEl = document.getElementById("closing-reveal");

  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-shown", "true");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach((el) => obs.observe(el));

    if (closingEl) {
      const cObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              closingEl.setAttribute("data-ready", "true");
              cObs.disconnect();
            }
          });
        },
        { rootMargin: "0px 0px -15% 0px" }
      );
      cObs.observe(closingEl);
    }

  } else {
    revealEls.forEach((el) => el.setAttribute("data-shown", "true"));
    if (closingEl) closingEl.setAttribute("data-ready", "true");

  }

  /* #7 · Double-Border Inverted-Corner SVG Frame + Microscopic Corner Diamond Pips */
  const framePath = (w, h, inset, r) => {
    const x1 = inset;
    const x2 = w - inset;
    const y1 = inset;
    const y2 = h - inset;
    return `M${x1 + r} ${y1} H${x2 - r} A${r} ${r} 0 0 0 ${x2} ${y1 + r} V${y2 - r} A${r} ${r} 0 0 0 ${x2 - r} ${y2} H${x1 + r} A${r} ${r} 0 0 0 ${x1} ${y2 - r} V${y1 + r} A${r} ${r} 0 0 0 ${x1 + r} ${y1} Z`;
  };

  const cornerPipsSvg = (w, h, inset, r, color) => {
    const d = 2.1;
    const off = inset + r * 0.34;
    const pts = [
      [off, off],
      [w - off, off],
      [w - off, h - off],
      [off, h - off]
    ];
    return pts
      .map(
        ([cx, cy]) =>
          `<path d="M ${cx.toFixed(1)},${(cy - d).toFixed(1)} L ${(cx + d).toFixed(1)},${cy.toFixed(1)} L ${cx.toFixed(1)},${(cy + d).toFixed(1)} L ${(cx - d).toFixed(1)},${cy.toFixed(1)} Z" fill="${color}" opacity="0.82"></path>`
      )
      .join("");
  };

  const paintOrnateFrame = (svg) => {
    const rect = svg.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    if (w < 40 || h < 40) return;
    const color = svg.getAttribute("data-ornate-frame") || "var(--gold-deep)";
    svg.innerHTML =
      `<path d="${framePath(w, h, 12, 16)}" fill="none" stroke="${color}" stroke-width="1"></path>` +
      `<path d="${framePath(w, h, 17, 13)}" fill="none" stroke="${color}" stroke-width="0.6" opacity="0.7"></path>` +
      cornerPipsSvg(w, h, 12, 16, color);
  };

  const ornateSvgs = document.querySelectorAll("svg[data-ornate-frame]");
  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver((entries) => {
      entries.forEach((entry) => paintOrnateFrame(entry.target));
    });
    ornateSvgs.forEach((svg) => {
      paintOrnateFrame(svg);
      ro.observe(svg);
    });
  } else {
    ornateSvgs.forEach(paintOrnateFrame);
  }

  /* 5. Countdown (Exact Date.UTC(2027, 4, 28, 12, 0, 0)) */
  const cdD = document.getElementById("cd-days");
  const cdH = document.getElementById("cd-hours");
  const cdM = document.getElementById("cd-minutes");
  const cdS = document.getElementById("cd-seconds");

  const tick = () => {
    const r = Math.max(0, TARGET_MS - Date.now());
    if (cdD) cdD.textContent = String(Math.floor(r / 864e5));
    if (cdH) cdH.textContent = String(Math.floor(r / 36e5) % 24).padStart(2, "0");
    if (cdM) cdM.textContent = String(Math.floor(r / 6e4) % 60).padStart(2, "0");
    if (cdS) cdS.textContent = String(Math.floor(r / 1e3) % 60).padStart(2, "0");
  };
  tick();
  window.setInterval(tick, 1000);

  /* 6. Apple / Outlook .ICS Calendar Generator */
  const icsBtn = document.getElementById("btn-ics");
  if (icsBtn) {
    icsBtn.addEventListener("click", () => {
      const t = I18N[currentLang] || I18N.ro;
      const escIcs = (v) => v.replace(/[,;\\]/g, (m) => `\\${m}`);
      const list = [
        { uid: "ceremony", title: t.evCeremony, ...EVENTS.ceremony },
        { uid: "reception", title: t.evReception, ...EVENTS.reception }
      ];
      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Bogdan & Catalina//Wedding//RO",
        "CALSCALE:GREGORIAN",
        ...list.map((ev) =>
          [
            "BEGIN:VEVENT",
            `UID:${ev.uid}@bogdan-catalina`,
            "DTSTAMP:20261203T000000Z",
            `DTSTART:${ev.start}`,
            `DTEND:${ev.end}`,
            `SUMMARY:${escIcs(ev.title)}`,
            `LOCATION:${escIcs(ev.location)}`,
            "END:VEVENT"
          ].join("\r\n")
        ),
        "END:VCALENDAR"
      ].join("\r\n");

      const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = "bogdan-catalina-28-05-2027.ics";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  /* 7. RSVP Form Logic (#6 · Silky Conditional Drawers + Online confirmation) */
  const form = document.getElementById("rsvp-form");
  const nameInput = document.getElementById("rsvp-name");
  const attendBtns = Array.from(document.querySelectorAll("[data-attend]"));
  const shuttleBtns = Array.from(document.querySelectorAll("[data-shuttle]"));
  const attendingFields = document.getElementById("attending-fields");
  const companionsField = document.getElementById("companions-field");
  const countDec = document.getElementById("count-dec");
  const countInc = document.getElementById("count-inc");
  const countVal = document.getElementById("count-val");
  const companionsInput = document.getElementById("rsvp-companions");
  const dietaryInput = document.getElementById("rsvp-dietary");
  const messageInput = document.getElementById("rsvp-message");
  const errorEl = document.getElementById("rsvp-error");
  const submitBtn = document.getElementById("rsvp-submit");
  const successEl = document.getElementById("rsvp-success");
  const thanksEl = document.getElementById("rsvp-thanks");
  const thanksBody = document.getElementById("rsvp-thanks-body");
  const againBtn = document.getElementById("rsvp-again");

  let attending = null;
  let guestCount = 1;
  let shuttle = true;

  const setRadioStyle = (btn, checked) => {
    btn.setAttribute("aria-checked", checked ? "true" : "false");
    btn.className = `min-h-12 flex-1 border px-3 py-2 font-serif text-lg transition-colors ${
      checked ? "border-burgundy bg-burgundy text-cream" : "border-gold-deep/50 text-ink hover:border-burgundy"
    }`;
  };

  const setDrawerOpen = (el, open) => {
    if (!el) return;
    el.inert=!open;
    el.classList.toggle("is-open", open);
    el.setAttribute("aria-hidden", open ? "false" : "true");
  };

  const syncConditional = () => {
    setDrawerOpen(attendingFields, attending === true);
    setDrawerOpen(companionsField, attending === true && guestCount > 1);
    if (countVal) countVal.textContent = String(guestCount);
  };

  syncConditional();
  attendBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      attending = btn.getAttribute("data-attend") === "yes";
      attendBtns.forEach((b) => setRadioStyle(b, b === btn));
      syncConditional();
      if (errorEl) errorEl.hidden = true;
    });
  });

  shuttleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      shuttle = btn.getAttribute("data-shuttle") === "yes";
      shuttleBtns.forEach((b) => setRadioStyle(b, b === btn));
    });
  });

  if (countDec) {
    countDec.addEventListener("click", () => {
      guestCount = Math.max(1, guestCount - 1);
      syncConditional();
    });
  }

  if (countInc) {
    countInc.addEventListener("click", () => {
      guestCount = Math.min(10, guestCount + 1);
      syncConditional();
    });
  }


  if (form && successEl) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const t = I18N[currentLang] || I18N.ro;

      const hp = form.querySelector('input[name="botcheck"]');
      if (hp && hp.checked) return;

      const fullName = (nameInput ? nameInput.value : "").trim();
      if (!fullName || attending === null) {
        if (errorEl) {
          errorEl.textContent = t.required;
          errorEl.hidden = false;
        }
        return;
      }

      if (errorEl) errorEl.hidden = true;
      if (submitBtn.disabled) return;
      const backup = document.querySelector('.backup');
      backup.hidden=true;
      submitBtn.disabled = true;
      submitBtn.textContent = t.sending;

      const payload = {
        action: "rsvp",
        wedding_slug: WEDDING_SLUG,
        id: `rsvp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        submitted_at: new Date().toISOString(),
        full_name: fullName,
        attending,
        guest_count: attending ? guestCount : 0,
        guest_names: attending && guestCount > 1 ? (companionsInput ? companionsInput.value.trim() : "") : "",
        dietary: attending ? (dietaryInput ? dietaryInput.value.trim() : "") : "",
        shuttle: attending ? shuttle : false,
        message: messageInput ? messageInput.value.trim() : "",
        lang: currentLang
      };

      const controller = new AbortController();
      const timeout = setTimeout(()=>controller.abort(),15000);
      try {
        const response = await fetch(RSVP_API_URL,{
          method:'POST', headers:{'Content-Type':'application/json',Accept:'application/json'},
          body:JSON.stringify(payload),signal:controller.signal
        });
        if(!response.ok || (await response.json()).ok!==true) throw Error('RSVP failed');
        lastSubmittedAttending=attending;
        const copy=I18N[currentLang];
        thanksEl.textContent=copy.thanks;
        thanksBody.textContent=attending ? copy.thanksYes : copy.thanksNo;
        form.hidden=true;
        successEl.hidden=false;
        successEl.scrollIntoView({block:'center'});
      } catch {
        errorEl.textContent=I18N[currentLang].error;
        errorEl.hidden=false;
        backup.hidden=false;
        errorEl.after(backup);
      } finally {
        clearTimeout(timeout);
        submitBtn.disabled=false;
        submitBtn.textContent=I18N[currentLang].send;
      }
    });

    if (againBtn) {
      againBtn.addEventListener("click", () => {
        form.reset();
        attending = null;
        guestCount = 1;
        shuttle = true;
        attendBtns.forEach((b) => setRadioStyle(b, false));
        shuttleBtns.forEach((b) => setRadioStyle(b, b.getAttribute("data-shuttle") === "yes"));
        syncConditional();
        if (errorEl) errorEl.hidden = true;
        successEl.hidden = true;
        form.hidden = false;
      });
    }
  }
})();
