/**
 * Rose & Crumb — product catalog and product detail page (hash routing: product.html#slug)
 */
(function () {
  const PRODUCTS = [
    {
      slug: "sourdough",
      name: "Sourdough loaf",
      price: "$8.50",
      shortDescription: "Slow-fermented, crackly crust",
      description:
        "Our signature sourdough is cold-proofed for 24 hours for depth of flavor and an open crumb. Baked on stone until the crust sings when you tap it. Perfect for toast, sandwiches, or tearing warm with butter.",
      category: "breads",
      categoryLabel: "Breads",
      images: [
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=900&q=80",
        "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=900&q=80",
        "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=900&q=80",
      ],
    },
    {
      slug: "french-baguette",
      name: "French baguette",
      price: "$5.25",
      shortDescription: "Crisp shell, soft interior",
      description:
        "Classic Parisian-style baguette with a shattering crust and a chewy, airy interior. Best within hours of baking—take home a second for tomorrow’s crostini.",
      category: "breads",
      categoryLabel: "Breads",
      images: [
        "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=900&q=80",
        "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=900&q=80",
      ],
    },
    {
      slug: "chocolate-layer-cake",
      name: "Chocolate layer cake",
      price: "$7 / slice",
      shortDescription: "Slices & whole cakes",
      description:
        "Dark chocolate sponge with silky ganache and a whisper of espresso. Order by the slice at the counter or pre-order whole cakes for birthdays and gatherings.",
      category: "cakes",
      categoryLabel: "Cakes",
      images: [
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900&q=80",
        "https://images.unsplash.com/photo-1606890737304-57a1b8c3b68e?w=900&q=80",
        "https://images.unsplash.com/photo-1586985289686-ca3cf47d3d21?w=900&q=80",
      ],
    },
    {
      slug: "red-velvet-slice",
      name: "Red velvet slice",
      price: "$6.50",
      shortDescription: "Cream cheese frosting",
      description:
        "Moist cocoa-kissed layers with tangy cream cheese frosting. A celebration favorite, available daily by the slice.",
      category: "cakes",
      categoryLabel: "Cakes",
      images: [
        "https://images.unsplash.com/photo-1586985289686-ca3cf47d3d21?w=900&q=80",
        "https://images.unsplash.com/photo-1614707267537-85b4c6d8c421?w=900&q=80",
      ],
    },
    {
      slug: "new-york-cheesecake",
      name: "New York cheesecake",
      price: "$8 / slice",
      shortDescription: "Dense & creamy",
      description:
        "Baked cheesecake with a buttery graham base and vanilla bean finish. Rich but not overly sweet—pairs beautifully with fresh berries.",
      category: "cakes",
      categoryLabel: "Cakes",
      images: [
        "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=900&q=80",
        "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=900&q=80",
      ],
    },
    {
      slug: "carrot-celebration-cake",
      name: "Carrot celebration cake",
      price: "$7.50 / slice",
      shortDescription: "Spiced with walnuts",
      description:
        "Spiced carrot layers, toasted walnuts, and cream cheese frosting. Whole cakes available with 48 hours’ notice.",
      category: "cakes",
      categoryLabel: "Cakes",
      images: [
        "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=900&q=80",
        "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=900&q=80",
      ],
    },
    {
      slug: "butter-croissants",
      name: "Butter croissants",
      price: "$4.25 ea.",
      shortDescription: "Flaky layers, European butter",
      description:
        "Laminated by hand with cultured European butter. Golden outside, honeycombed inside. Arrive early—they go fast.",
      category: "sweets",
      categoryLabel: "Sweets & pastries",
      images: [
        "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=900&q=80",
        "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900&q=80",
        "https://images.unsplash.com/photo-1548848221-0c2e497ed557?w=900&q=80",
      ],
    },
    {
      slug: "cinnamon-morning-buns",
      name: "Cinnamon morning buns",
      price: "$5.50",
      shortDescription: "Weekend special — sells out fast",
      description:
        "Soft brioche spirals with brown sugar cinnamon and a touch of orange zest. Glazed while warm every Saturday and Sunday.",
      category: "sweets",
      categoryLabel: "Sweets & pastries",
      images: [
        "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=900&q=80",
        "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=900&q=80",
      ],
    },
    {
      slug: "raspberry-macarons",
      name: "Raspberry macarons",
      price: "$2.75 ea.",
      shortDescription: "Box of 6 available",
      description:
        "Crisp shells, ganache filling, and real raspberry. Naturally gluten-free. Mix-and-match boxes at the counter.",
      category: "sweets",
      categoryLabel: "Sweets & pastries",
      images: [
        "https://images.unsplash.com/photo-1569864358642-9a169d0d1afc?w=900&q=80",
        "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=900&q=80",
      ],
    },
    {
      slug: "lemon-tart",
      name: "Lemon tart",
      price: "$6.95 / slice",
      shortDescription: "Zesty curd, shortbread shell",
      description:
        "Silky lemon curd in a buttery shell with lightly torched meringue. Bright, not cloying—the perfect afternoon treat.",
      category: "sweets",
      categoryLabel: "Sweets & pastries",
      images: [
        "https://images.unsplash.com/photo-1519915028121-7d3463d20f13?w=900&q=80",
        "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=900&q=80",
      ],
    },
    {
      slug: "glazed-donuts",
      name: "Glazed donuts",
      price: "$3.50 ea.",
      shortDescription: "Yeast-raised, same-day",
      description:
        "Fluffy yeast donuts dipped in vanilla bean glaze. Classic rings and seasonal flavors on weekends.",
      category: "sweets",
      categoryLabel: "Sweets & pastries",
      images: [
        "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=900&q=80",
        "https://images.unsplash.com/photo-1527904324834-3bda86d4cc2a?w=900&q=80",
      ],
    },
    {
      slug: "belgian-truffles",
      name: "Belgian truffles",
      price: "$18 / box",
      shortDescription: "Assorted dark & milk",
      description:
        "Hand-rolled truffles with single-origin chocolate and a dusting of cocoa. Beautiful gift boxes for any occasion.",
      category: "chocolate",
      categoryLabel: "Chocolate",
      images: [
        "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=900&q=80",
        "https://images.unsplash.com/photo-1511381939415-e44015466834?w=900&q=80",
      ],
    },
    {
      slug: "sea-salt-chocolate-bar",
      name: "Sea salt chocolate bar",
      price: "$7.95",
      shortDescription: "70% dark, fleur de sel",
      description:
        "Small-batch dark chocolate sprinkled with flaky sea salt. Snap, savor, repeat.",
      category: "chocolate",
      categoryLabel: "Chocolate",
      images: [
        "https://images.unsplash.com/photo-1481391319762-847712ccbeca?w=900&q=80",
        "https://images.unsplash.com/photo-1614082242765-330c621f7bc7?w=900&q=80",
      ],
    },
    {
      slug: "fudge-brownies",
      name: "Fudge brownies",
      price: "$4.50 ea.",
      shortDescription: "Walnut or plain",
      description:
        "Dense, glossy-topped brownies with Valrhona cocoa. Baked in small batches; still slightly warm in the afternoon.",
      category: "chocolate",
      categoryLabel: "Chocolate",
      images: [
        "https://images.unsplash.com/photo-1607920591413-4ec007e7008a?w=900&q=80",
        "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=900&q=80",
      ],
    },
    {
      slug: "iced-vanilla-latte",
      name: "Iced vanilla latte",
      price: "$5.75",
      shortDescription: "Espresso, cold milk, vanilla",
      description:
        "Double shot of our house espresso over ice with cold milk and real vanilla syrup. Shaken for a silky texture.",
      category: "cold-drinks",
      categoryLabel: "Cold drinks",
      images: [
        "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900&q=80",
        "https://images.unsplash.com/photo-1517701550927-30cf4ba1e365?w=900&q=80",
      ],
    },
    {
      slug: "peach-iced-tea",
      name: "Peach iced tea",
      price: "$4.25",
      shortDescription: "Brewed black tea, fruit notes",
      description:
        "Slow-steeped black tea with natural peach—less sweet than bottled, infinitely more refreshing.",
      category: "cold-drinks",
      categoryLabel: "Cold drinks",
      images: [
        "https://images.unsplash.com/photo-1556679343-c7306c19756b?w=900&q=80",
        "https://images.unsplash.com/photo-1597481499750-3ee0212ecc2d?w=900&q=80",
      ],
    },
    {
      slug: "house-lemonade",
      name: "House lemonade",
      price: "$3.95",
      shortDescription: "Fresh squeezed daily",
      description:
        "Classic lemonade with just enough sugar to balance the zest. Summer in a cup.",
      category: "cold-drinks",
      categoryLabel: "Cold drinks",
      images: [
        "https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9e?w=900&q=80",
        "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=900&q=80",
      ],
    },
    {
      slug: "nitro-cold-brew",
      name: "Nitro cold brew",
      price: "$5.50",
      shortDescription: "Silky, cascading pour",
      description:
        "Slow-steeped cold brew infused with nitrogen for a creamy mouthfeel—no dairy required.",
      category: "cold-drinks",
      categoryLabel: "Cold drinks",
      images: [
        "https://images.unsplash.com/photo-1517701604599-bb29b565dd95?w=900&q=80",
        "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900&q=80",
      ],
    },
    {
      slug: "berry-smoothie",
      name: "Berry smoothie",
      price: "$6.95",
      shortDescription: "Yogurt, mixed berries, honey",
      description:
        "Blended with Greek yogurt, frozen berries, banana, and a touch of honey. Thick enough for a spoon, smooth enough for a straw.",
      category: "cold-drinks",
      categoryLabel: "Cold drinks",
      images: [
        "https://images.unsplash.com/photo-1553530661-6d6cb194d62a?w=900&q=80",
        "https://images.unsplash.com/photo-1505252585461-04db1eb50628?w=900&q=80",
      ],
    },
  ];

  const bySlug = new Map(PRODUCTS.map((p) => [p.slug, p]));

  function getProductBySlug(slug) {
    if (!slug) return null;
    return bySlug.get(slug) || null;
  }

  function initProductPage() {
    const root = document.getElementById("product-page-root");
    if (!root) return;

    const elFound = document.getElementById("product-found");
    const elMissing = document.getElementById("product-missing");
    const elCategory = document.getElementById("product-category");
    const elTitle = document.getElementById("product-title");
    const elPrice = document.getElementById("product-price");
    const elDesc = document.getElementById("product-description");
    const elMainImg = document.getElementById("product-gallery-main-img");
    const btnPrev = document.getElementById("gallery-prev");
    const btnNext = document.getElementById("gallery-next");
    const elDots = document.getElementById("gallery-dots");
    const elGallery = document.querySelector(".product-gallery");

    let current = null;
    let imageIndex = 0;

    function slugFromHash() {
      const h = window.location.hash.replace(/^#/, "");
      return decodeURIComponent(h).trim();
    }

    function renderDots(count) {
      elDots.innerHTML = "";
      for (let i = 0; i < count; i++) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "gallery-dot" + (i === imageIndex ? " is-active" : "");
        b.setAttribute("aria-label", "Show image " + (i + 1) + " of " + count);
        b.addEventListener("click", () => {
          imageIndex = i;
          updateGallery(false);
        });
        elDots.appendChild(b);
      }
    }

    function updateGallery(instant) {
      if (!current || !elMainImg) return;
      const imgs = current.images;
      const idx = ((imageIndex % imgs.length) + imgs.length) % imgs.length;
      imageIndex = idx;

      if (instant) {
        elMainImg.classList.remove("is-fading");
        elMainImg.src = imgs[idx];
        elMainImg.alt = current.name + " — photo " + (idx + 1);
      } else {
        elMainImg.classList.add("is-fading");
        window.setTimeout(() => {
          elMainImg.src = imgs[idx];
          elMainImg.alt = current.name + " — photo " + (idx + 1);
          elMainImg.classList.remove("is-fading");
        }, 160);
      }

      const single = imgs.length <= 1;
      if (elGallery) elGallery.classList.toggle("product-gallery--single", single);
      if (btnPrev) {
        btnPrev.disabled = single;
        btnPrev.hidden = single;
      }
      if (btnNext) {
        btnNext.disabled = single;
        btnNext.hidden = single;
      }
      if (elDots) elDots.hidden = single;

      Array.from(elDots.querySelectorAll(".gallery-dot")).forEach((d, i) => {
        d.classList.toggle("is-active", i === idx);
      });
    }

    function showProduct(p) {
      current = p;
      imageIndex = 0;
      document.title = p.name + " · Rose & Crumb";
      elCategory.textContent = p.categoryLabel;
      elTitle.textContent = p.name;
      elPrice.textContent = p.price;
      elDesc.textContent = p.description;
      elFound.hidden = false;
      elMissing.hidden = true;
      renderDots(p.images.length);
      updateGallery(true);
    }

    function showMissing() {
      current = null;
      document.title = "Product · Rose & Crumb";
      elFound.hidden = true;
      elMissing.hidden = false;
    }

    function applyHash() {
      const slug = slugFromHash();
      const p = getProductBySlug(slug);
      if (p) showProduct(p);
      else showMissing();
    }

    if (btnPrev) {
      btnPrev.addEventListener("click", () => {
        if (!current) return;
        imageIndex -= 1;
        if (imageIndex < 0) imageIndex = current.images.length - 1;
        updateGallery(false);
      });
    }
    if (btnNext) {
      btnNext.addEventListener("click", () => {
        if (!current) return;
        imageIndex += 1;
        if (imageIndex >= current.images.length) imageIndex = 0;
        updateGallery(false);
      });
    }

    window.addEventListener("hashchange", applyHash);
    applyHash();
  }

  window.RoseCrumb = {
    PRODUCTS,
    getProductBySlug,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initProductPage);
  } else {
    initProductPage();
  }
})();
