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
      "hero.eyebrow": "حضانة — ثانوية",
      "hero.title": "مستقبل ابنك يبدأ من هنا",
      "hero.subtitle": "تعليم ثنائي اللغة في بيئة آمنة ومحبة، يجمع بين القيم الأصيلة والتطور المستمر.",
      "hero.cta": "سجلي اهتمامك الآن",
      "facts.founded.value": "2016",
      "facts.founded.label": "تأسست عام",
      "facts.stages.value": "حضانة – ثانوية",
      "facts.stages.label": "المراحل الدراسية",
      "facts.location.value": "الشيخ زايد، 6 أكتوبر",
      "facts.location.label": "الموقع",
      "about.title": "من نحن",
      "about.body": "تمنح مدرسة جلوريز للغات أبناءكم المعرفة والمهارات والفهم الذي يمكّنهم من أن يكونوا أعضاء ناجحين ومتكاملين في عالم متنوع الثقافات ودائم التغيّر. يقوم على تنفيذ برامجنا فريق من المعلمين المؤهلين المتميزين في مجالاتهم.",
      "programs.title": "المراحل الدراسية",
      "programs.kg.title": "الحضانة",
      "programs.kg.ages": "من 4 إلى 5 سنوات",
      "programs.kg.body": "بيئة دافئة وآمنة تنمّي حواس الطفل ومهاراته اللغوية والاجتماعية من خلال اللعب الموجّه.",
      "programs.primary.title": "المرحلة الابتدائية",
      "programs.primary.ages": "من 6 إلى 11 سنة",
      "programs.primary.body": "أساس أكاديمي قوي في اللغتين العربية والإنجليزية، مع أنشطة تفاعلية تبني الثقة بالنفس.",
      "programs.prep.title": "المرحلة الإعدادية",
      "programs.prep.ages": "من 12 إلى 14 سنة",
      "programs.prep.body": "تعميق المهارات الأكاديمية واللغوية، وتشجيع الاستقلالية والتفكير النقدي.",
      "programs.secondary.title": "المرحلة الثانوية",
      "programs.secondary.ages": "من 15 إلى 17 سنة",
      "programs.secondary.body": "إعداد الطلاب للجامعة والحياة العملية بثقة ومهارات لغوية وقيادية متقدمة.",
      "whyUs.title": "لماذا تختارين مدرسة جلوريز؟",
      "whyUs.teachers.title": "معلمون مؤهلون",
      "whyUs.teachers.body": "فريق تدريس متميز ومدرّب باستمرار لضمان أفضل تجربة تعليمية.",
      "whyUs.safety.title": "أمان وفصول صغيرة",
      "whyUs.safety.body": "بيئة آمنة ومراقبة، وفصول صغيرة تتيح اهتمامًا فرديًا بكل طالب.",
      "whyUs.bilingual.title": "منهج ثنائي اللغة",
      "whyUs.bilingual.body": "تعليم يجمع بين إتقان اللغة العربية وثراء اللغة الإنجليزية يوميًا.",
      "whyUs.activities.title": "أنشطة إثرائية",
      "whyUs.activities.body": "فعاليات ويوم اللغة الإنجليزية وأنشطة تفاعلية تبني الثقة والمهارات.",
      "whyUs.communication.title": "تواصل مستمر مع الأهل",
      "whyUs.communication.body": "تحديثات دورية عن تقدّم ابنك أكاديميًا وسلوكيًا.",
      "gallery.title": "معرض الصور",
      "gallery.note": "صور توضيحية مؤقتة — سيتم استبدالها بصور حقيقية من المدرسة.",
      "testimonials.title": "آراء أولياء الأمور",
      "testimonials.note": "آراء توضيحية مؤقتة.",
      "testimonials.q1.body": "\"ابني أصبح أكثر ثقة بنفسه ومستواه في اللغة الإنجليزية تحسّن بشكل ملحوظ خلال عام واحد فقط.\"",
      "testimonials.q1.author": "— والدة طالب في المرحلة الابتدائية",
      "testimonials.q2.body": "\"فريق المدرسة متعاون جدًا ويتواصل معنا بانتظام. أشعر بالاطمئنان التام على ابنتي.\"",
      "testimonials.q2.author": "— والدة طالبة في الحضانة",
      "testimonials.q3.body": "\"بيئة دافئة وآمنة، ومعلمون يهتمون فعلاً بكل طفل على حدة.\"",
      "testimonials.q3.author": "— ولي أمر في المرحلة الإعدادية",
      "register.title": "سجلي اهتمامك",
      "register.subtitle": "أرسلي بياناتك وسنتواصل معك في أقرب وقت.",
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
      "hero.eyebrow": "Kindergarten — Secondary",
      "hero.title": "Your child's future starts here",
      "hero.subtitle": "Bilingual education in a safe, caring environment that blends strong values with continuous growth.",
      "hero.cta": "Register Your Interest",
      "facts.founded.value": "2016",
      "facts.founded.label": "Founded",
      "facts.stages.value": "KG – Secondary",
      "facts.stages.label": "Stages",
      "facts.location.value": "Sheikh Zayed, 6th October",
      "facts.location.label": "Location",
      "about.title": "About Us",
      "about.body": "Glories Language School provides children with the knowledge, skills and understanding that empower them to be well-rounded, successful members of an ever-changing, culturally diverse world community. Our programs are carried out by a team of professional, qualified teachers who are unique in their fields of expertise.",
      "programs.title": "Programs",
      "programs.kg.title": "Kindergarten",
      "programs.kg.ages": "Ages 4–5",
      "programs.kg.body": "A warm, safe environment that nurtures a child's senses and language and social skills through guided play.",
      "programs.primary.title": "Primary",
      "programs.primary.ages": "Ages 6–11",
      "programs.primary.body": "A strong academic foundation in both Arabic and English, with interactive activities that build confidence.",
      "programs.prep.title": "Preparatory",
      "programs.prep.ages": "Ages 12–14",
      "programs.prep.body": "Deepening academic and language skills while encouraging independence and critical thinking.",
      "programs.secondary.title": "Secondary",
      "programs.secondary.ages": "Ages 15–17",
      "programs.secondary.body": "Preparing students for university and life with confidence, language mastery, and leadership skills.",
      "whyUs.title": "Why Choose Glories?",
      "whyUs.teachers.title": "Qualified Teachers",
      "whyUs.teachers.body": "A distinguished teaching team, continuously trained to ensure the best learning experience.",
      "whyUs.safety.title": "Safety & Small Classes",
      "whyUs.safety.body": "A safe, supervised environment with small class sizes for individual attention to every student.",
      "whyUs.bilingual.title": "Bilingual Curriculum",
      "whyUs.bilingual.body": "Education that blends Arabic mastery with rich, everyday English exposure.",
      "whyUs.activities.title": "Enrichment Activities",
      "whyUs.activities.body": "English Language Day events and interactive activities that build confidence and skills.",
      "whyUs.communication.title": "Ongoing Parent Communication",
      "whyUs.communication.body": "Regular updates on your child's academic and behavioral progress.",
      "gallery.title": "Gallery",
      "gallery.note": "Placeholder images — will be replaced with real school photos.",
      "testimonials.title": "Parent Testimonials",
      "testimonials.note": "Placeholder testimonials.",
      "testimonials.q1.body": "\"My son is so much more confident now, and his English improved noticeably in just one year.\"",
      "testimonials.q1.author": "— Mother of a Primary student",
      "testimonials.q2.body": "\"The school team is so responsive and communicates with us regularly. I feel completely at ease about my daughter.\"",
      "testimonials.q2.author": "— Mother of a Kindergarten student",
      "testimonials.q3.body": "\"A warm, safe environment, and teachers who genuinely care about each child individually.\"",
      "testimonials.q3.author": "— Parent of a Preparatory student",
      "register.title": "Register Your Interest",
      "register.subtitle": "Send us your details and we'll get in touch soon.",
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

  function initScrollReveal() {
    var targets = document.querySelectorAll(".reveal");
    if (targets.length === 0) return;

    if (!("IntersectionObserver" in window)) {
      // No IntersectionObserver support — content is already visible via the
      // CSS default (.reveal only animates entrance, never gates visibility).
      targets.forEach(function (el) {
        el.classList.add("revealed");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLanguage();
    initMobileNav();
    initTestimonialCarousel();
    initRegistrationForm();
    initScrollReveal();
  });
})();
