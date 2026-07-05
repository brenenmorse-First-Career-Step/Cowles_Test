/* =====================================================
   COWLES CUSTOM — CATALOG DATA
   Each product maps 1:1 to a Shopify product. When your
   Shopify store is live, keep `sku` in sync with your
   Shopify SKUs and fill in assets/js/shopify.js.
   ===================================================== */

const CATEGORIES = [
  {id:"chrome", name:"Chrome Molding", art:"strip", img:"assets/img/chrome-front.jpg", blurb:"Bright chrome body molding in six widths, 1/4 in. to 2 in."},
  {id:"problack", name:"Pro-Black Molding", art:"strip", img:"assets/img/tile-problack.jpg", blurb:"Matte black trim for blackout builds, four widths."},
  {id:"carbon", name:"Custom Carbon Fiber", art:"strip", img:"assets/img/carbon-body-lines.jpg", blurb:"Carbon-weave molding, plus the Duet red-stripe accent."},
  {id:"door-edge", name:"Door Edge Guard", art:"edge", img:"assets/img/chrome-window-red.jpg", blurb:"Stop door-edge chips and dings before they start."},
  {id:"rv", name:"RV / Heavy Duty Trim", art:"rv", blurb:"Wide-profile molding built for RVs, trailers and fleets."},
  {id:"specialty", name:"Specialty Products", art:"coil", img:"assets/img/chrome-rear.jpg", blurb:"Install kits, bed rail trim and problem-solvers."}
];

