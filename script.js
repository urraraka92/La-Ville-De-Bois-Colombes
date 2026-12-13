
// MENU POUR TELEPHONE

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.textContent = isOpen ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// FERMER LE MENU APRES UN CLIC

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// RECHERCHE SUR LA PAGE

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const searchMessage = document.getElementById("searchMessage");

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const query = searchInput.value.trim().toLowerCase();

  if (!query) {
    searchMessage.textContent = "Veuillez saisir un mot à rechercher.";
    return;
  }

  const sections = [
    ...document.querySelectorAll("main section")
  ];

  const matchingSection = sections.find(section =>
    section.innerText.toLowerCase().includes(query)
  );

  if (matchingSection) {
    matchingSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    searchMessage.textContent = "Une rubrique correspondante a été trouvée.";
  } else {
    searchMessage.textContent =
      "Aucun résultat sur cette page. Consultez le site officiel de la ville.";

  }
});

// BOUTON RETOUR EN HAUT

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
