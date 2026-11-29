document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // 1. MODO CLARO / OSCURO (Con persistencia)
  // ==========================================
  const themeToggleBtn = document.getElementById("themeToggle");
  const currentTheme = localStorage.getItem("theme") || "light";

  document.documentElement.setAttribute("data-theme", currentTheme);
  updateThemeButton(currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const theme = document.documentElement.getAttribute("data-theme");
      const newTheme = theme === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", newTheme);
      localStorage.setItem("theme", newTheme);
      updateThemeButton(newTheme);
    });
  }

  function updateThemeButton(theme) {
    if (!themeToggleBtn) return;
    themeToggleBtn.innerHTML =
      theme === "dark"
        ? '<i class="bi bi-sun-fill"></i> Modo Claro'
        : '<i class="bi bi-moon-stars-fill"></i> Modo Oscuro';
  }

  // ==========================================
  // 2. FILTRO DE PROPIEDADES (catalogo.html)
  // ==========================================
  const filterButtons = document.querySelectorAll(".filter-btn");
  const propertyItems = document.querySelectorAll(".property-item");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Actualizar estado activo de botones
      filterButtons.forEach((b) => b.classList.remove("active", "btn-gold"));
      btn.classList.add("active", "btn-gold");

      const category = btn.getAttribute("data-filter");

      propertyItems.forEach((item) => {
        if (category === "all" || item.getAttribute("data-category") === category) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
    });
  });

  // ==========================================
  // 3. MODAL DINÁMICO DE PROPIEDAD (catalogo.html)
  // ==========================================
  const detailButtons = document.querySelectorAll(".btn-details");
  const modalTitle = document.getElementById("modalPropertyTitle");
  const modalImg = document.getElementById("modalPropertyImg");
  const modalPrice = document.getElementById("modalPropertyPrice");
  const modalLocation = document.getElementById("modalPropertyLocation");
  const modalDesc = document.getElementById("modalPropertyDesc");
  const modalSpecs = document.getElementById("modalPropertySpecs");

  detailButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!modalTitle) return;
      modalTitle.textContent = btn.getAttribute("data-title");
      modalImg.src = btn.getAttribute("data-img");
      modalPrice.textContent = btn.getAttribute("data-price");
      modalLocation.textContent = btn.getAttribute("data-location");
      modalDesc.textContent = btn.getAttribute("data-desc");
      modalSpecs.textContent = btn.getAttribute("data-specs");
    });
  });

  // ==========================================
  // 4. VALIDACIÓN DE FORMULARIO (contacto.html)
  // ==========================================
  const contactForm = document.getElementById("contactForm");
  const formAlert = document.getElementById("formAlert");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nombre = document.getElementById("nombre").value.trim();
      const email = document.getElementById("email").value.trim();
      const telefono = document.getElementById("telefono").value.trim();
      const interes = document.getElementById("interes").value;
      const mensaje = document.getElementById("mensaje").value.trim();

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (nombre.length < 3) {
        showAlert("Por favor, ingresa tu nombre completo (mínimo 3 caracteres).", "danger");
        return;
      }
      if (!emailRegex.test(email)) {
        showAlert("Ingresa un correo electrónico válido.", "danger");
        return;
      }
      if (telefono.length < 7 || isNaN(telefono)) {
        showAlert("Ingresa un número de teléfono válido (solo dígitos).", "danger");
        return;
      }
      if (interes === "") {
        showAlert("Selecciona el tipo de propiedad o servicio de tu interés.", "danger");
        return;
      }
      if (mensaje.length < 10) {
        showAlert("Cuéntanos un poco más en tu mensaje (mínimo 10 caracteres).", "danger");
        return;
      }

      showAlert(
        `¡Gracias, ${nombre}! Tu solicitud sobre "${interes}" fue enviada con éxito. Un asesor de Andes & Hogar te contactará pronto.`,
        "success"
      );
      contactForm.reset();
    });
  }

  function showAlert(message, type) {
    if (!formAlert) return;
    formAlert.innerHTML = `
      <div class="alert alert-${type} alert-dismissible fade show mt-3" role="alert">
        <strong>${type === "success" ? "¡Listo!" : "Atención:"}</strong> ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
      </div>
    `;
  }
});
