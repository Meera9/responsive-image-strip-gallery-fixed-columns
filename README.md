# Responsive Image Strip Gallery (Fixed Columns)

**@meerathanki09/image-strip-gallery** — a responsive **fixed-column image strip gallery** with row-by-row fade-in.

Perfect for **Squarespace**, **WordPress**, **React**, **Next.js**, **Vue**, **Nuxt**, **Angular**, **Svelte**, and plain **HTML/CSS/JavaScript**.

---

## Why this package exists

Squarespace’s built-in **section / masonry gallery** types do **not** keep **portrait and landscape** images on the **same horizontal row**.

Images stack in columns with different heights, so row baselines break. You cannot get a clean strip where mixed orientations share one aligned line.

### The problem — misaligned rows

In a typical masonry / section gallery, red guidelines show how portrait and landscape tiles fail to share a single row edge:

![Squarespace masonry gallery — portrait and landscape not aligned in one row](./docs/problem-misaligned-rows.png)

### What people often try instead

Force every thumbnail into the **same crop box** (uniform grid). Rows look tidy, but landscape shots get cropped and composition is lost:

![Uniform cropped grid — same box size, images cropped](./docs/uniform-cropped-grid-example.png)

### The solution this package provides

A **fixed-column strip gallery**:

- Same number of images per row (e.g. 6 desktop, 2 mobile)
- Each row shares **one height**
- Widths follow each image’s aspect ratio
- **Portrait + landscape sit in the same row**, fully aligned — without forcing a crop box

That is the gap this npm package (and the Squarespace copy-paste version) was built to fill.

Related: [Squarespace Forum — strip gallery with portrait & landscape](https://forum.squarespace.com/topic/339316-strips-layout-gallery-mix-with-potrait-and-landscape-with-6-column-with-6-images-same-alignment/#comment-876114)

---

## Demo preview

**Before → after (animated):** Squarespace/masonry style first (portrait + landscape, but not aligned), then this package (same images, aligned strip rows).

![Problem vs solution GIF](./docs/demo-problem-vs-solution.gif)

| Problem (masonry) | Solution (this package) |
| --- | --- |
| ![Misaligned masonry rows](./docs/compare-problem-masonry.png) | ![Aligned strip rows](./docs/compare-solution-strip.png) |

![Responsive Image Strip Gallery — full demo](./docs/demo-full.png)

![Responsive Image Strip Gallery — strip layout](./docs/demo-strip.png)

![Responsive Image Strip Gallery — desktop close-up](./docs/demo-desktop.png)

---

## Features

- Fixed columns per row (e.g. 6 desktop, 2 mobile)
- Mixed portrait + landscape images stay aligned
- Lightweight — no jQuery required
- Row-by-row fade-in animation
- Works as **Squarespace copy-paste** or **npm package**
- SSR-safe React / Next.js client component

---

## Two ways to use

| Use case | Path |
| --- | --- |
| Squarespace / WordPress / plain HTML | Copy-paste from [`squarespace/`](./squarespace/) |
| React, Next.js, Vue, Angular, Svelte… | `npm install @meerathanki09/image-strip-gallery` |

---

## Squarespace — step by step

> No npm. Paste HTML, CSS, and JS into Squarespace.

### Step 1 — Add the HTML (Code Block)

1. Edit your page in Squarespace  
2. Add a **Code Block**  
3. Paste the gallery markup (see below or [`squarespace/index.html`](./squarespace/index.html))  
4. Replace image URLs with your own

```html
<div id="clone-gallery">
  <div class="gallery-container">
    <figure class="gallery-strips-item">
      <img src="YOUR_IMAGE_URL" alt="Photo 1" />
    </figure>
    <figure class="gallery-strips-item">
      <img src="YOUR_IMAGE_URL" alt="Photo 2" />
    </figure>
    <!-- add more .gallery-strips-item figures -->
  </div>
</div>
```

Optional: set size early with `data-image-dimensions="1600x900"` on an `<img>`.

### Step 2 — Add the CSS (Custom CSS)

1. Go to **Design → Custom CSS** (or **Website → Website Tools → Custom CSS**)  
2. Paste the full contents of [`squarespace/style.css`](./squarespace/style.css)  
3. Save

### Step 3 — Add the JavaScript (Footer)

1. Go to **Settings → Advanced → Code Injection** (or **Website Tools → Code Injection**)  
2. In **Footer**, paste:

```html
<script>
  /* paste full contents of squarespace/gallery.js here */
</script>
```

3. Use the script from [`squarespace/gallery.js`](./squarespace/gallery.js)  
4. Save

### Step 4 — Preview

1. Refresh the live page or use Squarespace preview  
2. Images should lay out in fixed columns and fade in row by row  
3. Resize to mobile — columns switch to 2 by default

**Local preview:** open [`squarespace/index.html`](./squarespace/index.html) in your browser.

---

## npm package — step by step

### Step 1 — Install

```bash
npm install @meerathanki09/image-strip-gallery
```

### Step 2 — Import CSS (once in your app)

```js
import '@meerathanki09/image-strip-gallery/style.css';
```

### Step 3 — Pick your framework import

| Framework | Import |
| --- | --- |
| React / Next.js | `@meerathanki09/image-strip-gallery/react` |
| Vue 3 / Nuxt | `@meerathanki09/image-strip-gallery/vue` |
| Angular, Svelte, vanilla JS, others | `@meerathanki09/image-strip-gallery` |

### Step 4 — Use it

#### React / Next.js

```tsx
import { ResponsiveImageStripGallery } from '@meerathanki09/image-strip-gallery/react';
import '@meerathanki09/image-strip-gallery/style.css';

export default function Gallery() {
  return (
    <ResponsiveImageStripGallery
      images={[
        { src: 'https://example.com/a.jpg', alt: 'A' },
        { src: 'https://example.com/b.jpg', alt: 'B' },
      ]}
      columns={{ desktop: 6, mobile: 2 }}
      onImageClick={(image, index) => console.log(index, image)}
    />
  );
}
```

#### Vue 3 / Nuxt

```vue
<script setup>
import { ResponsiveImageStripGallery } from '@meerathanki09/image-strip-gallery/vue';
import '@meerathanki09/image-strip-gallery/style.css';

const images = [
  { src: 'https://example.com/a.jpg', alt: 'A' },
  { src: 'https://example.com/b.jpg', alt: 'B' },
];
</script>

<template>
  <ResponsiveImageStripGallery
    :images="images"
    :columns="{ desktop: 6, mobile: 2 }"
    @image-click="(image, index) => console.log(index, image)"
  />
</template>
```

#### Vanilla JS / TypeScript

```js
import { ImageStripGallery } from '@meerathanki09/image-strip-gallery';
import '@meerathanki09/image-strip-gallery/style.css';

const gallery = new ImageStripGallery(document.getElementById('gallery'), {
  images: [
    { src: 'https://example.com/a.jpg', alt: 'A' },
    { src: 'https://example.com/b.jpg', alt: 'B', dimensions: '1600x900' },
  ],
  columns: { desktop: 6, mobile: 2 },
  gap: 12,
  rowHeight: 250,
  animate: true,
  onImageClick: (image, index) => console.log(index, image),
});

gallery.destroy(); // cleanup when needed
```

#### Angular

```ts
import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { ImageStripGallery } from '@meerathanki09/image-strip-gallery';

@Component({
  selector: 'app-gallery',
  template: `<div #host></div>`,
})
export class GalleryComponent implements AfterViewInit, OnDestroy {
  @ViewChild('host', { static: true }) host!: ElementRef<HTMLElement>;
  private gallery?: ImageStripGallery;

