(function () {
  "use strict";

  var translations = {
    ar: {
      "meta.title": "مدرسة جلوريز للغات",
      "meta.description": "مدرسة جلوريز للغات - الشيخ زايد، السادس من أكتوبر",
      "header.schoolName": "مدرسة جلوريز للغات",
      "nav.about": "من نحن",
      "nav.programs": "المراحل الدراسية",
      "nav.whyUs": "لماذا نحن",
      "nav.gallery": "معرض الصور",
      "nav.testimonials": "آراء أولياء الأمور",
      "nav.register": "سجل اهتمامك",
      "nav.contact": "تواصل معنا",
      "hero.eyebrow": "حضانة — ثانوية · الشيخ زايد",
      "hero.title": "من أول حرف، إلى أول قصة",
      "hero.subtitle": "قبل أن تصبح كلمة، كانت خطًا مترددًا يتبع نقاطًا. في جلوريز، نرافق كل طفل في هذه الرحلة بالعربية والإنجليزية معًا، خطوة بخطوة، حتى يكتب قصته الخاصة.",
      "hero.cta": "سجلي اهتمامك الآن",
      "facts.founded.value": "2016",
      "facts.founded.label": "تأسست عام",
      "facts.stages.value": "حضانة – ثانوية",
      "facts.stages.label": "المراحل الدراسية",
      "facts.location.value": "الشيخ زايد، 6 أكتوبر",
      "facts.location.label": "الموقع",
      "about.title": "مدرسة تُقرأ في اتجاهين",
      "about.body": "في جلوريز، كل يوم دراسي يُكتب بلغتين: العربية بحروفها المتصلة، والإنجليزية بحروفها المنفصلة. لسنا مدرسة تُدرّس لغة إنجليزية إضافية، بل مدرسة تعيش يومها بلغتين منذ الحضانة وحتى الثانوية، بإشراف معلمين متخصصين في كل مرحلة عمرية.",
      "programs.title": "رحلة أربع مراحل",
      "programs.kg.title": "الحضانة",
      "programs.kg.ages": "01 · من 4 إلى 5 سنوات",
      "programs.kg.body": "يوم مليء باللعب الموجّه، حيث تصبح الكلمة الأولى بالعربية والإنجليزية أغنية قبل أن تصبح حرفًا.",
      "programs.primary.title": "المرحلة الابتدائية",
      "programs.primary.ages": "02 · من 6 إلى 11 سنة",
      "programs.primary.body": "من تتبّع النقاط إلى كتابة الجملة الأولى بثقة، في الصفين معًا: العربي والإنجليزي.",
      "programs.prep.title": "المرحلة الإعدادية",
      "programs.prep.ages": "03 · من 12 إلى 14 سنة",
      "programs.prep.body": "الطالب يبدأ يكتب رأيه لا فقط إجابته، بمشروعات ونقاشات تُدار باللغتين.",
      "programs.secondary.title": "المرحلة الثانوية",
      "programs.secondary.ages": "04 · من 15 إلى 17 سنة",
      "programs.secondary.body": "إعداد فعلي لمقابلات الجامعة وامتحاناتها الدولية، لا حفظ نظري للقواعد.",
      "whyUs.title": "ما الذي يجعلنا مختلفين فعلاً",
      "whyUs.teachers.title": "مدرسة واحدة، من الحضانة للثانوية",
      "whyUs.teachers.body": "معلمو المراحل المختلفة يجتمعون كل فصل دراسي لتوحيد الأسلوب، فلا يشعر الطالب بأنه انتقل إلى مدرسة أخرى كل عام.",
      "whyUs.safety.title": "فصول لا تتجاوز عدد أصابع اليدين مضاعفًا",
      "whyUs.safety.body": "حجم الفصل مصمم عمدًا ليسمح للمعلم بمتابعة كل طالب بالاسم، لا برقم في كشف الحضور.",
      "whyUs.bilingual.title": "لغتان في نفس الحصة، لا حصتان منفصلتان",
      "whyUs.bilingual.body": "الرياضيات والعلوم تُدرّس أحيانًا بالإنجليزية وأحيانًا بالعربية، فيتعلم الطالب أن يفكر باللغتين لا أن يترجم بينهما.",
      "whyUs.activities.title": "يوم اللغة الإنجليزية كل فصل دراسي",
      "whyUs.activities.body": "مسرحيات وعروض ومسابقات يقودها الطلاب أنفسهم بالإنجليزية، لا عرض يشاهده الأهل فقط.",
      "whyUs.communication.title": "تقرير أسبوعي، لا تقرير آخر الفصل فقط",
      "whyUs.communication.body": "تعرفين كيف كان أسبوع ابنك أكاديميًا وسلوكيًا، لا أن تفاجئي بالتقرير النهائي.",
      "gallery.title": "من دفاتر الفصل",
      "gallery.note": "صور توضيحية مؤقتة — سيتم استبدالها بصور حقيقية من المدرسة.",
      "testimonials.title": "هوامش من دفتر أولياء الأمور",
      "testimonials.note": "آراء توضيحية مؤقتة.",
      "testimonials.q1.body": "\"في بداية العام كان يخلط بين الحروف العربية والإنجليزية عند الكتابة. بعد فصل دراسي واحد، صار يميّز بينهما بثقة تامة.\"",
      "testimonials.q1.author": "— والدة طالب في المرحلة الابتدائية",
      "testimonials.q2.body": "\"أول مرة أتلقى فيها ملاحظة أسبوعية حقيقية عن ابنتي، لا رسالة عامة تُرسل لكل الأهل.\"",
      "testimonials.q2.author": "— والدة طالبة في الحضانة",
      "testimonials.q3.body": "\"لاحظت أن ابني بدأ يحكي لي عن حصة العلوم بالإنجليزية دون أن أطلب منه ذلك. هذا وحده أقنعني بصحة القرار.\"",
      "testimonials.q3.author": "— ولي أمر في المرحلة الإعدادية",
      "register.title": "اكتبي أول سطر في ملفه",
      "register.subtitle": "أرسلي بياناتك، وسيتواصل معك فريق القبول خلال يومي عمل.",
      "register.form.parentName": "اسم ولي الأمر",
      "register.form.childName": "اسم الطفل",
      "register.form.childGrade": "عمر / صف الطفل",
      "register.form.phone": "رقم الهاتف",
      "register.form.email": "البريد الإلكتروني (اختياري)",
      "register.form.message": "رسالة (اختياري)",
      "register.form.submit": "إرسال",
      "register.form.required": "هذا الحقل مطلوب",
      "register.form.confirmation": "شكرًا لتسجيلك! تم فتح رسالة بريد إلكتروني مُعبأة ببياناتك — يرجى إرسالها لإتمام التسجيل.",
      "contact.title": "تواصلي معنا",
      "contact.address.label": "العنوان:",
      "contact.address.value": "منطقة 2/1، كمباوند الخمائل، الشيخ زايد، السادس من أكتوبر",
      "contact.phone.label": "الهاتف:",
      "contact.email.label": "البريد الإلكتروني:",
      "footer.schoolName": "مدرسة جلوريز للغات",
      "footer.copy": "© 2026 مدرسة جلوريز للغات. جميع الحقوق محفوظة."
    },
    en: {
      "meta.title": "Glories Language School",
      "meta.description": "Glories Language School - Sheikh Zayed, 6th of October City",
      "header.schoolName": "Glories Language School",
      "nav.about": "About",
      "nav.programs": "Programs",
      "nav.whyUs": "Why Us",
      "nav.gallery": "Gallery",
      "nav.testimonials": "Testimonials",
      "nav.register": "Register Interest",
      "nav.contact": "Contact",
      "hero.eyebrow": "Kindergarten — Secondary · Sheikh Zayed",
      "hero.title": "From the first letter to the first story",
      "hero.subtitle": "Before it's a word, it's a wobbly line tracing a dot. At Glories, we walk that path with every child in Arabic and English together, one line at a time, until they're writing their own story.",
      "hero.cta": "Register Your Interest",
      "facts.founded.value": "2016",
      "facts.founded.label": "Founded",
      "facts.stages.value": "KG – Secondary",
      "facts.stages.label": "Stages",
      "facts.location.value": "Sheikh Zayed, 6th October",
      "facts.location.label": "Location",
      "about.title": "A school that reads in two directions",
      "about.body": "At Glories, every school day is written in two languages: Arabic, right to left, and English, left to right. We're not a school that bolts on an English class — we're a school that lives bilingually from Kindergarten through Secondary, with teachers trained specifically for each age group.",
      "programs.title": "A four-stage journey",
      "programs.kg.title": "Kindergarten",
      "programs.kg.ages": "01 · Ages 4–5",
      "programs.kg.body": "A day built around guided play, where the first word — in Arabic and English — is a song before it's a letter.",
      "programs.primary.title": "Primary",
      "programs.primary.ages": "02 · Ages 6–11",
      "programs.primary.body": "From tracing dots to writing a first confident sentence, in both scripts, Arabic and English, side by side.",
      "programs.prep.title": "Preparatory",
      "programs.prep.ages": "03 · Ages 12–14",
      "programs.prep.body": "Students start writing their opinion, not just the answer — through projects and debates run in both languages.",
      "programs.secondary.title": "Secondary",
      "programs.secondary.ages": "04 · Ages 15–17",
      "programs.secondary.body": "Real preparation for university interviews and international exams, not rote grammar drills.",
      "whyUs.title": "What actually makes us different",
      "whyUs.teachers.title": "One school, Kindergarten through Secondary",
      "whyUs.teachers.body": "Teachers across every stage meet each term to align their approach, so a student never feels like they've switched schools each year.",
      "whyUs.safety.title": "Classes small enough to know every name",
      "whyUs.safety.body": "Class size is kept deliberately small so a teacher tracks each student by name, not a number on an attendance sheet.",
      "whyUs.bilingual.title": "Two languages in one lesson, not two separate lessons",
      "whyUs.bilingual.body": "Math and science are taught in English some days, Arabic on others — students learn to think in both, not translate between them.",
      "whyUs.activities.title": "An English Language Day every term",
      "whyUs.activities.body": "Plays, presentations, and competitions led by the students themselves in English — not a show for parents to watch.",
      "whyUs.communication.title": "A weekly note, not just an end-of-term report",
      "whyUs.communication.body": "You know how your child's week went academically and socially — you're never surprised by the final report.",
      "gallery.title": "From the class notebooks",
      "gallery.note": "Placeholder images — will be replaced with real school photos.",
      "testimonials.title": "Margin notes from parents",
      "testimonials.note": "Placeholder testimonials.",
      "testimonials.q1.body": "\"At the start of the year he mixed up Arabic and English letters when writing. One term later, he tells them apart without hesitation.\"",
      "testimonials.q1.author": "— Mother of a Primary student",
      "testimonials.q2.body": "\"It's the first time I've gotten a real weekly note about my daughter, not a generic message sent to every parent.\"",
      "testimonials.q2.author": "— Mother of a Kindergarten student",
      "testimonials.q3.body": "\"I noticed my son started telling me about his English science class without being asked. That alone convinced me we made the right choice.\"",
      "testimonials.q3.author": "— Parent of a Preparatory student",
      "register.title": "Write the first line of his file",
      "register.subtitle": "Send us your details, and the admissions team will reach out within two working days.",
      "register.form.parentName": "Parent Name",
      "register.form.childName": "Child Name",
      "register.form.childGrade": "Child Age / Grade",
      "register.form.phone": "Phone Number",
      "register.form.email": "Email (optional)",
      "register.form.message": "Message (optional)",
      "register.form.submit": "Submit",
      "register.form.required": "This field is required",
      "register.form.confirmation": "Thank you for registering! A pre-filled email has opened — please send it to complete your registration.",
      "contact.title": "Get in Touch",
      "contact.address.label": "Address:",
      "contact.address.value": "Zone 2/1, Compound Al-Khamayel, Sheikh Zayed, 6th of October City",
      "contact.phone.label": "Phone:",
      "contact.email.label": "Email:",
      "footer.schoolName": "Glories Language School",
      "footer.copy": "© 2026 Glories Language School. All rights reserved."
    }
  };

  var STORAGE_KEY = "gls-lang";

  function applyLanguage(lang) {
    var dict = translations[lang] || translations.ar;
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var value = dict[key];
      if (value === undefined) return;

      if (el.hasAttribute("data-i18n-attr")) {
        el.setAttribute(el.getAttribute("data-i18n-attr"), value);
      } else {
        el.innerHTML = value;
      }
    });

    var toggle = document.getElementById("lang-toggle");
    if (toggle) toggle.textContent = lang === "ar" ? "EN" : "AR";

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* localStorage unavailable (e.g. private mode) — toggle still works for this visit */
    }
  }

  function initLanguage() {
    var saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      /* ignore */
    }
    applyLanguage(saved === "en" ? "en" : "ar");

    var toggle = document.getElementById("lang-toggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        var current = document.documentElement.getAttribute("lang");
        applyLanguage(current === "ar" ? "en" : "ar");
      });
    }
  }

  function initMobileNav() {
    var navToggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("main-nav");
    if (!navToggle || !nav) return;

    navToggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initTestimonialCarousel() {
    var track = document.getElementById("testimonial-track");
    var dotsContainer = document.getElementById("testimonial-dots");
    if (!track || !dotsContainer) return;

    var slides = Array.prototype.slice.call(track.querySelectorAll(".testimonial"));
    if (slides.length === 0) return;

    var current = 0;

    slides.forEach(function (_, index) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", "Testimonial " + (index + 1));
      if (index === 0) dot.classList.add("active");
      dot.addEventListener("click", function () {
        show(index);
      });
      dotsContainer.appendChild(dot);
    });

    var dots = Array.prototype.slice.call(dotsContainer.children);

    function show(index) {
      slides[current].classList.remove("active");
      dots[current].classList.remove("active");
      current = index;
      slides[current].classList.add("active");
      dots[current].classList.add("active");
    }

    setInterval(function () {
      show((current + 1) % slides.length);
    }, 6000);
  }

  function initRegistrationForm() {
    var form = document.getElementById("registration-form");
    var confirmation = document.getElementById("form-confirmation");
    if (!form) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var requiredFields = Array.prototype.slice.call(form.querySelectorAll("[required]"));
      var hasError = false;

      requiredFields.forEach(function (field) {
        var row = field.closest(".form-row");
        if (!field.value.trim()) {
          hasError = true;
          if (row) row.classList.add("has-error");
        } else if (row) {
          row.classList.remove("has-error");
        }
      });

      if (hasError) {
        var firstInvalid = form.querySelector(".has-error input, .has-error textarea");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var data = new FormData(form);
      var subject = encodeURIComponent("GLS Admissions Interest — " + data.get("parentName"));
      var bodyLines = [
        "Parent name: " + data.get("parentName"),
        "Child name: " + data.get("childName"),
        "Child age/grade: " + data.get("childGrade"),
        "Phone: " + data.get("phone"),
        "Email: " + (data.get("email") || "-"),
        "Message: " + (data.get("message") || "-")
      ];
      var body = encodeURIComponent(bodyLines.join("\n"));

      // Swap-in point for a real backend (e.g. Formspree) once available —
      // for now the school has no server, so mailto: is the submission path.
      window.location.href = "mailto:gloriesschool@gmail.com?subject=" + subject + "&body=" + body;

      if (confirmation) {
        confirmation.classList.add("visible");
      }
      form.reset();
    });
  }

  var prefersReducedMotion = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;

  // Card stagger-in: fade+rise as each reveal group enters the
  // viewport, staggered per card. Skipped entirely under
  // prefers-reduced-motion (CSS already renders .reveal at full
  // opacity in that case — see the media query in styles.css).
  function initCardReveal() {
    if (prefersReducedMotion) return;

    var grids = document.querySelectorAll(".reveal-group");
    if (!grids.length) return;

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach(function (el) {
        el.classList.add("revealed");
      });
      return;
    }

    grids.forEach(function (grid) {
      var tiles = Array.prototype.slice.call(grid.querySelectorAll(".reveal"));
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              observer.unobserve(entry.target);
              var index = tiles.indexOf(entry.target);
              var delay = Math.max(index, 0) * 90;
              setTimeout(function () {
                entry.target.classList.add("revealed");
              }, delay);
            }
          });
        },
        { threshold: 0.2 }
      );
      tiles.forEach(function (tile) {
        observer.observe(tile);
      });
    });
  }

  // Stat count-up: numeric Quick Facts values tween from 0 to their
  // real value once the tile enters the viewport.
  function initStatCountUp() {
    var els = document.querySelectorAll(".stat-value[data-value]");
    if (!els.length) return;

    function animateValue(el, target) {
      if (prefersReducedMotion) {
        el.textContent = target;
        return;
      }
      var start = 0;
      var duration = 900;
      var startTime = null;

      function tick(timestamp) {
        if (startTime === null) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(start + (target - start) * eased);
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = target;
        }
      }
      requestAnimationFrame(tick);
    }

    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) {
        el.textContent = el.getAttribute("data-value");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            observer.unobserve(entry.target);
            var target = parseInt(entry.target.getAttribute("data-value"), 10);
            if (!isNaN(target)) animateValue(entry.target, target);
          }
        });
      },
      { threshold: 0.5 }
    );
    els.forEach(function (el) {
      observer.observe(el);
    });
  }

  // Sticky header gains a shadow/border once the page scrolls past
  // the hero, giving the page a sense of depth as you move through it.
  function initHeaderScrollShadow() {
    var header = document.querySelector(".site-header");
    if (!header) return;

    function update() {
      if (window.scrollY > 8) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLanguage();
    initMobileNav();
    initTestimonialCarousel();
    initRegistrationForm();
    initCardReveal();
    initStatCountUp();
    initHeaderScrollShadow();
  });
})();
