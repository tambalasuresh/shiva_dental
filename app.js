// ==========================================================================
// SHIVA DENTAL CLINIC — Interactive Care Studio, Animations & Clinic Utils
// ==========================================================================

const TREATMENTS = {
  checkup: {
    badge: 'Preventive Care',
    title: 'Comprehensive Checkup & Ultrasonic Scaling',
    desc: 'Gentle removal of plaque, tartar, and surface stains using ultrasonic vibrations paired with a complete oral exam and digital check.',
    image: 'assets/treatment-checkup.jpg',
    imageAlt: 'Modern dental studio ultrasonic scaling and checkup setup',
    highlights: [
      'Pain-free ultrasonic scaling',
      'Stain & tartar polishing',
      'Gum health evaluation',
      'Personalized hygiene plan'
    ],
    duration: '25–35 mins',
    comfort: 'Very Gentle',
    comfortScore: 98,
    selectValue: 'General Checkup & Cleaning'
  },
  rct: {
    badge: 'Pain Relief',
    title: 'Painless Root Canal Treatment (RCT)',
    desc: 'Save infected or aching natural teeth comfortably. We use effective local anesthesia and rotary endodontics for precise, single- or two-sitting care.',
    image: 'assets/treatment-rct.jpg',
    imageAlt: 'Precision dental loupes for painless root canal treatment',
    highlights: [
      'Effective local numbing',
      'Rotary precision cleaning',
      'Digital X-ray verification',
      'Protective crown guidance'
    ],
    duration: '45–60 mins',
    comfort: 'Anesthesia Assisted',
    comfortScore: 94,
    selectValue: 'Toothache / Root Canal'
  },
  cosmetic: {
    badge: 'Smile Enhancement',
    title: 'Smile Design & Teeth Whitening',
    desc: 'Brighten discolored teeth safely and close minor gaps with tooth-colored composite bonding, veneers, and enamel-safe whitening.',
    image: 'assets/treatment-cosmetic.jpg',
    imageAlt: 'Radiant natural smile after cosmetic teeth whitening',
    highlights: [
      'Enamel-safe brightening',
      'Natural tooth-shade bonding',
      'Low sensitivity protocol',
      'Immediate visible lift'
    ],
    duration: '45 mins',
    comfort: 'Zero Downtime',
    comfortScore: 97,
    selectValue: 'Whitening / Cosmetic Care'
  },
  implants: {
    badge: 'Permanent Restoration',
    title: 'Dental Implants, Crowns & Bridges',
    desc: 'Restore missing or fractured teeth with natural-looking zirconia and ceramic crowns or biocompatible implants built to last.',
    image: 'assets/treatment-implants.jpg',
    imageAlt: 'Translucent zirconia crown and titanium dental implant model',
    highlights: [
      'Natural ceramic & zirconia',
      'Custom shade matching',
      'Strong bite restoration',
      'Long-term durability'
    ],
    duration: 'Consultation + Fitting',
    comfort: 'Precision Fit',
    comfortScore: 92,
    selectValue: 'Crowns / Implants'
  },
  ortho: {
    badge: 'Bite & Alignment',
    title: 'Braces & Clear Aligners',
    desc: 'Straighten crowded teeth and correct bite alignment for teens and adults using modern metal, ceramic, or clear aligner options.',
    image: 'assets/treatment-ortho.jpg',
    imageAlt: 'Crystal-clear orthodontic aligner tray',
    highlights: [
      'Metal & ceramic brackets',
      'Discreet clear aligners',
      'Monthly progress tracking',
      'Custom retention care'
    ],
    duration: '30 min consult',
    comfort: 'Tailored Plan',
    comfortScore: 96,
    selectValue: 'Braces / Aligners'
  },
  kids: {
    badge: 'Family Dentistry',
    title: 'Gentle Pediatric Dental Care',
    desc: 'Friendly, fear-free dental visits for children—covering cavity prevention, fluoride protection, pit-and-fissure sealants, and milk-tooth care.',
    image: 'assets/treatment-kids.jpg',
    imageAlt: 'Happy child smiling in modern dental studio',
    highlights: [
      'Calm, kid-friendly pace',
      'Cavity-preventing sealants',
      'Fluoride enamel shield',
      'Parent guidance included'
    ],
    duration: '20–30 mins',
    comfort: 'Child Friendly',
    comfortScore: 99,
    selectValue: 'Pediatric Dental Care'
  }
};