const PRODUCTS = [
  /* ---- Chrome Molding line (real part numbers) ---- */
  {id:"ch1", name:"Chrome Molding — 1/4 in.", meta:"1/4 in. × 20 ft. — Chrome", cat:"chrome", line:"chrome", price:19.99, rating:4.5, reviews:61, art:"strip", img:"assets/img/sw-chrome-1.jpg", sku:"S37740", fit:"universal",
   desc:"Flexible bright chrome molding, 1/4 in. wide in a 20 ft. cut-to-fit roll with pre-applied 3M™ automotive attachment tape. UV protected for a lasting finish, made in the USA. The slimmest profile in the line — perfect for accent lines, grilles, and trunk lids.",
   features:["Cut-to-fit — trims cleanly with scissors","Pre-applied 3M™ automotive attachment tape","UV protected against fading and cracking","Flexible profile follows body curves","Made in the USA"]},
  {id:"ch2", name:"Chrome Molding — 1/2 in.", meta:"1/2 in. × 18 ft. — Chrome", cat:"chrome", line:"chrome", price:24.99, rating:4.5, reviews:54, art:"strip", img:"assets/img/sw-chrome-2.jpg", sku:"S37750", fit:"universal",
   desc:"Flexible bright chrome molding, 1/2 in. wide in a 18 ft. cut-to-fit roll with pre-applied 3M™ automotive attachment tape. UV protected for a lasting finish, made in the USA. A versatile width for wheel wells, window edges and body lines.",
   features:["Cut-to-fit — trims cleanly with scissors","Pre-applied 3M™ automotive attachment tape","UV protected against fading and cracking","Flexible profile follows body curves","Made in the USA"]},
  {id:"ch3", name:"Chrome Molding — 3/4 in.", meta:"3/4 in. × 12 ft. — Chrome", cat:"chrome", line:"chrome", price:29.99, rating:4.5, reviews:47, art:"strip", img:"assets/img/sw-chrome-3.jpg", sku:"S37734", fit:"universal",
   desc:"Flexible bright chrome molding, 3/4 in. wide in a 12 ft. cut-to-fit roll with pre-applied 3M™ automotive attachment tape. UV protected for a lasting finish, made in the USA. The classic side-molding width for sedans and crossovers.",
   features:["Cut-to-fit — trims cleanly with scissors","Pre-applied 3M™ automotive attachment tape","UV protected against fading and cracking","Flexible profile follows body curves","Made in the USA"]},
  {id:"ch4", name:"Chrome Molding — 1 in.", meta:"1 in. × 12 ft. — Chrome", cat:"chrome", line:"chrome", price:32.99, rating:4.5, reviews:39, art:"strip", img:"assets/img/sw-chrome-4.jpg", sku:"S37205", fit:"universal",
   desc:"Flexible bright chrome molding, 1 in. wide in a 12 ft. cut-to-fit roll with pre-applied 3M™ automotive attachment tape. UV protected for a lasting finish, made in the USA. Full-presence side molding with real door-ding protection.",
   features:["Cut-to-fit — trims cleanly with scissors","Pre-applied 3M™ automotive attachment tape","UV protected against fading and cracking","Flexible profile follows body curves","Made in the USA"]},
  {id:"ch5", name:"Chrome Molding — 1-3/8 in.", meta:"1-3/8 in. × 8 ft. — Chrome", cat:"chrome", line:"chrome", price:36.99, rating:4, reviews:26, art:"strip", img:"assets/img/sw-chrome-5.jpg", sku:"S37754", fit:"universal",
   desc:"Flexible bright chrome molding, 1-3/8 in. wide in a 8 ft. cut-to-fit roll with pre-applied 3M™ automotive attachment tape. UV protected for a lasting finish, made in the USA. Wide-profile protection for trucks, vans and SUVs.",
   features:["Cut-to-fit — trims cleanly with scissors","Pre-applied 3M™ automotive attachment tape","UV protected against fading and cracking","Flexible profile follows body curves","Made in the USA"]},
  {id:"ch6", name:"Chrome Molding — 2 in.", meta:"2 in. × 16 ft. — Chrome", cat:"chrome", line:"chrome", price:44.99, rating:4.5, reviews:33, art:"strip", img:"assets/img/sw-chrome-6.jpg", sku:"S38900", fit:"universal",
   desc:"Flexible bright chrome molding, 2 in. wide in a 16 ft. cut-to-fit roll with pre-applied 3M™ automotive attachment tape. UV protected for a lasting finish, made in the USA. Our widest chrome profile — maximum protection and presence.",
   features:["Cut-to-fit — trims cleanly with scissors","Pre-applied 3M™ automotive attachment tape","UV protected against fading and cracking","Flexible profile follows body curves","Made in the USA"]},

  /* ---- Pro-Black Molding line ---- */
  {id:"pb1", name:"Black Trim — 1/4 in.", meta:"1/4 in. × 20 ft. — Matte Black", cat:"problack", line:"problack", price:17.99, rating:4.5, reviews:58, art:"strip", img:"assets/img/sw-problack-1.jpg", sku:"S37522", fit:"universal",
   desc:"Flexible matte black molding, 1/4 in. wide in a 20 ft. cut-to-fit roll with pre-applied 3M™ automotive attachment tape. UV protected for a lasting finish, made in the USA. Slim blackout accent for grilles, badges and body lines.",
   features:["Cut-to-fit — trims cleanly with scissors","Pre-applied 3M™ automotive attachment tape","UV protected against fading and cracking","Flexible profile follows body curves","Made in the USA"]},
  {id:"pb2", name:"Pro-Black Molding — 1/2 in.", meta:"1/2 in. × 18 ft. — Matte Black", cat:"problack", line:"problack", price:22.99, rating:4.5, reviews:49, art:"strip", img:"assets/img/sw-problack-2.jpg", sku:"S37751", fit:"universal",
   desc:"Flexible matte black molding, 1/2 in. wide in a 18 ft. cut-to-fit roll with pre-applied 3M™ automotive attachment tape. UV protected for a lasting finish, made in the USA. Long-lasting durable finish that matches factory blackout packages.",
   features:["Cut-to-fit — trims cleanly with scissors","Pre-applied 3M™ automotive attachment tape","UV protected against fading and cracking","Flexible profile follows body curves","Made in the USA"]},
  {id:"pb3", name:"Pro-Black Molding — 1 in.", meta:"1 in. × 12 ft. — Matte Black", cat:"problack", line:"problack", price:29.99, rating:4.5, reviews:41, art:"strip", img:"assets/img/sw-problack-3.jpg", sku:"S37201", fit:"universal",
   desc:"Flexible matte black molding, 1 in. wide in a 12 ft. cut-to-fit roll with pre-applied 3M™ automotive attachment tape. UV protected for a lasting finish, made in the USA. Full side-molding protection in a stealth matte finish.",
   features:["Cut-to-fit — trims cleanly with scissors","Pre-applied 3M™ automotive attachment tape","UV protected against fading and cracking","Flexible profile follows body curves","Made in the USA"]},
  {id:"pb4", name:"Pro-Black Molding — 2 in.", meta:"2 in. × 16 ft. — Matte Black", cat:"problack", line:"problack", price:42.99, rating:4.5, reviews:28, art:"strip", img:"assets/img/sw-problack-4.jpg", sku:"S38902", fit:"universal",
   desc:"Flexible matte black molding, 2 in. wide in a 16 ft. cut-to-fit roll with pre-applied 3M™ automotive attachment tape. UV protected for a lasting finish, made in the USA. Widest Pro-Black profile for trucks, fleets and RVs.",
   features:["Cut-to-fit — trims cleanly with scissors","Pre-applied 3M™ automotive attachment tape","UV protected against fading and cracking","Flexible profile follows body curves","Made in the USA"]},

  /* ---- Custom Carbon Fiber line ---- */
  {id:"cf1", name:"Custom Carbon Fiber — 1/2 in.", meta:"1/2 in. × 18 ft. — Carbon Style", cat:"carbon", line:"carbon", price:26.99, rating:4.5, reviews:36, art:"strip", img:"assets/img/sw-carbon-1.jpg", gallery:["assets/img/carbon-window-edge.jpg"], sku:"S37755", fit:"universal",
   desc:"Flexible carbon-weave molding, 1/2 in. wide in a 18 ft. cut-to-fit roll with pre-applied 3M™ automotive attachment tape. UV protected for a lasting finish, made in the USA. Interior/exterior rated — windows, bumpers and wheel wells.",
   features:["Cut-to-fit — trims cleanly with scissors","Pre-applied 3M™ automotive attachment tape","UV protected against fading and cracking","Flexible profile follows body curves","Made in the USA"]},
  {id:"cf2", name:"Custom Carbon Fiber — 3/4 in.", meta:"3/4 in. × 12 ft. — Carbon Style", cat:"carbon", line:"carbon", price:31.99, rating:4.5, reviews:31, art:"strip", img:"assets/img/sw-carbon-2.jpg", gallery:["assets/img/carbon-hood-edge.jpg"], sku:"S37200", fit:"universal",
   desc:"Flexible carbon-weave molding, 3/4 in. wide in a 12 ft. cut-to-fit roll with pre-applied 3M™ automotive attachment tape. UV protected for a lasting finish, made in the USA. Easy to apply on wheel wells, window trim and hood edges.",
   features:["Cut-to-fit — trims cleanly with scissors","Pre-applied 3M™ automotive attachment tape","UV protected against fading and cracking","Flexible profile follows body curves","Made in the USA"]},
  {id:"cf3", name:"Custom Carbon Fiber — 1 in.", meta:"1 in. × 12 ft. — Carbon Style", cat:"carbon", line:"carbon", price:36.99, rating:4.5, reviews:27, art:"strip", img:"assets/img/sw-carbon-3.jpg", gallery:["assets/img/carbon-body-lines.jpg"], sku:"S37795", fit:"universal",
   desc:"Flexible carbon-weave molding, 1 in. wide in a 12 ft. cut-to-fit roll with pre-applied 3M™ automotive attachment tape. UV protected for a lasting finish, made in the USA. UV protected side molding with a modern sport texture.",
   features:["Cut-to-fit — trims cleanly with scissors","Pre-applied 3M™ automotive attachment tape","UV protected against fading and cracking","Flexible profile follows body curves","Made in the USA"]},
  {id:"cf4", name:"Duet Carbon Fiber — Red Accent", meta:"1 in. × 12 ft. — Carbon w/ Red Stripe", cat:"carbon", line:"carbon", price:39.99, rating:5, reviews:19, badge:"New", badgeClass:"new", art:"strip", img:"assets/img/sw-carbon-4.jpg", gallery:["assets/img/carbon-mirrors.jpg"], sku:"S37799", fit:"universal",
   desc:"Carbon-weave molding with an integrated red accent stripe — the signature Cowles Custom look. 1 in. wide, 12 ft. cut-to-fit roll with pre-applied 3M™ attachment tape, for wheel wells, mirrors and accent trim.",
   features:["Integrated red accent stripe","Carbon-weave texture finish","Cut-to-fit — trims cleanly with scissors","Pre-applied 3M™ automotive attachment tape","UV protected against fading and cracking","Flexible profile follows body curves","Made in the USA"]},
  {id:"cf5", name:"Custom Carbon Fiber — 2 in.", meta:"2 in. × 16 ft. — Carbon Style", cat:"carbon", line:"carbon", price:46.99, rating:4.5, reviews:22, art:"strip", img:"assets/img/sw-carbon-5.jpg", gallery:["assets/img/carbon-spoiler.jpg"], sku:"S38905", fit:"universal",
   desc:"Flexible carbon-weave molding, 2 in. wide in a 16 ft. cut-to-fit roll with pre-applied 3M™ automotive attachment tape. UV protected for a lasting finish, made in the USA. Widest carbon profile — exterior trim and window trim for trucks and SUVs.",
   features:["Cut-to-fit — trims cleanly with scissors","Pre-applied 3M™ automotive attachment tape","UV protected against fading and cracking","Flexible profile follows body curves","Made in the USA"]},

  /* ---- Door Edge Guard ---- */
  {id:"de1", name:"Door Edge Guard — Clear", meta:"Universal Fit — Clear", cat:"door-edge", price:24.99, rating:4.5, reviews:96, art:"edge", sku:"CC-DEG-CLR", fit:"universal",
   desc:"Invisible protection for your door edges. This clear U-channel guard presses onto the door edge and shields paint from chips and parking-lot dings without changing your vehicle's look.",
   features:["Crystal-clear finish — protection you can't see","Press-on U-channel with internal grip adhesive","Covers 4 door edges on most vehicles","Trims with household scissors","Won't yellow or haze in the sun"]},
  {id:"de2", name:"Door Edge Guard — Black", meta:"Universal Fit — Black", cat:"door-edge", price:22.99, rating:4.5, reviews:112, art:"edge", sku:"CC-DEG-BLK", fit:"universal",
   desc:"Matte black door edge protection that matches factory black trim packages.",
   features:["Matte black finish matches blackout packages","Press-on U-channel design","Covers 4 door edges","Trims with scissors"]},
  {id:"de3", name:"Door Edge Guard — Chrome", meta:"Universal Fit — Chrome", cat:"door-edge", price:26.99, rating:4, reviews:77, art:"edge", img:"assets/img/chrome-window-red.jpg", sku:"CC-DEG-CHR", fit:"universal",
   desc:"Bright chrome door edge guards for a classic detailed look with real protection.",
   features:["Bright chrome-look finish","Press-on U-channel design","Covers 4 door edges","Polish-safe surface"]},

  /* ---- RV / Heavy Duty ---- */
  {id:"rv1", name:"RV Body Molding", meta:"Universal Fit — White", cat:"rv", price:59.99, rating:4.5, reviews:41, badge:"Heavy Duty", badgeClass:"heavy", art:"rv", sku:"CC-RVM-WHT", fit:"rv",
   desc:"Wide-profile molding engineered for RVs, campers and trailers. Replaces cracked or chalked factory trim and seals seams against weather.",
   features:["Extra-wide heavy-duty profile","Bright white gel finish matches RV gelcoat","Screw-cover channel hides fasteners","UV package rated for full-sun storage","Sold in 25 ft. rolls"]},
  {id:"rv2", name:"RV Insert Molding", meta:"Replacement Insert — 1 in. White", cat:"rv", price:29.99, rating:4.5, reviews:52, badge:"Heavy Duty", badgeClass:"heavy", art:"rv", sku:"CC-RVI-1W", fit:"rv",
   desc:"Replacement vinyl insert for standard 1 in. RV screw-channel trim. Refresh chalked, cracked inserts in minutes.",
   features:["Fits standard 1 in. screw channel","Flexible in cold weather — no cracking","UV-stable bright white","25 ft. roll"]},

  /* ---- Specialty ---- */
  {id:"sp1", name:"Molding Installation Kit", meta:"Includes Tape & Primer", cat:"specialty", price:19.99, rating:5, reviews:87, art:"coil", sku:"CC-KIT-01", fit:"universal",
   desc:"Everything you need for a professional-grade install: 3M™ adhesion promoter, surface prep wipes, replacement tape, and a trim tool.",
   features:["3M™ Primer 94 adhesion promoter pen","Isopropyl surface prep wipes","10 ft. replacement 3M™ tape roll","Plastic trim/tuck tool — scratch-free"]},
  {id:"sp2", name:"Universal Trim Adhesive Tape", meta:"3M™ — 20 ft. Roll", cat:"specialty", price:14.99, rating:5, reviews:143, art:"coil", sku:"CC-TAPE-20", fit:"universal",
   desc:"Genuine 3M™ automotive attachment tape for re-mounting trim, emblems and molding.",
   features:["Genuine 3M™ automotive tape","20 ft. x 1/2 in. roll","High initial tack, permanent bond","Interior and exterior rated"]},
  {id:"sp3", name:"Truck Bed Rail Trim", meta:"Trucks — 8 ft. Black", cat:"specialty", price:44.99, rating:4.5, reviews:33, art:"coil", sku:"CC-TBR-8B", fit:"truck",
   desc:"Protect truck bed rails from cargo scrapes and tie-down wear with a tough wraparound trim cap.",
   features:["Fits bed rails on full-size and mid-size trucks","Impact-resistant compound","8 ft. sections — order 2 for both rails","Works with most tonneau covers"]},
  {id:"sp4", name:"Interior Door Sill Guards", meta:"Universal Fit — Black, Set of 4", cat:"specialty", price:27.99, rating:4.5, reviews:36, art:"dash", sku:"CC-DSG-4B", fit:"universal",
   desc:"Protect door sills from boot scuffs and cargo scrapes with low-profile textured guards.",
   features:["Set of 4 — front and rear sills","Textured anti-slip surface","Trims to length","3M™ adhesive backing"]}
];

