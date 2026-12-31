<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from "vue";
import { usePageFrontmatter } from "vuepress/client";
const frontmatter = usePageFrontmatter();
const active = computed(() => !frontmatter.value.home);
const exporting = ref(false),
  progress = ref(0),
  scrolled = ref(false),
  toast = ref("");
const lightbox = ref(),
  photo = ref({}),
  zoom = ref(null);
let timer;
function share(site) {
  const url = encodeURIComponent(location.href);
  const urls = {
    X:
      "https://twitter.com/intent/tweet?url=" +
      url +
      "&text=" +
      encodeURIComponent(document.title),
    LinkedIn: "https://www.linkedin.com/sharing/share-offsite/?url=" + url,
    Facebook: "https://www.facebook.com/sharer/sharer.php?u=" + url,
  };
  window.open(urls[site], "_blank", "noopener,width=640,height=520");
}
async function copy() {
  exporting.value = false;
  try {
    await navigator.clipboard.writeText(location.href);
    toast.value = "Link copied";
  } catch {
    window.prompt("Copy this link", location.href);
  }
  clearTimeout(timer);
  timer = setTimeout(() => (toast.value = ""), 1800);
}
function scroll(event) {
  scrolled.value = scrollY > 400;
  progress.value = Math.min(
    100,
    (100 * scrollY) /
      Math.max(1, document.documentElement.scrollHeight - innerHeight),
  );
  // A queued scroll event can arrive after the pointer has already moved.
  if (event?.type !== "scroll" || zoom.value?.scrollTop !== window.scrollY)
    zoom.value = null;
}
function printPage() {
  exporting.value = false;
  window.print();
}
function top() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function picture(event) {
  return event.target.closest?.(".vp-page [vp-content] img");
}
function click(event) {
  if (!event.target.closest(".doc-export-panel")) exporting.value = false;
  const image = picture(event);
  if (image && lightbox.value) {
    zoom.value = null;
    photo.value = { src: image.src, alt: image.alt };
    lightbox.value.showModal();
  }
}
function hover(event) {
  const image = picture(event);
  if (!image || event.pointerType !== "mouse" || innerWidth < 960) {
    zoom.value = null;
    return;
  }
  const rect = image.getBoundingClientRect(),
    w = 440,
    h = 320,
    z = 2.5;
  const clamp = (v, max) => Math.max(0, Math.min(v, max));
  const x = clamp(event.clientX - rect.left - w / z / 2, rect.width - w / z);
  const y = clamp(event.clientY - rect.top - h / z / 2, rect.height - h / z);
  const box = (a, b, c, d) => ({
    left: a + "px",
    top: b + "px",
    width: c + "px",
    height: d + "px",
  });
  const left =
    rect.right + w + 16 < innerWidth
      ? rect.right + 10
      : rect.left > w + 16
        ? rect.left - w - 10
        : event.clientX < innerWidth / 2
          ? innerWidth - w - 10
          : 10;
  zoom.value = {
    scrollTop: window.scrollY,
    lens: box(rect.left + x, rect.top + y, w / z, h / z),
    pane: {
      ...box(left, clamp(event.clientY - h / 2, innerHeight - h), w, h),
      backgroundImage: 'url("' + image.src + '")',
      backgroundSize: rect.width * z + "px " + rect.height * z + "px",
      backgroundPosition: -x * z + "px " + -y * z + "px",
    },
  };
}
function keyboard(event) {
  if (event.key === "Escape") {
    exporting.value = false;
    zoom.value = null;
  }
}
const listeners = {
  scroll,
  resize: scroll,
  pointermove: hover,
  click,
  keydown: keyboard,
  blur: scroll,
};
onMounted(() => {
  scroll();
  for (const [name, fn] of Object.entries(listeners))
    window.addEventListener(name, fn);
});
onBeforeUnmount(() => {
  clearTimeout(timer);
  for (const [name, fn] of Object.entries(listeners))
    window.removeEventListener(name, fn);
});
watch(frontmatter, () => {
  exporting.value = false;
  zoom.value = null;
});
</script>
<template>
  <div v-if="active" class="guide-tools">
    <aside class="doc-share-fab" aria-label="Share this page">
      <button
        v-for="(label, site) in { X: '𝕏', LinkedIn: 'in', Facebook: 'f' }"
        :key="site"
        class="doc-share-fab__btn"
        :aria-label="'Share on ' + site"
        @click="share(site)"
      >
        {{ label }}
      </button>
      <button class="doc-share-fab__btn" aria-label="Copy link" @click="copy">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path
            d="M8 2h13v15h-3V5H8zM3 7h13v15H3zm2 2v11h9V9z"
            fill-rule="evenodd"
          />
        </svg>
      </button>
    </aside>
    <div
      class="doc-export-panel"
      :class="{ 'doc-export-panel--open': exporting }"
    >
      <ul v-if="exporting" class="doc-export-list">
        <li><button @click="printPage">Print / Save as PDF</button></li>
        <li><button @click="copy">Copy page link</button></li>
      </ul>
      <button
        class="doc-export-toggle"
        :aria-expanded="exporting"
        @click="exporting = !exporting"
      >
        <span class="doc-export-toggle__icon" aria-hidden="true">⤓</span
        ><span class="doc-export-toggle__label">Export</span>
      </button>
    </div>
    <button
      class="doc-back-to-top"
      :hidden="!scrolled"
      aria-label="Back to top"
      @click="top"
    >
      <svg viewBox="0 0 46 46" class="doc-btt-ring">
        <circle class="track" cx="23" cy="23" r="21" />
        <circle
          class="bar"
          cx="23"
          cy="23"
          r="21"
          pathLength="100"
          stroke-dasharray="100"
          :stroke-dashoffset="100 - progress"
        />
      </svg>
      <span class="doc-btt-arrow">↑</span>
    </button>
    <div role="status" class="doc-toast" :class="{ 'doc-toast--show': toast }">
      {{ toast }}
    </div>
    <dialog ref="lightbox" class="doc-photo" @click="lightbox.close()">
      <img v-if="photo.src" v-bind="photo" class="doc-lightbox__image" /><button
        class="doc-lightbox__close"
        aria-label="Close image"
      >
        ×
      </button>
    </dialog>
    <template v-if="zoom"
      ><div class="doc-zoomer__lens" :style="zoom.lens" />
      <div class="doc-zoomer__pane" :style="zoom.pane">
        <span class="doc-zoomer__badge">2.5× zoom</span>
      </div></template
    >
  </div>
</template>
