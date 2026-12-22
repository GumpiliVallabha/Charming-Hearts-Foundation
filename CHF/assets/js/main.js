/* =========================================================
   Charming Hearts Foundation · CESI
   Interactions: navigation, reveals, forms, lightbox
   ========================================================= */
(function () {
  "use strict";

  var root = document.documentElement;
  var body = document.body;

  /* ---------- Header on scroll ---------- */
  var header = document.querySelector(".site-header");
  var toTop = document.querySelector(".to-top");

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 12);
    if (toTop) toTop.classList.toggle("is-visible", y > 700);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  var lastFocus = null;

  function setMenu(open) {
    if (!toggle || !mobileNav) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileNav.setAttribute("data-open", open ? "true" : "false");
    mobileNav.setAttribute("aria-hidden", open ? "false" : "true");
    body.classList.toggle("no-scroll", open);
    if (open) {
      lastFocus = document.activeElement;
      var firstLink = mobileNav.querySelector("a");
      if (firstLink) {
        window.setTimeout(function () {
          firstLink.focus();
        }, 180);
      }
    } else if (lastFocus) {
      lastFocus.focus();
      lastFocus = null;
    }
  }

  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 940 && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
      }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var autoReveal = document.querySelectorAll(
    ".section-head, .belief-copy, .entities-grid, .pillar-grid, .approach-grid, " +
    ".give-preview, .programme-grid, .mv-grid, .values-grid, .structure, .role-grid, " +
    ".course-grid, .steps, .internship-media, .internship-copy, .register-layout > *, " +
    ".ways-grid, .donate-panel, .support-layout > *, .contact-layout > *, .faq-list, .gallery-grid, .cta-band"
  );
  autoReveal.forEach(function (el) {
    if (!el.hasAttribute("data-reveal")) el.setAttribute("data-reveal", "");
  });

  var revealItems = document.querySelectorAll("[data-reveal]");

  if ("IntersectionObserver" in window && revealItems.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealItems.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealItems.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---------- Forms ---------- */
  var isPreview =
    window.location.protocol === "file:" ||
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1";

  function showFormError(form, message) {
    var error = form.querySelector(".form-error");
    if (!error) return;
    if (message) error.textContent = message;
    error.classList.add("is-visible");
  }

  function clearFormError(form) {
    var error = form.querySelector(".form-error");
    if (error) error.classList.remove("is-visible");
  }

  document.querySelectorAll("form[data-form]").forEach(function (form) {
    var success = document.querySelector(
      '[data-form-success="' + form.getAttribute("name") + '"]'
    );
    var successName = success ? success.querySelector("[data-success-name]") : null;
    var successNote = success ? success.querySelector("[data-success-note]") : null;
    var submit = form.querySelector('[type="submit"]');

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearFormError(form);

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var data = new FormData(form);
      var firstName = String(data.get("name") || "").trim().split(" ")[0];
      var originalLabel = submit ? submit.innerHTML : "";

      if (submit) {
        submit.disabled = true;
        submit.innerHTML = "Sending…";
      }

      function complete(hadPreview) {
        if (success) {
          if (successName) successName.textContent = firstName ? ", " + firstName : "";
          if (successNote) {
            successNote.textContent = hadPreview
              ? "Preview mode: your details were not sent because this page is running locally. Once the website is published, this form will deliver directly to the CHF team."
              : "Your message is on its way. A member of our team will respond within two working days.";
          }
          form.hidden = true;
          success.hidden = false;
          success.setAttribute("tabindex", "-1");
          success.focus({ preventScroll: true });
          success.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        if (submit) {
          submit.disabled = false;
          submit.innerHTML = originalLabel;
        }
      }

      if (isPreview) {
        window.setTimeout(function () {
          complete(true);
        }, 450);
        return;
      }

      var payload = new URLSearchParams(data).toString();

      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: payload
      })
        .then(function (res) {
          if (!res.ok) throw new Error("Form submission failed");
          complete(false);
        })
        .catch(function () {
          showFormError(
            form,
            "We could not send your message just now. Please try again in a moment, or contact us through the programme enquiry page."
          );
          if (submit) {
            submit.disabled = false;
            submit.innerHTML = originalLabel;
          }
        });
    });

    document.querySelectorAll('[data-reset-form="' + form.getAttribute("name") + '"]').forEach(function (btn) {
      btn.addEventListener("click", function () {
        form.hidden = false;
        form.reset();
        if (success) success.hidden = true;
        var firstField = form.querySelector("input, select, textarea");
        if (firstField) firstField.focus();
      });
    });
  });

  /* ---------- Course pre-selection ---------- */
  var params = new URLSearchParams(window.location.search);
  var course = params.get("course");
  var courseSelect = document.getElementById("course-interest");
  if (course && courseSelect) {
    var option = courseSelect.querySelector('option[value="' + course.replace(/[^a-z-]/g, "") + '"]');
    if (option) {
      courseSelect.value = option.value;
      courseSelect.dispatchEvent(new Event("change"));
    }
  }

  /* ---------- Enquiry topic pre-selection ---------- */
  var topic = params.get("topic");
  var topicSelect = document.getElementById("enquiry-topic");
  if (topic && topicSelect) {
    var matchedTopic = Array.prototype.find.call(topicSelect.options, function (opt) {
      return opt.value === topic;
    });
    if (matchedTopic) topicSelect.value = topic;
  }

  /* ---------- Gallery lightbox ---------- */
  var galleryItems = Array.prototype.slice.call(
    document.querySelectorAll("[data-lightbox]")
  );
  var lightbox = document.getElementById("lightbox");

  if (lightbox && galleryItems.length) {
    var lbImage = lightbox.querySelector("[data-lightbox-image]");
    var lbCaption = lightbox.querySelector("[data-lightbox-caption]");
    var lbClose = lightbox.querySelector(".lightbox-close");
    var lbPrev = lightbox.querySelector(".lightbox-prev");
    var lbNext = lightbox.querySelector(".lightbox-next");
    var current = 0;
    var opener = null;

    function renderLightbox(index) {
      current = (index + galleryItems.length) % galleryItems.length;
      var item = galleryItems[current];
      var img = item.querySelector("img");
      var full = item.getAttribute("data-full") || (img ? img.src : "");
      var caption = item.getAttribute("data-caption") || (img ? img.alt : "");
      if (lbImage) {
        lbImage.src = full;
        lbImage.alt = caption;
      }
      if (lbCaption) lbCaption.textContent = caption;
    }

    function openLightbox(index, trigger) {
      opener = trigger || null;
      renderLightbox(index);
      lightbox.setAttribute("data-open", "true");
      lightbox.setAttribute("aria-hidden", "false");
      body.classList.add("no-scroll");
      if (lbClose) lbClose.focus({ preventScroll: true });
    }

    function closeLightbox() {
      lightbox.setAttribute("data-open", "false");
      lightbox.setAttribute("aria-hidden", "true");
      body.classList.remove("no-scroll");
      if (opener) opener.focus({ preventScroll: true });
    }

    galleryItems.forEach(function (item, index) {
      item.addEventListener("click", function () {
        openLightbox(index, item);
      });
      item.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(index, item);
        }
      });
    });

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) {
      lbPrev.addEventListener("click", function () {
        renderLightbox(current - 1);
      });
    }
    if (lbNext) {
      lbNext.addEventListener("click", function () {
        renderLightbox(current + 1);
      });
    }

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function (e) {
      if (lightbox.getAttribute("data-open") !== "true") return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") renderLightbox(current - 1);
      if (e.key === "ArrowRight") renderLightbox(current + 1);
      if (e.key === "Tab") {
        var focusables = [lbClose, lbPrev, lbNext].filter(Boolean);
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ---------- Dialogs (privacy + donate) ---------- */
  function wireDialog(id, openSelector) {
    var dialog = document.getElementById(id);
    if (!dialog || typeof dialog.showModal !== "function") return;
    function openDialog() {
      dialog.showModal();
      dialog.scrollTop = 0;
      var inner = dialog.querySelector('.donate-dialog-inner, .dialog-inner');
      if (inner) inner.scrollTop = 0;
      // ensure content starts at top (reset any remembered scroll position)
      requestAnimationFrame(function () { dialog.scrollTop = 0; });
    }
    document.querySelectorAll(openSelector).forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        openDialog();
      });
    });
    dialog.querySelectorAll("[data-close-dialog]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        dialog.close();
      });
    });
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) dialog.close();
    });
  }
  wireDialog("privacy-dialog", "[data-open-privacy]");
  wireDialog("donate-dialog", "[data-open-donate]");

  /* ---------- Form topic shortcuts ---------- */
  document.querySelectorAll("[data-topic]").forEach(function (link) {
    link.addEventListener("click", function () {
      var topic = link.getAttribute("data-topic");
      var select = document.getElementById("enquiry-topic");
      if (select) {
        var match = Array.prototype.find.call(select.options, function (opt) {
          return opt.value === topic;
        });
        if (match) select.value = topic;
      }
    });
  });

  /* ---------- Current year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
