'use strict';

const elementToggleFunc = function (elem) { elem.classList.toggle("active"); };


// sidebar (mobile)
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

sidebarBtn.addEventListener("click", function () {
  elementToggleFunc(sidebar);
  this.querySelector("span").textContent =
    sidebar.classList.contains("active") ? "Ocultar contatos" : "Mostrar contatos";
});


// modal dos projetos em andamento
const projectCards = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalRole = document.querySelector("[data-modal-role]");
const modalText = document.querySelector("[data-modal-text]");

const toggleModal = function () {
  modalContainer.classList.toggle("active");
  overlay.classList.toggle("active");
};

projectCards.forEach(function (card) {
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");

  const open = function () {
    modalImg.innerHTML = card.querySelector("[data-testimonials-avatar]").innerHTML;
    modalTitle.textContent = card.querySelector("[data-testimonials-title]").textContent;
    modalRole.textContent = card.querySelector("[data-testimonials-role]").textContent;
    modalText.innerHTML = card.querySelector("[data-testimonials-text]").innerHTML;
    toggleModal();
    modalCloseBtn.focus();
  };

  card.addEventListener("click", function (e) {
    if (e.target.closest("a")) return; // links dentro do card abrem normalmente
    open();
  });
  card.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
  });
});

modalCloseBtn.addEventListener("click", toggleModal);
overlay.addEventListener("click", toggleModal);
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && modalContainer.classList.contains("active")) toggleModal();
});


// filtro do portfólio
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-select-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (category) {
  filterItems.forEach(function (item) {
    const categories = item.dataset.category.split(" ");
    item.classList.toggle("active", category === "todos" || categories.includes(category));
  });
};

select.addEventListener("click", function () { elementToggleFunc(this); });

selectItems.forEach(function (item) {
  item.addEventListener("click", function () {
    selectValue.textContent = this.textContent;
    elementToggleFunc(select);
    filterFunc(this.dataset.selectItem);
  });
});

let lastClickedBtn = filterBtn[0];

filterBtn.forEach(function (btn) {
  btn.addEventListener("click", function () {
    selectValue.textContent = this.textContent;
    filterFunc(this.dataset.filterBtn);
    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;
  });
});


// formulário de contato (abre o cliente de e-mail)
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

formInputs.forEach(function (input) {
  input.addEventListener("input", function () {
    formBtn.toggleAttribute("disabled", !form.checkValidity());
  });
});

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent("Contato pelo portfólio - " + data.get("fullname"));
  const body = encodeURIComponent(data.get("message") + "\n\n" + data.get("fullname") + " <" + data.get("email") + ">");
  window.location.href = "mailto:haimoncuglercontato@gmail.com?subject=" + subject + "&body=" + body;
});


// navegação entre páginas
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

navigationLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    const target = this.dataset.navLink;
    pages.forEach(function (page) { page.classList.toggle("active", page.dataset.page === target); });
    navigationLinks.forEach(function (l) { l.classList.toggle("active", l === link); });
    window.scrollTo(0, 0);
  });
});