function renderTreatment(key, animate = true) {
  const data = TREATMENTS[key];
  const container = document.getElementById('treatmentDetailCard');
  if (!data || !container) return;

  const checkIcon = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
  const arrowIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;

  if (animate) {
    container.classList.remove('panel-animate');
    void container.offsetWidth;
    container.classList.add('panel-animate');
  }

  container.innerHTML = `
    <div class="detail-top">
      <div class="detail-visual">
        <img src="${data.image}" alt="${data.imageAlt}" />
        <div class="detail-visual-scrim"></div>
        <div class="detail-visual-pills">
          <span class="detail-badge-glass">
            <span class="pulse-dot" aria-hidden="true"></span>
            ${data.badge}
          </span>
          <span class="detail-duration-glass">${data.comfortScore}% Comfort Index</span>
        </div>
        <div class="detail-visual-title">
          <h3>${data.title}</h3>
        </div>
      </div>

      <div class="detail-body">
        <p class="detail-desc detail-stagger" style="--stagger: 1">${data.desc}</p>
        <ul class="detail-highlights detail-stagger" style="--stagger: 2">
          ${data.highlights.map(item => `<li><span class="hl-check" aria-hidden="true">${checkIcon}</span><span>${item}</span></li>`).join('')}
        </ul>
        <div class="comfort-meter detail-stagger" style="--stagger: 3">
          <div class="comfort-meter-head">
            <span>Patient Comfort Score</span>
            <span class="comfort-score-val">${data.comfortScore}% · ${data.comfort}</span>
          </div>
          <div class="comfort-bar-track">
            <div class="comfort-bar-fill" style="width: 0%"></div>
          </div>
        </div>
      </div>
    </div>
    <div class="detail-footer detail-stagger" style="--stagger: 4">
      <div class="detail-meta">
        <div>
          <span>Typical Visit</span>
          <strong>${data.duration}</strong>
        </div>
        <div>
          <span>Approach</span>
          <strong>${data.comfort}</strong>
        </div>
      </div>
      <a href="#book" class="btn btn-mint detail-book-btn" data-book-treatment="${data.selectValue}">
        <span>Book This Care</span>
        ${arrowIcon}
      </a>
    </div>
  `;

  // Smoothly animate the comfort bar fill from 0% to target score
  const barFill = container.querySelector('.comfort-bar-fill');
  if (barFill) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        barFill.style.width = `${data.comfortScore}%`;
      });
    });
  }

  const bookBtn = container.querySelector('[data-book-treatment]');
  if (bookBtn) {
    bookBtn.addEventListener('click', () => {
      const select = document.getElementById('treatmentSelect');
      if (select) select.value = data.selectValue;
    });
  }
}

function initTreatmentTabs() {
  const tabs = document.querySelectorAll('.treatment-tab');
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  tabs.forEach((tab, idx) => {
    tab.style.setProperty('--tab-index', idx);

    tab.addEventListener('click', () => {
      if (tab.classList.contains('active')) return;
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderTreatment(tab.dataset.treatment, true);
    });

    if (canHover) {
      tab.addEventListener('mousemove', e => {
        const rect = tab.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        tab.style.setProperty('--mx', `${x}%`);
        tab.style.setProperty('--my', `${y}%`);
      });
    }
  });

  renderTreatment('checkup', false);
}

const SYMPTOMS = {
  pain: {
    badge: 'Immediate Relief',
    title: 'Recommended: Painless Root Canal or Nerve Check',
    desc: 'Sharp pain when chewing or sensitivity to hot/cold often points to deep decay or nerve inflammation. We start with a gentle digital check and effective local numbing.',
    tags: ['Topical + Local Numbing', '45–60 min visit', 'Save Natural Tooth'],
    slot: 'Evening (5 PM – 9 PM)',
    treatment: 'Toothache / Root Canal'
  },
  cleaning: {
    badge: 'Preventive Hygiene',
    title: 'Recommended: Ultrasonic Scaling & Gum Polishing',
    desc: 'Bleeding gums or tartar buildup can be resolved comfortably in a single visit using gentle ultrasonic vibrations—no harsh scraping.',
    tags: ['25–35 min visit', 'Zero Downtime', 'Fresh Breath'],
    slot: 'Morning (10 AM – 1 PM)',
    treatment: 'General Checkup & Cleaning'
  },
  missing: {
    badge: 'Restorative Care',
    title: 'Recommended: Zirconia Crown or Dental Implant',
    desc: 'Protect a cracked tooth with a custom tooth-colored crown or replace a missing tooth permanently for natural chewing strength.',
    tags: ['Custom Shade Match', 'Durable Ceramic', 'Natural Bite'],
    slot: 'Afternoon (2 PM – 5 PM)',
    treatment: 'Crowns / Implants'
  },
  align: {
    badge: 'Smile Alignment',
    title: 'Recommended: Braces or Clear Aligner Assessment',
    desc: 'Close gaps or straighten crowded teeth with discreet clear aligners or modern brackets tailored to teens and adults.',
    tags: ['30 min consult', 'Discreet Options', 'Custom Plan'],
    slot: 'Evening (5 PM – 9 PM)',
    treatment: 'Braces / Aligners'
  },
  whitening: {
    badge: 'Cosmetic Lift',
    title: 'Recommended: Enamel-Safe Teeth Whitening',
    desc: 'Lift coffee, tea, and everyday stains safely in one clinical session with a low-sensitivity brightening protocol.',
    tags: ['45 min session', 'Low Sensitivity', 'Visible Brightness'],
    slot: 'Afternoon (2 PM – 5 PM)',
    treatment: 'Whitening / Cosmetic Care'
  },
  child: {
    badge: 'Pediatric Care',
    title: 'Recommended: Gentle Kids Checkup & Fluoride Shield',
    desc: 'A calm, unhurried visit to protect growing teeth with painless cavity sealants and friendly brushing guidance.',
    tags: ['20–30 min visit', 'Child-Friendly Pace', 'Cavity Shield'],
    slot: 'Evening (5 PM – 9 PM)',
    treatment: 'Pediatric Dental Care'
  }
};

