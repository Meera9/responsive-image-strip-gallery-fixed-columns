# Responsive Image Strip Gallery

**@meerathanki09/image-strip-gallery** — create clean, aligned image rows from mixed portrait and landscape images **without cropping them**.

[![npm version](https://img.shields.io/npm/v/@meerathanki09/image-strip-gallery)](https://www.npmjs.com/package/@meerathanki09/image-strip-gallery)
[![npm downloads](https://img.shields.io/npm/dm/@meerathanki09/image-strip-gallery)](https://www.npmjs.com/package/@meerathanki09/image-strip-gallery)
[![GitHub stars](https://img.shields.io/github/stars/Meera9/responsive-image-strip-gallery?style=flat)](https://github.com/Meera9/responsive-image-strip-gallery-fixed-columns)
[![License](https://img.shields.io/npm/l/@meerathanki09/image-strip-gallery)](https://github.com/Meera9/responsive-image-strip-gallery-fixed-columns/blob/main/LICENSE)

> **Justified-style image rows with a fixed number of columns — portrait and landscape images stay aligned while preserving their aspect ratios.**

**Works with:** React · Next.js · Vue · Nuxt · Angular · Svelte · Vanilla JavaScript · HTML/CSS · Squarespace · WordPress

---

## The problem

When a gallery contains both **portrait and landscape images**, common layouts usually force you into one of two problems:

### 1. Masonry layouts

Images have different heights, so the rows do not share a common baseline.

![Squarespace masonry gallery — portrait and landscape not aligned in one row](./docs/problem-misaligned-rows.png)

### 2. Uniform grids

Every image gets the same box, which keeps the grid aligned but can crop the original image.

![Uniform cropped grid — same box size, images cropped](./docs/uniform-cropped-grid-example.png)

### The solution

This package creates a **fixed-column image strip** where:

- Every row has the same number of images.
- Images in a row share one calculated height.
- Widths follow the original aspect ratios.
- Portrait and landscape images can sit in the same row.
- Images are not forced into a fixed crop box.
- The layout is responsive.

![Problem vs solution](./docs/demo-problem-vs-solution.gif)

### Before vs after

| Masonry / uneven rows | Responsive image strip |
| --- | --- |
| ![Misaligned masonry rows](./docs/compare-problem-masonry.png) | ![Aligned strip rows](./docs/compare-solution-strip.png) |

---

## Why use this package?

Use it when you need **aligned rows of images with different aspect ratios**.

Typical use cases:

- Photo galleries
- Portfolio galleries
- Product image galleries
- Photography websites
- Editorial layouts
- Media libraries
- Squarespace custom galleries
- WordPress custom galleries
- React / Next.js applications
- Vue / Nuxt applications

---

## Features

- **Fixed columns per row** — e.g. 6 desktop / 2 mobile
- **Mixed portrait + landscape support**
- **Aspect-ratio preserving layout**
- **No forced crop boxes**
- **Responsive**
- **Row-by-row fade-in animation**
- **Lightweight — no jQuery**
- **SSR-safe React / Next.js client component**
- **Framework support**
- **Vanilla JavaScript API**
- **Squarespace copy-paste version**

---

## Quick start

### Install

```bash
npm install @meerathanki09/image-strip-gallery
```

### React / Next.js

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

### Vue 3 / Nuxt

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

### Vanilla JavaScript / TypeScript

```js
import { ImageStripGallery } from '@meerathanki09/image-strip-gallery';
import '@meerathanki09/image-strip-gallery/style.css';

const gallery = new ImageStripGallery(
  document.getElementById('gallery'),
  {
    images: [
      { src: 'https://example.com/a.jpg', alt: 'A' },
      {
        src: 'https://example.com/b.jpg',
        alt: 'B',
        dimensions: '1600x900',
      },
    ],
    columns: { desktop: 6, mobile: 2 },
    gap: 12,
    rowHeight: 250,
    animate: true,
    onImageClick: (image, index) => console.log(index, image),
  }
);

gallery.destroy();
```

---

## Framework imports

| Framework | Import |
| --- | --- |
| React / Next.js | `@meerathanki09/image-strip-gallery/react` |
| Vue 3 / Nuxt | `@meerathanki09/image-strip-gallery/vue` |
| Angular | `@meerathanki09/image-strip-gallery` |
| Svelte / SvelteKit | `@meerathanki09/image-strip-gallery` |
| Vanilla JS / TypeScript | `@meerathanki09/image-strip-gallery` |

Import the stylesheet once:

```js
import '@meerathanki09/image-strip-gallery/style.css';
```

---

## Angular

```ts
import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
} from '@angular/core';

import { ImageStripGallery } from '@meerathanki09/image-strip-gallery';

@Component({
  selector: 'app-gallery',
  template: `<div #host></div>`,
})
export class GalleryComponent implements AfterViewInit, OnDestroy {
  @ViewChild('host', { static: true })
  host!: ElementRef<HTMLElement>;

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

---

## Svelte / SvelteKit

```svelte
<script>
  import { onMount, onDestroy } from 'svelte';
  import { ImageStripGallery } from '@meerathanki09/image-strip-gallery';
  import '@meerathanki09/image-strip-gallery/style.css';

  let el;
  let gallery;

  onMount(() => {
    gallery = new ImageStripGallery(el, {
      images: [
        { src: 'https://example.com/a.jpg', alt: 'A' }
      ],
      columns: { desktop: 6, mobile: 2 },
    });
  });

  onDestroy(() => gallery?.destroy());
</script>

<div bind:this={el}></div>
```

---

## Options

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
| `onImageClick` | `(image, index) => void` | — | Click handler |

Vue uses `@image-click` instead of `onImageClick`.

---

# Squarespace

This package also includes a **copy-paste version for Squarespace**, so you do not need npm.

> This is especially useful if you want a strip layout that keeps portrait and landscape images aligned without forcing them into the same crop box.

### Step 1 — Add the HTML

1. Edit your Squarespace page.
2. Add a **Code Block**.
3. Paste the gallery markup from [`squarespace/index.html`](./squarespace/index.html).
4. Replace the image URLs with your own.

```html
<div id="clone-gallery">
  <div class="gallery-container">
    <figure class="gallery-strips-item">
      <img src="YOUR_IMAGE_URL" alt="Photo 1" />
    </figure>

    <figure class="gallery-strips-item">
      <img src="YOUR_IMAGE_URL" alt="Photo 2" />
    </figure>
  </div>
</div>
```

You can optionally provide dimensions early:

```html
<img
  src="YOUR_IMAGE_URL"
  alt="Photo"
  data-image-dimensions="1600x900"
/>
```

### Step 2 — Add the CSS

Go to **Design → Custom CSS** and paste the contents of:

[`squarespace/style.css`](./squarespace/style.css)

### Step 3 — Add the JavaScript

Go to **Settings → Advanced → Code Injection → Footer** and paste the contents of:

[`squarespace/gallery.js`](./squarespace/gallery.js)

### Step 4 — Preview

Refresh the page and resize it to test the responsive layout.

By default, the example switches to **2 columns on mobile**.

### Local Squarespace demo

Open:

[`squarespace/index.html`](./squarespace/index.html)

---

# Demo

The repository includes several demos:

- [`demo-problem-vs-solution.gif`](./docs/demo-problem-vs-solution.gif)
- [`demo-full.png`](./docs/demo-full.png)
- [`demo-strip.png`](./docs/demo-strip.png)
- [`demo-desktop.png`](./docs/demo-desktop.png)

Run the local npm demo:

```bash
npm install
npm run build
npm run dev
```

Then open:

```text
http://127.0.0.1:5173
```

For the Squarespace / HTML demo:

```bash
python3 -m http.server 5174 --directory squarespace
```

---

# When this library is a good fit

Choose this package when your main requirement is:

> **"I have images with different aspect ratios and I want them arranged into clean, aligned rows without cropping."**

If you instead need:

- a traditional lightbox
- a masonry wall
- a full photo-management system
- image editing
- an ecommerce catalogue

then another specialized library may be a better fit.

---

# Browser / framework support

The package is designed to work with:

- React
- Next.js
- Vue 3
- Nuxt
- Angular
- Svelte
- SvelteKit
- Vanilla JavaScript
- TypeScript
- HTML/CSS
- Squarespace
- WordPress

---

# Related discussion

This package was originally created to solve a real-world Squarespace layout problem involving mixed portrait and landscape images:

[Squarespace Forum — strip gallery with portrait & landscape](https://forum.squarespace.com/topic/339316-strips-layout-gallery-mix-with-potrait-and-landscape-with-6-column-with-6-images-same-alignment/#comment-876114)

---

# Contributing

Issues, suggestions, and pull requests are welcome.

If this library solves a problem you were facing, consider giving the repository a ⭐. It helps other developers discover the project.

If you find a bug or have an idea for improving the layout algorithm, please open an issue.

---

# License

MIT — free for personal and commercial use.

---

## Author

**Mirali Thanki**

Full-stack Developer · Laravel · Vue · React · Squarespace

GitHub: [@Meera9](https://github.com/Meera9)

NPM: [@meerathanki09](https://www.npmjs.com/~meerathanki09)

---

## Keywords

`responsive image gallery` · `justified image gallery` · `justified gallery` · `image row layout` · `responsive image layout` · `mixed orientation gallery` · `portrait landscape gallery` · `gapless image gallery` · `fixed column gallery` · `image strip gallery` · `aspect ratio gallery` · `React image gallery` · `Vue image gallery` · `Next.js gallery` · `Squarespace gallery` · `WordPress gallery` · `JavaScript gallery`
