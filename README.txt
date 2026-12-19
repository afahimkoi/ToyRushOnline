TOYRUSH | Static toy storefront
================================

Open index.html in your browser. Extract the whole ZIP first so the
HTML, styles.css, script.js and assets folder stay together. No build step.

Pages
  index.html    Home, scrolling brand banner and all eight toys
  toys.html     Catalog with search, category and price sorting
  gallery.html  Clickable toy photos with a keyboard-operable image viewer
  about.html    Toy categories and information about the prototype
  contact.html  Browser-side contact validation and submission feedback

The bag uses browser storage when available. To test that the bag follows
you between pages, serve the extracted site over HTTP. From the ToyRush
folder, run "python -m http.server 8000" and open http://localhost:8000.
Use a static host for the live deployment required by the assignment.
The storefront uses illustrative products and sample AUD prices. It has
no payment processing or enquiry delivery. The .example email is a sample.

Asset credits
  Toy studio photography and hero artwork are AI-generated illustrations,
  produced with the built-in image generator. The hero prompt requested a
  lime studio with a cobalt robot, orange monster truck, bricks and a track,
  grouped on the right. The product prompt requested a studio contact sheet
  of eight individually framed toys. Images were resized and saved as WebP.
  LEGO: https://commons.wikimedia.org/wiki/File:LEGO_logo.svg
  Mattel: https://commons.wikimedia.org/wiki/File:Mattel_(2019).svg
  Hasbro: https://commons.wikimedia.org/wiki/File:Hasbro_logo.svg
  Traxxas: https://www.productsafety.govt.nz/assets/Guide-to-identify-model-number_20250310225916.pdf
  The Traxxas wordmark is extracted from page 3 of the manufacturer notice.
  Brand marks belong to their respective owners and identify the brands.

Assessment note
  This ZIP is the initial AI-assisted website draft. Preserve a copy, make
  your own substantive refinements, and document those real changes and AI
  assistance in the final report. The report and live deployment are
  separate assignment deliverables.