function renderSymptom(key, animate = true) {
  const data = SYMPTOMS[key];
  const container = document.getElementById('matcherResult');
  if (!data || !container) return;

  if (animate) {
    container.classList.remove('panel-animate');
    void container.offsetWidth;
    container.classList.add('panel-animate');
  }

  container.innerHTML = `
    <div class="matcher-result-info">
      <span class="detail-badge">${data.badge}</span>
      <h3>${data.title}</h3>
      <p>${data.desc}</p>
      <div class="matcher-tags">
        ${data.tags.map(t => `<span class="matcher-tag">${t}</span>`).join('')}
      </div>
    </div>
    <div class="matcher-cta-box">
      <span>Suggested Care Plan</span>
      <strong>${data.treatment}</strong>
      <a href="#book" class="btn btn-mint" style="width:100%;" data-prefill-symptom="${key}">
        Pre-fill Appointment
      </a>
    </div>
  `;

  const prefillBtn = container.querySelector('[data-prefill-symptom]');
  if (prefillBtn) {
    prefillBtn.addEventListener('click', () => {
      const treatmentSelect = document.getElementById('treatmentSelect');
      const visitTime = document.getElementById('visitTime');
      if (treatmentSelect) treatmentSelect.value = data.treatment;
      if (visitTime) visitTime.value = data.slot;
      showToast(`Selected: ${data.treatment}`);
    });
  }
}

function initSymptomMatcher() {
  const chips = document.querySelectorAll('.symptom-chip');
  if (!chips.length) return;

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => {
        c.classList.remove('active');
        c.setAttribute('aria-selected', 'false');
      });
      chip.classList.add('active');
      chip.setAttribute('aria-selected', 'true');
      renderSymptom(chip.dataset.symptom, true);
    });
  });

  renderSymptom('pain', false);
}

function initScrollReveal() {
  const elements = Array.from(document.querySelectorAll('.reveal'));

  const revealVisible = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    elements.forEach(el => {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < vh + 80) {
        el.classList.add('is-visible');
      }
    });
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.02, rootMargin: '80px 0px 80px 0px' });

    elements.forEach(el => {
      if (!el.classList.contains('is-visible')) {
        observer.observe(el);
      }
    });
  } else {
    elements.forEach(el => el.classList.add('is-visible'));
  }

  window.addEventListener('scroll', revealVisible, { passive: true });
  revealVisible();
}

function updateLiveClinicStatus() {
  const statusText = document.getElementById('liveStatusText');
  const statusDot = document.getElementById('liveStatusDot');
  if (!statusText || !statusDot) return;

  const hour = new Date().getHours();
  if (hour >= 10 && hour < 21) {
    statusDot.classList.remove('closed');
    statusText.textContent = hour >= 20 ? 'Open · Closes soon (9 PM)' : 'Open · Closes 9 PM';
  } else {
    statusDot.classList.add('closed');
    statusText.textContent = 'Closed · Opens 10 AM';
  }
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

function initInteractions() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const copyBtn = document.getElementById('copyAddressBtn');
  const addressEl = document.getElementById('clinicAddressText');
  if (copyBtn && addressEl) {
    copyBtn.addEventListener('click', async () => {
      const text = addressEl.textContent.trim().replace(/\s+/g, ' ');
      try {
        await navigator.clipboard.writeText(text);
        showToast('Clinic address copied to clipboard');
      } catch {
        showToast('Address: 19/416, First Floor, MM Rd, Adoni');
      }
    });
  }

  const form = document.getElementById('bookingForm');
  const successBox = document.getElementById('bookingSuccess');
  if (form && successBox) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('patientName').value.trim();
      const slot = document.getElementById('visitTime').value;
      const treatment = document.getElementById('treatmentSelect').value;

      successBox.style.display = 'block';
      successBox.innerHTML = `
        Thank you, <strong>${name}</strong>! Your request for <strong>${treatment}</strong> (${slot}) at Shiva Dental Clinic, First Floor MM Rd is noted. We look forward to welcoming you!
      `;
      showToast('Appointment request received');
      form.reset();
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initTreatmentTabs();
  initSymptomMatcher();
  initScrollReveal();
  updateLiveClinicStatus();
  initInteractions();
});
