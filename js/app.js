/**
 * KinetixGrid — Global Interactive Motion, Calculator, Portfolio & Intake Engine
 * Architected by Christopher J. Donalds
 */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initScrollRevealAnimations();
  initCardSpotlights();
  initPortfolioFilter();
  initTcoCalculator();
  initIntakeWizard();
});

/* ==========================================================================
   1. Mobile Navigation Drawer
   ========================================================================== */
function initMobileNav() {
  const btn = document.getElementById("mobileMenuBtn");
  const menu = document.getElementById("mobileMenu");
  if (!btn || !menu) return;

  btn.addEventListener("click", () => {
    menu.classList.toggle("hidden");
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => menu.classList.add("hidden"));
  });
}

/* ==========================================================================
   2. Scroll-Triggered Zoom & Reveal Observer
   ========================================================================== */
function initScrollRevealAnimations() {
  const targets = document.querySelectorAll(".reveal-zoom");
  if (!targets.length) return;

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   3. Mouse-Reactive Border Spotlight on .kg-card Elements
   ========================================================================== */
function initCardSpotlights() {
  const cards = document.querySelectorAll(".kg-card");
  if (!cards.length) return;

  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  });
}

/* ==========================================================================
   4. Interactive Portfolio Category Filter (portfolio.html)
   ========================================================================== */
function initPortfolioFilter() {
  const filterContainer = document.getElementById("portfolioFilters");
  const cards = document.querySelectorAll(".portfolio-card");
  if (!filterContainer || !cards.length) return;

  const buttons = filterContainer.querySelectorAll(".filter-btn");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-filter");

      buttons.forEach((b) => {
        b.classList.remove("active", "bg-emerald-500", "text-void", "font-bold");
        b.classList.add("bg-panel", "text-slate-300", "border", "border-slate-800");
      });
      btn.classList.add("active", "bg-emerald-500", "text-void", "font-bold");
      btn.classList.remove("bg-panel", "text-slate-300", "border", "border-slate-800");

      cards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(" ");
        if (selected === "all" || categories.includes(selected)) {
          card.classList.remove("hidden-card");
          card.classList.add("animate-section-in");
        } else {
          card.classList.add("hidden-card");
          card.classList.remove("animate-section-in");
        }
      });
    });
  });
}

/* ==========================================================================
   5. 3-Year Total Cost of Ownership (TCO) Savings Calculator (services.html)
   ========================================================================== */
function initTcoCalculator() {
  const slider = document.getElementById("tcoMonthlySlider");
  const monthlyLabel = document.getElementById("tcoMonthlyLabel");
  const rentedTotalEl = document.getElementById("tcoRentedTotal");
  const netSavingsEl = document.getElementById("tcoNetSavings");
  if (!slider || !monthlyLabel || !rentedTotalEl || !netSavingsEl) return;

  const kinetixThreeYearCost = 385; // $349 Tier 2 + ($12 * 3 yrs registrar)

  function updateTco() {
    const monthly = parseInt(slider.value, 10) || 36;
    const rentedThreeYear = monthly * 36 + 60; // 36 mos + $20/yr marked-up domain
    const savings = Math.max(0, rentedThreeYear - kinetixThreeYearCost);

    let tierDesc = "Standard Biz Builder";
    if (monthly <= 22) tierDesc = "Basic Personal Plan";
    else if (monthly >= 90) tierDesc = "Agency Retainer";

    monthlyLabel.textContent = `$${monthly} / mo (${tierDesc})`;
    rentedTotalEl.textContent = `$${rentedThreeYear.toLocaleString()}`;
    netSavingsEl.textContent = `$${savings.toLocaleString()}`;
  }

  slider.addEventListener("input", updateTco);
  updateTco();
}

/* ==========================================================================
   6. Client Project Intake Wizard (intake.html)
   ========================================================================== */
