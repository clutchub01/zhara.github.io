/* ==========================================================================
   ZHARA — Client Storefront, Checkout & Owner Admin Engine
   ========================================================================== */

(function () {
  const STORAGE_KEY = "zhara_boutique_state_v3";

  const DEFAULT_STATE = {
    settings: {
      announcement: "Complimentary gift-ready presentation on every fragrance and jewellery order.",
      heroHeadline: "Elegance in <em>Every</em> Detail.",
      heroSubheadline: "Discover Arabian and contemporary Eau de Parfums paired with sculptural gold-plated jewellery designed for everyday grace and memorable gifting.",
      brandStory: "We bring together captivating Eau de Parfums and delicate gold-toned jewellery that balance modern femininity with everyday wearability—making it effortless to treat yourself or gift someone special.",
      aboutStoryP2: "Every scent and jewellery piece in our catalogue is chosen for lasting wearability, refined presentation, and effortless gifting.",
      shippingFee: 3500,
      currency: "₦",
      whatsappNumber: "",
      storeEmail: "concierge@zhara.com",
      storeLocation: "Nigeria",
      socialHandle: "@zhara.boutique",
      paystackPublicKey: "",
      enableManualTransfer: true,
      bankName: "Configure Bank Name in Admin",
      bankAccountName: "ZHARA Boutique",
      bankAccountNumber: "0000000000"
    },
    categories: [
      { id: "cat-1", name: "Perfumes", slug: "perfumes", description: "Warm vanillas, smoky Arabian ouds, and luminous daytime scents." },
      { id: "cat-2", name: "Jewellery", slug: "jewellery", description: "Delicate hand-chains, pavé necklaces, and statement bracelet suites." }
    ],
    products: [
      {
        id: "prod-1",
        sku: "ZHR-PRF-01",
        name: "Musk Vanille Eau de Parfum",
        category: "Perfumes",
        price: 28000,
        originalPrice: 34000,
        stock: 12,
        isNew: true,
        isBestseller: true,
        variants: ["50ml Bottle"],
        images: ["images/musk-vanille.jpg"],
        description: "Warm Madagascar vanilla and soft skin musk housed in a frosted glass flacon with a polished gold collar."
      },
      {
        id: "prod-2",
        sku: "ZHR-PRF-02",
        name: "Oud Al Layl Eau de Parfum",
        category: "Perfumes",
        price: 32000,
        originalPrice: null,
        stock: 10,
        isNew: true,
        isBestseller: true,
        variants: ["100ml Bottle"],
        images: ["images/oud-al-layl.jpg"],
        description: "Rich, smoky Arabian oud blended with warm amber and spiced night woods in a sculpted flacon with a natural wood cap."
      },
      {
        id: "prod-3",
        sku: "ZHR-PRF-03",
        name: "The Iconic Eau de Parfum",
        category: "Perfumes",
        price: 35000,
        originalPrice: 40000,
        stock: 8,
        isNew: true,
        isBestseller: true,
        variants: ["100ml Bottle"],
        images: ["images/the-iconic.jpg"],
        description: "Luminous white florals, soft saffron, and creamy sandalwood presented in a white-and-gold marble-veined flacon."
      },
      {
        id: "prod-4",
        sku: "ZHR-PRF-04",
        name: "Ignite Oud Eau de Parfum",
        category: "Perfumes",
        price: 34000,
        originalPrice: null,
        stock: 9,
        isNew: true,
        isBestseller: false,
        variants: ["100ml Bottle"],
        images: ["images/ignite-oud.jpg"],
        description: "Deep resinous agarwood, roasted tonka, and aromatic cedar finished in a matte forest-green bottle with a sculptural gold cap."
      },
      {
        id: "prod-5",
        sku: "ZHR-PRF-05",
        name: "9PM Night Out Eau de Parfum",
        category: "Perfumes",
        price: 30000,
        originalPrice: 35000,
        stock: 14,
        isNew: true,
        isBestseller: true,
        variants: ["100ml Bottle"],
        images: ["images/9pm_night_out.jpg"],
        description: "Seductive evening blend of spiced apple, warm amber, and smooth vanilla built for unforgettable nights out."
      },
      {
        id: "prod-6",
        sku: "ZHR-PRF-06",
        name: "Afrika Eau de Parfum",
        category: "Perfumes",
        price: 33000,
        originalPrice: null,
        stock: 11,
        isNew: true,
        isBestseller: false,
        variants: ["100ml Bottle"],
        images: ["images/afrika.jpg"],
        description: "Sun-warmed botanicals, golden resin, and earthy spice crafted to celebrate rich heritage and modern poise."
      },
      {
        id: "prod-7",
        sku: "ZHR-PRF-07",
        name: "Aventos Blue Eau de Parfum",
        category: "Perfumes",
        price: 29000,
        originalPrice: null,
        stock: 15,
        isNew: false,
        isBestseller: true,
        variants: ["100ml Bottle"],
        images: ["images/aventos_blue.jpg"],
        description: "Crisp bergamot, marine accords, and clean cedarwood offering refreshing daytime sophistication."
      },
      {
        id: "prod-8",
        sku: "ZHR-PRF-08",
        name: "Bakkaral Satin Oud Eau de Parfum",
        category: "Perfumes",
        price: 36000,
        originalPrice: 42000,
        stock: 9,
        isNew: true,
        isBestseller: true,
        variants: ["100ml Bottle"],
        images: ["images/bakkaral_satin_oud.jpg"],
        description: "Velvety rose petals draped over caramelized ambergris and silky oud wood for a lingering signature trail."
      },
      {
        id: "prod-9",
        sku: "ZHR-PRF-09",
        name: "Dark Aura Eau de Parfum",
        category: "Perfumes",
        price: 31000,
        originalPrice: null,
        stock: 10,
        isNew: false,
        isBestseller: false,
        variants: ["100ml Bottle"],
        images: ["images/dark_aura.jpg"],
        description: "Mysterious blackcurrant, smoked incense, and warm patchouli balanced with subtle floral sweetness."
      },
      {
        id: "prod-10",
        sku: "ZHR-PRF-10",
        name: "Mousuf Eau de Parfum",
        category: "Perfumes",
        price: 26000,
        originalPrice: 30000,
        stock: 16,
        isNew: false,
        isBestseller: true,
        variants: ["100ml Bottle"],
        images: ["images/Mosuf.jpg"],
        description: "Warm plum, cocoa-tinged oud, and sweet toffee woods wrapped in a signature woven gift presentation."
      },
      {
        id: "prod-11",
        sku: "ZHR-PRF-11",
        name: "Mousuf Ramadi Eau de Parfum",
        category: "Perfumes",
        price: 27000,
        originalPrice: null,
        stock: 13,
        isNew: true,
        isBestseller: false,
        variants: ["100ml Bottle"],
        images: ["images/mosuf_ramadi.jpg"],
        description: "Cool aromatic lavender, cardamom, and silvered amber woods for crisp, refined daily wear."
      },
      {
        id: "prod-12",
        sku: "ZHR-PRF-12",
        name: "Monogotas Vainilla Body & Hair Mist",
        category: "Perfumes",
        price: 16500,
        originalPrice: null,
        stock: 18,
        isNew: false,
        isBestseller: false,
        variants: ["100ml Single", "100ml Duo Set"],
        images: ["images/monogotas-vainilla.jpg"],
        description: "Sweet Madagascar vanilla blossom fragrance crafted for effortless everyday layering."
      },
      {
        id: "prod-13",
        sku: "ZHR-PRF-13",
        name: "ZHARA Collector's Signature Parfum",
        category: "Perfumes",
        price: 34500,
        originalPrice: 39000,
        stock: 7,
        isNew: true,
        isBestseller: false,
        variants: ["100ml Bottle"],
        images: ["images/Edit_product_photo_background_d77a102d.jpg"],
        description: "Limited boutique edition pairing warm floral heart notes with smooth sandalwood and golden musk."
      },
      {
        id: "prod-14",
        sku: "ZHR-JWL-01",
        name: "Noir Clover Hand-Chain & Charm Bracelet",
        category: "Jewellery",
        price: 22000,
        originalPrice: 26000,
        stock: 11,
        isNew: true,
        isBestseller: true,
        variants: ["18k Gold Plated"],
        images: ["images/clover-hand-chain.jpg"],
        description: "Delicate gold-tone hand-chain linking a beaded black clover ring to a matching clover wrist bracelet."
      },
      {
        id: "prod-15",
        sku: "ZHR-JWL-02",
        name: "Papillon Gold Hand-Chain & Heart Charm Set",
        category: "Jewellery",
        price: 24000,
        originalPrice: null,
        stock: 10,
        isNew: true,
        isBestseller: true,
        variants: ["18k Gold Plated"],
        images: ["images/butterfly-hand-chain.jpg"],
        description: "Polished gold butterfly motifs connected along a fine hand chain, paired with a white enamel heart charm bracelet."
      },
      {
        id: "prod-16",
        sku: "ZHR-JWL-03",
        name: "Pavé Double Heart Layered Necklace",
        category: "Jewellery",
        price: 21500,
        originalPrice: 25000,
        stock: 14,
        isNew: true,
        isBestseller: false,
        variants: ["Champagne Gold"],
        images: ["images/double-heart-necklace.jpg"],
        description: "Two-tier fine gold chain accented with bezel-set solitaire stones and crystal-pavé heart pendants in a velvet presentation box."
      },
      {
        id: "prod-17",
        sku: "ZHR-JWL-04",
        name: "Midnight Sapphire Vine Tennis Bracelet",
        category: "Jewellery",
        price: 26000,
        originalPrice: null,
        stock: 7,
        isNew: false,
        isBestseller: true,
        variants: ["Gold & Deep Blue"],
        images: ["images/sapphire-tennis-bracelet.jpg"],
        description: "Articulated gold-tone vine links set with deep royal-blue oval stones, presented in a ribbon-tied gift box."
      },
      {
        id: "prod-18",
        sku: "ZHR-JWL-05",
        name: "Atelier Four-Piece Statement Bracelet Suite",
        category: "Jewellery",
        price: 38000,
        originalPrice: 45000,
        stock: 6,
        isNew: true,
        isBestseller: true,
        variants: ["Complete 4-Piece Box"],
        images: ["images/luxury-bangle-set.jpg"],
        description: "Curated four-piece stacking set featuring a screw-motif bangle, baguette crystal tennis bracelet, clover chain, and nail cuff in a keepsake box."
      }
    ],
    promoCodes: [
      { code: "ZHARA10", type: "percent", value: 10, active: true }
    ],
    testimonials: [
      {
        id: "rev-1",
        quote: "Musk Vanille and Oud Al Layl last all day on my clothes, and the bottle presentation feels truly special.",
        author: "Amina B.",
        item: "Perfumes Collection"
      },
      {
        id: "rev-2",
        quote: "The Papillon Gold Hand-Chain catches the light beautifully—easily my favourite jewellery gift this year.",
        author: "Zainab K.",
        item: "Jewellery Collection"
      },
      {
        id: "rev-3",
        quote: "Ordered the Four-Piece Statement Bracelet Suite and The Iconic together; the packaging was spotless.",
        author: "Hauwa M.",
        item: "Gift Curations"
      }
    ],
    articles: [
      {
        id: "art-1",
        category: "Fragrance Guide",
        title: "How to Layer Vanilla & Oud Perfumes for Lasting Depth",
        date: "Editorial Guide",
        excerpt: "Discover how pairing a warm vanilla base with resinous oud notes creates a balanced, signature trail from morning to night.",
        body: "Apply fragrance to hydrated pulse points—wrists, collarbones, and behind the ears—without rubbing your wrists together. Layering Monogotas Vainilla underneath Oud Al Layl or Ignite Oud softens the smoky wood notes with creamy warmth."
      },
      {
        id: "art-2",
        category: "Jewellery Care",
        title: "Caring for Gold-Plated Hand-Chains & Bracelets",
        date: "Care & Styling",
        excerpt: "Simple storage habits that preserve the warm champagne-gold luster of your hand-chains, necklaces, and cuffs.",
        body: "Put jewellery on last after applying perfume or lotion. Wipe pieces gently with a soft dry cloth after wear and store each item inside its ZHARA keepsake box."
      }
    ],
    cart: [],
    appliedPromo: null,
    wishlist: [],
    orders: [],
    customer: null,
    adminAuthenticated: false,
    currentRoute: "home",
    selectedProductId: "prod-1"
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) }
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function formatMoney(amount) {
    return `${state.settings.currency}${Number(amount || 0).toLocaleString()}`;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const container = document.getElementById("toast-container");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => el.remove(), 3500);
  }

  function getProductArtwork(product) {
    const src = (product.images && product.images.length > 0 && product.images[0])
      ? product.images[0]
      : "images/the-iconic.jpg";
    return `<img src="${escapeHtml(src)}" alt="${escapeHtml(product.name)}" loading="lazy" />`;
  }

  function renderProductCard(product) {
    const isWishlisted = state.wishlist.includes(product.id);
    const onSale = product.originalPrice && product.originalPrice > product.price;
    const inStock = product.stock > 0;
    const stockLabel = !inStock
      ? `<span class="stock-dot out"></span> Out of Stock`
      : product.stock <= 5
      ? `<span class="stock-dot low"></span> Low Stock (${product.stock} left)`
      : `<span class="stock-dot"></span> In Stock (${product.stock})`;

    return `
      <article class="product-card">
        <div class="product-media" data-view-product="${product.id}">
          <div class="product-badges">
            ${onSale ? `<span class="badge badge-sale">Sale</span>` : ""}
            ${product.isNew ? `<span class="badge badge-new">New</span>` : ""}
          </div>
          <button type="button" class="wishlist-fab ${isWishlisted ? "active" : ""}" data-toggle-wishlist="${product.id}" aria-label="Save to wishlist">
            ${isWishlisted ? "&hearts;" : "&#9825;"}
          </button>
          ${getProductArtwork(product)}
        </div>
        <div class="product-info">
          <span class="product-cat-label">${escapeHtml(product.category)}</span>
          <h3 class="product-title" data-view-product="${product.id}">${escapeHtml(product.name)}</h3>
          <div class="product-stock-pill">${stockLabel}</div>
          <div class="product-price-row">
            <span class="price-current">${formatMoney(product.price)}</span>
            ${onSale ? `<span class="price-original">${formatMoney(product.originalPrice)}</span>` : ""}
          </div>
          <button type="button" class="btn btn-primary btn-sm btn-full" data-quick-add="${product.id}" ${!inStock ? "disabled" : ""}>
            ${inStock ? "Add to Bag" : "Unavailable"}
          </button>
        </div>
      </article>
    `;
  }

  function navigateTo(route, productId = null) {
    state.currentRoute = route;
    if (productId) state.selectedProductId = productId;

    document.querySelectorAll(".page-view").forEach((el) => el.classList.add("hidden"));
    document.querySelectorAll(".nav-link").forEach((el) => {
      el.classList.toggle("active", el.dataset.route === route);
    });
    document.getElementById("mobile-nav-drawer").classList.remove("open");

    if (route === "perfumes" || route === "jewellery") {
      document.getElementById("view-shop").classList.remove("hidden");
      const titleMap = {
        perfumes: ["Fragrance Collection", "Perfumes", "Explore Arabian ouds, warm vanillas, and signature Eau de Parfums."],
        jewellery: ["Fine Everyday Pieces", "Jewellery", "Sculpted hand-chains, pavé necklaces, and statement bracelet suites."]
      };
      const [eyebrow, title, desc] = titleMap[route];
      document.getElementById("shop-eyebrow").textContent = eyebrow;
      document.getElementById("shop-page-title").textContent = title;
      document.getElementById("shop-page-desc").textContent = desc;
      renderCategoryPills(title);
      renderShopGrid(title);
    } else if (route === "shop") {
      document.getElementById("view-shop").classList.remove("hidden");
      document.getElementById("shop-eyebrow").textContent = "Complete Catalogue";
      document.getElementById("shop-page-title").textContent = "Shop the Collection";
      document.getElementById("shop-page-desc").textContent = "Explore all 18 perfumes and jewellery pieces. Filter by category, budget, or availability.";
      renderCategoryPills("All");
      renderShopGrid("All");
    } else if (route === "product") {
      document.getElementById("view-product").classList.remove("hidden");
      renderProductDetails(state.selectedProductId);
    } else if (route === "checkout") {
      document.getElementById("view-checkout").classList.remove("hidden");
      renderCheckoutView();
    } else if (route === "account") {
      document.getElementById("view-account").classList.remove("hidden");
      renderAccountView();
    } else if (route === "admin") {
      document.getElementById("view-admin").classList.remove("hidden");
      renderAdminView();
    } else if (route === "journal") {
      document.getElementById("view-journal").classList.remove("hidden");
      renderJournalView();
    } else if (route === "about") {
      document.getElementById("view-about").classList.remove("hidden");
    } else if (route === "contact") {
      document.getElementById("view-contact").classList.remove("hidden");
    } else {
      document.getElementById("view-home").classList.remove("hidden");
      renderHomeSections();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
    saveState();
  }

  function applySettingsToDOM() {
    const s = state.settings;
    document.getElementById("announcement-bar").innerHTML = `<span>ZHARA</span> &mdash; ${escapeHtml(s.announcement)}`;
    document.getElementById("hero-headline").innerHTML = s.heroHeadline;
    document.getElementById("hero-subheadline").textContent = s.heroSubheadline;
    document.getElementById("home-brand-story").textContent = s.brandStory;
    document.getElementById("about-story-p2").textContent = s.aboutStoryP2;

    const activePromo = state.promoCodes.find((p) => p.active);
    if (activePromo) {
      document.getElementById("promo-banner-code").textContent = activePromo.code;
    }

    document.getElementById("display-store-email").textContent = s.storeEmail || "concierge@zhara.com";
    document.getElementById("display-store-whatsapp").textContent = s.whatsappNumber || "Configure in Admin";
    document.getElementById("display-store-location").textContent = s.storeLocation || "Nigeria";
    document.getElementById("social-handle-link").textContent = s.socialHandle || "@zhara.boutique";
    document.getElementById("footer-contact-line").textContent = `${s.storeEmail} | ${s.whatsappNumber || "WhatsApp Concierge"}`;

    const waBtn = document.getElementById("contact-whatsapp-cta");
    const cleanWa = (s.whatsappNumber || "").replace(/\D/g, "");
    waBtn.href = cleanWa
      ? `https://wa.me/${cleanWa}?text=${encodeURIComponent("Hello ZHARA, I would like to make an enquiry.")}`
      : "#contact";
    waBtn.onclick = (e) => {
      if (!cleanWa) {
        e.preventDefault();
        showToast("Configure your WhatsApp business number in Owner Admin > Store Settings.");
      }
    };
  }

  function renderHomeSections() {
    applySettingsToDOM();
    const newArrivals = state.products.filter((p) => p.isNew).slice(0, 4);
    const bestsellers = state.products.filter((p) => p.isBestseller).slice(0, 4);
    document.getElementById("home-new-arrivals").innerHTML = newArrivals.map(renderProductCard).join("");
    document.getElementById("home-bestsellers").innerHTML = bestsellers.map(renderProductCard).join("");

    document.getElementById("home-testimonials-grid").innerHTML = state.testimonials
      .map(
        (t) => `
      <article class="testimonial-card">
        <p class="testimonial-quote">&ldquo;${escapeHtml(t.quote)}&rdquo;</p>
        <div>
          <strong style="display:block;font-size:0.86rem;color:var(--navy);">${escapeHtml(t.author)}</strong>
          <span style="font-size:0.76rem;color:var(--text-muted);">${escapeHtml(t.item)}</span>
        </div>
      </article>
    `
      )
      .join("");
  }

  let currentShopCategory = "All";

  function renderCategoryPills(activeCat) {
    currentShopCategory = activeCat;
    const cats = ["All", ...state.categories.map((c) => c.name)];
    const pillsEl = document.getElementById("shop-category-pills");
    pillsEl.innerHTML = cats
      .map(
        (cat) =>
          `<button type="button" class="filter-pill ${cat === activeCat ? "active" : ""}" data-cat="${escapeHtml(cat)}">${
            cat === "All" ? "All Products" : escapeHtml(cat)
          }</button>`
      )
      .join("");

    pillsEl.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.onclick = () => {
        renderCategoryPills(pill.dataset.cat);
        renderShopGrid(pill.dataset.cat);
      };
    });
  }

  function renderShopGrid(forcedCategory = null) {
    if (forcedCategory) currentShopCategory = forcedCategory;
    const query = (document.getElementById("shop-search-input").value || "").trim().toLowerCase();
    const priceFilter = document.getElementById("shop-price-filter").value;
    const stockFilter = document.getElementById("shop-stock-filter").value;
    const sortBy = document.getElementById("shop-sort-select").value;

    let list = state.products.filter((p) => {
      if (currentShopCategory !== "All" && p.category !== currentShopCategory) return false;
      if (query && !(`${p.name} ${p.category} ${p.description}`.toLowerCase().includes(query))) return false;
      if (stockFilter === "in-stock" && p.stock <= 0) return false;
      if (priceFilter === "under-25000" && p.price > 25000) return false;
      if (priceFilter === "25000-50000" && (p.price < 25000 || p.price > 50000)) return false;
      if (priceFilter === "over-50000" && p.price <= 50000) return false;
      return true;
    });

    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sortBy === "popular") list.sort((a, b) => Number(b.isBestseller) - Number(a.isBestseller));

    document.getElementById("shop-results-meta").textContent = `Showing ${list.length} item${list.length === 1 ? "" : "s"}`;
    const grid = document.getElementById("shop-products-grid");
    grid.innerHTML = list.length
      ? list.map(renderProductCard).join("")
      : `<div class="card-panel" style="grid-column:1/-1;text-align:center;padding:48px;">
          <h3 style="font-size:1.5rem;color:var(--navy);margin-bottom:8px;">No matching pieces found</h3>
          <p style="color:var(--text-muted);margin-bottom:16px;">Try clearing your search term or adjusting the price filter.</p>
          <button type="button" class="btn btn-outline btn-sm" id="reset-shop-filters">Reset Filters</button>
        </div>`;
  }

  function renderProductDetails(productId) {
    const product = state.products.find((p) => p.id === productId) || state.products[0];
    if (!product) return;

    let selectedVariant = (product.variants && product.variants[0]) || "Standard";
    let qty = 1;
    const onSale = product.originalPrice && product.originalPrice > product.price;
    const isWishlisted = state.wishlist.includes(product.id);
    const thumbs = product.images && product.images.length ? product.images : ["images/the-iconic.jpg"];

    const container = document.getElementById("pdp-container");
    container.innerHTML = `
      <div class="pdp-grid">
        <div>
          <div class="pdp-main-stage" id="pdp-main-stage">${getProductArtwork(product)}</div>
          <div class="pdp-thumbs">
            ${thumbs
              .map(
                (img, idx) => `
              <button type="button" class="pdp-thumb ${idx === 0 ? "active" : ""}" data-pdp-thumb="${idx}">
                <img src="${escapeHtml(img)}" alt="Thumbnail ${idx + 1}" />
              </button>
            `
              )
              .join("")}
          </div>
        </div>

        <div>
          <span class="eyebrow">${escapeHtml(product.category)} &bull; SKU ${escapeHtml(product.sku || "ZHARA")}</span>
          <h1 class="section-title" style="font-size:2.45rem;margin-bottom:12px;">${escapeHtml(product.name)}</h1>

          <div class="product-price-row" style="margin-bottom:16px;">
            <span class="price-current" style="font-size:1.4rem;">${formatMoney(product.price)}</span>
            ${onSale ? `<span class="price-original" style="font-size:1rem;">${formatMoney(product.originalPrice)}</span>` : ""}
          </div>

          <div class="product-stock-pill" style="margin-bottom:18px;">
            <span class="stock-dot ${product.stock <= 0 ? "out" : product.stock <= 5 ? "low" : ""}"></span>
            <span>${product.stock > 0 ? `${product.stock} in stock` : "Currently out of stock"}</span>
          </div>

          <p style="color:var(--text-muted);font-size:0.96rem;margin-bottom:22px;">${escapeHtml(product.description)}</p>

          <div class="variant-group">
            <span class="variant-label">Select Option</span>
            <div class="variant-options" id="pdp-variants">
              ${(product.variants || ["Standard"])
                .map(
                  (v, i) => `<button type="button" class="variant-btn ${i === 0 ? "active" : ""}" data-variant="${escapeHtml(v)}">${escapeHtml(v)}</button>`
                )
                .join("")}
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:14px;margin:24px 0;">
            <div class="qty-stepper">
              <button type="button" id="pdp-qty-dec" aria-label="Decrease quantity">&minus;</button>
              <span id="pdp-qty-val">1</span>
              <button type="button" id="pdp-qty-inc" aria-label="Increase quantity">+</button>
            </div>

            <button type="button" id="pdp-add-cart" class="btn btn-primary" ${product.stock <= 0 ? "disabled" : ""}>Add to Bag</button>
            <button type="button" id="pdp-buy-now" class="btn btn-gold" ${product.stock <= 0 ? "disabled" : ""}>Buy Now</button>
            <button type="button" class="btn btn-outline btn-sm" data-toggle-wishlist="${product.id}">
              ${isWishlisted ? "Saved in Wishlist" : "Save to Wishlist"}
            </button>
          </div>

          <div class="card-panel" style="padding:18px 20px;margin-top:24px;background:var(--ivory-alt);">
            <strong style="display:block;font-size:0.84rem;color:var(--navy);margin-bottom:6px;">Delivery &amp; Gifting Information</strong>
            <p style="font-size:0.84rem;color:var(--text-muted);">
              Standard delivery fee: ${formatMoney(state.settings.shippingFee)}. Add a complimentary gift card note at checkout or message our WhatsApp concierge.
            </p>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll("#pdp-variants .variant-btn").forEach((btn) => {
      btn.onclick = () => {
        container.querySelectorAll("#pdp-variants .variant-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        selectedVariant = btn.dataset.variant;
      };
    });

    container.querySelectorAll("[data-pdp-thumb]").forEach((btn) => {
      btn.onclick = () => {
        container.querySelectorAll("[data-pdp-thumb]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const idx = Number(btn.dataset.pdpThumb);
        const stage = document.getElementById("pdp-main-stage");
        stage.innerHTML = `<img src="${escapeHtml(thumbs[idx])}" alt="${escapeHtml(product.name)}" />`;
      };
    });

    document.getElementById("pdp-qty-dec").onclick = () => {
      if (qty > 1) {
        qty--;
        document.getElementById("pdp-qty-val").textContent = qty;
      }
    };
    document.getElementById("pdp-qty-inc").onclick = () => {
      if (qty < Math.max(1, product.stock)) {
        qty++;
        document.getElementById("pdp-qty-val").textContent = qty;
      }
    };
    document.getElementById("pdp-add-cart").onclick = () => {
      addToCart(product.id, selectedVariant, qty);
      openCartDrawer();
    };
    document.getElementById("pdp-buy-now").onclick = () => {
      addToCart(product.id, selectedVariant, qty);
      navigateTo("checkout");
    };

    const related = state.products.filter((p) => p.id !== product.id).slice(0, 4);
    document.getElementById("pdp-related-grid").innerHTML = related.map(renderProductCard).join("");
  }

  function addToCart(productId, variant = null, quantity = 1) {
    const product = state.products.find((p) => p.id === productId);
    if (!product || product.stock <= 0) {
      showToast("This item is currently unavailable.");
      return;
    }
    const chosenVariant = variant || (product.variants && product.variants[0]) || "Standard";
    const existing = state.cart.find((item) => item.productId === productId && item.variant === chosenVariant);
    if (existing) {
      existing.qty = Math.min(product.stock, existing.qty + quantity);
    } else {
      state.cart.push({ productId, variant: chosenVariant, qty: Math.min(product.stock, quantity) });
    }
    saveState();
    updateHeaderBadges();
    renderCartDrawer();
    showToast(`Added "${product.name}" to your bag.`);
  }

  function calculateCartTotals() {
    let subtotal = 0;
    state.cart.forEach((item) => {
      const prod = state.products.find((p) => p.id === item.productId);
      if (prod) subtotal += prod.price * item.qty;
    });

    let discount = 0;
    if (state.appliedPromo && subtotal > 0) {
      const promo = state.promoCodes.find((c) => c.code === state.appliedPromo && c.active);
      if (promo) {
        discount = promo.type === "percent" ? Math.round((subtotal * promo.value) / 100) : Math.min(subtotal, promo.value);
      }
    }

    const shipping = subtotal > 0 ? Number(state.settings.shippingFee || 0) : 0;
    const total = Math.max(0, subtotal - discount + shipping);
    return { subtotal, discount, shipping, total };
  }

  function updateHeaderBadges() {
    const totalItems = state.cart.reduce((sum, i) => sum + i.qty, 0);
    document.getElementById("cart-count-badge").textContent = totalItems;

    const wishBadge = document.getElementById("wishlist-count-badge");
    wishBadge.textContent = state.wishlist.length;
    wishBadge.classList.toggle("hidden", state.wishlist.length === 0);
  }

  function openCartDrawer() {
    renderCartDrawer();
    document.getElementById("cart-drawer-backdrop").classList.add("open");
  }

  function closeCartDrawer() {
    document.getElementById("cart-drawer-backdrop").classList.remove("open");
  }

  function renderCartDrawer() {
    const container = document.getElementById("cart-drawer-items");
    const count = state.cart.reduce((s, i) => s + i.qty, 0);
    document.getElementById("drawer-item-summary").textContent = `${count} item${count === 1 ? "" : "s"}`;

    if (state.cart.length === 0) {
      container.innerHTML = `
        <div style="text-align:center;padding:48px 16px;">
          <p style="font-family:var(--font-serif);font-size:1.45rem;color:var(--navy);margin-bottom:8px;">Your bag is currently empty</p>
          <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:18px;">Explore our perfumes and fine jewellery to begin.</p>
          <button type="button" class="btn btn-primary btn-sm" id="empty-cart-explore">Explore Collection</button>
        </div>
      `;
      document.getElementById("empty-cart-explore").onclick = () => {
        closeCartDrawer();
        navigateTo("shop");
      };
    } else {
      container.innerHTML = state.cart
        .map((item, idx) => {
          const prod = state.products.find((p) => p.id === item.productId);
          if (!prod) return "";
          return `
            <div class="cart-item-row">
              <div class="cart-thumb" style="padding:0;">${getProductArtwork(prod)}</div>
              <div>
                <strong style="display:block;font-size:0.9rem;color:var(--navy);">${escapeHtml(prod.name)}</strong>
                <span style="display:block;font-size:0.78rem;color:var(--text-muted);margin-bottom:6px;">Option: ${escapeHtml(item.variant)}</span>
                <div class="qty-stepper" style="transform:scale(0.88);transform-origin:left;">
                  <button type="button" data-cart-dec="${idx}">&minus;</button>
                  <span>${item.qty}</span>
                  <button type="button" data-cart-inc="${idx}">+</button>
                </div>
              </div>
              <div style="text-align:right;">
                <strong style="display:block;font-size:0.88rem;color:var(--navy);margin-bottom:8px;">${formatMoney(prod.price * item.qty)}</strong>
                <button type="button" data-cart-del="${idx}" style="font-size:0.74rem;color:var(--danger);text-decoration:underline;">Remove</button>
              </div>
            </div>
          `;
        })
        .join("");

      container.querySelectorAll("[data-cart-dec]").forEach((btn) => {
        btn.onclick = () => {
          const i = Number(btn.dataset.cartDec);
          if (state.cart[i].qty > 1) state.cart[i].qty--;
          else state.cart.splice(i, 1);
          saveState();
          updateHeaderBadges();
          renderCartDrawer();
        };
      });
      container.querySelectorAll("[data-cart-inc]").forEach((btn) => {
        btn.onclick = () => {
          const i = Number(btn.dataset.cartInc);
          const prod = state.products.find((p) => p.id === state.cart[i].productId);
          if (prod && state.cart[i].qty < prod.stock) state.cart[i].qty++;
          saveState();
          updateHeaderBadges();
          renderCartDrawer();
        };
      });
      container.querySelectorAll("[data-cart-del]").forEach((btn) => {
        btn.onclick = () => {
          state.cart.splice(Number(btn.dataset.cartDel), 1);
          saveState();
          updateHeaderBadges();
          renderCartDrawer();
        };
      });
    }

    const { subtotal, discount, shipping, total } = calculateCartTotals();
    document.getElementById("cart-subtotal-val").textContent = formatMoney(subtotal);
    document.getElementById("cart-discount-val").textContent = discount > 0 ? `-${formatMoney(discount)}` : formatMoney(0);
    document.getElementById("cart-shipping-val").textContent = formatMoney(shipping);
    document.getElementById("cart-total-val").textContent = formatMoney(total);
  }

  function renderCheckoutView() {
    const { subtotal, discount, shipping, total } = calculateCartTotals();
    const itemsEl = document.getElementById("checkout-items-list");

    if (state.cart.length === 0) {
      itemsEl.innerHTML = `<p style="color:var(--text-muted);font-size:0.9rem;">Your bag is empty. <a href="#shop" data-route="shop" style="text-decoration:underline;color:var(--navy);">Return to Shop</a>.</p>`;
    } else {
      itemsEl.innerHTML = state.cart
        .map((item) => {
          const prod = state.products.find((p) => p.id === item.productId);
          if (!prod) return "";
          return `<div class="summary-line" style="color:var(--charcoal);">
            <span>${escapeHtml(prod.name)} (${escapeHtml(item.variant)}) &times; ${item.qty}</span>
            <strong>${formatMoney(prod.price * item.qty)}</strong>
          </div>`;
        })
        .join("");
    }

    document.getElementById("chk-subtotal").textContent = formatMoney(subtotal);
    document.getElementById("chk-discount").textContent = discount > 0 ? `-${formatMoney(discount)}` : formatMoney(0);
    document.getElementById("chk-shipping").textContent = formatMoney(shipping);
    document.getElementById("chk-total").textContent = formatMoney(total);

    const bankOpt = document.getElementById("opt-bank-transfer");
    bankOpt.classList.toggle("hidden", !state.settings.enableManualTransfer);
    document.getElementById("bank-transfer-instructions").innerHTML = `
      <strong>Bank:</strong> ${escapeHtml(state.settings.bankName)}<br/>
      <strong>Account Name:</strong> ${escapeHtml(state.settings.bankAccountName)}<br/>
      <strong>Account Number:</strong> ${escapeHtml(state.settings.bankAccountNumber)}
    `;

    if (state.customer) {
      document.getElementById("chk-name").value = state.customer.name || "";
      document.getElementById("chk-email").value = state.customer.email || "";
    }
  }

  document.querySelectorAll('input[name="payment_method"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      document.getElementById("opt-paystack").classList.toggle("selected", radio.value === "paystack");
      document.getElementById("opt-bank-transfer").classList.toggle("selected", radio.value === "bank_transfer");
      document.getElementById("bank-transfer-instructions").classList.toggle("hidden", radio.value !== "bank_transfer");
    });
  });

  function finalizeOrderConfirmation(orderRecord) {
    const cleanWa = (state.settings.whatsappNumber || "").replace(/\D/g, "");
    const waShareUrl = cleanWa
      ? `https://wa.me/${cleanWa}?text=${encodeURIComponent(`Hello ZHARA, I just placed order ${orderRecord.id} (${formatMoney(orderRecord.total)}).`)}`
      : null;

    document.getElementById("checkout-main-area").innerHTML = `
      <div class="card-panel" style="max-width:680px;margin:0 auto;text-align:center;padding:44px 32px;">
        <span class="eyebrow">Order Recorded</span>
        <h2 class="section-title" style="font-size:2.3rem;margin-bottom:10px;">Thank You, ${escapeHtml(orderRecord.customerName)}</h2>
        <p style="color:var(--text-muted);margin-bottom:20px;">
          Reference: <strong style="color:var(--navy);">${orderRecord.id}</strong> &bull; Total: <strong>${formatMoney(orderRecord.total)}</strong>
        </p>
        <div class="editable-notice" style="text-align:left;margin-bottom:24px;">
          <strong>Payment Status:</strong> ${escapeHtml(orderRecord.paymentStatus)}<br/>
          ${
            orderRecord.paymentMethod === "paystack"
              ? `Transaction reference sent to server verification endpoint. Orders are marked <em>Paid</em> only after server-side Paystack signature verification.`
              : `Please transfer <strong>${formatMoney(orderRecord.total)}</strong> to <strong>${escapeHtml(state.settings.bankName)}</strong> (${escapeHtml(state.settings.bankAccountNumber)} — ${escapeHtml(state.settings.bankAccountName)}) using <strong>${orderRecord.id}</strong> as narration.`
          }
        </div>
        <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px;">
          ${waShareUrl ? `<a href="${waShareUrl}" target="_blank" rel="noopener" class="btn btn-whatsapp">Confirm Order on WhatsApp</a>` : ""}
          <button type="button" class="btn btn-primary" data-route="account">Track Order Status</button>
          <button type="button" class="btn btn-outline" data-route="home">Return Home</button>
        </div>
      </div>
    `;
  }

  document.getElementById("checkout-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (state.cart.length === 0) {
      showToast("Please add at least one item to your bag before checking out.");
      return;
    }
    const { subtotal, discount, shipping, total } = calculateCartTotals();
    const paymentMethod = document.querySelector('input[name="payment_method"]:checked').value;
    const orderRef = "ZHR-" + Date.now().toString().slice(-6);

    const orderRecord = {
      id: orderRef,
      createdAt: new Date().toLocaleString(),
      customerName: document.getElementById("chk-name").value.trim(),
      email: document.getElementById("chk-email").value.trim(),
      phone: document.getElementById("chk-phone").value.trim(),
      state: document.getElementById("chk-state").value,
      city: document.getElementById("chk-city").value.trim(),
      address: document.getElementById("chk-address").value.trim(),
      notes: document.getElementById("chk-notes").value.trim(),
      paymentMethod,
      paymentStatus: paymentMethod === "paystack" ? "Pending Server Verification" : "Awaiting Bank Transfer Verification",
      fulfillmentStatus: "Order Placed",
      items: state.cart.map((c) => {
        const p = state.products.find((x) => x.id === c.productId);
        return { name: p ? p.name : "Item", variant: c.variant, qty: c.qty, price: p ? p.price : 0 };
      }),
      subtotal,
      discount,
      shipping,
      total
    };

    const commitOrder = () => {
      state.cart.forEach((c) => {
        const prod = state.products.find((p) => p.id === c.productId);
        if (prod) prod.stock = Math.max(0, prod.stock - c.qty);
      });
      state.orders.unshift(orderRecord);
      state.cart = [];
      state.appliedPromo = null;
      saveState();
      updateHeaderBadges();
      finalizeOrderConfirmation(orderRecord);
    };

    const pk = (state.settings.paystackPublicKey || "").trim();
    if (paymentMethod === "paystack" && pk.startsWith("pk_") && window.PaystackPop) {
      const handler = window.PaystackPop.setup({
        key: pk,
        email: orderRecord.email,
        amount: Math.round(total * 100),
        currency: "NGN",
        ref: orderRef,
        callback: function (response) {
          orderRecord.gatewayReference = response.reference;
          orderRecord.paymentStatus = "Pending Server Verification (Ref: " + response.reference + ")";
          commitOrder();
        },
        onClose: function () {
          showToast("Paystack payment window closed. Your cart items are still saved.");
        }
      });
      handler.openIframe();
    } else {
      commitOrder();
    }
  });

  function renderJournalView() {
    document.getElementById("journal-articles-grid").innerHTML = state.articles
      .map(
        (art) => `
      <article class="journal-card">
        <span class="eyebrow eyebrow--pink">${escapeHtml(art.category)} &bull; ${escapeHtml(art.date)}</span>
        <h2 style="font-size:1.75rem;color:var(--navy);margin-bottom:10px;">${escapeHtml(art.title)}</h2>
        <p style="color:var(--text-muted);font-size:0.92rem;margin-bottom:14px;">${escapeHtml(art.excerpt)}</p>
        <p style="color:var(--charcoal);font-size:0.9rem;padding-top:12px;border-top:1px solid var(--border-light);">${escapeHtml(art.body)}</p>
      </article>
    `
      )
      .join("");
  }

  function renderAccountView() {
    const root = document.getElementById("account-root");
    if (!state.customer) {
      root.innerHTML = `
        <div class="checkout-grid" style="max-width:920px;margin:0 auto;">
          <form id="customer-login-form" class="card-panel">
            <h2 style="font-size:1.65rem;color:var(--navy);margin-bottom:14px;">Sign In</h2>
            <div class="form-group">
              <label>Email Address</label>
              <input type="email" id="login-email" class="form-control" required placeholder="you@example.com" />
            </div>
            <div class="form-group">
              <label>Password</label>
              <input type="password" class="form-control" required placeholder="••••••••" />
            </div>
            <button type="submit" class="btn btn-primary btn-full">Sign In</button>
          </form>

          <form id="customer-register-form" class="card-panel">
            <h2 style="font-size:1.65rem;color:var(--navy);margin-bottom:14px;">Create Account</h2>
            <div class="form-group">
              <label>Full Name</label>
              <input type="text" id="reg-name" class="form-control" required placeholder="Your name" />
            </div>
            <div class="form-group">
              <label>Email Address</label>
              <input type="email" id="reg-email" class="form-control" required placeholder="you@example.com" />
            </div>
            <div class="form-group">
              <label>Password</label>
              <input type="password" class="form-control" required placeholder="Create password" />
            </div>
            <button type="submit" class="btn btn-outline btn-full">Create Account</button>
          </form>
        </div>
      `;

      document.getElementById("customer-login-form").onsubmit = (e) => {
        e.preventDefault();
        const email = document.getElementById("login-email").value.trim();
        state.customer = { name: email.split("@")[0], email, address: "" };
        saveState();
        renderAccountView();
        showToast("Signed in to your ZHARA client account.");
      };
      document.getElementById("customer-register-form").onsubmit = (e) => {
        e.preventDefault();
        state.customer = {
          name: document.getElementById("reg-name").value.trim(),
          email: document.getElementById("reg-email").value.trim(),
          address: ""
        };
        saveState();
        renderAccountView();
        showToast("Welcome to ZHARA! Your account is ready.");
      };
      return;
    }

    const wishlistItems = state.products.filter((p) => state.wishlist.includes(p.id));
    root.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;">
        <div>
          <h2 style="font-size:1.85rem;color:var(--navy);">Welcome, ${escapeHtml(state.customer.name)}</h2>
          <span style="font-size:0.86rem;color:var(--text-muted);">${escapeHtml(state.customer.email)}</span>
        </div>
        <button type="button" id="customer-logout-btn" class="btn btn-outline btn-sm">Sign Out</button>
      </div>

      <div class="checkout-grid">
        <div class="card-panel">
          <h3 style="font-size:1.45rem;color:var(--navy);margin-bottom:14px;">Order History &amp; Tracking</h3>
          ${
            state.orders.length === 0
              ? `<p style="color:var(--text-muted);font-size:0.9rem;">No orders placed yet. Explore the collection to place your first order.</p>`
              : state.orders
                  .map(
                    (o) => `
                <div style="padding:14px 0;border-bottom:1px solid var(--border-light);">
                  <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
                    <strong style="color:var(--navy);">${o.id}</strong>
                    <span class="status-pill">${escapeHtml(o.fulfillmentStatus)}</span>
                  </div>
                  <div style="font-size:0.82rem;color:var(--text-muted);">
                    ${o.createdAt} &bull; Payment: ${escapeHtml(o.paymentStatus)} &bull; Total: <strong>${formatMoney(o.total)}</strong>
                  </div>
                </div>
              `
                  )
                  .join("")
          }
        </div>

        <div class="card-panel">
          <h3 style="font-size:1.45rem;color:var(--navy);margin-bottom:14px;">Saved Address &amp; Profile</h3>
          <form id="save-address-form">
            <div class="form-group">
              <label>Default Delivery Address</label>
              <textarea id="cust-saved-addr" class="form-control" rows="2" placeholder="Enter your preferred delivery address">${escapeHtml(state.customer.address || "")}</textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-sm">Save Address</button>
          </form>
        </div>
      </div>

      <div style="margin-top:44px;">
        <h3 style="font-size:1.65rem;color:var(--navy);margin-bottom:20px;">My Wishlist (${wishlistItems.length})</h3>
        ${
          wishlistItems.length === 0
            ? `<p style="color:var(--text-muted);">Tap the heart icon on any product to save it here.</p>`
            : `<div class="product-grid">${wishlistItems.map(renderProductCard).join("")}</div>`
        }
      </div>
    `;

    document.getElementById("customer-logout-btn").onclick = () => {
      state.customer = null;
      saveState();
      renderAccountView();
    };
    document.getElementById("save-address-form").onsubmit = (e) => {
      e.preventDefault();
      state.customer.address = document.getElementById("cust-saved-addr").value.trim();
      saveState();
      showToast("Saved delivery address updated.");
    };
  }

  // ========================================================================
  // OWNER ADMIN DASHBOARD
  // ========================================================================
  let activeAdminTab = "overview";

  function renderAdminView() {
    const root = document.getElementById("admin-root");
    const logoutBtn = document.getElementById("admin-logout-btn");

    if (!state.adminAuthenticated) {
      logoutBtn.classList.add("hidden");
      root.innerHTML = `
        <form id="admin-login-form" class="card-panel" style="max-width:440px;margin:0 auto;">
          <span class="eyebrow">Restricted Owner Access</span>
          <h2 style="font-size:1.75rem;color:var(--navy);margin-bottom:10px;">Admin Sign In</h2>
          <p style="font-size:0.85rem;color:var(--text-muted);margin-bottom:18px;">
            Owner Passkey: <strong>ZHARA2026</strong>
          </p>
          <div class="form-group">
            <label for="admin-passkey">Owner Passkey</label>
            <input type="password" id="admin-passkey" class="form-control" required placeholder="Enter ZHARA2026" />
          </div>
          <button type="submit" class="btn btn-primary btn-full">Unlock Dashboard</button>
        </form>
      `;
      document.getElementById("admin-login-form").onsubmit = (e) => {
        e.preventDefault();
        if (document.getElementById("admin-passkey").value.trim() === "ZHARA2026") {
          state.adminAuthenticated = true;
          saveState();
          renderAdminView();
          showToast("Admin Dashboard unlocked.");
        } else {
          showToast("Incorrect passkey. Use ZHARA2026.");
        }
      };
      return;
    }

    logoutBtn.classList.remove("hidden");
    logoutBtn.onclick = () => {
      state.adminAuthenticated = false;
      saveState();
      renderAdminView();
    };

    const totalRevenue = state.orders.reduce((s, o) => s + o.total, 0);
    const lowStockCount = state.products.filter((p) => p.stock <= 5).length;

    root.innerHTML = `
      <div class="tabs-bar">
        <button type="button" class="tab-btn ${activeAdminTab === "overview" ? "active" : ""}" data-admin-tab="overview">Analytics</button>
        <button type="button" class="tab-btn ${activeAdminTab === "products" ? "active" : ""}" data-admin-tab="products">Products &amp; Stock (${state.products.length})</button>
        <button type="button" class="tab-btn ${activeAdminTab === "categories" ? "active" : ""}" data-admin-tab="categories">Categories (${state.categories.length})</button>
        <button type="button" class="tab-btn ${activeAdminTab === "orders" ? "active" : ""}" data-admin-tab="orders">Orders (${state.orders.length})</button>
        <button type="button" class="tab-btn ${activeAdminTab === "customers" ? "active" : ""}" data-admin-tab="customers">Customers</button>
        <button type="button" class="tab-btn ${activeAdminTab === "promos" ? "active" : ""}" data-admin-tab="promos">Promo Codes</button>
        <button type="button" class="tab-btn ${activeAdminTab === "journal" ? "active" : ""}" data-admin-tab="journal">Journal / Blog</button>
        <button type="button" class="tab-btn ${activeAdminTab === "settings" ? "active" : ""}" data-admin-tab="settings">Store &amp; Payments</button>
      </div>
      <div id="admin-tab-content"></div>
    `;

    root.querySelectorAll("[data-admin-tab]").forEach((btn) => {
      btn.onclick = () => {
        activeAdminTab = btn.dataset.adminTab;
        renderAdminView();
      };
    });

    const tabContent = document.getElementById("admin-tab-content");

    if (activeAdminTab === "overview") {
      tabContent.innerHTML = `
        <div class="kpi-grid">
          <div class="kpi-card">
            <span style="font-size:0.76rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--text-muted);">Recorded Order Volume</span>
            <div class="kpi-value">${formatMoney(totalRevenue)}</div>
          </div>
          <div class="kpi-card">
            <span style="font-size:0.76rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--text-muted);">Total Orders</span>
            <div class="kpi-value">${state.orders.length}</div>
          </div>
          <div class="kpi-card">
            <span style="font-size:0.76rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--text-muted);">Active Catalogue Items</span>
            <div class="kpi-value">${state.products.length}</div>
          </div>
          <div class="kpi-card">
            <span style="font-size:0.76rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--text-muted);">Low Stock Alerts (&le;5)</span>
            <div class="kpi-value" style="color:${lowStockCount > 0 ? "var(--warning)" : "var(--success)"};">${lowStockCount}</div>
          </div>
        </div>
        <div class="card-panel">
          <h3 style="font-size:1.45rem;color:var(--navy);margin-bottom:10px;">Store Catalogue Controls</h3>
          <p style="font-size:0.9rem;color:var(--text-muted);margin-bottom:16px;">
            All 18 product photos from <code>images/</code> are active. You can edit prices, stock levels, or upload additional images in <strong>Products &amp; Stock</strong>.
          </p>
          <button type="button" class="btn btn-danger btn-sm" id="reset-demo-store-btn">Reload Default 18-Product Catalogue</button>
        </div>
      `;
      document.getElementById("reset-demo-store-btn").onclick = () => {
        localStorage.removeItem(STORAGE_KEY);
        state = structuredClone(DEFAULT_STATE);
        state.adminAuthenticated = true;
        saveState();
        updateHeaderBadges();
        renderAdminView();
        showToast("Catalogue reloaded with all 18 real product images.");
      };
    } else if (activeAdminTab === "products") {
      tabContent.innerHTML = `
        <div class="checkout-grid">
          <form id="admin-add-product-form" class="card-panel">
            <h3 style="font-size:1.5rem;color:var(--navy);margin-bottom:16px;">Add / Edit Product</h3>
            <input type="hidden" id="adm-prod-id" />
            <div class="form-group">
              <label>Product Name *</label>
              <input type="text" id="adm-prod-name" class="form-control" required placeholder="e.g. Velvet Rose Eau de Parfum" />
            </div>
            <div class="form-grid-2">
              <div class="form-group">
                <label>Category *</label>
                <select id="adm-prod-cat" class="form-control">
                  ${state.categories.map((c) => `<option value="${escapeHtml(c.name)}">${escapeHtml(c.name)}</option>`).join("")}
                </select>
              </div>
              <div class="form-group">
                <label>Stock Quantity *</label>
                <input type="number" id="adm-prod-stock" class="form-control" required min="0" value="10" />
              </div>
            </div>
            <div class="form-grid-2">
              <div class="form-group">
                <label>Selling Price (${state.settings.currency}) *</label>
                <input type="number" id="adm-prod-price" class="form-control" required min="0" placeholder="25000" />
              </div>
              <div class="form-group">
                <label>Original Price (Discount Comparison)</label>
                <input type="number" id="adm-prod-orig" class="form-control" min="0" placeholder="30000" />
              </div>
            </div>
            <div class="form-group">
              <label>Variants (comma-separated)</label>
              <input type="text" id="adm-prod-variants" class="form-control" placeholder="50ml, 100ml" />
            </div>
            <div class="form-group">
              <label>Upload Product Photos (Multiple supported)</label>
              <input type="file" id="adm-prod-files" class="form-control" accept="image/*" multiple />
            </div>
            <div class="form-group">
              <label>Description *</label>
              <textarea id="adm-prod-desc" class="form-control" rows="3" required placeholder="Notes, materials, dimensions, or care details"></textarea>
            </div>
            <div style="display:flex;gap:16px;margin-bottom:16px;font-size:0.86rem;">
              <label><input type="checkbox" id="adm-prod-new" checked /> New Arrival</label>
              <label><input type="checkbox" id="adm-prod-best" /> Bestseller</label>
            </div>
            <button type="submit" class="btn btn-primary btn-full">Save Product</button>
          </form>

          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Photo</th><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr>
              </thead>
              <tbody>
                ${state.products
                  .map(
                    (p) => `
                  <tr>
                    <td><img src="${escapeHtml(p.images[0] || "images/the-iconic.jpg")}" alt="${escapeHtml(p.name)}" style="width:44px;height:44px;object-fit:cover;border-radius:4px;" /></td>
                    <td><strong>${escapeHtml(p.name)}</strong></td>
                    <td>${escapeHtml(p.category)}</td>
                    <td>${formatMoney(p.price)}</td>
                    <td>${p.stock}</td>
                    <td style="display:flex;gap:6px;">
                      <button type="button" class="btn btn-outline btn-sm" data-edit-prod="${p.id}">Edit</button>
                      <button type="button" class="btn btn-danger btn-sm" data-del-prod="${p.id}">Delete</button>
                    </td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;

      document.getElementById("admin-add-product-form").onsubmit = async (e) => {
        e.preventDefault();
        const editId = document.getElementById("adm-prod-id").value;
        const files = document.getElementById("adm-prod-files").files;
        const uploadedImages = [];
        for (const file of files) {
          const dataUrl = await new Promise((res) => {
            const reader = new FileReader();
            reader.onload = () => res(reader.result);
            reader.readAsDataURL(file);
          });
          uploadedImages.push(dataUrl);
        }

        const existing = editId ? state.products.find((x) => x.id === editId) : null;
        const payload = {
          id: editId || "prod-" + Date.now(),
          sku: existing ? existing.sku : "ZHR-" + Math.floor(100 + Math.random() * 900),
          name: document.getElementById("adm-prod-name").value.trim(),
          category: document.getElementById("adm-prod-cat").value,
          price: Number(document.getElementById("adm-prod-price").value),
          originalPrice: Number(document.getElementById("adm-prod-orig").value) || null,
          stock: Number(document.getElementById("adm-prod-stock").value),
          variants: document
            .getElementById("adm-prod-variants")
            .value.split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          description: document.getElementById("adm-prod-desc").value.trim(),
          isNew: document.getElementById("adm-prod-new").checked,
          isBestseller: document.getElementById("adm-prod-best").checked,
          images: uploadedImages.length ? uploadedImages : existing ? existing.images : ["images/the-iconic.jpg"]
        };

        if (existing) Object.assign(existing, payload);
        else state.products.unshift(payload);

        saveState();
        renderAdminView();
        showToast("Product saved and live on storefront.");
      };

      tabContent.querySelectorAll("[data-edit-prod]").forEach((btn) => {
        btn.onclick = () => {
          const p = state.products.find((x) => x.id === btn.dataset.editProd);
          if (!p) return;
          document.getElementById("adm-prod-id").value = p.id;
          document.getElementById("adm-prod-name").value = p.name;
          document.getElementById("adm-prod-cat").value = p.category;
          document.getElementById("adm-prod-price").value = p.price;
          document.getElementById("adm-prod-orig").value = p.originalPrice || "";
          document.getElementById("adm-prod-stock").value = p.stock;
          document.getElementById("adm-prod-variants").value = (p.variants || []).join(", ");
          document.getElementById("adm-prod-desc").value = p.description;
          document.getElementById("adm-prod-new").checked = p.isNew;
          document.getElementById("adm-prod-best").checked = p.isBestseller;
          showToast(`Loaded "${p.name}" into editor.`);
        };
      });

      tabContent.querySelectorAll("[data-del-prod]").forEach((btn) => {
        btn.onclick = () => {
          state.products = state.products.filter((x) => x.id !== btn.dataset.delProd);
          saveState();
          renderAdminView();
          showToast("Product removed.");
        };
      });
    } else if (activeAdminTab === "categories") {
      tabContent.innerHTML = `
        <div class="checkout-grid">
          <form id="add-cat-form" class="card-panel">
            <h3 style="font-size:1.45rem;color:var(--navy);margin-bottom:14px;">Add Category</h3>
            <div class="form-group">
              <label>Category Name *</label>
              <input type="text" id="new-cat-name" class="form-control" required placeholder="e.g. Gift Sets" />
            </div>
            <div class="form-group">
              <label>Short Description</label>
              <input type="text" id="new-cat-desc" class="form-control" placeholder="Curated combinations for special occasions" />
            </div>
            <button type="submit" class="btn btn-primary">Add Category</button>
          </form>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Name</th><th>Description</th><th>Action</th></tr></thead>
              <tbody>
                ${state.categories
                  .map(
                    (c, i) => `
                  <tr>
                    <td><strong>${escapeHtml(c.name)}</strong></td>
                    <td>${escapeHtml(c.description || "")}</td>
                    <td><button type="button" class="btn btn-danger btn-sm" data-del-cat="${i}">Delete</button></td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
      document.getElementById("add-cat-form").onsubmit = (e) => {
        e.preventDefault();
        const name = document.getElementById("new-cat-name").value.trim();
        state.categories.push({
          id: "cat-" + Date.now(),
          name,
          slug: name.toLowerCase().replace(/\s+/g, "-"),
          description: document.getElementById("new-cat-desc").value.trim()
        });
        saveState();
        renderAdminView();
        showToast("Category added.");
      };
      tabContent.querySelectorAll("[data-del-cat]").forEach((btn) => {
        btn.onclick = () => {
          state.categories.splice(Number(btn.dataset.delCat), 1);
          saveState();
          renderAdminView();
        };
      });
    } else if (activeAdminTab === "orders") {
      tabContent.innerHTML = `
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Order ID</th><th>Customer</th><th>Total</th><th>Payment Status</th><th>Fulfillment Status</th></tr>
            </thead>
            <tbody>
              ${
                state.orders.length === 0
                  ? `<tr><td colspan="5" style="text-align:center;padding:32px;color:var(--text-muted);">No orders placed yet.</td></tr>`
                  : state.orders
                      .map(
                        (o, idx) => `
                    <tr>
                      <td><strong>${o.id}</strong><br/><small>${o.createdAt}</small></td>
                      <td>${escapeHtml(o.customerName)}<br/><small>${escapeHtml(o.phone)} &bull; ${escapeHtml(o.city)}, ${escapeHtml(o.state)}</small></td>
                      <td><strong>${formatMoney(o.total)}</strong></td>
                      <td>
                        <select class="form-control" data-order-pay="${idx}">
                          <option ${o.paymentStatus.startsWith("Pending") ? "selected" : ""}>Pending Server Verification</option>
                          <option ${o.paymentStatus.startsWith("Awaiting") ? "selected" : ""}>Awaiting Bank Transfer Verification</option>
                          <option ${o.paymentStatus === "Paid (Verified)" ? "selected" : ""}>Paid (Verified)</option>
                        </select>
                      </td>
                      <td>
                        <select class="form-control" data-order-status="${idx}">
                          <option ${o.fulfillmentStatus === "Order Placed" ? "selected" : ""}>Order Placed</option>
                          <option ${o.fulfillmentStatus === "Packed with Care" ? "selected" : ""}>Packed with Care</option>
                          <option ${o.fulfillmentStatus === "Out for Delivery" ? "selected" : ""}>Out for Delivery</option>
                          <option ${o.fulfillmentStatus === "Delivered" ? "selected" : ""}>Delivered</option>
                          <option ${o.fulfillmentStatus === "Cancelled" ? "selected" : ""}>Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  `
                      )
                      .join("")
              }
            </tbody>
          </table>
        </div>
      `;
      tabContent.querySelectorAll("[data-order-pay]").forEach((sel) => {
        sel.onchange = () => {
          state.orders[Number(sel.dataset.orderPay)].paymentStatus = sel.value;
          saveState();
          showToast("Order payment status updated.");
        };
      });
      tabContent.querySelectorAll("[data-order-status]").forEach((sel) => {
        sel.onchange = () => {
          state.orders[Number(sel.dataset.orderStatus)].fulfillmentStatus = sel.value;
          saveState();
          showToast("Order fulfillment status updated.");
        };
      });
    } else if (activeAdminTab === "customers") {
      const customerMap = new Map();
      if (state.customer) {
        customerMap.set(state.customer.email, {
          name: state.customer.name,
          email: state.customer.email,
          phone: "Registered Account",
          location: state.customer.address || "—",
          ordersCount: 0
        });
      }
      state.orders.forEach((o) => {
        const existing = customerMap.get(o.email) || {
          name: o.customerName,
          email: o.email,
          phone: o.phone,
          location: `${o.city}, ${o.state}`,
          ordersCount: 0
        };
        existing.ordersCount += 1;
        customerMap.set(o.email, existing);
      });
      const customers = Array.from(customerMap.values());
      tabContent.innerHTML = `
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Customer Name</th><th>Email</th><th>Phone</th><th>Location</th><th>Orders</th></tr></thead>
            <tbody>
              ${
                customers.length === 0
                  ? `<tr><td colspan="5" style="text-align:center;padding:32px;color:var(--text-muted);">No customer records yet.</td></tr>`
                  : customers
                      .map(
                        (c) => `
                    <tr>
                      <td><strong>${escapeHtml(c.name)}</strong></td>
                      <td>${escapeHtml(c.email)}</td>
                      <td>${escapeHtml(c.phone)}</td>
                      <td>${escapeHtml(c.location)}</td>
                      <td>${c.ordersCount}</td>
                    </tr>
                  `
                      )
                      .join("")
              }
            </tbody>
          </table>
        </div>
      `;
    } else if (activeAdminTab === "promos") {
      tabContent.innerHTML = `
        <div class="checkout-grid">
          <form id="add-promo-form" class="card-panel">
            <h3 style="font-size:1.45rem;color:var(--navy);margin-bottom:14px;">Create Promo Code</h3>
            <div class="form-group">
              <label>Code *</label>
              <input type="text" id="new-promo-code" class="form-control" required placeholder="e.g. WELCOME15" style="text-transform:uppercase;" />
            </div>
            <div class="form-grid-2">
              <div class="form-group">
                <label>Discount Type</label>
                <select id="new-promo-type" class="form-control">
                  <option value="percent">Percentage (%)</option>
                  <option value="fixed">Fixed Amount (${state.settings.currency})</option>
                </select>
              </div>
              <div class="form-group">
                <label>Value *</label>
                <input type="number" id="new-promo-val" class="form-control" required min="1" placeholder="15" />
              </div>
            </div>
            <button type="submit" class="btn btn-primary">Add Promo Code</button>
          </form>

          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Code</th><th>Discount</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${state.promoCodes
                  .map(
                    (c, i) => `
                  <tr>
                    <td><strong>${escapeHtml(c.code)}</strong></td>
                    <td>${c.type === "percent" ? `${c.value}%` : formatMoney(c.value)}</td>
                    <td>${c.active ? "Active" : "Paused"}</td>
                    <td><button type="button" class="btn btn-danger btn-sm" data-del-promo="${i}">Remove</button></td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
      document.getElementById("add-promo-form").onsubmit = (e) => {
        e.preventDefault();
        state.promoCodes.push({
          code: document.getElementById("new-promo-code").value.trim().toUpperCase(),
          type: document.getElementById("new-promo-type").value,
          value: Number(document.getElementById("new-promo-val").value),
          active: true
        });
        saveState();
        renderAdminView();
        showToast("Promo code added.");
      };
      tabContent.querySelectorAll("[data-del-promo]").forEach((btn) => {
        btn.onclick = () => {
          state.promoCodes.splice(Number(btn.dataset.delPromo), 1);
          saveState();
          renderAdminView();
        };
      });
    } else if (activeAdminTab === "journal") {
      tabContent.innerHTML = `
        <div class="checkout-grid">
          <form id="add-article-form" class="card-panel">
            <h3 style="font-size:1.45rem;color:var(--navy);margin-bottom:14px;">Publish Journal Article</h3>
            <div class="form-group">
              <label>Category</label>
              <input type="text" id="art-cat" class="form-control" required value="Fragrance Guide" />
            </div>
            <div class="form-group">
              <label>Title *</label>
              <input type="text" id="art-title" class="form-control" required placeholder="Article headline" />
            </div>
            <div class="form-group">
              <label>Summary *</label>
              <input type="text" id="art-excerpt" class="form-control" required placeholder="Short editorial summary" />
            </div>
            <div class="form-group">
              <label>Content *</label>
              <textarea id="art-body" class="form-control" rows="4" required placeholder="Write your guide or styling tip"></textarea>
            </div>
            <button type="submit" class="btn btn-primary">Publish Article</button>
          </form>
          <div class="card-panel">
            <h3 style="font-size:1.45rem;color:var(--navy);margin-bottom:14px;">Published Articles</h3>
            ${state.articles
              .map(
                (a, i) => `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--border-light);">
                <div><strong>${escapeHtml(a.title)}</strong><br/><small>${escapeHtml(a.category)}</small></div>
                <button type="button" class="btn btn-danger btn-sm" data-del-art="${i}">Delete</button>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;
      document.getElementById("add-article-form").onsubmit = (e) => {
        e.preventDefault();
        state.articles.unshift({
          id: "art-" + Date.now(),
          category: document.getElementById("art-cat").value.trim(),
          title: document.getElementById("art-title").value.trim(),
          date: new Date().toLocaleDateString(),
          excerpt: document.getElementById("art-excerpt").value.trim(),
          body: document.getElementById("art-body").value.trim()
        });
        saveState();
        renderAdminView();
        showToast("Journal article published.");
      };
      tabContent.querySelectorAll("[data-del-art]").forEach((btn) => {
        btn.onclick = () => {
          state.articles.splice(Number(btn.dataset.delArt), 1);
          saveState();
          renderAdminView();
        };
      });
    } else if (activeAdminTab === "settings") {
      const s = state.settings;
      tabContent.innerHTML = `
        <form id="store-settings-form" class="card-panel" style="max-width:780px;">
          <h3 style="font-size:1.55rem;color:var(--navy);margin-bottom:18px;">Storefront, WhatsApp &amp; Payment Configuration</h3>
          <div class="form-group">
            <label>Announcement Bar Message</label>
            <input type="text" id="set-announcement" class="form-control" value="${escapeHtml(s.announcement)}" />
          </div>
          <div class="form-grid-2">
            <div class="form-group">
              <label>WhatsApp Business Number (with country code)</label>
              <input type="text" id="set-wa" class="form-control" value="${escapeHtml(s.whatsappNumber)}" placeholder="+2348000000000" />
            </div>
            <div class="form-group">
              <label>Store Contact Email</label>
              <input type="email" id="set-email" class="form-control" value="${escapeHtml(s.storeEmail)}" />
            </div>
          </div>
          <div class="form-grid-2">
            <div class="form-group">
              <label>Flat Delivery Fee (${s.currency})</label>
              <input type="number" id="set-shipping" class="form-control" value="${s.shippingFee}" />
            </div>
            <div class="form-group">
              <label>Paystack Public Key (pk_test_... or pk_live_...)</label>
              <input type="text" id="set-paystack" class="form-control" value="${escapeHtml(s.paystackPublicKey)}" placeholder="pk_test_..." />
            </div>
          </div>
          <div class="form-group">
            <label><input type="checkbox" id="set-manual-bank" ${s.enableManualTransfer ? "checked" : ""} /> Enable Manual Bank Transfer at Checkout</label>
          </div>
          <div class="form-grid-2">
            <div class="form-group">
              <label>Bank Name</label>
              <input type="text" id="set-bank-name" class="form-control" value="${escapeHtml(s.bankName)}" />
            </div>
            <div class="form-group">
              <label>Account Number</label>
              <input type="text" id="set-bank-num" class="form-control" value="${escapeHtml(s.bankAccountNumber)}" />
            </div>
          </div>
          <div class="form-group">
            <label>About Page — Story Narrative</label>
            <textarea id="set-about-p2" class="form-control" rows="3">${escapeHtml(s.aboutStoryP2)}</textarea>
          </div>
          <button type="submit" class="btn btn-primary">Save Store Settings</button>
        </form>
      `;
      document.getElementById("store-settings-form").onsubmit = (e) => {
        e.preventDefault();
        state.settings.announcement = document.getElementById("set-announcement").value.trim();
        state.settings.whatsappNumber = document.getElementById("set-wa").value.trim();
        state.settings.storeEmail = document.getElementById("set-email").value.trim();
        state.settings.shippingFee = Number(document.getElementById("set-shipping").value) || 0;
        state.settings.paystackPublicKey = document.getElementById("set-paystack").value.trim();
        state.settings.enableManualTransfer = document.getElementById("set-manual-bank").checked;
        state.settings.bankName = document.getElementById("set-bank-name").value.trim();
        state.settings.bankAccountNumber = document.getElementById("set-bank-num").value.trim();
        state.settings.aboutStoryP2 = document.getElementById("set-about-p2").value.trim();
        saveState();
        applySettingsToDOM();
        showToast("Store settings updated across the website.");
      };
    }
  }

  // Global Delegated Events
  document.addEventListener("click", (e) => {
    const routeEl = e.target.closest("[data-route]");
    if (routeEl) {
      e.preventDefault();
      navigateTo(routeEl.dataset.route);
      return;
    }

    const viewProdEl = e.target.closest("[data-view-product]");
    if (viewProdEl) {
      navigateTo("product", viewProdEl.dataset.viewProduct);
      return;
    }

    const quickAddEl = e.target.closest("[data-quick-add]");
    if (quickAddEl) {
      addToCart(quickAddEl.dataset.quickAdd);
      return;
    }

    const wishEl = e.target.closest("[data-toggle-wishlist]");
    if (wishEl) {
      const id = wishEl.dataset.toggleWishlist;
      const idx = state.wishlist.indexOf(id);
      if (idx >= 0) {
        state.wishlist.splice(idx, 1);
        showToast("Removed from wishlist.");
      } else {
        state.wishlist.push(id);
        showToast("Saved to your wishlist.");
      }
      saveState();
      updateHeaderBadges();
      if (state.currentRoute === "home") renderHomeSections();
      else if (["shop", "perfumes", "jewellery"].includes(state.currentRoute)) renderShopGrid();
      else if (state.currentRoute === "product") renderProductDetails(id);
      else if (state.currentRoute === "account") renderAccountView();
      return;
    }

    if (e.target.id === "reset-shop-filters") {
      document.getElementById("shop-search-input").value = "";
      document.getElementById("shop-price-filter").value = "all";
      document.getElementById("shop-stock-filter").value = "all";
      renderCategoryPills("All");
      renderShopGrid("All");
    }
  });

  ["shop-search-input", "shop-price-filter", "shop-stock-filter", "shop-sort-select"].forEach((id) => {
    document.getElementById(id).addEventListener("input", () => renderShopGrid());
  });

  document.getElementById("open-cart-btn").onclick = openCartDrawer;
  document.getElementById("close-cart-btn").onclick = closeCartDrawer;
  document.getElementById("continue-shopping-btn").onclick = closeCartDrawer;
  document.getElementById("cart-drawer-backdrop").onclick = (e) => {
    if (e.target.id === "cart-drawer-backdrop") closeCartDrawer();
  };
  document.getElementById("proceed-checkout-btn").onclick = () => {
    closeCartDrawer();
    navigateTo("checkout");
  };

  document.getElementById("apply-promo-btn").onclick = () => {
    const code = document.getElementById("cart-promo-input").value.trim().toUpperCase();
    const found = state.promoCodes.find((p) => p.code === code && p.active);
    if (!found) {
      showToast("Promo code not recognized or inactive.");
      return;
    }
    state.appliedPromo = found.code;
    saveState();
    renderCartDrawer();
    showToast(`Promo code "${found.code}" applied.`);
  };

  document.getElementById("copy-promo-btn").onclick = () => {
    const code = document.getElementById("promo-banner-code").textContent;
    navigator.clipboard?.writeText(code);
    showToast(`Copied promo code: ${code}`);
  };

  document.getElementById("open-mobile-menu").onclick = () => {
    document.getElementById("mobile-nav-drawer").classList.add("open");
  };
  document.getElementById("close-mobile-menu").onclick = () => {
    document.getElementById("mobile-nav-drawer").classList.remove("open");
  };

  document.querySelectorAll(".faq-trigger").forEach((btn) => {
    btn.onclick = () => btn.parentElement.classList.toggle("open");
  });

  document.getElementById("newsletter-form").onsubmit = (e) => {
    e.preventDefault();
    const email = document.getElementById("newsletter-email").value.trim();
    document.getElementById("newsletter-feedback").textContent = `Thank you — ${email} has been added to The ZHARA List.`;
    e.target.reset();
  };

  document.getElementById("contact-form").onsubmit = (e) => {
    e.preventDefault();
    showToast("Your message has been received. ZHARA concierge will respond shortly.");
    e.target.reset();
  };

  // Boot
  applySettingsToDOM();
  updateHeaderBadges();
  renderHomeSections();
})();