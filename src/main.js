(function () {
  'use strict';
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  if (header && toggle) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('is-nav-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && header.classList.contains('is-nav-open')) {
        header.classList.remove('is-nav-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
    document.querySelectorAll('.site-nav a').forEach(function (link) {
      link.addEventListener('click', function () {
        header.classList.remove('is-nav-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
  window.Site = {
    storage: {
      get: function (key, fallback) {
        try {
          var raw = window.localStorage.getItem(key);
          return raw === null ? fallback : JSON.parse(raw);
        } catch (error) {
          return fallback;
        }
      },
      set: function (key, value) {
        try {
          window.localStorage.setItem(key, JSON.stringify(value));
          return true;
        } catch (error) {
          return false;
        }
      }
    },
    toast: function (message) {
      var node = document.getElementById('site-toast');
      if (!node) return;
      node.textContent = message;
      node.classList.add('is-visible');
      window.clearTimeout(window.__siteToastTimer);
      window.__siteToastTimer = window.setTimeout(function () {
        node.classList.remove('is-visible');
      }, 2800);
    }
  };
})();

(function () {
  'use strict';

  // Work index filters
  var caseGrid = document.getElementById('case-grid');
  if (caseGrid) {
    var cases = Array.from(caseGrid.querySelectorAll('.case-card'));
    var chips = Array.from(document.querySelectorAll('[data-discipline]'));
    var caseCount = document.getElementById('case-count');
    var caseEmpty = document.getElementById('case-empty');
    function applyDiscipline(value) {
      var shown = 0;
      cases.forEach(function (card) {
        var list = (card.dataset.disciplines || '').split('|');
        var match = value === 'All' || list.indexOf(value) !== -1;
        card.hidden = !match;
        if (match) shown += 1;
      });
      chips.forEach(function (chip) { chip.setAttribute('aria-pressed', String(chip.dataset.discipline === value)); });
      caseCount.textContent = 'Showing ' + shown + ' of ' + cases.length + ' cases';
      caseEmpty.hidden = shown !== 0;
      caseGrid.hidden = shown === 0;
    }
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () { applyDiscipline(chip.dataset.discipline); });
    });
    var resetCases = document.querySelector('[data-reset-cases]');
    if (resetCases) resetCases.addEventListener('click', function () { applyDiscipline('All'); });
    applyDiscipline('All');
  }

  // Brief builder
  var briefForm = document.getElementById('brief-form');
  if (briefForm) {
    var budget = document.getElementById('budget');
    var budgetOutput = document.getElementById('budget-output');
    var timeline = document.getElementById('timeline');
    var nameInput = document.getElementById('brief-name');
    var emailInput = document.getElementById('brief-email');
    var companyInput = document.getElementById('brief-company');
    var notesInput = document.getElementById('brief-notes');
    var summaryProject = document.getElementById('summary-project');
    var summaryServices = document.getElementById('summary-services');
    var summaryBudget = document.getElementById('summary-budget');
    var summaryTimeline = document.getElementById('summary-timeline');
    var summaryContact = document.getElementById('summary-contact');
    var briefStatus = document.getElementById('brief-status');
    var briefResult = document.getElementById('brief-result');
    var typeRadios = Array.from(briefForm.querySelectorAll('input[name="project-type"]'));
    var serviceBoxes = Array.from(briefForm.querySelectorAll('input[name="services"]'));

    function selectedType() {
      var checked = typeRadios.find(function (radio) { return radio.checked; });
      return checked ? checked.value : 'New brand';
    }
    function selectedServices() {
      return serviceBoxes.filter(function (box) { return box.checked; }).map(function (box) { return box.value; });
    }
    function updateBrief() {
      var services = selectedServices();
      var type = selectedType();
      budgetOutput.textContent = '$' + budget.value + 'k';
      summaryProject.textContent = type;
      summaryServices.textContent = services.length ? services.join(', ') : 'None selected yet';
      summaryBudget.textContent = '$' + budget.value + 'k';
      summaryTimeline.textContent = timeline.value;
      var name = nameInput.value.trim();
      var company = companyInput.value.trim();
      summaryContact.textContent = name ? (name + (company ? ' / ' + company : '')) : 'Not added yet';
    }
    function renderBriefResult(brief) {
      briefResult.hidden = false;
      briefResult.innerHTML = '<div class="brief-result__inner"><p class="mono-label">Brief received / ' + brief.reference + '</p>' +
        '<h2>Thanks, ' + brief.name + '. We have the shape of it.</h2>' +
        '<p>We will reply to <strong>' + brief.email + '</strong> within two working days with a recommended structure for a <strong>' + brief.type + '</strong> project.</p>' +
        '<div class="brief-recap"><span><strong>Services:</strong> ' + brief.services.join(', ') + '</span><span><strong>Investment:</strong> $' + brief.budget + 'k / <strong>Timeline:</strong> ' + brief.timeline + '</span>' + (brief.notes ? '<span><strong>Notes:</strong> ' + brief.notes + '</span>' : '') + '</div></div>';
    }
    briefForm.addEventListener('input', updateBrief);
    briefForm.addEventListener('change', updateBrief);
    briefForm.addEventListener('submit', function (event) {
      event.preventDefault();
      briefStatus.classList.remove('is-error');
      var services = selectedServices();
      if (!briefForm.checkValidity()) {
        briefStatus.textContent = 'Please add your name and a valid email address before sending.';
        briefStatus.classList.add('is-error');
        briefForm.reportValidity();
        return;
      }
      if (!services.length) {
        briefStatus.textContent = 'Choose at least one service so we know where to start.';
        briefStatus.classList.add('is-error');
        serviceBoxes[0].focus();
        return;
      }
      var digest = 0;
      var combined = nameInput.value + emailInput.value + services.join('');
      for (var i = 0; i < combined.length; i++) digest = (digest + combined.charCodeAt(i) * (i + 7)) % 9000;
      var brief = {
        reference: 'SC-2026-' + String(1000 + digest),
        type: selectedType(),
        services: services,
        budget: budget.value,
        timeline: timeline.value,
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        company: companyInput.value.trim(),
        notes: notesInput.value.trim()
      };
      Site.storage.set('sc-brief', brief);
      renderBriefResult(brief);
      briefStatus.textContent = 'Brief saved on this device and ready for our reply.';
      Site.toast('Brief ' + brief.reference + ' sent');
      briefResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    updateBrief();
    var savedBrief = Site.storage.get('sc-brief', null);
    if (savedBrief && savedBrief.reference) renderBriefResult(savedBrief);
  }
})();
