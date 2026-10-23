/* Single place to change how visitors get NST Sidekick.
   mode "zip"   -> downloads the bundled extension ZIP (default, works today).
   mode "store" -> sends visitors to the Chrome Web Store listing.
                   Set mode to "store" AND paste the published listing URL below.
                   If the URL is empty or invalid, the site safely falls back to the ZIP. */
window.SIDEKICK_CONFIG = {
  download: {
    mode: "zip",
    zip: { url: "downloads/NST-Sidekick.zip", filename: "NST-Sidekick.zip" },
    store: { url: "" } /* e.g. https://chromewebstore.google.com/detail/... (not published yet) */
  },
  support: {
    /* Same endpoint and request format the extension's feedback form uses. Set to "" to hide the form. */
    feedbackEndpoint: "https://script.google.com/macros/s/AKfycbwvzmAGOb1oqCiNURxVlPUMjYtH4GlE6n7zn63U-XlIcYM66wsh0QBn_ORa8Tt7ImIw/exec",
    creator: { name: "Priyanshu", url: "https://www.instagram.com/whypriyansshu/" }
  }
};
