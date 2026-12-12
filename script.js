var refreshers = [];
var FAV_KEY = "geolens-favorites";
var favOnly = false;

var FLAG_CODES = {
  "pakistan": "pk",
  "japan": "jp",
  "turkiye": "tr",
  "south-korea": "kr",
  "france": "fr",
  "spain": "es",
  "united-states": "us",
  "mexico": "mx",
  "brazil": "br",
  "peru": "pe",
  "egypt": "eg",
  "south-africa": "za",
  "australia": "au",
  "new-zealand": "nz"
};

/* ===== Small helpers ===== */

function regionClass(region) {
  return "region-" + region.toLowerCase().replace(" ", "-");
}

function setText(elId, value) {
  var el = document.getElementById(elId);
  if (el) {
    el.textContent = value;
  }
}

function flagHtml(id, name, sizeClass) {
  var code = FLAG_CODES[id];
  if (!code) return "";
  return '<img class="flag-img ' + sizeClass + '" src="https://flagcdn.com/w80/' + code +
    '.png" alt="Flag of ' + name + '" onerror="this.style.display=\'none\'">';
}

function getRatesMap() {
  var rates = {};
  for (var i = 0; i < countries.length; i++) {
    var c = countries[i];
    if (!rates[c.code]) {
      rates[c.code] = { name: c.currency, rate: c.rate };
    }
  }
  return rates;
}

function findCountry(id) {
  for (var i = 0; i < countries.length; i++) {
    if (countries[i].id === id) return countries[i];
  }
  return null;
}

/* ===== Favorites (saved in the browser) ===== */

