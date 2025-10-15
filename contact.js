const translations = {
  fr: {
    navHome: "Accueil",
    navProblems: "Problèmes",
    navSolutions: "Solutions",
    navContact: "Contact",
    title: "Contactez-nous 📩",
    subtitle: "Nous serions ravis d’avoir de vos nouvelles !",
    name: "Nom complet",
    email: "Votre email",
    subject: "Sujet",
    message: "Écrivez votre message...",
    send: "Envoyer",
    footer: "© 2025 Wageni Guide. Tous droits réservés."
  },
  en: {
    navHome: "Home",
    navProblems: "Problems",
    navSolutions: "Solutions",
    navContact: "Contact",
    title: "Contact Us 📩",
    subtitle: "We’d love to hear from you!",
    name: "Full name",
    email: "Your email",
    subject: "Subject",
    message: "Write your message...",
    send: "Send",
    footer: "© 2025 Wageni Guide. All rights reserved."
  },
  sw: {
    navHome: "Nyumbani",
    navProblems: "Matatizo",
    navSolutions: "Suluhisho",
    navContact: "Wasiliana",
    title: "Wasiliana Nasi 📩",
    subtitle: "Tunafurahia kusikia kutoka kwako!",
    name: "Jina kamili",
    email: "Barua pepe yako",
    subject: "Mada",
    message: "Andika ujumbe wako...",
    send: "Tuma",
    footer: "© 2025 Wageni Guide. Haki zote zimehifadhiwa."
  }
};

function setLanguage(lang) {
  const t = translations[lang];
  document.getElementById("nav-home").textContent = t.navHome;
  document.getElementById("nav-problems").textContent = t.navProblems;
  document.getElementById("nav-solutions").textContent = t.navSolutions;
  document.getElementById("nav-contact").textContent = t.navContact;
  document.getElementById("title").textContent = t.title;
  document.getElementById("subtitle").textContent = t.subtitle;
  document.getElementById("name").placeholder = t.name;
  document.getElementById("email").placeholder = t.email;
  document.getElementById("subject").placeholder = t.subject;
  document.getElementById("message").placeholder = t.message;
  document.getElementById("send-btn").textContent = t.send;
  document.getElementById("footer").textContent = t.footer;
}

// === boutons de langue ===
document.getElementById("btn-fr").onclick = () => setLanguage("fr");
document.getElementById("btn-en").onclick = () => setLanguage("en");
document.getElementById("btn-sw").onclick = () => setLanguage("sw");

// === formulaire ===
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  alert("✅ Merci pour votre message ! Nous vous répondrons bientôt.");
  this.reset();
});