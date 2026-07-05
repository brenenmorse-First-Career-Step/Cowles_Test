/* =====================================================
   SHOPIFY CONNECTION — the only file you need to edit
   to make checkout real.

   HOW IT WORKS
   ------------
   This site uses Shopify "cart permalinks": a URL like
   https://YOUR-STORE.myshopify.com/cart/VARIANTID:QTY,VARIANTID:QTY
   sends the shopper straight into your real Shopify cart
   and checkout. No API keys, no SDK, nothing to break.

   SETUP (about 15 minutes)
   ------------------------
   1. In Shopify admin, create one product per item in
      assets/js/data.js (same names/prices, and set each
      product's SKU to match, e.g. CC-BSM-12B).
   2. Find each product's VARIANT ID:
      - Open the product in Shopify admin
      - The URL looks like .../products/1234567890
        Click the variant (or use "Edit" on the default
        variant); the URL ends in /variants/44556677889900
        — that long number is the variant ID.
      - Shortcut: add .json to your public product URL
        (yourstore.com/products/handle.json) and read
        variants[0].id
   3. Fill in SHOPIFY_DOMAIN and the VARIANTS map below.
   4. Done. "Checkout" now opens real Shopify checkout.
   ===================================================== */

const SHOPIFY_DOMAIN = "";   // e.g. "cowles-custom.myshopify.com"

const SHOPIFY_VARIANTS = {
  // Chrome Molding line
  "S37740" : "",   // 1/4 in. Chrome
  "S37750" : "",   // 1/2 in. Chrome
  "S37734" : "",   // 3/4 in. Chrome
  "S37205" : "",   // 1 in. Chrome
  "S37754" : "",   // 1-3/8 in. Chrome
  "S38900" : "",   // 2 in. Chrome
  // Pro-Black line
  "S37522" : "",   // 1/4 in. Black Trim
  "S37751" : "",   // 1/2 in. Pro-Black
  "S37201" : "",   // 1 in. Pro-Black
  "S38902" : "",   // 2 in. Pro-Black
  // Custom Carbon Fiber line
  "S37755" : "",   // 1/2 in. Carbon
  "S37200" : "",   // 3/4 in. Carbon
  "S37795" : "",   // 1 in. Carbon
  "S37799" : "",   // 1 in. Duet Carbon w/ Red Stripe
  "S38905" : "",   // 2 in. Carbon
  // Other products (update SKUs to match your Shopify store)
  "CC-DEG-CLR" : "",
  "CC-DEG-BLK" : "",
  "CC-DEG-CHR" : "",
  "CC-RVM-WHT" : "",
  "CC-RVI-1W"  : "",
  "CC-KIT-01"  : "",
  "CC-TAPE-20" : "",
  "CC-TBR-8B"  : "",
  "CC-DSG-4B"  : ""
};

/* Returns a checkout URL for the given cart lines, or null
   if Shopify isn't configured yet. */
function shopifyCheckoutURL(cartLines){
  if(!SHOPIFY_DOMAIN) return null;
  const parts = [];
  for(const line of cartLines){
    const variant = SHOPIFY_VARIANTS[line.sku];
    if(!variant) return null; // a product isn't mapped yet
    parts.push(variant + ":" + line.qty);
  }
  if(!parts.length) return null;
  return "https://" + SHOPIFY_DOMAIN + "/cart/" + parts.join(",");
}