  ngAfterViewInit() {
    this.gallery = new ImageStripGallery(this.host.nativeElement, {
      images: [{ src: '...', alt: 'Photo' }],
      columns: { desktop: 6, mobile: 2 },
    });
  }

  ngOnDestroy() {
    this.gallery?.destroy();
  }
}
```

```css
@import '@meerathanki09/image-strip-gallery/style.css';
```

#### Svelte / SvelteKit

```svelte
<script>
  import { onMount, onDestroy } from 'svelte';
  import { ImageStripGallery } from '@meerathanki09/image-strip-gallery';
  import '@meerathanki09/image-strip-gallery/style.css';

  let el;
  let gallery;

  onMount(() => {
    gallery = new ImageStripGallery(el, {
      images: [{ src: 'https://example.com/a.jpg', alt: 'A' }],
      columns: { desktop: 6, mobile: 2 },
    });
  });

  onDestroy(() => gallery?.destroy());
</script>

<div bind:this={el}></div>
```

---

## npm options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `images` | `{ src, alt?, dimensions? }[]` | required | Gallery images |
| `columns.desktop` | `number` | `6` | Columns above breakpoint |
| `columns.mobile` | `number` | `2` | Columns at/below breakpoint |
| `breakpoint` | `number` | `768` | Mobile breakpoint (px) |
| `gap` | `number` | `12` | Gap between images (px) |
| `sideGap` | `number` | same as `gap` | Side padding (px) |
| `rowHeight` | `number` | `250` | Height for incomplete last row |
| `animate` | `boolean` | `true` | Row-by-row fade-in |
| `animationDelay` | `number` | `500` | Delay before animation (ms) |
| `rowRevealDelay` | `number` | `1000` | Delay between rows (ms) |
| `onImageClick` | `(image, index) => void` | — | Click handler (core / React) |

Vue uses `@image-click` instead of `onImageClick`.

---

## Local demos (before publish / development)

```bash
npm install
npm run build
npm run dev          # http://127.0.0.1:5173 — npm package demo
```

Squarespace / HTML demo:

```bash
# open squarespace/index.html
# or: python3 -m http.server 5174 --directory squarespace
```

---

## SEO keywords

**responsive gallery**, **fixed column gallery**, **image strip gallery**, **flexbox gallery**, **Squarespace custom gallery**, **Squarespace strip gallery fixed columns**, **JavaScript fade-in gallery**, **responsive photo strip**, **HTML CSS gallery**, **React image gallery**, **Next.js gallery**, **Vue gallery**, **Angular gallery**, **Svelte gallery**, **npm image gallery**, **portrait landscape gallery alignment**, **WordPress custom gallery**, **mixed orientation image grid**

---

## Author

**Developed by [Mirali Thanki](https://github.com/Meera9)**  
Full-stack Developer | Laravel · Vue · React | Squarespace

## License

MIT — free for personal and commercial use.
