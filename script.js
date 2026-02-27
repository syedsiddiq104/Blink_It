const categories = [
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-12/paan-corner_web.png",
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-2_10.png",
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-3_9.png",
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-4_9.png",
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-5_4.png",
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-6_5.png",
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-7_3.png",
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-8_4.png",
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2025-11/Slice-7-1_0.png",
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-10.png",
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-11.png",
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-12.png",
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-13.png",
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-14.png",
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-15.png",
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-16.png",
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-17.png",
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-18.png",
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-19.png",
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-20.png",
  },
];

const grid = document.getElementById("categoryGrid");

categories.map((category) => {
  const card = document.createElement("div");
  card.className = "category-card";

  card.innerHTML = `
    <img src="${category.image}" alt="">`;

  grid.appendChild(card);
});

const dairyProducts = [
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/24ea07e6-9dd7-4a48-a089-e8d025d06951.png",
    time: "11 Mins",
    productname: "Nandini Pouch Curd",
    gram: "415 g",
    price: 28,
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/d37af8d0-d2dc-4a65-81e1-29ba04c88fd3.png",
    time: "11 Mins",
    productname: "Nandini Shubham Pasteurised Milk",
    gram: "500 ml",
    price: 27,
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/be666ef4-a87d-4ff7-8461-38f3a9682078.png",
    time: "11 Mins",
    productname: "Amul Taaza Homogenised Milk",
    gram: "1 L",
    price: 72,
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/08fb55bf-33cb-4c6d-a0d9-a1512a06ba16.png",
    time: "11 Mins",
    productname: "Nandini GoodLife Toned Milk",
    gram: "1 L",
    price: 55,
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/62f53af6-6b73-4c65-9df1-40021dc711a4.png",
    time: "11 Mins",
    productname: "Amul Butter",
    gram: "100 g",
    price: 52,
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/613787ac-f983-4cfb-b534-e219c8d47b39.png",
    time: "11 Mins",
    productname: "Amul Cheese Slices",
    gram: "200 g",
    price: 125,
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/52377f0e-2ee1-4d3f-a0d6-f34934b71f0f.png",
    time: "11 Mins",
    productname: "Amul Cheese Slices",
    gram: "200 g",
    price: 130,
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/25529619-b3c1-4a8e-9092-eaf06776f8f8.png",
    time: "11 Mins",
    productname: "Amul Cheese Slices",
    gram: "200 g",
    price: 130,
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/d530857b-40c0-4b59-9edf-c9ff49a7e597.png",
    time: "11 Mins",
    productname: "Amul Cheese Slices",
    gram: "200 g",
    price: 130,
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/7c3d2f06-8c13-48d2-a737-766f7965dc0c.png",
    productname: "Amul Cheese Slices",
    gram: "200 g",
    price: 130,
  },
];

const productRow = document.getElementById("productRow");

dairyProducts.map((product) => {
  const card = document.createElement("div");
  card.className = "product-card";

  card.innerHTML = `
    <img src="${product.image}" alt="${product.productname}">
    <p class="delivery">⏱ ${product.time}</p>
    <h4>${product.productname}</h4>
    <p class="grams" >${product.gram} Grams</p>

    <div class="price-row">
      <span class="price">₹${product.price}</span>
      <button class="add-btn">ADD</button>
    </div>
  `;

  productRow.appendChild(card);
});

const snacksProducts = [
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/5ffdaa42-46cd-432a-b060-6dd71352dfa4.png",
    time: "11 Mins",
    productname: "Red Rock Deli Cheddar & Parmesan Risotto Chips",
    gram: "53 g",
    price: 51,
    oldPrice: 60,
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/d37af8d0-d2dc-4a65-81e1-29ba04c88fd3.png",
    time: "11 Mins",
    productname: "DOKi Chicken Jerky (Korean Gochujang)",
    gram: "30 g",
    price: 199,
    oldPrice: null,
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/3eae3870-eb2a-43eb-ad30-967d17f7d691.png",
    time: "11 Mins",
    productname: "Pringles Original Potato Chips",
    gram: "107 g",
    price: 125,
    oldPrice: 145,
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/4ec64b71-d957-4ebd-afbc-abd5b7ba34fe.png",
    time: "11 Mins",
    productname: "Too Yumm Multigrain Chips",
    gram: "90 g",
    price: 35,
    oldPrice: 40,
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/fe70ea27-8ead-446d-be12-f8f8d45c4d0e.png",
    time: "11 Mins",
    productname: "Kurkure Masala Munch",
    gram: "82 g",
    price: 20,
    oldPrice: null,
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/e6154435-bbb6-45bb-963d-728dbef78b74.png",
    time: "11 Mins",
    productname: "Lays Classic Salted Chips",
    gram: "52 g",
    price: 20,
    oldPrice: null,
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/af0c0ce3-e062-4ea6-9a04-5097781adb9b.png",
    time: "11 Mins",
    productname: "Bingo Tedhe Medhe Masala Tadka",
    gram: "90 g",
    price: 30,
    oldPrice: 35,
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/a1d36f9f-631d-4ce7-9560-842d9979c450.png",
    time: "11 Mins",
    productname: "Haldiram's Aloo Bhujia",
    gram: "150 g",
    price: 58,
    oldPrice: 65,
  },
  {
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/bf324463-67d9-41ce-8888-bb5c7f3cb6aa.png",
    time: "11 Mins",
    productname: "Haldiram's Aloo Bhujia",
    gram: "150 g",
    price: 48,
    oldPrice: 65,
  },
];