function getFavorites() {
  try {
    var raw = localStorage.getItem(FAV_KEY);
    var list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch (e) {
    return [];
  }
}

function saveFavorites(list) {
  try {
    localStorage.setItem(FAV_KEY, JSON.stringify(list));
  } catch (e) {}
}

function isFavorite(id) {
  return getFavorites().indexOf(id) !== -1;
}

function toggleFavorite(id) {
  var list = getFavorites();
  var pos = list.indexOf(id);
  if (pos === -1) {
    list.push(id);
  } else {
    list.splice(pos, 1);
  }
  saveFavorites(list);
}

function updateFavButton(btn, id) {
  var on = isFavorite(id);
  btn.textContent = on ? "♥️" : "♡";
  btn.classList.toggle("active", on);
  btn.setAttribute("aria-label", on ? "Remove from favorites" : "Add to favorites");
}

/* ===== Home page ===== */

var grid = document.getElementById("country-grid");

if (grid) {
  if (typeof countries === "undefined") {
    grid.innerHTML =
      "<p class='note'><strong>data.js did not load.</strong> Make sure <code>data.js</code> is saved in the exact same folder as <code>index.html</code> and has no syntax errors.</p>";
  } else {
    initHomePage();
  }
}

function createCard(c, onFavChange) {
  var wrap = document.createElement("div");
  wrap.className = "card-wrap";

  var card = document.createElement("a");
  card.href = "country.html?id=" + c.id;
  card.className = "card " + regionClass(c.region);
  card.innerHTML =
    "<h2>" + flagHtml(c.id, c.name, "flag-sm") + " " + c.name + "</h2>" +
    "<p>" + c.capital + "</p>" +
    "<span>" + c.region + "</span>";

  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "fav-btn";
  updateFavButton(btn, c.id);
  btn.addEventListener("click", function () {
    toggleFavorite(c.id);
    updateFavButton(btn, c.id);
    if (onFavChange) onFavChange();
  });

  wrap.appendChild(card);
  wrap.appendChild(btn);
  return wrap;
}

function initHomePage() {
  var search = document.getElementById("search");
  var filter = document.getElementById("region-filter");
  var empty = document.getElementById("empty");
  var favBtn = document.getElementById("fav-filter");

  function showCards() {
    var text = search.value.toLowerCase().trim();
    var region = filter.value;
    grid.innerHTML = "";
    var count = 0;

    for (var i = 0; i < countries.length; i++) {
      var c = countries[i];
      var matchesText =
        c.name.toLowerCase().indexOf(text) !== -1 ||
        c.capital.toLowerCase().indexOf(text) !== -1 ||
        c.hero.toLowerCase().indexOf(text) !== -1;
      var matchesRegion = region === "All" || c.region === region;
      var matchesFav = !favOnly || isFavorite(c.id);

      if (matchesText && matchesRegion && matchesFav) {
        grid.appendChild(createCard(c, function () {
          if (favOnly) showCards();
        }));
        count++;
      }
    }

    if (empty) {
      empty.textContent = favOnly
        ? "No favorites yet. Tap the ♡ on a country card to save it."
        : "No countries match your search.";
      empty.hidden = count > 0;
    }
  }

  search.addEventListener("input", showCards);
  filter.addEventListener("change", showCards);

  if (favBtn) {
    favBtn.addEventListener("click", function () {
      favOnly = !favOnly;
      favBtn.classList.toggle("active", favOnly);
      favBtn.textContent = favOnly ? "♥️ Favorites only" : "♡ Favorites";
      showCards();
    });
  }

  showCards();
  setupHomeConverter();
  setupBudgetEstimator();
  setupCompare();
  setupRandomCountry();
}

function setupHomeConverter() {
  var amount = document.getElementById("home-amount");
  var from = document.getElementById("home-from");
  var to = document.getElementById("home-to");
  var result = document.getElementById("home-result");
  if (!amount || !from || !to || !result) return;

  var firstRates = getRatesMap();
  from.innerHTML = "";
  to.innerHTML = "";
  for (var code in firstRates) {
    from.add(new Option(code, code));
    to.add(new Option(code, code));
  }

  var codes = Object.keys(firstRates);
  from.value = firstRates["USD"] ? "USD" : codes[0];
  to.value = firstRates["PKR"] ? "PKR" : (codes[1] || codes[0]);

  function convertHome() {
    var rates = getRatesMap();
    var val = parseFloat(amount.value);
    if (isNaN(val) || val < 0) {
      result.textContent = "Enter an amount of 0 or more.";
      return;
    }
    var ans = (val / rates[from.value].rate) * rates[to.value].rate;
    result.textContent =
      val.toLocaleString() + " " + from.value + " = " +
      ans.toLocaleString(undefined, { maximumFractionDigits: 2 }) + " " + to.value;
  }

  amount.addEventListener("input", convertHome);
  from.addEventListener("change", convertHome);
  to.addEventListener("change", convertHome);
  refreshers.push(convertHome);
  convertHome();
}

function setupBudgetEstimator() {
  var daysInput = document.getElementById("trip-days");
  var budgetInput = document.getElementById("daily-budget");
  var countrySelect = document.getElementById("trip-country");
  var result = document.getElementById("budget-result");
  if (!daysInput || !budgetInput || !countrySelect || !result) return;

  countrySelect.innerHTML = "";
  var defaultId = countries[0].id;
  for (var i = 0; i < countries.length; i++) {
    var c = countries[i];
    countrySelect.add(new Option(c.name + " (" + c.code + ")", c.id));
    if (c.id === "pakistan") {
      defaultId = "pakistan";
    }
  }
  countrySelect.value = defaultId;

  function updateBudget() {
    var rates = getRatesMap();
    var usdRate = rates["USD"] ? rates["USD"].rate : 1;
    var days = parseFloat(daysInput.value);
    var perDay = parseFloat(budgetInput.value);
    if (isNaN(days) || days <= 0 || isNaN(perDay) || perDay < 0) {
      result.textContent = "Enter valid days (1+) and daily budget.";
      return;
    }

    var selected = findCountry(countrySelect.value);
    if (!selected) return;

    var totalUsd = days * perDay;
    var localTotal = (totalUsd / usdRate) * selected.rate;
    result.textContent =
      "Est. Total: $" + totalUsd.toLocaleString(undefined, { maximumFractionDigits: 0 }) +
      " USD ≈ " + localTotal.toLocaleString(undefined, { maximumFractionDigits: 0 }) + " " + selected.code;
  }

  daysInput.addEventListener("input", updateBudget);
  budgetInput.addEventListener("input", updateBudget);
  countrySelect.addEventListener("change", updateBudget);
  refreshers.push(updateBudget);
  updateBudget();
}

function setupCompare() {
  var selA = document.getElementById("compare-a");
  var selB = document.getElementById("compare-b");
  var table = document.getElementById("compare-table");
  if (!selA || !selB || !table) return;

  for (var i = 0; i < countries.length; i++) {
    selA.add(new Option(countries[i].name, countries[i].id));
    selB.add(new Option(countries[i].name, countries[i].id));
  }
  selA.value = findCountry("pakistan") ? "pakistan" : countries[0].id;
  selB.value = findCountry("japan") ? "japan" : countries[1].id;

  function renderCompare() {
    var a = findCountry(selA.value);
    var b = findCountry(selB.value);
    if (!a || !b) return;

    var rates = getRatesMap();
    var usdRate = rates["USD"] ? rates["USD"].rate : 1;

    function hundredUsd(c) {
      var v = (100 / usdRate) * c.rate;
      return v.toLocaleString(undefined, { maximumFractionDigits: 2 }) + " " + c.code;
    }

    var rows = [
      ["Region", a.region, b.region],
      ["Capital", a.capital, b.capital],
      ["Language", a.language, b.language],
      ["Currency", a.currency + " (" + a.code + ")", b.currency + " (" + b.code + ")"],
      ["National hero", a.hero, b.hero],
      ["National day", a.nationalDay, b.nationalDay],
      ["100 USD is about", hundredUsd(a), hundredUsd(b)]
    ];

    var html =
      "<thead><tr><th></th>" +
      "<th>" + flagHtml(a.id, a.name, "flag-sm") + " " + a.name + "</th>" +
      "<th>" + flagHtml(b.id, b.name, "flag-sm") + " " + b.name + "</th>" +
      "</tr></thead><tbody>";

    for (var r = 0; r < rows.length; r++) {
      html += "<tr><th scope='row'>" + rows[r][0] + "</th><td>" + rows[r][1] + "</td><td>" + rows[r][2] + "</td></tr>";
    }

    table.innerHTML = html + "</tbody>";
  }

  selA.addEventListener("change", renderCompare);
  selB.addEventListener("change", renderCompare);
  refreshers.push(renderCompare);
  renderCompare();
}

function setupRandomCountry() {
  var btn = document.getElementById("random-country-btn");
  if (!btn || !countries.length) return;

  btn.addEventListener("click", function () {
    var index = Math.floor(Math.random() * countries.length);
    var chosen = countries[index];
    window.location.href = "country.html?id=" + chosen.id;
  });
}

/* ===== Country page ===== */

var page = document.getElementById("country-page");

if (page && typeof countries !== "undefined") {
  var id = new URLSearchParams(window.location.search).get("id");
  var country = findCountry(id);

  if (!country) {
    page.hidden = true;
    var notFoundEl = document.getElementById("not-found");
    if (notFoundEl) {
      notFoundEl.hidden = false;
    }
  } else {
    document.title = country.name + " — GeoLens";
    setText("c-name", country.name);

    var flagEl = document.getElementById("c-flag");
    if (flagEl) {
      flagEl.innerHTML = flagHtml(country.id, country.name, "flag-lg");
    }

    setText("c-region", country.region);
    var regionEl = document.getElementById("c-region");
    if (regionEl) {
      regionEl.className = "badge " + regionClass(country.region);
    }

    setText("c-about", country.about);
    setText("c-capital", country.capital);
    setText("c-language", country.language);
    setText("c-currency", country.currency + " (" + country.code + ")");
    setText("c-hero", country.hero);
    setText("c-national-day", country.nationalDay);
    setText("c-life", country.life);

    // Blurred background photo in the header
    var heroEl = document.getElementById("country-hero");
    if (heroEl && country.places.length > 0) {
      var firstPlace = country.places[0];
      var heroImg = typeof firstPlace === "string" ? "" : firstPlace.image;
      if (heroImg) {
        heroEl.style.setProperty("--hero-img", 'url("' + heroImg + '")');
      }
    }

    // Favorite button
    var favBtn = document.getElementById("c-fav");
    if (favBtn) {
      updateFavButton(favBtn, country.id);
      favBtn.addEventListener("click", function () {
        toggleFavorite(country.id);
        updateFavButton(favBtn, country.id);
      });
    }

    var list = document.getElementById("c-places");
    if (list) {
      list.innerHTML = "";
      for (var k = 0; k < country.places.length; k++) {
        var place = country.places[k];
        var placeName = typeof place === "string" ? place : place.name;
        var placeImg = typeof place === "string" ? "" : place.image;

        var li = document.createElement("li");
        li.className = "place-card";

        if (placeImg) {
          var imgBox = document.createElement("div");
          imgBox.className = "place-img-box";

          var img = document.createElement("img");
          img.src = placeImg;
          img.alt = placeName;
          if (place.focus) {
            img.style.objectPosition = "center " + place.focus;
          }
          img.addEventListener("error", function () {
            this.alt = "Image not found: " + this.getAttribute("src");
            this.parentElement.style.backgroundColor = "lavenderblush";
          });

          imgBox.appendChild(img);
          li.appendChild(imgBox);
        }

        var p = document.createElement("p");
        p.textContent = placeName;
        li.appendChild(p);

        list.appendChild(li);
      }
    }

    setupConverter(country);
  }
}

function setupConverter(country) {
  var amount = document.getElementById("amount");
  var from = document.getElementById("from-currency");
  var to = document.getElementById("to-currency");
  var result = document.getElementById("result");
  if (!amount || !from || !to || !result) return;

  var firstRates = getRatesMap();

  from.innerHTML = "";
  to.innerHTML = "";
  for (var code in firstRates) {
    from.add(new Option(code + " - " + firstRates[code].name, code));
    to.add(new Option(code + " - " + firstRates[code].name, code));
  }

  from.value = firstRates[country.code] ? country.code : "USD";
  to.value = firstRates["PKR"] && country.code !== "PKR" ? "PKR" : "USD";

  function convert() {
    var rates = getRatesMap();
    var val = parseFloat(amount.value);
    if (isNaN(val) || val < 0) {
      result.textContent = "Enter an amount of 0 or more.";
      return;
    }
    var ans = (val / rates[from.value].rate) * rates[to.value].rate;
    result.textContent =
      val.toLocaleString() + " " + from.value + " = " +
      ans.toLocaleString(undefined, { maximumFractionDigits: 2 }) + " " + to.value;
  }

  amount.addEventListener("input", convert);
  from.addEventListener("change", convert);
  to.addEventListener("change", convert);
  refreshers.push(convert);
  convert();
}

/* ===== Live exchange rates (falls back to the saved rates in data.js) ===== */

function setRateStatus(text) {
  var anchors = ["home-result", "result"];
  for (var i = 0; i < anchors.length; i++) {
    var anchor = document.getElementById(anchors[i]);
    if (!anchor) continue;
    var statusId = anchors[i] + "-status";
    var el = document.getElementById(statusId);
    if (!el) {
      el = document.createElement("p");
      el.id = statusId;
      el.className = "rate-status";
      anchor.parentNode.insertBefore(el, anchor.nextSibling);
    }
    el.textContent = text;
  }
}

function loadLiveRates() {
  if (typeof countries === "undefined") return;
  setRateStatus("Loading live rates...");

  fetch("https://open.er-api.com/v6/latest/USD")
    .then(function (response) {
      if (!response.ok) throw new Error("Bad response");
      return response.json();
    })
    .then(function (data) {
      if (!data || data.result !== "success" || !data.rates) {
        throw new Error("Bad data");
      }
      for (var i = 0; i < countries.length; i++) {
        var live = data.rates[countries[i].code];
        if (live) {
          countries[i].rate = live;
        }
      }
      for (var r = 0; r < refreshers.length; r++) {
        refreshers[r]();
      }
      var day = (data.time_last_update_utc || "").slice(0, 16);
      setRateStatus("Live rates" + (day ? " · updated " + day : ""));
    })
    .catch(function () {
      setRateStatus("Live rates unavailable. Using saved rates.");
    });
}

loadLiveRates();