const LINE_BANNERS = {
  chrome:  {img:"assets/img/line-chrome.jpg",  label:"The full Chrome Molding line — 1/4 in. to 2 in."},
  problack:{img:"assets/img/line-problack.jpg",label:"The full Pro-Black line — 1/4 in. to 2 in."},
  carbon:  {img:"assets/img/line-carbon.jpg",  label:"The full Custom Carbon Fiber line — 1/2 in. to 2 in."}
};

const VEHICLES = {
  years:[2026,2025,2024,2023,2022,2021,2020,2019,2018,2017,2016,2015],
  makes:{
    "Ford":["F-150","Ranger","Explorer","Escape","Bronco"],
    "Chevrolet":["Silverado 1500","Colorado","Equinox","Tahoe","Traverse"],
    "Ram":["1500","2500","ProMaster"],
    "Toyota":["Tacoma","Tundra","RAV4","Camry","4Runner"],
    "Honda":["CR-V","Civic","Accord","Pilot","Ridgeline"],
    "Jeep":["Wrangler","Grand Cherokee","Gladiator","Cherokee"],
    "GMC":["Sierra 1500","Canyon","Yukon","Terrain"],
    "Nissan":["Frontier","Titan","Rogue","Altima"]
  },
  trims:["Base","Sport","Limited","Premium","Off-Road"],
  trucks:["F-150","Ranger","Bronco","Silverado 1500","Colorado","1500","2500","Tacoma","Tundra","4Runner","Ridgeline","Wrangler","Gladiator","Sierra 1500","Canyon","Frontier","Titan"]
};

