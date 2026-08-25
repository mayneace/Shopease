// ================ Dom Element ===================
let profileButton = document.querySelector("#profileBtn");
let profileDropdown = document.querySelector("#profile-dropdown");

let filterDropdown = document.querySelector("#filter-dropdown");
let categories = document.querySelector("#Categories");
let arrow = document.querySelector("#arrow");

let searchInput = document.querySelector("#searchInput");
let emptyState = document.querySelector("#emptyState");

let productDeets = document.querySelector("main");
let loader = document.querySelector("#loading");

// =========== Profile Dropdown =======================
profileButton.addEventListener("click", () => {
  profileDropdown.classList.toggle("scale-y-0");
  profileDropdown.classList.toggle("scale-y-100");
});

// ============== Global Scope =======================
let globalProducts = null;
let currentCategory = "All";
let currentSearch = "";

// =========== Categories Dropdown Toggle ===============
filterDropdown.addEventListener("click", () => {
  categories.classList.toggle("scale-y-0");
  categories.classList.toggle("scale-y-100");

  arrow.classList.toggle("rotate-0");
  arrow.classList.toggle("rotate-180");
});

// ============== Category Selection ====================
categories.addEventListener("click", (event) => {
  if (event.target.tagName === "P") {
    console.log(event);

    let selected = event.target.textContent.trim();
    currentCategory = selected;

    filterDropdown.querySelector("p").textContent = selected;

    categories.classList.toggle("scale-y-0");
    categories.classList.toggle("scale-y-100");

    arrow.classList.toggle("rotate-0");
    arrow.classList.toggle("rotate-180");

    console.log(selected);

    filterAndRender();
  }
});

// ====================== Search Filtering ====================
searchInput.addEventListener("input", (event) => {
  //   console.log(event);
  currentSearch = event.target.value;
  console.log(currentSearch);

  filterAndRender();
});

// ============== Global Scope and Local Scope ================

// =============== Combined Filter and Render =============
function filterAndRender() {
  if (!globalProducts) {
    return;
  }

  let filtered = globalProducts.filter((item) => {
    // Category filtern(case insensitive)
    let matchedCategory = true;
    if (currentCategory !== "All") {
      matchedCategory = item.category
        .toLowerCase()
        .includes(currentCategory.toLowerCase());
    }

    //  Search filter (by title)
    let matchedSearch = true;
    if (currentSearch !== "") {
      matchedSearch = item.title
        .toLowerCase()
        .includes(currentSearch.toLowerCase());
    }

    return matchedCategory && matchedSearch;
  });
  console.log(filtered);

  if (filtered.length === 0) {
    emptyState.classList.remove("hidden");
    productDeets.innerHTML = "";
  } else {
    emptyState.classList.add("hidden");
    productDisplay(filtered);
  }
}

// =================== Fetch Product ========================
// =================== Asychronous Function =================
// "this simply means that the function may take time to fetch coz of poor internet, sp treat specially"

// "AWAIT: means wait here until it fetches, then continue"

// "async" = you place an order
//  "await" = you will wait until the food is ready/arrives
let getApi = async () => {
  let fetchedProducts = await fetch("https://fakestoreapi.com/products");
  let convertedApi = await fetchedProducts.json();
  console.log(convertedApi);
  globalProducts = convertedApi;
  productDisplay(convertedApi);
  loader.classList.add("hidden");
};

getApi();

function productDisplay(allProducts) {
  let eachProduct = allProducts.map((product) => {
    return `<div class"overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition hover:translate-y-1 hover:shadow-lg">
          <div class="flex h-64 items-centre justify-center bg-white p-6">
            <img src="${product.image}" alt="" class="h-full w-full object-contain"/>
          </div>

          <div class="space-y-3 p-5">
            <div class="flex items-start justify-between gap-3 flex-col">
              <p class="line-clamp-2 text-lg font-semibold text-gray-900">${product.title.slice(0, 34)}</p>
              <p class="shrink-0 rounded-full bg-gray-200 px-3 y-1 text-sm font-semibold">$${product.price}</p>
            </div>

            <div class"flex flex-col items-start gap-2">
              <p class="line-clamp-2 text-sm text-gray-500">${product.description}</p>
              <p class"mb-20 inline-flex rounded-full bg-gray-200 px-4 py-1 text-sm font-medium">${product.category}</p>
            </div>
          </div>
          <button class="w-full rounded-xl bg-gray-900 px-4 py-3 font-semibold text-white transition hover:bg-black ">Add to Cart</button>
        </div>`;
  });

  productDeets.innerHTML = eachProduct.join(" ");
}
