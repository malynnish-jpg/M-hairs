(function () {
  "use strict";

  const storage = {
    get: function (key, fallback) {
      try {
        const saved = localStorage.getItem(key);
        return saved === null ? fallback : JSON.parse(saved);
      } catch (error) {
        return fallback;
      }
    },
    set: function (key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (error) {
        // Saving is optional; the page remains usable if browser storage is blocked.
      }
    }
  };

  let savedIds = storage.get("savedIds", []);
  if (!Array.isArray(savedIds)) {
    savedIds = [];
  }

  document.title = STARTUP.name + " | Find your hair person";
  document.getElementById("brand-name").lastElementChild.textContent = STARTUP.name;

  function showView() {
    const requested = (window.location.hash || "#home").slice(1);
    const views = document.querySelectorAll("[data-view]");
    const exists = Array.prototype.some.call(views, function (view) {
      return view.id === requested;
    });
    const current = exists ? requested : "home";

    views.forEach(function (view) {
      view.hidden = view.id !== current;
    });

    document.querySelectorAll("nav a").forEach(function (link) {
      if (link.getAttribute("href") === "#" + current) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    window.scrollTo(0, 0);
  }

  const grid = document.getElementById("listing-grid");
  const featuredGrid = document.getElementById("featured-stylist-grid");
  const searchBox = document.getElementById("search-box");
  const hairTypeFilter = document.getElementById("hair-type-filter");
  const locationFilter = document.getElementById("location-filter");
  const priceFilter = document.getElementById("price-filter");
  const sortFilter = document.getElementById("sort-filter");
  const emptyMessage = document.getElementById("empty-message");
  const resultsCount = document.getElementById("results-count");
  const savedCount = document.getElementById("saved-count");
  const bookingDialog = document.getElementById("booking-dialog");
  const bookingForm = document.getElementById("booking-form");
  const bookingFields = document.getElementById("booking-fields");
  const bookingConfirmation = document.getElementById("booking-confirmation");
  const bookingService = document.getElementById("booking-service");
  const bookingDate = document.getElementById("booking-date");
  let activeStylist = null;

  function makeTextElement(tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) {
      element.className = className;
    }
    element.textContent = text;
    return element;
  }

  function makeCard(item) {
    const card = document.createElement("article");
    card.className = "stylist-card";

    const portrait = document.createElement("div");
    portrait.className = "stylist-portrait " + item.portrait;
    portrait.setAttribute("role", "img");
    portrait.setAttribute("aria-label", "Illustrated placeholder portrait for " + item.name);
    portrait.appendChild(makeTextElement("span", "portrait-initials", item.initials));
    portrait.appendChild(makeTextElement("span", "portrait-flower", "✳"));

    const content = document.createElement("div");
    content.className = "stylist-content";

    const topLine = document.createElement("div");
    topLine.className = "stylist-topline";
    const nameWrap = document.createElement("div");
    nameWrap.className = "stylist-name-wrap";
    nameWrap.appendChild(makeTextElement("h2", "stylist-name", item.name));
    nameWrap.appendChild(makeTextElement("p", "stylist-location", item.location));

    const rating = document.createElement("span");
    rating.className = "rating";
    rating.setAttribute("aria-label", item.rating.toFixed(1) + " out of 5 from " + item.reviews + " reviews");
    rating.textContent = "★ " + item.rating.toFixed(1) + " ";
    rating.appendChild(makeTextElement("small", "", "(" + item.reviews + ")"));
    topLine.append(nameWrap, rating);

    const description = makeTextElement("p", "stylist-bio", item.bio);
    const tags = document.createElement("div");
    tags.className = "specialty-tags";
    item.specialties.forEach(function (specialty) {
      tags.appendChild(makeTextElement("span", "tag", specialty));
    });

    const hairTypes = makeTextElement("p", "hair-types", "Works with: " + item.hairTypes.join(" · "));
    const service = item.services.reduce(function (lowest, current) {
      return current.price < lowest.price ? current : lowest;
    }, item.services[0]);
    const price = makeTextElement("p", "starting-price", "Services from $" + service.price);

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const saveButton = document.createElement("button");
    saveButton.type = "button";
    saveButton.className = "save-button";
    saveButton.setAttribute("aria-pressed", savedIds.indexOf(item.id) !== -1 ? "true" : "false");
    saveButton.setAttribute("aria-label", (savedIds.indexOf(item.id) !== -1 ? "Remove " : "Save ") + item.name);
    saveButton.textContent = savedIds.indexOf(item.id) !== -1 ? "♥ Saved" : "♡ Save";
    saveButton.addEventListener("click", function () {
      toggleSaved(item.id);
    });

    const bookButton = document.createElement("button");
    bookButton.type = "button";
    bookButton.className = "button card-book";
    bookButton.textContent = "Request appointment";
    bookButton.addEventListener("click", function () {
      openBooking(item);
    });

    actions.append(saveButton, bookButton);
    content.append(topLine, description, tags, hairTypes, price, actions);
    card.append(portrait, content);
    return card;
  }

  function toggleSaved(id) {
    if (savedIds.indexOf(id) === -1) {
      savedIds.push(id);
    } else {
      savedIds = savedIds.filter(function (savedId) { return savedId !== id; });
    }
    storage.set("savedIds", savedIds);
    renderListings();
  }

  function listingMatches(item, query, hairType, location, maximumPrice) {
    const searchableText = [
      item.name,
      item.location,
      item.city,
      item.bio,
      item.specialties.join(" "),
      item.hairTypes.join(" "),
      item.services.map(function (service) { return service.name; }).join(" ")
    ].join(" ").toLowerCase();
    const matchesQuery = !query || searchableText.indexOf(query) !== -1;
    const matchesHairType = !hairType || item.hairTypes.indexOf(hairType) !== -1;
    const matchesLocation = !location || (item.location + " " + item.city).toLowerCase().indexOf(location) !== -1;
    const matchesPrice = !maximumPrice || item.services.some(function (service) {
      return service.price <= maximumPrice;
    });
    return matchesQuery && matchesHairType && matchesLocation && matchesPrice;
  }

  function renderListings() {
    const query = searchBox.value.trim().toLowerCase();
    const hairType = hairTypeFilter.value;
    const location = locationFilter.value.trim().toLowerCase();
    const maximumPrice = Number(priceFilter.value) || 0;
    let matches = LISTINGS.filter(function (item) {
      return listingMatches(item, query, hairType, location, maximumPrice);
    });

    if (sortFilter.value === "rating") {
      matches = matches.slice().sort(function (first, second) {
        return second.rating - first.rating || second.reviews - first.reviews;
      });
    } else if (sortFilter.value === "price") {
      matches = matches.slice().sort(function (first, second) {
        const firstPrice = Math.min.apply(null, first.services.map(function (service) { return service.price; }));
        const secondPrice = Math.min.apply(null, second.services.map(function (service) { return service.price; }));
        return firstPrice - secondPrice;
      });
    }

    grid.replaceChildren.apply(grid, matches.map(makeCard));
    featuredGrid.replaceChildren.apply(featuredGrid, LISTINGS.slice(0, 2).map(makeCard));
    emptyMessage.hidden = matches.length > 0;
    resultsCount.textContent = matches.length + (matches.length === 1 ? " stylist to explore" : " stylists to explore");
    savedCount.textContent = savedIds.length === 0
      ? "Save a stylist to keep them on your list on this device."
      : "You’ve saved " + savedIds.length + (savedIds.length === 1 ? " stylist" : " stylists") + " on this device.";
  }

  function openBooking(stylist) {
    activeStylist = stylist;
    document.getElementById("booking-stylist-name").textContent =
      "Send a request preview to " + stylist.name + " in " + stylist.location + ".";
    bookingService.replaceChildren.apply(bookingService, stylist.services.map(function (service) {
      const option = document.createElement("option");
      option.value = service.name;
      option.textContent = service.name + " — $" + service.price;
      return option;
    }));
    bookingFields.hidden = false;
    bookingConfirmation.hidden = true;
    bookingForm.reset();
    bookingDialog.showModal();
  }

  function closeBooking() {
    bookingDialog.close();
  }

  [searchBox, hairTypeFilter, locationFilter, priceFilter, sortFilter].forEach(function (control) {
    control.addEventListener("input", renderListings);
    control.addEventListener("change", renderListings);
  });

  document.getElementById("clear-filters").addEventListener("click", function () {
    searchBox.value = "";
    hairTypeFilter.value = "";
    locationFilter.value = "";
    priceFilter.value = "";
    sortFilter.value = "recommended";
    renderListings();
  });

  document.getElementById("hero-search-form").addEventListener("submit", function (event) {
    event.preventDefault();
    searchBox.value = document.getElementById("hero-query").value;
    hairTypeFilter.value = document.getElementById("hero-hair-type").value;
    locationFilter.value = document.getElementById("hero-location").value;
    priceFilter.value = document.getElementById("hero-budget").value;
    window.location.hash = "explore";
    renderListings();
  });

  document.getElementById("close-booking").addEventListener("click", closeBooking);
  document.getElementById("done-booking").addEventListener("click", closeBooking);

  bookingDate.min = new Date().toISOString().slice(0, 10);
  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!activeStylist || !bookingForm.reportValidity()) {
      return;
    }

    const firstName = document.getElementById("booking-name").value.trim();
    const service = bookingService.value;
    const preferredDate = new Date(bookingDate.value + "T00:00:00").toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
    document.getElementById("confirmation-message").textContent =
      "Your " + service + " request preview for " + activeStylist.name + " on " + preferredDate +
      " is ready, " + firstName + ".";
    bookingFields.hidden = true;
    bookingConfirmation.hidden = false;
  });

  window.addEventListener("hashchange", showView);
  renderListings();
  showView();
})();