// const productRows = document.getElementById("snackproduct-row");

// snacksProducts.map((product) => {
//   const card = document.createElement("div");
//   card.className = "product-card";

//   card.innerHTML = `
//     <img src="${product.image}" alt="${product.productname}">
//     <p class="delivery">⏱ ${product.time}</p>
//     <h4>${product.productname}</h4>
//     <p class="grams" >${product.gram} Grams</p>

//     <div class="price-row">
//       <div>
//         <span class="price">₹${product.price}</span>
//         ${product.oldPrice ? `<span class="old-price">₹${product.oldPrice}</span>` : ""}
//       </div>
//       <button class="add-btn">ADD</button>
//     </div>
//   `;
//   snacksRows.appendChild(card);
// });

function renderProducts(dataArray, containerId) {
  const container = document.getElementById(containerId);

  dataArray.map((product) => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
    <img src="${product.image}" alt="${product.productname}">
    <p class="delivery"> ⏱ ${product.time}</p>
    <h4>${product.productname}</h4>
    <p class="grams" >${product.gram} Grams</p>

    <div class="price-row">
      <div>
        <span class="price">₹${product.price}</span>
        ${product.oldPrice ? `<span class="old-price">₹${product.oldPrice}</span>` : ""}
      </div>
      <button class="add-btn">ADD</button>
    </div>
  `;
    container.appendChild(card);
  });
}

renderProducts(snacksProducts, "snacksRows");


const freshners= [
  {
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/8a165649-9050-491d-b77f-2e652f5f47e4.png",
    time: "11 Mins",
    productname: "Rajnigandha Silver Pearl Silver Coated Elaichi",
    gram: "5.75 g",
    price: 60,
    oldPrice: null,
    offer: null
  },
  {
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/4217f86f-cafb-44e7-8afb-6475fd3e64f1.png",
    time: "11 Mins",
    productname: "Perfora Mouth Spray - Instant Fresh Breath",
    gram: "10 ml",
    price: 159,
    oldPrice: null,
    offer: null
  },
  {
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/b7159ab5-6b7c-4cf6-ad64-806789006144.png",
    time: "11 Mins",
    productname: "Impact Sugar Free Mint Candy (Ice Mints)",
    gram: "14 g",
    price: 140,
    oldPrice: null,
    offer: null
  },
  {
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/d37286d5-2122-4fe2-97fa-5a809e8f7d6f.png",
    time: "11 Mins",
    productname: "Chandan Mint Saunf Mouth Freshener",
    gram: "100 g",
    price: 50,
    oldPrice: null,
    offer: null
  },
  {
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/c60b7bdd-555e-440a-913f-f9a08d059d05.png",
    time: "11 Mins",
    productname: "Impact Sugar Free Mint Candy (Strawberry)",
    gram: "14 g",
    price: 150,
    oldPrice: null,
    offer: null
  },
  {
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/f2e268ac-d551-40ce-a708-8f1848d9d858.png",
    time: "11 Mins",
    productname: "GO DESi Kaccha Aam Desi Popz Lollipop",
    gram: "8 pcs",
    price: 50,
    oldPrice: null,
    offer: null
  },
  {
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/6c89dace-778e-41ac-a2bd-84acf26f90c3.png",
    time: "11 Mins",
    productname: "Trident Twist Sugar Free Chewing Gum",
    gram: "26.6 g",
    price: 150,
    oldPrice: null,
    offer: null
  },
  {
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/9702590b-361b-4410-8a0b-a2fcebc44b43.png",
    time: "11 Mins",
    productname: "Trident Twist Sugar Free Chewing Gum",
    gram: "26.6 g",
    price: 150,
    oldPrice: null,
    offer: null
  },
  {
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/0025a573-42a5-4366-bb62-6e54f4e4d4c3.png",
    time: "11 Mins",
    productname: "Trident Twist Sugar Free Chewing Gum",
    gram: "26.6 g",
    price: 150,
    oldPrice: null,
    offer: null
  }
];

renderProducts(freshners, "freshnersRows");
