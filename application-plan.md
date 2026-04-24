## 🎯 Goal

Recreate the full UI from `Home.png` with:

* Pixel-accurate design
* Fully responsive layout
* Clean component architecture
* JSON-driven UI (no backend)
* Dynamic routing where relevant
* Maintainable, readable codebase

---

# 🧱 1. TECH & CORE RULES

* Framework: Next.js (App Router)
* Language: **JavaScript only**
* Styling: Tailwind CSS
* Data: Local JSON files (`/data`)
* Images: `/public/images`
* Routing: App Router + dynamic routes
* Code Style: Modular, reusable, minimal complexity per file

---

# 📁 2. PROJECT STRUCTURE (STRICT & SCALABLE)


---

# 🧩 3. LAYOUT SYSTEM (VERY IMPORTANT)

## Global Layout (`app/layout.js`)

Responsibilities:

* Base HTML structure
* Global font + background
* Wrap app with `<MainLayout />`

---

## MainLayout.js

Controls:

* Max width
* Horizontal padding
* Center alignment

```jsx
<div className="max-w-7xl mx-auto px-4 md:px-8">
  {children}
</div>
```

---

## SectionLayout.js

Reusable wrapper for ALL sections:

```jsx
<section className="py-12 md:py-16 lg:py-20">
  {children}
</section>
```

👉 This ensures consistent spacing across the entire app.

---

# 🧠 4. COMPONENT DESIGN RULES

* Each section = separate file
* No section logic inside `page.js`
* UI elements must be reusable
* Keep components focused (single responsibility)

---

# 🧭 5. PAGE COMPOSITION (Home Page)

`app/page.js` should ONLY orchestrate:

```jsx
<Navbar />
<Hero />
<SearchBar />
<TrustedBrands />
<PopularDestinations />
<FeaturedTours />
<PromoSection />
<TopHotels />
<CTASection />
<Footer />
```

👉 No heavy logic here.

---

# 🎨 6. DESIGN IMPLEMENTATION (FROM Home.png)

## 🔹 HERO SECTION

* Full-width background image
* Dark overlay
* Centered content:

  * Badge
  * Heading (large)
  * Subtext

---

## 🔹 SEARCH BAR

* Floating card overlapping hero
* 4 columns:

  * Location
  * Date
  * Guests
  * Search button

Use:

```jsx
grid grid-cols-1 md:grid-cols-4 gap-4
```

---

## 🔹 POPULAR DESTINATIONS

* Grid layout
* Reusable Card component
* One **special blue card variant**

---

## 🔹 FEATURED TOURS

* Horizontal cards
* Include:

  * Badge
  * Price
  * CTA button

---

## 🔹 PROMO SECTION

* 3 promotional cards
* Background images + overlay

---

## 🔹 TOP HOTELS

* Reuse Card component
* Horizontal scroll or responsive grid

---

## 🔹 CTA SECTION

* Blue background
* App download buttons

---

## 🔹 FOOTER

* 4-column layout
* Newsletter + links + branding

---

# 📊 7. JSON DATA SYSTEM (MANDATORY)

## Example: `/data/destinations.json`

```json
[
  {
    "id": 1,
    "title": "Venice",
    "image": "/images/venice.jpg",
    "tours": "350+ Tours"
  }
]
```

---

## Usage Pattern

```jsx
import data from "@/data/destinations.json";

data.map(item => (
  <Card key={item.id} {...item} />
));
```

---

## Rule:

* ❌ No hardcoded repeated UI
* ✅ All repeatable content from JSON

---

# 🔁 8. DYNAMIC ROUTING (IMPORTANT)

### Example:

Clicking a destination:

```jsx
<Link href={`/destination/${id}`}>
```

---

### File:

```bash
/app/destination/[id]/page.js
```

---

### Inside Page:

* Extract `params.id`
* Find matching JSON data
* Render details

---

# 📱 9. RESPONSIVENESS STRATEGY

Follow mobile-first:

```jsx
text-sm md:text-base lg:text-lg
grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
```

---

Test on:

* 375px (mobile)
* 768px (tablet)
* 1280px+ (desktop)

---

# ⚡ 10. PERFORMANCE BEST PRACTICES

* Use `next/image`
* Optimize images from Home.png
* Avoid unnecessary state
* Use keys properly in lists

---

# 🧼 11. CLEAN CODE CONVENTIONS

* Naming:

  * `Hero.js`, not `HeroSectionComponent.js`
* Use destructuring
* Keep JSX readable
* Avoid deeply nested code

---

# ✨ 12. UI POLISH (HIGH IMPACT)

Add:

```jsx
hover:scale-105 transition-all duration-300
```

* Button hover states
* Consistent spacing
* Subtle shadows

---

# 🚫 13. AVOID THESE MISTAKES

* ❌ One big file for everything
* ❌ Inline repeated UI
* ❌ Ignoring responsiveness
* ❌ No component reuse
* ❌ Messy folder structure

---

# 🧠 FINAL EXECUTION FLOW

1. Setup layout system
2. Build Navbar + Hero
3. Add SearchBar
4. Implement sections one by one
5. Connect JSON data
6. Add routing
7. Make responsive
8. Polish UI

---

# 🎯 WHAT THIS APPROACH SHOWS

* You understand component architecture
* You can translate design → code precisely
* You write scalable frontend code
* You follow modern Next.js practices

---

