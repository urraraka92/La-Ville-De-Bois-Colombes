
/* MENU POUR TELEPHONE */

const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");

  menuButton.textContent = isOpen ? "✕" : "☰";

  menuButton.setAttribute(
    "aria-expanded",
    String(isOpen)
  );
});


/* FERMER LE MENU APRES UN CLIC */

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");

    menuButton.textContent = "☰";

    menuButton.setAttribute(
      "aria-expanded",
      "false"
    );
  });
});


/* RECHERCHE DANS LA PAGE */

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const searchMessage = document.getElementById("searchMessage");

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const query = searchInput.value
    .trim()
    .toLocaleLowerCase("fr");

  if (!query) {
    searchMessage.textContent =
      "Saisissez un mot à rechercher.";

    return;
  }

  const sections = [
    ...document.querySelectorAll("main section")
  ];

  const result = sections.find((section) =>
    section.innerText
      .toLocaleLowerCase("fr")
      .includes(query)
  );

  if (result) {
    result.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    searchMessage.textContent =
      "Une rubrique correspondante a été trouvée.";

  } else {
    searchMessage.textContent =
      "Aucun résultat sur cette page. Consultez le site officiel.";
  }
});


/* BOUTON RETOUR EN HAUT */

const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 450) {
    backTop.classList.add("visible");
  } else {
    backTop.classList.remove("visible");
  }
});

backTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
