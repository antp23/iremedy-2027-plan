(function () {
  const ANNUAL_TARGET_M = 150;
  const BASELINE_2026_M = 2;

  const QUARTERS = [
    { label: "Q1", quarterly: 25 },
    { label: "Q2", quarterly: 35 },
    { label: "Q3", quarterly: 40 },
    { label: "Q4", quarterly: 50 },
  ];

  const REVENUE_STREAMS = [
    { label: "Strive", value: 100, meta: "Working assumption ($80–100M range; $120M upside)", isStrive: true },
    { label: "Other 503A", value: 20, meta: "APS/Natasha, Peer, PE-owned pharmacy groups" },
    { label: "Retriance", value: 20, meta: "Jeffry Bray's pharmacy venture (post-listing acquisition)" },
    { label: "Commercial", value: 20, meta: "Manufacturer-direct, hospital groups, API sourcing" },
    { label: "Gov't Supply", value: 5, meta: "Federal supply pipeline alongside TradeSpy" },
    { label: "TradeSpy", value: 2, meta: "Initial gov contracts (~$100k/mo); larger DoD upside" },
  ];

  const VIP_CONTACTS = [
    { name: "★ David Gersten", category: "Strategic Leaders", org: "Government / Former CBP", role: "Proposed lead of iRemedy government group; apolitical cross-administration ties, import/compounding IP risk.", nextStep: "Finalize hire timing", starred: true },
    { name: "★ Jeffry Bray", category: "Strategic Leaders", org: "Retriance / 503A Pharmacy", role: "Proposed pharmacy-division leader; deep compounding & telemedicine network; prior $180M pharmacy sale.", nextStep: "Q1 pharmacy ownership; map top 20 503A contacts", starred: true },
    { name: "★ Saul Factor", category: "Strategic Leaders", org: "Strategic / Supply", role: "Strategic leader eager to partner; can guide supply strategy and reduce urgency for a dedicated supply manager.", nextStep: "Keep close; pair with internal point person", starred: true },
    { name: "James Fowler", category: "Gov't", org: "Department of Defense", role: "Identified as the single strongest TradeSpy government opportunity.", nextStep: "Pursue TradeSpy engagement" },
    { name: "David Sanders", category: "Gov't", org: "Government Roster", role: "Core government network contact (described as special teams).", nextStep: "Maintain in gov't roster" },
    { name: "Jon Toomey", category: "Gov't", org: "Government Roster", role: "Core government network contact.", nextStep: "Maintain in gov't roster" },
    { name: "Ryan Croley", category: "Gov't", org: "Military (JSOC)", role: "Potential board member and contracting-vehicle resource inside a highly trusted circle.", nextStep: "Send follow-up email; maintain relationship" },
    { name: "Gen Perna", category: "Gov't", org: "Government / Military", role: "Senior government contact named early in the VIP rundown.", nextStep: "Maintain relationship" },
    { name: "Claude Allen", category: "Gov't", org: "Former Deputy Secretary, HHS", role: "Anthony's friend; open to advising role as he slows down.", nextStep: "Explore formal advisor role" },
    { name: "John Barsa", category: "Gov't", org: "Government / Tranquility", role: "Described as David Gersten's boss; connected to DC outreach.", nextStep: "Maintain relationship" },
    { name: "Adrienne - VA", category: "Gov't", org: "VA / Bond Program", role: "Working on Tony's placement via the Department of War Bond Program.", nextStep: "Advance Bond Program placement" },
    { name: "Stumo", category: "Gov't", org: "USG Placement", role: "Tied directly to Tony's planned government work under the Bond Program.", nextStep: "Coordinate alongside Bond Program path" },
    { name: "Irini", category: "Gov't", org: "Greece / TradeSpy & Supply", role: "Three TradeSpy deals in pipe (incl. NATO port-security pilot); FDA-approved Greek facilities & NDCs for exclusive US product.", nextStep: "Brain dump on Greek production & contacts" },
    { name: "Carla Sands", category: "Gov't", org: "Board Deal / Rick & Badal", role: "Adds high-level legitimacy for Tony; connected to Rick and Badal.", nextStep: "Lunch next month" },
    { name: "Dr. Joe Raffaelle", category: "503A", org: "PhysioAge / Physician Groups", role: "Possible PhysioAge integration; large prescriber groups waiting on Jeffry's pharmacy; hospital-group Rolodex.", nextStep: "Coordinate through Jeffry" },
    { name: "Murray", category: "503A", org: "503A / Telemedicine", role: "Connected to telemedicine companies; linked to Richard Moon and Jeffry's pharmacy leadership.", nextStep: "Request telemedicine introductions" },
    { name: "Graydon - Nate - Mike - Matt - Pat", category: "503A", org: "Strive Leadership & Team", role: "Key Strive relationships; Graydon offered large-compounder intros; Pat flagged as priority (DMAC Vegas).", nextStep: "Follow up with Graydon; prioritize Pat; build Strive map" },
    { name: "Richard Moon", category: "503A", org: "503A Network", role: "Longstanding 503A contact assumed to know Murray.", nextStep: "Pull contact details; re-engage" },
    { name: "Brent Guess", category: "Commercial", org: "Blood Deal / Manufacturer-Direct", role: "Government-backed blood deal; potentially critical for manufacturer-direct supply.", nextStep: "Keep warm as strategic supply contact" },
    { name: "Team 4 - Allan Mazi", category: "Commercial", org: "Team Four / Hybio / Clean Rooms", role: "Acquisition or revenue roll-up candidate (clean rooms largest revenue); introduced MetaPharma beta pharmacy.", nextStep: "Keep moving; Obi suggested for follow-through" },
    { name: "Paul Danko", category: "Commercial", org: "Medical Network / PR", role: "Broad medical-space Rolodex and PR relationships.", nextStep: "Maintain relationship" },
    { name: "Rick Knop", category: "Commercial", org: "M&A / Spinout Advisor", role: "Mentor-style dealmaker who could broker a TradeSpy sale or structure a spinout.", nextStep: "Periodic lunch every couple of months" },
    { name: "Kranti / Mark (UPS)", category: "Commercial", org: "UPS Healthcare / Roadie", role: "Bridge to Roadie delivery integration for MetaPharma.", nextStep: "Follow up on Roadie introduction" },
    { name: "Laura Anthony", category: "Commercial", org: "VIP Board", role: "Confirmed on the VIP board during the review.", nextStep: "Maintain on VIP list" },
    { name: "Jim Hardings", category: "Commercial", org: "Tech / Prior Stock History", role: "Loose tech contact; software projects not a near-term revenue driver.", nextStep: "Maintain loosely" },
    { name: "Tomas", category: "Commercial", org: "VIP Board", role: "Listed on the VIP board.", nextStep: "Confirm context" },
    { name: "Beadle", category: "Commercial", org: "VIP Board", role: "Listed on the VIP board.", nextStep: "Confirm context" },
  ];

  const state = {
    rampMode: "quarterly",
    streamMode: "all",
    vipFilter: "All",
    vipSearch: "",
  };

  const totalStreamsM = REVENUE_STREAMS.reduce((sum, s) => sum + s.value, 0);
  const nonStriveTotalM = REVENUE_STREAMS.filter((s) => !s.isStrive).reduce((sum, s) => sum + s.value, 0);

  function rampPoints() {
    let running = 0;
    return QUARTERS.map((q) => {
      running += q.quarterly;
      const value = state.rampMode === "quarterly" ? q.quarterly : running;
      return { label: q.label, value: value, display: "$" + value + "M" };
    });
  }

  function activeStreams() {
    return state.streamMode === "all"
      ? REVENUE_STREAMS
      : REVENUE_STREAMS.filter((s) => !s.isStrive);
  }

  function categoryCounts() {
    const counts = { All: VIP_CONTACTS.length, "Strategic Leaders": 0, "503A": 0, "Gov't": 0, Commercial: 0 };
    VIP_CONTACTS.forEach((c) => {
      counts[c.category] += 1;
    });
    return counts;
  }

  function filteredVips() {
    const q = state.vipSearch.trim().toLowerCase();
    return VIP_CONTACTS.filter((c) => {
      if (state.vipFilter !== "All" && c.category !== state.vipFilter) return false;
      if (!q) return true;
      return [c.name, c.org, c.role, c.nextStep].some((field) => field.toLowerCase().includes(q));
    });
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderRamp() {
    const points = rampPoints();
    const max = Math.max.apply(null, points.map((p) => p.value));
    const emphasisIndex = state.rampMode === "quarterly" ? 0 : 3;
    const chart = document.getElementById("ramp-chart");
    chart.innerHTML = points
      .map((point, index) => {
        const height = Math.max(8, Math.round((point.value / max) * 100));
        return (
          '<div class="bar-col' + (index === emphasisIndex ? " is-emphasis" : "") + '">' +
          '<div class="bar-value">' + point.display + "</div>" +
          '<div class="bar-track"><div class="bar-fill" style="height:' + height + '%"></div></div>' +
          '<div class="bar-label">' + point.label + "</div>" +
          "</div>"
        );
      })
      .join("");
    document.getElementById("ramp-kicker").textContent =
      state.rampMode === "quarterly"
        ? "Quarterly targets that sum to $" + ANNUAL_TARGET_M + "M"
        : "Running total through each quarter, ending at $" + ANNUAL_TARGET_M + "M";
    document.getElementById("ramp-summary").innerHTML = points
      .map(function (point) {
        return "<div><dt>" + point.label + "</dt><dd>" + point.display + "</dd></div>";
      })
      .join("");
  }

  function renderStreams() {
    const streams = activeStreams();
    const max = Math.max.apply(null, streams.map((s) => s.value));
    const total = state.streamMode === "all" ? totalStreamsM : nonStriveTotalM;
    document.getElementById("streams-heading").textContent =
      state.streamMode === "all"
        ? "Revenue Streams ($" + total + "M)"
        : "Ex-Strive Streams ($" + total + "M)";
    document.getElementById("stream-list").innerHTML = streams
      .map((stream) => {
        const width = Math.round((stream.value / max) * 100);
        return (
          '<div class="stream-row' + (stream.isStrive ? " is-strive" : "") + '">' +
          '<div class="stream-top"><span class="stream-name">' + escapeHtml(stream.label) +
          '</span><span class="stream-amount">$' + stream.value + "M</span></div>" +
          '<div class="stream-track"><div class="stream-fill" data-width="' + width + '"></div></div>' +
          '<p class="stream-meta">' + escapeHtml(stream.meta) + "</p>" +
          "</div>"
        );
      })
      .join("");
    requestAnimationFrame(function () {
      document.querySelectorAll(".stream-fill").forEach(function (el) {
        el.style.width = el.getAttribute("data-width") + "%";
      });
    });
  }

  function renderFilters() {
    const counts = categoryCounts();
    document.querySelectorAll("[data-vip-filter]").forEach(function (button) {
      const value = button.getAttribute("data-vip-filter");
      button.setAttribute("aria-pressed", String(state.vipFilter === value));
      const countEl = button.querySelector(".count");
      if (countEl) countEl.textContent = String(counts[value]);
    });
  }

  function contactNameHtml(name) {
    if (name.indexOf("★ ") === 0) {
      return '<span class="star">★</span> ' + escapeHtml(name.slice(2));
    }
    return escapeHtml(name);
  }

  function renderVips() {
    const rows = filteredVips();
    const tableBody = document.getElementById("vip-body");
    const cards = document.getElementById("vip-cards");
    const empty = document.getElementById("vip-empty");

    if (!rows.length) {
      tableBody.innerHTML = "";
      cards.innerHTML = "";
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    tableBody.innerHTML = rows
      .map(function (c) {
        return (
          "<tr>" +
          '<td class="contact-name">' + contactNameHtml(c.name) + "</td>" +
          '<td><span class="track">' + escapeHtml(c.category) + "</span></td>" +
          "<td>" + escapeHtml(c.org) + "</td>" +
          "<td>" + escapeHtml(c.role) + "</td>" +
          "<td>" + escapeHtml(c.nextStep) + "</td>" +
          "</tr>"
        );
      })
      .join("");

    cards.innerHTML = rows
      .map(function (c) {
        return (
          '<article class="vip-card">' +
          "<h4>" + contactNameHtml(c.name) + "</h4>" +
          '<p><span class="track">' + escapeHtml(c.category) + "</span></p>" +
          "<p>" + escapeHtml(c.org) + "</p>" +
          "<p>" + escapeHtml(c.role) + "</p>" +
          "<p><strong>Next:</strong> " + escapeHtml(c.nextStep) + "</p>" +
          "</article>"
        );
      })
      .join("");
  }

  function bindToggles(selector, key, render) {
    document.querySelectorAll(selector).forEach(function (button) {
      button.addEventListener("click", function () {
        state[key] = button.getAttribute("data-value");
        document.querySelectorAll(selector).forEach(function (other) {
          other.setAttribute("aria-pressed", String(other === button));
        });
        render();
      });
    });
  }

  bindToggles("[data-ramp]", "rampMode", renderRamp);
  bindToggles("[data-stream]", "streamMode", renderStreams);

  document.querySelectorAll("[data-vip-filter]").forEach(function (button) {
    button.addEventListener("click", function () {
      state.vipFilter = button.getAttribute("data-vip-filter");
      renderFilters();
      renderVips();
    });
  });

  document.getElementById("vip-search").addEventListener("input", function (event) {
    state.vipSearch = event.target.value;
    renderVips();
  });

  document.getElementById("metric-streams").textContent = "$" + totalStreamsM + "M";
  document.getElementById("metric-streams-detail").textContent = "$" + nonStriveTotalM + "M ex-Strive build-up";
  document.getElementById("metric-q1").textContent = "$" + QUARTERS[0].quarterly + "M";
  document.getElementById("metric-baseline").textContent = "$" + BASELINE_2026_M + "M";
  document.getElementById("metric-target").textContent = "$" + ANNUAL_TARGET_M + "M";

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImage.removeAttribute("src");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-lightbox]").forEach(function (button) {
    button.addEventListener("click", function () {
      lightboxImage.src = button.getAttribute("data-lightbox");
      lightboxImage.alt = button.getAttribute("data-alt") || "";
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
  });

  renderRamp();
  renderStreams();
  renderFilters();
  renderVips();
})();