const VIDEOS = [
  {t:"How to Install Body Side Molding", s:"Step-by-step installation guide", d:"2:35", art:"strip"},
  {t:"Door Edge Guard Installation", s:"Tips for a perfect fit", d:"1:58", art:"edge"},
  {t:"Prep & Install Like a Pro", s:"Surface prep and application", d:"2:47", art:"rv"},
  {t:"RV Molding Installation", s:"Heavy duty install guide", d:"3:12", art:"rv"},
  {t:"Wheel Well Molding Install", s:"Full arch fitment walkthrough", d:"2:20", art:"wheel"},
  {t:"Interior Trim Application", s:"Dash and console accents", d:"1:45", art:"dash"},
  {t:"Removing Old Molding Safely", s:"No paint damage, no residue", d:"2:05", art:"coil"},
  {t:"Cutting & Finishing End Caps", s:"Clean cuts for a factory look", d:"1:38", art:"strip"}
];

/* ---------- shared helpers ---------- */
function art(kind){
  const paths = {
    strip: '<rect x="6" y="38" width="88" height="14" rx="7" stroke-width="3"/><path d="M6 45h88" stroke-width="1.5" stroke-dasharray="3 5"/><rect x="14" y="60" width="72" height="6" rx="3" stroke-width="2" opacity=".5"/>',
    edge: '<path d="M38 10c-8 0-12 5-12 12v56c0 7 4 12 12 12" stroke-width="3"/><path d="M46 10c-8 0-12 5-12 12v56c0 7 4 12 12 12" stroke-width="2" opacity=".5"/><path d="M60 26v48" stroke-width="2" stroke-dasharray="3 5"/>',
    wheel: '<path d="M12 78c0-26 17-44 38-44s38 18 38 44" stroke-width="3"/><path d="M22 78c0-19 12-32 28-32s28 13 28 32" stroke-width="2" opacity=".5"/><circle cx="50" cy="78" r="16" stroke-width="2.5"/>',
    dash: '<rect x="8" y="26" width="84" height="30" rx="8" stroke-width="3"/><circle cx="26" cy="41" r="7" stroke-width="2.5"/><circle cx="74" cy="41" r="7" stroke-width="2.5"/><rect x="40" y="34" width="20" height="14" rx="2" stroke-width="2"/><path d="M16 66h68" stroke-width="2.5"/>',
    rv: '<rect x="8" y="26" width="72" height="44" rx="6" stroke-width="3"/><path d="M80 40h12v30H80" stroke-width="3"/><rect x="16" y="34" width="16" height="12" rx="2" stroke-width="2"/><rect x="38" y="34" width="16" height="12" rx="2" stroke-width="2"/><circle cx="28" cy="72" r="8" stroke-width="2.5"/><circle cx="66" cy="72" r="8" stroke-width="2.5"/><path d="M8 56h72" stroke-width="2" stroke-dasharray="3 5"/>',
    coil: '<circle cx="50" cy="46" r="28" stroke-width="3"/><circle cx="50" cy="46" r="19" stroke-width="2.5"/><circle cx="50" cy="46" r="10" stroke-width="2"/><path d="M50 74v14h22" stroke-width="3"/>'
  };
  return '<div class="ph"><span class="tag">Photo placeholder</span><svg viewBox="0 0 100 92" fill="none">' + (paths[kind]||paths.strip) + '</svg></div>';
}
function starsHTML(r, n){
  const full = Math.floor(r), half = r % 1 >= .5;
  return '<div class="stars"><span class="st">' + "★".repeat(full) + (half ? "½" : "") + '</span><span>(' + n + ')</span></div>';
}
const money = v => "$" + v.toFixed(2);
function pimg(p){
  return p.img
    ? '<img src="' + p.img + '" alt="' + p.name + '" style="width:100%;height:100%;object-fit:cover;display:block" loading="lazy">'
    : art(p.art);
}

