(function () {
  "use strict";

  const cfg = window.WEDDING_CONFIG || {};

  // Helper to safely set text content
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el && value !== undefined && value !== null) {
      el.textContent = value;
    }
  };

  // Icons for event cards & actions
  const ICONS = {
    ceremony: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M16 3V29M9 11H23" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      <circle cx="16" cy="11" r="2" fill="currentColor" opacity="0.35"/>
    </svg>`,
    reception: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="12.5" cy="17" r="6" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="19.5" cy="17" r="6" stroke="currentColor" stroke-width="1.5"/>
      <path d="M16 6L17.4 8.6L20 9.4L17.4 10.2L16 12.8L14.6 10.2L12 9.4L14.6 8.6L16 6Z" fill="currentColor" opacity="0.7"/>
    </svg>`,
    mapPin: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M12 21C12 21 18.5 14.8 18.5 9.8C18.5 6.2 15.6 3.3 12 3.3C8.4 3.3 5.5 6.2 5.5 9.8C5.5 14.8 12 21 12 21Z" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="12" cy="9.8" r="2.3" stroke="currentColor" stroke-width="1.5"/>
    </svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M6.6 3.8L9.5 4.4C10.1 4.5 10.5 5 10.5 5.6V8.6C10.5 9.1 10.2 9.5 9.8 9.7L8.3 10.4C9.2 12.4 10.8 14 12.8 14.9L13.5 13.4C13.7 13 14.1 12.7 14.6 12.7H17.6C18.2 12.7 18.7 13.1 18.8 13.7L19.4 16.6C19.5 17.3 19 18 18.3 18.2C17.4 18.4 16.5 18.5 15.5 18.5C9.4 18.5 4.5 13.6 4.5 7.5C4.5 6.5 4.6 5.6 4.8 4.7C5 4 5.9 3.6 6.6 3.8Z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  };

  // 1. Apply Configuration to DOM
  function hydrateContent() {
    if (cfg.pageTitle) document.title = cfg.pageTitle;

    setText("loader-groom", cfg.groomName);
    setText("loader-bride", cfg.brideName);
    setText("hero-groom", cfg.groomName);
    setText("hero-bride", cfg.brideName);
    setText("invite-groom", cfg.groomName);
    setText("invite-bride", cfg.brideName);

    if (cfg.bibleVerse) {
      setText("hero-verse", `“${cfg.bibleVerse.replace(/^[“"]|[”"]$/g, "")}”`);
    }
    setText("hero-verse-ref", cfg.bibleReference);
    setText("hero-eyebrow", cfg.eyebrowText);
    setText("hero-date", cfg.heroDateText);
    setText("hero-cta", cfg.ctaButtonText);

    setText("invite-heading", cfg.inviteHeading);
    setText("invite-message", cfg.inviteMessage);
    setText("invite-quote-text", cfg.inviteQuote);

    setText("events-heading", cfg.eventsHeading);
    setText("countdown-heading", cfg.countdownTitle);
    setText("contact-heading", cfg.contactHeading);

    setText("footer-names", cfg.shortNames);
    setText("footer-date", cfg.heroDateText);
    setText("footer-verse", cfg.footerVerse);
    setText("footer-ref", cfg.footerReference);

    // Couple Photo
    const heroImg = document.getElementById("hero-img");
    if (heroImg && cfg.couplePhoto) {
      heroImg.src = cfg.couplePhoto;
      heroImg.alt = cfg.couplePhotoAlt || `${cfg.groomName} and ${cfg.brideName}`;
      heroImg.onerror = () => {
        if (!heroImg.src.endsWith("assets/couple.svg")) {
          heroImg.src = "assets/couple.svg";
        }
      };
    }

    // Celebrations Cards
    const eventsGrid = document.getElementById("events-grid");
    if (eventsGrid && Array.isArray(cfg.events)) {
      eventsGrid.innerHTML = "";
      cfg.events.forEach((ev, index) => {
        const card = document.createElement("article");
        const dirClass = index % 2 === 0 ? "l" : "r";
        card.className = `card rv ${dirClass}`;

        const ico = document.createElement("div");
        ico.className = "card-ico";
        ico.innerHTML = ICONS[ev.type] || ICONS.ceremony;
        card.appendChild(ico);

        const h3 = document.createElement("h3");
        h3.textContent = ev.title || "";
        card.appendChild(h3);

        const big = document.createElement("div");
        big.className = "big";
        big.textContent = ev.dayNumber || "";
        card.appendChild(big);

        const dateLine = document.createElement("p");
        dateLine.className = "cz";
        dateLine.textContent = ev.dateLine || "";
        card.appendChild(dateLine);

        if (ev.subNote) {
          const mut = document.createElement("p");
          mut.className = "mut";
          const italic = document.createElement("i");
          italic.textContent = ev.subNote;
          mut.appendChild(italic);
          card.appendChild(mut);
        }

        if (ev.time) {
          const tm = document.createElement("span");
          tm.className = "tm";
          tm.textContent = ev.time;
          card.appendChild(tm);
        }

        const venue = document.createElement("p");
        venue.className = "venue-name";
        venue.textContent = ev.venueName || "";
        card.appendChild(venue);

        if (ev.venueAddress) {
          const addr = document.createElement("p");
          addr.className = "venue-addr";
          addr.textContent = ev.venueAddress;
          card.appendChild(addr);
        }

        if (ev.mapUrl) {
          const mapLink = document.createElement("a");
          mapLink.className = "lnk";
          mapLink.href = ev.mapUrl;
          mapLink.target = "_blank";
          mapLink.rel = "noopener noreferrer";
          mapLink.innerHTML = `${ICONS.mapPin}<span></span>`;
          mapLink.querySelector("span").textContent = ev.mapLabel || "VIEW MAP";
          card.appendChild(mapLink);
        }

        eventsGrid.appendChild(card);
      });
    }

    // Contact Links
    const contactList = document.getElementById("contact-list");
    if (contactList && Array.isArray(cfg.contacts)) {
      contactList.innerHTML = "";
      cfg.contacts.forEach((c) => {
        const a = document.createElement("a");
        a.className = "contact-link";
        a.href = `tel:${c.tel}`;
        a.innerHTML = `${ICONS.phone}<div><span class="contact-num"></span>${
          c.note ? '<span class="contact-note"></span>' : ""
        }</div>`;
        a.querySelector(".contact-num").textContent = c.label;
        if (c.note) {
          a.querySelector(".contact-note").textContent = c.note;
        }
        contactList.appendChild(a);
      });
    }
  }

  // 2. Live Countdown Timer (Target: 30-01-2027)
  function initCountdown() {
    const targetTime = new Date(cfg.countdownTargetISO || "2027-01-30T10:30:00+05:30").getTime();
    const dEl = document.getElementById("cd-days");
    const hEl = document.getElementById("cd-hours");
    const mEl = document.getElementById("cd-mins");
    const sEl = document.getElementById("cd-secs");
    const doneEl = document.getElementById("countdown-done");

    const pad = (n) => String(n).padStart(2, "0");

    function tick() {
      const now = Date.now();
      const diff = targetTime - now;

      if (isNaN(targetTime) || diff <= 0) {
        if (dEl) dEl.textContent = "00";
        if (hEl) hEl.textContent = "00";
        if (mEl) mEl.textContent = "00";
        if (sEl) sEl.textContent = "00";
        if (doneEl && cfg.countdownCompletedText) {
          doneEl.textContent = cfg.countdownCompletedText;
          doneEl.hidden = false;
        }
        return false;
      }

      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);

      if (dEl) dEl.textContent = pad(days);
      if (hEl) hEl.textContent = pad(hours);
      if (mEl) mEl.textContent = pad(mins);
      if (sEl) sEl.textContent = pad(secs);
      return true;
    }

    if (tick()) {
      const timer = setInterval(() => {
        if (!tick()) clearInterval(timer);
      }, 1000);
    }
  }

  // 3. Save-the-Date Calendar Download (.ics)
  function initCalendarDownload() {
    const btn = document.getElementById("save-calendar-btn");
    if (!btn) return;

    btn.addEventListener("click", () => {
      const firstEvent = (cfg.events && cfg.events[0]) || {};
      const location = [firstEvent.venueName, firstEvent.venueAddress]
        .filter(Boolean)
        .join(", ");
      const title = `${cfg.shortNames || "Wedding"} — Holy Matrimony`;
      const desc = `${cfg.inviteMessage || "Join us to celebrate our wedding."} ${
        firstEvent.mapUrl ? "\\nMap: " + firstEvent.mapUrl : ""
      }`;

      const icsContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Christian Wedding Invitation//EN",
        "BEGIN:VEVENT",
        "DTSTART:20270130T050000Z",
        "DTEND:20270130T153000Z",
        `SUMMARY:${title}`,
        `DESCRIPTION:${desc}`,
        `LOCATION:${location}`,
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n");

      const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "wedding-invitation-30-01-2027.ics";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  // 4. Scroll Progress Bar, Hero Parallax & Back-to-Top
  function initScrollEffects() {
    const prog = document.getElementById("prog");
    const topBtn = document.getElementById("top");
    const heroImg = document.getElementById("hero-img");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let ticking = false;

    function updateOnScroll() {
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

      if (prog) prog.style.width = `${pct}%`;
      if (topBtn) topBtn.classList.toggle("show", scrollY > 360);

      if (heroImg && !prefersReducedMotion && scrollY < window.innerHeight * 1.2) {
        heroImg.style.translate = `0px ${(scrollY * 0.22).toFixed(1)}px`;
      }

      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(updateOnScroll);
          ticking = true;
        }
      },
      { passive: true }
    );

    if (topBtn) {
      topBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    updateOnScroll();
  }

  // 5. Scroll Reveal Observer
  function initRevealObserver() {
    const els = document.querySelectorAll(".rv");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
    );

    els.forEach((el) => observer.observe(el));
  }

  // 6. Smooth Preloader Dismiss
  function initLoader() {
    const loader = document.getElementById("loader");
    if (!loader) return;

    const dismiss = () => {
      setTimeout(() => {
        loader.classList.add("done");
      }, 550);
    };

    if (document.readyState === "complete") {
      dismiss();
    } else {
      window.addEventListener("load", dismiss, { once: true });
      // Fallback safety timeout so loader never stays stuck
      setTimeout(dismiss, 2200);
    }
  }

  // Initialize Everything
  hydrateContent();
  initCountdown();
  initCalendarDownload();
  initRevealObserver();
  initScrollEffects();
  initLoader();
})();
