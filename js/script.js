(function () {
  function formatPrice(value) {
    return value.toLocaleString("ru-RU") + " ₸";
  }

  function getFavorites() {
    try {
      return JSON.parse(localStorage.getItem("reloved-favorites")) || [];
    } catch (error) {
      return [];
    }
  }

  function saveFavorites(list) {
    try {
      localStorage.setItem("reloved-favorites", JSON.stringify(list));
    } catch (error) {
      return;
    }
  }

  function initCategories() {
    const row = document.getElementById("categories-row");
    if (!row || typeof PRODUCTS === "undefined") return;

    CATEGORIES.forEach(function (category) {
      const count = PRODUCTS.filter(function (p) { return p.category === category; }).length;
      const col = document.createElement("div");
      col.className = "col-6 col-md-4";

      const link = document.createElement("a");
      link.className = "category-box";
      link.href = "shop.html?category=" + encodeURIComponent(category);

      const name = document.createElement("span");
      name.className = "category-name";
      name.textContent = category;

      const total = document.createElement("span");
      total.className = "category-count";
      total.textContent = count + (count === 1 ? " item" : " items");

      link.append(name, total);
      col.append(link);
      row.append(col);
    });

    const more = document.createElement("div");
    more.className = "col-12 text-center";
    const moreLink = document.createElement("a");
    moreLink.className = "btn btn-main";
    moreLink.href = "shop.html";
    moreLink.textContent = "View all items";
    more.append(moreLink);
    row.append(more);
  }

  function initShop() {
    const grid = document.getElementById("products");
    if (!grid || typeof PRODUCTS === "undefined") return;

    const filters = document.getElementById("filters");
    const search = document.getElementById("search");
    const sort = document.getElementById("sort");
    const favToggle = document.getElementById("favOnly");
    const counter = document.getElementById("result-count");
    const empty = document.getElementById("empty-state");
    const resetBtn = document.getElementById("resetFilters");
    const modalEl = document.getElementById("productModal");
    const modal = modalEl ? new bootstrap.Modal(modalEl) : null;

    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("category");
    const state = {
      category: CATEGORIES.indexOf(fromUrl) !== -1 ? fromUrl : "All",
      query: "",
      sort: "default",
      favOnly: false
    };
    let favorites = getFavorites();

    function buildFilters() {
      ["All"].concat(CATEGORIES).forEach(function (category) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "filter-btn";
        btn.dataset.category = category;
        btn.textContent = category;
        btn.setAttribute("aria-pressed", String(category === state.category));
        filters.append(btn);
      });
    }

    function updateFilterButtons() {
      filters.querySelectorAll(".filter-btn").forEach(function (btn) {
        btn.setAttribute("aria-pressed", String(btn.dataset.category === state.category));
      });
    }

    function getVisible() {
      let list = PRODUCTS.filter(function (p) {
        const byCategory = state.category === "All" || p.category === state.category;
        const text = (p.name + " " + p.category + " " + p.desc).toLowerCase();
        const byQuery = text.indexOf(state.query) !== -1;
        const byFav = !state.favOnly || favorites.indexOf(p.id) !== -1;
        return byCategory && byQuery && byFav;
      });
      if (state.sort === "price-asc") {
        list = list.slice().sort(function (a, b) { return a.price - b.price; });
      } else if (state.sort === "price-desc") {
        list = list.slice().sort(function (a, b) { return b.price - a.price; });
      } else if (state.sort === "name") {
        list = list.slice().sort(function (a, b) { return a.name.localeCompare(b.name); });
      }
      return list;
    }

    function createPlaceholder(product) {
      const box = document.createElement("div");
      box.className = "product-thumb";
      box.textContent = product.category;
      box.setAttribute("role", "img");
      box.setAttribute("aria-label", product.name);
      return box;
    }

    function createThumb(product) {
      if (!product.img) return createPlaceholder(product);
      const img = document.createElement("img");
      img.className = "product-img";
      img.src = product.img;
      img.alt = product.name;
      img.loading = "lazy";
      img.addEventListener("error", function () {
        img.replaceWith(createPlaceholder(product));
      });
      return img;
    }

    function createCard(product) {
      const col = document.createElement("div");
      col.className = "col-sm-6 col-lg-4";

      const card = document.createElement("article");
      card.className = "product-card";

      const thumb = createThumb(product);

      const body = document.createElement("div");
      body.className = "product-body";

      const title = document.createElement("h2");
      title.className = "product-title";
      title.textContent = product.name;

      const meta = document.createElement("p");
      meta.className = "product-meta";
      meta.textContent = "Size " + product.size + " · " + product.condition;

      const price = document.createElement("p");
      price.className = "product-price";
      price.textContent = formatPrice(product.price);

      const actions = document.createElement("div");
      actions.className = "product-actions";

      const details = document.createElement("button");
      details.type = "button";
      details.className = "btn btn-main btn-sm";
      details.dataset.action = "details";
      details.dataset.id = product.id;
      details.textContent = "Details";

      const isFav = favorites.indexOf(product.id) !== -1;
      const fav = document.createElement("button");
      fav.type = "button";
      fav.className = "btn btn-fav btn-sm";
      fav.dataset.action = "favorite";
      fav.dataset.id = product.id;
      fav.setAttribute("aria-pressed", String(isFav));
      fav.textContent = isFav ? "Saved" : "Save";

      actions.append(details, fav);
      body.append(title, meta, price, actions);
      card.append(thumb, body);
      col.append(card);
      return col;
    }

    function render() {
      const list = getVisible();
      grid.replaceChildren();
      list.forEach(function (product) { grid.append(createCard(product)); });
      counter.textContent = list.length + (list.length === 1 ? " item found" : " items found");
      empty.classList.toggle("d-none", list.length !== 0);
    }

    function openModal(id) {
      const product = PRODUCTS.find(function (p) { return p.id === id; });
      if (!product || !modal) return;
      document.getElementById("modalTitle").textContent = product.name;
      document.getElementById("modalCategory").textContent = product.category;
      document.getElementById("modalDesc").textContent = product.desc;
      document.getElementById("modalSize").textContent = product.size;
      document.getElementById("modalCondition").textContent = product.condition;
      document.getElementById("modalPrice").textContent = formatPrice(product.price);
      modal.show();
    }

    filters.addEventListener("click", function (event) {
      const btn = event.target.closest(".filter-btn");
      if (!btn) return;
      state.category = btn.dataset.category;
      updateFilterButtons();
      render();
    });

    search.addEventListener("input", function () {
      state.query = search.value.trim().toLowerCase();
      render();
    });

    sort.addEventListener("change", function () {
      state.sort = sort.value;
      render();
    });

    favToggle.addEventListener("click", function () {
      state.favOnly = !state.favOnly;
      favToggle.setAttribute("aria-pressed", String(state.favOnly));
      render();
    });

    resetBtn.addEventListener("click", function () {
      state.category = "All";
      state.query = "";
      state.sort = "default";
      state.favOnly = false;
      search.value = "";
      sort.value = "default";
      favToggle.setAttribute("aria-pressed", "false");
      updateFilterButtons();
      render();
    });

    grid.addEventListener("click", function (event) {
      const btn = event.target.closest("button[data-action]");
      if (!btn) return;
      const id = Number(btn.dataset.id);
      if (btn.dataset.action === "details") {
        openModal(id);
      } else {
        const index = favorites.indexOf(id);
        if (index === -1) {
          favorites.push(id);
        } else {
          favorites.splice(index, 1);
        }
        saveFavorites(favorites);
        render();
        const again = grid.querySelector('button[data-action="favorite"][data-id="' + id + '"]');
        if (again) again.focus();
      }
    });

    buildFilters();
    render();
  }

  const WEB3FORMS_KEY = "dedd2bd1-1d48-46e7-9df3-51e30ea7c2ff";
  const WEB3FORMS_URL = "https://api.web3forms.com/submit";

  function showMessage(box, text) {
    box.textContent = text;
    box.classList.remove("d-none");
  }

  function getAlertBox(form, id, className, role) {
    let box = document.getElementById(id);
    if (!box) {
      box = document.createElement("div");
      box.id = id;
      box.className = className;
      box.setAttribute("role", role);
      form.before(box);
    }
    return box;
  }

  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;
    const success = getAlertBox(form, "formSuccess", "alert alert-success d-none", "status");
    const failure = getAlertBox(form, "formError", "alert alert-danger d-none", "alert");
    const button = form.querySelector('button[type="submit"]');

    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      success.classList.add("d-none");
      failure.classList.add("d-none");

      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        const firstInvalid = form.querySelector(":invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const topic = document.getElementById("topic").value;
      const payload = {
        access_key: WEB3FORMS_KEY,
        subject: "Re-loved: " + topic,
        from_name: "Re-loved website",
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        topic: topic,
        message: document.getElementById("message").value.trim()
      };

      button.disabled = true;
      button.textContent = "Sending...";

      try {
        const response = await fetch(WEB3FORMS_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(payload)
        });
        const result = await response.json();

        if (response.ok && result.success) {
          form.reset();
          form.classList.remove("was-validated");
          showMessage(success, "Thank you! Your message has been sent. We will reply soon.");
          success.scrollIntoView({ behavior: "smooth", block: "center" });
        } else {
          showMessage(failure, "The message was not sent: " + (result.message || "please try again."));
        }
      } catch (error) {
        showMessage(failure, "Network error. Check your connection and try again.");
      } finally {
        button.disabled = false;
        button.textContent = "Send message";
      }
    });
  }

  initCategories();
  initShop();
  initContactForm();
})();
