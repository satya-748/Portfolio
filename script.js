/**
 * Satya Prakash Tiwari — Portfolio Interactivity (Pure Vanilla JavaScript)
 * Self-contained IIFE for direct GitHub Pages hosting and local file:// usage.
 * Handles Dark/Light theme switching (Dark primary), experience filtering,
 * case-study & resume modals, active nav highlighting, clipboard copy, and inquiry drafting.
 */
(function () {
  'use strict';

  var THEME_STORAGE_KEY = 'spt-portfolio-theme';
  var TARGET_EMAIL = 'tiwarisatyaprakash026@gmail.com';

  var MOON_SVG =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
  var SUN_SVG =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>';

  var ROLE_CASES = {
    agrawal: {
      meta: 'Current · Agrawal Industries, Indore · Commercial Strategy',
      title: 'Sales and Marketing Manager',
      overview:
        'Serving as the commercial bridge between plant manufacturing output and market demand at Agrawal Industries in Indore. Focused on building repeatable sales pipelines, strengthening distributor loyalty, and managing strategic B2B client accounts.',
      contributions: [
        'Spearheaded targeted marketing initiatives and managed a portfolio of key client accounts, expanding active sales pipelines.',
        'Orchestrated end-to-end client communication and business coordination as the primary liaison between manufacturing teams and external buyers.',
        'Designed retention-focused commercial strategies that reinforced distributor partnerships and repeat order velocity.',
      ],
      domain: 'Industrial Manufacturing & B2B Sales',
      competencies: 'Sales Strategy, Client Relations, Distributor Management, Market Research',
    },
    birla: {
      meta: 'Major Internship · Birla Cement Group · Industrial Exposure',
      title: 'Industrial Process Intern',
      overview:
        'Immersive engineering exposure within a high-capacity cement manufacturing plant, studying thermal kiln dynamics, raw meal blending consistency, and industrial safety governance under continuous production schedules.',
      contributions: [
        'Acquired practical mastery of cement manufacturing workflows, focusing closely on rotary kiln operations and raw material blending ratios.',
        'Implemented and monitored industrial safety protocols on the plant floor, reinforcing the essential balance between production speed and worker safety.',
      ],
      domain: 'Heavy Process & Cement Manufacturing',
      competencies: 'Kiln Operations, Raw Material Blending, Plant Operations, Industrial Safety',
    },
    'water-plant': {
      meta: 'Minor Internship · Water Treatment Plant, Shahdol · Technical Foundation',
      title: 'Process Operations Trainee',
      overview:
        'Foundational chemical engineering plant training centered on municipal and industrial-scale water purification, filtration system upkeep, and reliable daily utility operations.',
      contributions: [
        'Gained hands-on operational experience across multi-stage filtration techniques and preventive maintenance of large-scale water treatment systems.',
        'Built practical discipline in monitoring equipment reliability, flow continuity, and routine technical troubleshooting.',
      ],
      domain: 'Water Purification & Utility Engineering',
      competencies: 'Filtration Technology, Operational Maintenance, Plant Operations, Critical Thinking',
    },
  };

  function getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function applyTheme(theme) {
    var normalized = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', normalized);

    try {
      localStorage.setItem(THEME_STORAGE_KEY, normalized);
    } catch (e) {
      // Ignore storage quota or sandbox restrictions
    }

    var choiceButtons = document.querySelectorAll('[data-theme-choice]');
    choiceButtons.forEach(function (btn) {
      var isSelected = btn.getAttribute('data-theme-choice') === normalized;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-pressed', String(isSelected));
    });

    var footerToggle = document.getElementById('footer-theme-toggle');
    if (footerToggle) {
      footerToggle.textContent =
        normalized === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    }

    var floatingIcon = document.getElementById('floating-theme-icon');
    var floatingLabel = document.getElementById('floating-theme-label');
    if (floatingIcon && floatingLabel) {
      floatingIcon.innerHTML = normalized === 'dark' ? SUN_SVG : MOON_SVG;
      floatingLabel.textContent = normalized === 'dark' ? 'Light Mode' : 'Dark Mode';
    }
  }

  function initThemeControls() {
    applyTheme(getCurrentTheme());

    document.querySelectorAll('[data-theme-choice]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var choice = btn.getAttribute('data-theme-choice');
        if (choice) {
          applyTheme(choice);
        }
      });
    });

    var toggleHandler = function () {
      applyTheme(getCurrentTheme() === 'dark' ? 'light' : 'dark');
    };

    var footerToggle = document.getElementById('footer-theme-toggle');
    if (footerToggle) {
      footerToggle.addEventListener('click', toggleHandler);
    }

    var floatingBtn = document.getElementById('floating-theme-btn');
    if (floatingBtn) {
      floatingBtn.addEventListener('click', toggleHandler);

      var updateFloatingVisibility = function () {
        floatingBtn.hidden = window.scrollY < 360;
      };
      window.addEventListener('scroll', updateFloatingVisibility, { passive: true });
      updateFloatingVisibility();
    }

    // Keyboard shortcut: press "T" outside form fields to switch Light/Dark mode
    document.addEventListener('keydown', function (event) {
      var target = event.target;
      var isTyping =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (
        !isTyping &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        event.key.toLowerCase() === 't'
      ) {
        toggleHandler();
      }
    });
  }

  function initMobileMenu() {
    var toggleBtn = document.getElementById('mobile-menu-toggle');
    var drawer = document.getElementById('mobile-nav-drawer');
    if (!toggleBtn || !drawer) return;

    var setOpen = function (isOpen) {
      drawer.hidden = !isOpen;
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    };

    toggleBtn.addEventListener('click', function () {
      setOpen(drawer.hidden);
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });
  }

  function initExperienceFilter() {
    var filterButtons = document.querySelectorAll('[data-exp-filter]');
    var rows = document.querySelectorAll('.experience-row');
    if (!filterButtons.length || !rows.length) return;

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var selected = btn.getAttribute('data-exp-filter') || 'all';

        filterButtons.forEach(function (item) {
          var active = item === btn;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-selected', String(active));
        });

        rows.forEach(function (row) {
          var category = row.getAttribute('data-category');
          var visible = selected === 'all' || category === selected;
          row.hidden = !visible;
        });
      });
    });
  }

  function initModals() {
    var resumeModal = document.getElementById('resume-modal');
    var roleModal = document.getElementById('role-modal');
    var roleMeta = document.getElementById('role-modal-meta');
    var roleTitle = document.getElementById('role-modal-title');
    var roleBody = document.getElementById('role-modal-body');

    var lastFocused = null;

    var openModal = function (modalEl) {
      if (!modalEl) return;
      lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      modalEl.hidden = false;
      document.body.style.overflow = 'hidden';
      var closeBtn = modalEl.querySelector('[data-close-modal]');
      if (closeBtn instanceof HTMLElement) {
        closeBtn.focus();
      }
    };

    var closeAllModals = function () {
      [resumeModal, roleModal].forEach(function (modalEl) {
        if (modalEl) modalEl.hidden = true;
      });
      document.body.style.overflow = '';
      if (lastFocused) {
        lastFocused.focus();
        lastFocused = null;
      }
    };

    document.querySelectorAll('[data-open-resume]').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        openModal(resumeModal);
      });
    });

    document.querySelectorAll('[data-open-role]').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var roleKey = trigger.getAttribute('data-open-role');
        var data = roleKey ? ROLE_CASES[roleKey] : null;
        if (!data || !roleMeta || !roleTitle || !roleBody) return;

        roleMeta.textContent = data.meta;
        roleTitle.textContent = data.title;
        roleBody.innerHTML = '';

        var overviewHeading = document.createElement('p');
        overviewHeading.className = 'modal-section-label';
        overviewHeading.textContent = 'Role Context';

        var overviewText = document.createElement('p');
        overviewText.className = 'modal-prose';
        overviewText.textContent = data.overview;

        var listHeading = document.createElement('p');
        listHeading.className = 'modal-section-label';
        listHeading.textContent = 'Key Outcomes & Responsibilities';

        var listEl = document.createElement('ul');
        listEl.className = 'modal-bullet-list';
        data.contributions.forEach(function (point) {
          var li = document.createElement('li');
          li.textContent = point;
          listEl.appendChild(li);
        });

        var keyGrid = document.createElement('div');
        keyGrid.className = 'modal-key-grid';

        var domainWrap = document.createElement('div');
        domainWrap.className = 'modal-key-item';
        var domainLabel = document.createElement('span');
        domainLabel.textContent = 'Sector Focus';
        var domainValue = document.createElement('strong');
        domainValue.textContent = data.domain;
        domainWrap.append(domainLabel, domainValue);

        var compWrap = document.createElement('div');
        compWrap.className = 'modal-key-item';
        var compLabel = document.createElement('span');
        compLabel.textContent = 'Applied Competencies';
        var compValue = document.createElement('strong');
        compValue.textContent = data.competencies;
        compWrap.append(compLabel, compValue);

        keyGrid.append(domainWrap, compWrap);
        roleBody.append(overviewHeading, overviewText, listHeading, listEl, keyGrid);

        openModal(roleModal);
      });
    });

    document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
      btn.addEventListener('click', closeAllModals);
    });

    [resumeModal, roleModal].forEach(function (modalEl) {
      if (!modalEl) return;
      modalEl.addEventListener('click', function (event) {
        if (event.target === modalEl) {
          closeAllModals();
        }
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeAllModals();
      }
    });
  }

  function copyTextToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () {
        return true;
      });
    }
    return new Promise(function (resolve) {
      var helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(helper);
      resolve(ok);
    });
  }

  function initCopyButtons() {
    document.querySelectorAll('[data-copy-text]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var value = btn.getAttribute('data-copy-text');
        if (!value) return;

        var original = btn.textContent || 'Copy';
        copyTextToClipboard(value)
          .then(function () {
            btn.textContent = 'Copied';
            btn.classList.add('is-copied');
          })
          .catch(function () {
            btn.textContent = 'Failed';
          });

        window.setTimeout(function () {
          btn.textContent = original;
          btn.classList.remove('is-copied');
        }, 1800);
      });
    });
  }

  function initContactForm() {
    var form = document.getElementById('contact-form');
    var feedback = document.getElementById('form-feedback');
    var copyInquiryBtn = document.getElementById('copy-inquiry-btn');
    if (!(form instanceof HTMLFormElement) || !feedback) return;

    var getFormPayload = function () {
      var data = new FormData(form);
      return {
        name: String(data.get('name') || '').trim(),
        email: String(data.get('email') || '').trim(),
        topic: String(data.get('topic') || 'Portfolio Inquiry').trim(),
        message: String(data.get('message') || '').trim(),
      };
    };

    var showFeedback = function (text, isSuccess) {
      feedback.textContent = text;
      feedback.classList.toggle('is-success', isSuccess);
      feedback.hidden = false;
    };

    var validatePayload = function (payload) {
      if (!payload.name) {
        showFeedback('Please enter your name before continuing.', false);
        return false;
      }
      if (!payload.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
        showFeedback('Please enter a valid email address.', false);
        return false;
      }
      if (payload.message.length < 10) {
        showFeedback('Please write a short message (at least 10 characters).', false);
        return false;
      }
      return true;
    };

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var payload = getFormPayload();
      if (!validatePayload(payload)) return;

      var subject = '[Portfolio Inquiry] ' + payload.topic + ' — ' + payload.name;
      var body =
        'Hello Satya,\n\n' +
        payload.message +
        '\n\nBest regards,\n' +
        payload.name +
        '\n' +
        payload.email;
      var mailtoUrl =
        'mailto:' +
        TARGET_EMAIL +
        '?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(body);

      showFeedback(
        'Email draft prepared for ' +
          TARGET_EMAIL +
          '. If your mail client did not open automatically, use "Copy Message Text" or email Satya directly.',
        true
      );
      window.location.href = mailtoUrl;
    });

    if (copyInquiryBtn) {
      copyInquiryBtn.addEventListener('click', function () {
        var payload = getFormPayload();
        if (!validatePayload(payload)) return;

        var formatted =
          'To: ' +
          TARGET_EMAIL +
          '\nSubject: ' +
          payload.topic +
          ' — ' +
          payload.name +
          '\n\nHello Satya,\n\n' +
          payload.message +
          '\n\nBest regards,\n' +
          payload.name +
          ' (' +
          payload.email +
          ')';

        copyTextToClipboard(formatted)
          .then(function () {
            showFeedback('Formatted inquiry copied to your clipboard.', true);
          })
          .catch(function () {
            showFeedback(
              'Unable to access clipboard automatically. Please copy the email address on the left.',
              false
            );
          });
      });
    }
  }

  function initScrollSpy() {
    var navLinks = document.querySelectorAll('[data-nav-link]');
    var sections = Array.prototype.slice
      .call(navLinks)
      .map(function (link) {
        var id = link.getAttribute('data-nav-link');
        return id ? document.getElementById(id) : null;
      })
      .filter(function (el) {
        return el !== null;
      });

    if (!sections.length || !('IntersectionObserver' in window)) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var activeId = entry.target.id;
          navLinks.forEach(function (link) {
            link.classList.toggle('is-current', link.getAttribute('data-nav-link') === activeId);
          });
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  function initPortraitFallback() {
    var frame = document.getElementById('portrait-frame');
    var img = document.getElementById('hero-portrait-img');
    if (!frame || !(img instanceof HTMLImageElement)) return;

    var markBroken = function () {
      frame.classList.add('is-broken');
    };
    img.addEventListener('error', markBroken);
    if (img.complete && img.naturalWidth === 0) {
      markBroken();
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initThemeControls();
    initMobileMenu();
    initExperienceFilter();
    initModals();
    initCopyButtons();
    initContactForm();
    initScrollSpy();
    initPortraitFallback();
  });
})();