function initIntakeWizard() {
  const form = document.getElementById("projectIntakeForm");
  if (!form) return;

  const packageSelect = document.getElementById("packageSelect");
  const domainPlan = document.getElementById("domainPlan");
  const liveEstimatePrice = document.getElementById("liveEstimatePrice");
  const liveEstimateNote = document.getElementById("liveEstimateNote");

  // LinkedIn Fast-Track Elements
  const linkedinToggle = document.getElementById("linkedinAutoFillToggle");
  const linkedinPanel = document.getElementById("linkedinFastTrackPanel");
  const fastTrackUrl = document.getElementById("fastTrackLinkedInUrl");
  const fastTrackPasted = document.getElementById("fastTrackPastedProfile");
  const fastTrackResumePdf = document.getElementById("fastTrackResumePdf");
  const fallbackStatus = document.getElementById("linkedinFallbackStatus");
  const hiddenFallbackInput = document.getElementById("hiddenLinkedInFallback");
  const sectionsHelperText = document.getElementById("sectionsHelperText");
  const section1Content = document.getElementById("section1Content");
  const socialLinkedIn = document.getElementById("socialLinkedIn");

  // Style, Typography & Palette Elements
  const designVibe = document.getElementById("designVibe");
  const fontPreference = document.getElementById("fontPreference");
  const siteStructure = document.getElementById("siteStructure");
  const colorBg = document.getElementById("colorBg");
  const colorSecondary = document.getElementById("colorSecondary");
  const colorPrimary = document.getElementById("colorPrimary");
  const colorAccent = document.getElementById("colorAccent");

  const hexBg = document.getElementById("hexBg");
  const hexSecondary = document.getElementById("hexSecondary");
  const hexPrimary = document.getElementById("hexPrimary");
  const hexAccent = document.getElementById("hexAccent");

  const previewBox = document.getElementById("paletteLivePreview");
  const previewInner = document.getElementById("previewInnerCard");
  const previewTag = document.getElementById("previewTag");
  const previewHeading = document.getElementById("previewHeading");
  const previewBody = document.getElementById("previewBody");
  const previewBtn = document.getElementById("previewBtn");

  const addSectionBtn = document.getElementById("addSectionBtn");
  const sectionsContainer = document.getElementById("sectionsContainer");
  const promptPreview = document.getElementById("geminiPromptPreview");
  const hiddenGeminiPrompt = document.getElementById("hiddenGeminiPrompt");
  const downloadJsonBtn = document.getElementById("downloadJsonBtn");
  const fileSizeWarning = document.getElementById("fileSizeWarning");

  let sectionCounter = 1;

  // ------------------------------------------------------------------------
  // A. URL Query Parameter Pre-Selection (?package=tier1|tier2|tier3|update35...)
  // ------------------------------------------------------------------------
  const urlParams = new URLSearchParams(window.location.search);
  const pkgParam = (urlParams.get("package") || "").toLowerCase();
  const packageMap = {
    tier1: "Tier 1: Career & Resume Launchpad ($149)",
    tier2: "Tier 2: Small Business & Brand Starter ($349)",
    tier3: "Tier 3: Pro Showcase & Custom Web Build ($699+)",
    update35: "Update: Quick Content & Photo Refresh ($35)",
    update50: "Update: Section Addition & Layout Adjustment ($50)",
    update70: "Update: Feature & New Page Expansion ($70)",
  };

  if (pkgParam && packageMap[pkgParam] && packageSelect) {
    packageSelect.value = packageMap[pkgParam];
  }

  // ------------------------------------------------------------------------
  // B. LinkedIn Fast-Track & Fail-Safe Fallback Evaluator
  // ------------------------------------------------------------------------
  function evaluateLinkedInFallback() {
    if (!linkedinToggle || !linkedinToggle.checked) {
      if (hiddenFallbackInput) hiddenFallbackInput.value = "Not Applicable (Manual Section Entry Selected)";
      if (fallbackStatus) fallbackStatus.textContent = "";
      return { enabled: false, needsManualCopyFallback: false, reason: "" };
    }

    const urlVal = (fastTrackUrl?.value || "").trim();
    const pastedVal = (fastTrackPasted?.value || "").trim();
    const hasResumeFile = (fastTrackResumePdf?.files?.length || 0) > 0;

    if (urlVal && socialLinkedIn && !socialLinkedIn.value) {
      socialLinkedIn.value = urlVal;
    }

    const isValidLinkedInFormat = /^https?:\/\/(www\.)?linkedin\.com\/in\/[a-zA-Z0-9\-_%]+\/?/i.test(urlVal);
    let needsManualCopyFallback = false;
    let reason = "";

    if (!urlVal) {
      needsManualCopyFallback = true;
      reason = "FAIL-SAFE: Client enabled LinkedIn Fast-Track without a valid URL. Manually look up client on LinkedIn or request their resume.";
      if (fallbackStatus) {
        fallbackStatus.textContent = "Note: Enter your LinkedIn URL above—if your profile is private, we will manually review and copy your details.";
      }
    } else if (!isValidLinkedInFormat) {
      needsManualCopyFallback = true;
      reason = `FAIL-SAFE: LinkedIn URL ("${urlVal}") is non-standard or incomplete. Manually search/copy client's LinkedIn profile before building.`;
      if (fallbackStatus) {
        fallbackStatus.textContent = "Heads up: Non-standard LinkedIn URL detected—our developer will manually verify and copy your profile.";
      }
    } else if (!pastedVal && !hasResumeFile) {
      needsManualCopyFallback = true;
      reason = `FAIL-SAFE READY: LinkedIn URL provided (${urlVal}) without pasted text/PDF. LinkedIn often blocks automated scraping behind an authwall—open this URL directly in a logged-in browser and manually copy the client's headline, About, Experience, Education, and Skills.`;
      if (fallbackStatus) {
        fallbackStatus.textContent = "LinkedIn URL locked in. If LinkedIn blocks automated access, our developer will open your link directly and manually copy your profile.";
      }
    } else {
      needsManualCopyFallback = false;
      reason = `VERIFIED: LinkedIn URL (${urlVal}) paired with ${hasResumeFile ? "uploaded resume document" : "pasted profile text"}.`;
      if (fallbackStatus) {
        fallbackStatus.textContent = "Profile URL + backup text/file verified for fast-track build.";
      }
    }

    if (hiddenFallbackInput) {
      hiddenFallbackInput.value = reason;
    }

    return { enabled: true, needsManualCopyFallback, reason };
  }

  if (linkedinToggle && linkedinPanel) {
    linkedinToggle.addEventListener("change", () => {
      const isChecked = linkedinToggle.checked;
      linkedinPanel.classList.toggle("hidden", !isChecked);

      if (fastTrackUrl) fastTrackUrl.required = isChecked;

      if (section1Content) {
        section1Content.required = !isChecked;
        section1Content.placeholder = isChecked
          ? "Optional when LinkedIn Fast-Track is checked—add any extra headline or custom notes you want highlighted..."
          : "Write the headline, bio, bullet points, or exact text changes you want displayed in this section...";
      }

      if (sectionsHelperText) {
        sectionsHelperText.textContent = isChecked
          ? "LinkedIn Fast-Track active! Add optional custom sections or photos below, or submit right away."
          : "Add every section you want built (or edited) and attach photos/logos directly to each section.";
      }

      evaluateLinkedInFallback();
      updateLivePrompt();
    });

    [fastTrackUrl, fastTrackPasted, fastTrackResumePdf].forEach((el) => {
      if (el) {
        el.addEventListener("input", () => {
          evaluateLinkedInFallback();
          updateLivePrompt();
        });
        el.addEventListener("change", () => {
          evaluateLinkedInFallback();
          updateLivePrompt();
        });
      }
    });
  }

  // ------------------------------------------------------------------------
  // C. Live Estimate Calculator
  // ------------------------------------------------------------------------
  function updateEstimate() {
    if (!packageSelect || !domainPlan || !liveEstimatePrice || !liveEstimateNote) return;

    const selectedPkgOption = packageSelect.options[packageSelect.selectedIndex];
    const selectedDomOption = domainPlan.options[domainPlan.selectedIndex];

    const basePrice = parseInt(selectedPkgOption.getAttribute("data-price") || "349", 10);
    const hasFreeDomain = selectedPkgOption.getAttribute("data-free-domain") === "true";
    const domainAddon = parseInt(selectedDomOption.getAttribute("data-addon") || "0", 10);

    const appliedDomainFee = hasFreeDomain ? 0 : domainAddon;
    const total = basePrice + appliedDomainFee;
    const isPlus = selectedPkgOption.value.includes("699+");

    liveEstimatePrice.textContent = `$${total}${isPlus ? "+" : ""}`;

    if (hasFreeDomain && domainAddon > 0) {
      liveEstimateNote.textContent = "Includes FREE Domain DNS Setup ($25 saved)";
    } else if (!hasFreeDomain && domainAddon > 0) {
      liveEstimateNote.textContent = `Includes $${basePrice} Tier 1 + $25 Domain Setup`;
    } else {
      liveEstimateNote.textContent = "Flat-rate total • $0/mo mandatory fees";
    }
  }

  packageSelect?.addEventListener("change", () => {
    updateEstimate();
    updateLivePrompt();
  });
  domainPlan?.addEventListener("change", () => {
    updateEstimate();
    updateLivePrompt();
  });

  // ------------------------------------------------------------------------
  // D. 8 Color Presets & Live Palette + Typography Preview
  // ------------------------------------------------------------------------
  const presets = {
    emerald: { bg: "#070A12", secondary: "#0D121F", primary: "#10B981", accent: "#22D3EE", lightText: false },
    ivory: { bg: "#FAF8F5", secondary: "#FFFFFF", primary: "#1C1917", accent: "#B45309", lightText: true },
    navy: { bg: "#0A192F", secondary: "#112240", primary: "#EAB308", accent: "#38BDF8", lightText: false },
    purple: { bg: "#130E1F", secondary: "#1E1633", primary: "#A855F7", accent: "#F472B6", lightText: false },
    sage: { bg: "#F2F5F3", secondary: "#FFFFFF", primary: "#2F5241", accent: "#6B9080", lightText: true },
    terracotta: { bg: "#FDF6F0", secondary: "#FFFBF7", primary: "#C2410C", accent: "#EA580C", lightText: true },
    crimson: { bg: "#111111", secondary: "#1C1917", primary: "#EF4444", accent: "#F59E0B", lightText: false },
    oceanic: { bg: "#082F49", secondary: "#0C4A6E", primary: "#38BDF8", accent: "#FDE68A", lightText: false },
  };

  function isColorLight(hex) {
    const clean = hex.replace("#", "");
    if (clean.length !== 6) return false;
    const r = parseInt(clean.substring(0, 2), 16);
    const g = parseInt(clean.substring(2, 4), 16);
    const b = parseInt(clean.substring(4, 6), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.62;
  }

  function syncPalettePreview() {
    const bg = colorBg.value.toUpperCase();
    const sec = colorSecondary.value.toUpperCase();
    const pri = colorPrimary.value.toUpperCase();
    const acc = colorAccent.value.toUpperCase();

    hexBg.textContent = bg;
    hexSecondary.textContent = sec;
    hexPrimary.textContent = pri;
    hexAccent.textContent = acc;

    const surfaceIsLight = isColorLight(sec);
    const primaryIsLight = isColorLight(pri);

    previewBox.style.backgroundColor = bg;
    previewInner.style.backgroundColor = sec;
    previewTag.style.color = acc;
    previewHeading.style.color = surfaceIsLight ? "#0F172A" : "#FFFFFF";
    previewBody.style.color = surfaceIsLight ? "#334155" : "#CBD5E1";
    previewBtn.style.backgroundColor = pri;
    previewBtn.style.color = primaryIsLight ? "#070A12" : "#FFFFFF";

    if (fontPreference) {
      const selectedFontOpt = fontPreference.options[fontPreference.selectedIndex];
      const headingFont = selectedFontOpt.getAttribute("data-heading-font") || "'Space Grotesk', sans-serif";
      const bodyFont = selectedFontOpt.getAttribute("data-body-font") || "'Inter', sans-serif";
      previewHeading.style.fontFamily = headingFont;
      previewBody.style.fontFamily = bodyFont;
    }

    const brandInput = document.getElementById("brandName")?.value.trim();
    previewHeading.textContent = brandInput || "Your Brand Headline";
  }

  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-preset");
      const p = presets[key];
      if (!p) return;

      document.querySelectorAll(".preset-btn").forEach((b) => {
        b.classList.remove("border-2", "border-emerald-500", "active");
        b.classList.add("border", "border-slate-800");
      });
      btn.classList.remove("border", "border-slate-800");
      btn.classList.add("border-2", "border-emerald-500", "active");

      colorBg.value = p.bg;
      colorSecondary.value = p.secondary;
      colorPrimary.value = p.primary;
      colorAccent.value = p.accent;

      syncPalettePreview();
      updateLivePrompt();
    });
  });

  [colorBg, colorSecondary, colorPrimary, colorAccent].forEach((picker) => {
    picker?.addEventListener("input", () => {
      syncPalettePreview();
      updateLivePrompt();
    });
  });

  fontPreference?.addEventListener("change", () => {
    syncPalettePreview();
    updateLivePrompt();
  });

  // ------------------------------------------------------------------------
  // E. Dynamic Repeatable Website Sections + Per-Section Image Upload Previews
  // ------------------------------------------------------------------------
  function attachSectionListeners(block) {
    const fileInput = block.querySelector(".section-file-input");
    const previewGrid = block.querySelector(".image-preview-grid");
    const removeBtn = block.querySelector(".remove-section-btn");

    if (fileInput && previewGrid) {
      fileInput.addEventListener("change", () => {
        previewGrid.innerHTML = "";
        const files = Array.from(fileInput.files || []);
        if (files.length === 0) {
          previewGrid.classList.add("hidden");
          previewGrid.classList.remove("grid");
          checkTotalUploadSize();
          updateLivePrompt();
          return;
        }

        previewGrid.classList.remove("hidden");
        previewGrid.classList.add("grid");

        files.forEach((file) => {
          const card = document.createElement("div");
          card.className = "rounded-lg bg-panel border border-slate-800 p-1.5 text-center overflow-hidden";

          if (file.type.startsWith("image/")) {
            const img = document.createElement("img");
            img.className = "w-full h-16 object-cover rounded";
            img.alt = file.name;
            const reader = new FileReader();
            reader.onload = (e) => {
              img.src = e.target.result;
            };
            reader.readAsDataURL(file);
            card.appendChild(img);
          }

          const label = document.createElement("div");
          label.className = "text-[10px] font-mono text-slate-300 truncate mt-1";
          label.textContent = file.name;
          card.appendChild(label);

          previewGrid.appendChild(card);
        });

        checkTotalUploadSize();
        updateLivePrompt();
      });
    }

    if (removeBtn) {
      removeBtn.addEventListener("click", () => {
        block.remove();
        renumberSections();
        checkTotalUploadSize();
        updateLivePrompt();
      });
    }

    block.querySelectorAll("input, textarea").forEach((el) => {
      el.addEventListener("input", updateLivePrompt);
    });
  }

  function renumberSections() {
    const blocks = sectionsContainer.querySelectorAll(".section-block");
    blocks.forEach((block, idx) => {
      const num = idx + 1;
      block.setAttribute("data-section-index", String(num));
      const badge = block.querySelector(".section-badge");
      if (badge) badge.textContent = `Section #${num}`;

      const titleInput = block.querySelector(".section-title-input");
      const fileInput = block.querySelector(".section-file-input");
      const contentInput = block.querySelector(".section-content-input");

      if (titleInput) titleInput.name = `Section_${num}_Title`;
      if (fileInput) fileInput.name = `Section_${num}_Images`;
      if (contentInput) contentInput.name = `Section_${num}_Content`;
    });
    sectionCounter = blocks.length;
  }

  function checkTotalUploadSize() {
    if (!fileSizeWarning) return;
    let totalBytes = 0;
    form.querySelectorAll('input[type="file"]').forEach((input) => {
      Array.from(input.files || []).forEach((f) => {
        totalBytes += f.size;
      });
    });
    const totalMB = totalBytes / (1024 * 1024);
    if (totalMB > 9) {
      fileSizeWarning.classList.remove("hidden");
    } else {
      fileSizeWarning.classList.add("hidden");
    }
  }

  const initialBlock = sectionsContainer.querySelector(".section-block");
  if (initialBlock) attachSectionListeners(initialBlock);

  addSectionBtn?.addEventListener("click", () => {
    sectionCounter += 1;
    const idx = sectionCounter;
    const placeholders = [
      "About Me / Brand Story",
      "Services & Pricing Breakdown",
      "Work Experience & Skills",
      "Featured Projects / Gallery",
      "Client Testimonials & Contact"
    ];
    const suggestedTitle = placeholders[(idx - 2) % placeholders.length];

    const newBlock = document.createElement("div");
    newBlock.className = "section-block animate-section-in bg-void border border-slate-800 rounded-xl p-5 space-y-4";
    newBlock.setAttribute("data-section-index", String(idx));

    newBlock.innerHTML = `
      <div class="flex items-center justify-between">
        <span class="section-badge text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">Section #${idx}</span>
        <button type="button" class="remove-section-btn inline-flex items-center gap-1 text-xs font-mono text-rose-400 hover:text-rose-300">
          <span>Remove Section</span> &times;
        </button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-semibold text-slate-300 mb-1.5">Section Title / Topic *</label>
          <input type="text" name="Section_${idx}_Title" required placeholder="e.g., ${suggestedTitle}"
                 class="section-title-input w-full px-3.5 py-2.5 rounded-lg bg-panel border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-sm" />
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-300 mb-1.5">Attach Images / Media for This Section</label>
          <input type="file" name="Section_${idx}_Images" accept="image/*" multiple
                 class="section-file-input block w-full text-xs text-slate-400 file:mr-3 file:py-2 file:px-3.5 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-emerald-500/15 file:text-emerald-400 hover:file:bg-emerald-500/25 cursor-pointer bg-panel border border-slate-800 rounded-lg p-1" />
        </div>
      </div>

      <div>
        <label class="block text-xs font-semibold text-slate-300 mb-1.5">Text / Information to Include *</label>
        <textarea name="Section_${idx}_Content" rows="3" required placeholder="Describe the copy, list items, or changes for this section..."
                  class="section-content-input w-full px-3.5 py-2.5 rounded-lg bg-panel border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-sm"></textarea>
      </div>

      <div class="image-preview-grid hidden grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3 pt-2"></div>
    `;

    sectionsContainer.appendChild(newBlock);
    attachSectionListeners(newBlock);
    updateLivePrompt();
  });

  // ------------------------------------------------------------------------
  // F. Silent Internal Engineering Prompt Compiler (Sent to Studio Only)
  // ------------------------------------------------------------------------
  function collectFormDataObject() {
    const blocks = Array.from(sectionsContainer.querySelectorAll(".section-block"));
    const sections = blocks.map((block, i) => {
      const title = block.querySelector(".section-title-input")?.value.trim() || `Section ${i + 1}`;
      const content = block.querySelector(".section-content-input")?.value.trim() || "";
      const files = Array.from(block.querySelector(".section-file-input")?.files || []).map((f) => f.name);
      return {
        sectionNumber: i + 1,
        title,
        content,
        attachedImages: files,
      };
    });

    const linkedinCheck = evaluateLinkedInFallback();
    const resumeFiles = Array.from(fastTrackResumePdf?.files || []).map((f) => f.name);

    return {
      studio: "KinetixGrid",
      submittedAt: new Date().toISOString(),
      client: {
        name: document.getElementById("clientName")?.value.trim() || "[Client Name]",
        email: document.getElementById("clientEmail")?.value.trim() || "[Client Email]",
        phone: document.getElementById("clientPhone")?.value.trim() || "Not provided",
        brandOrPortfolioName: document.getElementById("brandName")?.value.trim() || "[Brand / Portfolio Name]",
      },
      linkedinFastTrack: {
        enabled: linkedinCheck.enabled,
        profileUrl: fastTrackUrl?.value.trim() || "Not provided",
        pastedProfileText: fastTrackPasted?.value.trim() || "",
        uploadedResumeFiles: resumeFiles,
        manualCopyFallbackRequired: linkedinCheck.needsManualCopyFallback,
        fallbackInstruction: linkedinCheck.reason || "Not applicable",
      },
      packageAndDomain: {
        selectedPackage: packageSelect?.value || "",
        estimatedTotal: liveEstimatePrice?.textContent || "",
        projectGoal: document.getElementById("projectGoal")?.value || "",
        domainName: document.getElementById("domainName")?.value.trim() || "TBD / None specified",
        domainSetupPlan: domainPlan?.value || "",
      },
      visualSystem: {
        aestheticStyle: designVibe?.value || "",
        typographyMood: fontPreference?.value || "",
        layoutStructure: siteStructure?.value || "",
        paletteHex: {
          background: colorBg?.value.toUpperCase() || "#070A12",
          secondarySurface: colorSecondary?.value.toUpperCase() || "#0D121F",
          primaryBrand: colorPrimary?.value.toUpperCase() || "#10B981",
          accentHighlight: colorAccent?.value.toUpperCase() || "#22D3EE",
        },
      },
      conversionAndLongevity: {
        targetAudience: document.getElementById("targetAudience")?.value.trim() || "General visitors / clients",
        primaryVisitorCTA: document.getElementById("primaryCtaAction")?.value || "",
        seoKeywordsAndCity: document.getElementById("seoKeywords")?.value.trim() || "None specified",
        longevityMaintenancePlan: document.getElementById("longevityPlan")?.value || "",
      },
      sections,
      publicContactAndSocials: {
        displayContact: document.getElementById("publicContactEmail")?.value.trim() || "Use client email",
        location: document.getElementById("publicLocation")?.value.trim() || "Not specified",
        linkedin: document.getElementById("socialLinkedIn")?.value.trim() || "",
        github: document.getElementById("socialGitHub")?.value.trim() || "",
        instagram: document.getElementById("socialInstagram")?.value.trim() || "",
        xTwitter: document.getElementById("socialX")?.value.trim() || "",
        tiktok: document.getElementById("socialTikTok")?.value.trim() || "",
        youtubeOrOther: document.getElementById("socialYouTube")?.value.trim() || "",
      },
      additionalNotes: document.getElementById("additionalNotes")?.value.trim() || "None",
    };
  }

  function buildGeminiEngineeringPrompt(data) {
    const socialLines = Object.entries(data.publicContactAndSocials)
      .filter(([key, val]) => val && key !== "displayContact" && key !== "location")
      .map(([key, val]) => `  - ${key}: ${val}`)
      .join("\n") || "  - None provided";

    const sectionLines = data.sections
      .filter((sec) => sec.content || sec.attachedImages.length > 0 || !data.linkedinFastTrack.enabled)
      .map((sec) => {
        const imgs = sec.attachedImages.length > 0 ? sec.attachedImages.join(", ") : "None attached";
        return `### Section ${sec.sectionNumber}: ${sec.title}
- Attached Asset Filenames: ${imgs}
- Content / Copy / Edit Instructions:
${sec.content || "[Populate from LinkedIn Fast-Track data or client notes]"}`;
      })
      .join("\n\n");

    let linkedinBlock = "";
    if (data.linkedinFastTrack.enabled) {
      linkedinBlock = `## LINKEDIN FAST-TRACK & FAIL-SAFE PROTOCOL
- LinkedIn Fast-Track Requested: YES
- LinkedIn Profile URL: ${data.linkedinFastTrack.profileUrl}
- Uploaded Resume/LinkedIn PDF: ${data.linkedinFastTrack.uploadedResumeFiles.join(", ") || "None"}
- Manual Copy Fail-Safe Flag: ${data.linkedinFastTrack.manualCopyFallbackRequired ? "ACTION REQUIRED — If URL is behind LinkedIn authwall/private, open in browser and manually copy Headline, About, Experience, Education, Certifications, and Skills." : "Backup text/document provided below."}
${data.linkedinFastTrack.pastedProfileText ? `- Pasted LinkedIn Profile Content:\n${data.linkedinFastTrack.pastedProfileText}` : ""}`;
    }

    return `You are a Principal Frontend Web Architect & Conversion UI Designer building a production-ready website for a KinetixGrid client.

## CLIENT & PROJECT SCOPE
- Client Name: ${data.client.name}
- Brand / Portfolio Title: ${data.client.brandOrPortfolioName}
- Selected Tier / Service: ${data.packageAndDomain.selectedPackage} (Estimated Total: ${data.packageAndDomain.estimatedTotal})
- Primary Website Goal: ${data.packageAndDomain.projectGoal}
- Domain Name & Setup: ${data.packageAndDomain.domainName} (${data.packageAndDomain.domainSetupPlan})

${linkedinBlock ? linkedinBlock + "\n\n" : ""}## AUDIENCE, CONVERSION & LONGEVITY ARCHITECTURE
- Target Visitor Persona: ${data.conversionAndLongevity.targetAudience}
- #1 Primary Conversion CTA: ${data.conversionAndLongevity.primaryVisitorCTA}
- Local / Niche SEO Keywords: ${data.conversionAndLongevity.seoKeywordsAndCity}
- Long-Term Maintainability Strategy: ${data.conversionAndLongevity.longevityMaintenancePlan}
  (Architecture Rule: Keep copy, links, and project/service cards cleanly organized and well-commented so future $35–$70 updates or client self-edits take minutes without breaking layout.)

## VISUAL DESIGN SYSTEM & EXACT COLOR TOKENS
- Aesthetic Style: ${data.visualSystem.aestheticStyle}
- Typography Pairing: ${data.visualSystem.typographyMood} (Load exact Google Fonts in <head>)
- Layout Architecture: ${data.visualSystem.layoutStructure}
- Exact Hex Color Palette:
  - Background Base: ${data.visualSystem.paletteHex.background}
  - Secondary Surface / Cards: ${data.visualSystem.paletteHex.secondarySurface}
  - Primary Brand Color: ${data.visualSystem.paletteHex.primaryBrand}
  - Accent Highlight Color: ${data.visualSystem.paletteHex.accentHighlight}

## PAGE SECTIONS & MEDIA MAPPING
${sectionLines || "### Primary Sections\n- Auto-generate Hero, About, Experience, Projects, Skills, and Contact sections from the LinkedIn Fast-Track data above."}

## PUBLIC CONTACT & SOCIAL LINKS
- Display Contact: ${data.publicContactAndSocials.displayContact}
- Location: ${data.publicContactAndSocials.location}
- Social Profiles:
${socialLines}
- Additional Client Notes: ${data.additionalNotes}

## TECHNICAL DELIVERABLE REQUIREMENTS
1. Generate complete, clean, semantic HTML5, Tailwind CSS (CDN or modular CSS), and Vanilla JS with zero broken placeholders.
2. Ensure full mobile-first responsiveness, WCAG-compliant text contrast against ${data.visualSystem.paletteHex.background} and ${data.visualSystem.paletteHex.secondarySurface}, smooth scroll-reveal transitions, and fast static load times.
3. Wire all primary buttons to "${data.conversionAndLongevity.primaryVisitorCTA}" and include a clean, accessible footer.`;
  }

  function updateLivePrompt() {
    const data = collectFormDataObject();
    const promptText = buildGeminiEngineeringPrompt(data);

    if (promptPreview) promptPreview.textContent = promptText;
    if (hiddenGeminiPrompt) hiddenGeminiPrompt.value = promptText;

    const subjectInput = document.getElementById("formSubject");
    if (subjectInput) {
      subjectInput.value = `New KinetixGrid Brief: ${data.client.brandOrPortfolioName} (${data.packageAndDomain.selectedPackage})`;
    }
    syncPalettePreview();
  }

  form.querySelectorAll("input, select, textarea").forEach((el) => {
    el.addEventListener("input", updateLivePrompt);
    el.addEventListener("change", updateLivePrompt);
  });

  // ------------------------------------------------------------------------
  // G. Download JSON Brief Backup
  // ------------------------------------------------------------------------
  downloadJsonBtn?.addEventListener("click", () => {
    const data = collectFormDataObject();
    data.generatedGeminiBuildPrompt = buildGeminiEngineeringPrompt(data);

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const slug = (data.client.brandOrPortfolioName || "client-brief")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    a.href = url;
    a.download = `kinetixgrid-brief-${slug || "project"}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  form.addEventListener("submit", () => {
    evaluateLinkedInFallback();
    updateLivePrompt();
  });

  // Initial state render
  updateEstimate();
  syncPalettePreview();
  evaluateLinkedInFallback();
  updateLivePrompt();
}