function prodCard(p){
  return `<article class="prod">
    <a href="product.html?id=${p.id}" class="pimg" style="display:block">${p.badge ? `<span class="badge ${p.badgeClass||""}">${p.badge}</span>` : ""}${pimg(p)}</a>
    <div class="pbody">
      <a href="product.html?id=${p.id}" class="pname">${p.name}</a>
      <div class="pmeta">${p.meta}</div>
      ${starsHTML(p.rating, p.reviews)}
      <div class="price">${money(p.price)}</div>
      <button class="btn btn-red add-cart" data-id="${p.id}">
        <svg viewBox="0 0 24 24" fill="none" stroke-width="1.9"><path d="M3 4h2l2.4 12.2A2 2 0 0 0 9.4 18h8.9a2 2 0 0 0 2-1.6L22 8H6"/><circle cx="10" cy="21" r="1.4"/><circle cx="18" cy="21" r="1.4"/></svg>
        Add to Cart
      </button>
    </div>
  </article>`;
}
function searchProducts(q){
  q = (q||"").trim().toLowerCase();
  if(!q) return [];
  return PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.meta.toLowerCase().includes(q) ||
    p.sku.toLowerCase().includes(q) ||
    (CATEGORIES.find(c => c.id === p.cat)||{name:""}).name.toLowerCase().includes(q));
}
function qs(name){ return new URLSearchParams(location.search).get(name) || ""; }
