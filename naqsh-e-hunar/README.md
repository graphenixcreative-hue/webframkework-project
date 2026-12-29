# Naqsh-e-Hunar — reconstructed website project

This is a reconstructed Next.js project based on the Naqsh-e-Hunar website details discussed in ChatGPT. It is not an exact backup of the original local project.

## Included pages and features

- Home page with luxury ivory / burgundy / gold styling, categories and featured products
- Shop page with product catalogue and category filtering
- Collections page
- Product detail route (`/product/[slug]`)
- About page
- Custom Design page with WhatsApp enquiry workflow
- Cart page and shared cart state
- Wishlist page and shared wishlist state
- Contact page
- Shared Header, Footer, Standard CTA, SocialButtons and ProductCard components
- Responsive layout and mobile navigation

## Important assets and setup

- Add your original logo image to `public/naqsh-e-hunar-logo.png` if you have it. The logo shown in the reconstructed Header is a typographic placeholder until that asset is added.
- WhatsApp number/links in code are placeholders. Replace them with the brand's correct contact number before publishing.
- Product images are illustrative remote Unsplash images; replace with actual product photos when ready.
- Online payment integration, database-backed order persistence, and a secure admin dashboard are not included yet.

## Run locally

1. Install Node.js LTS.
2. Open this project folder in VS Code.
3. In Terminal run `npm install`.
4. Run `npm run dev`.
5. Open `http://localhost:3000`.

## Project structure

- `src/app` — app pages/routes and global styles
- `src/components` — shared components and cart/wishlist providers
- `public` — static images and logo assets

Please keep a separate backup before replacing or editing project files.
