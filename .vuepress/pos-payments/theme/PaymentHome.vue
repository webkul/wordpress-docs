<script setup>
import { withBase } from "vuepress/client";
import TrustBadges from "./TrustBadges.vue";
import site from "../site.json";
const guide = withBase("/" + site.folder + "/");
</script>

<template>
  <section class="wk-hero">
    <div class="wk-hero-main">
      <div class="wk-hero-content">
        <div class="requirements">
          <span v-if="site.freeAddon !== false" class="free-badge">Free add-on</span>
          <a href="https://wpdoc.webkul.com/pos-for-woocommerce/"
            >Requires Webkul POS {{ site.minimumPOS ?? "7.4.2" }}+</a
          >
        </div>
        <h1 class="wk-hero-title">
          {{ site.product ?? site.brand + " Payment" }} <span>for WooCommerce POS</span>
        </h1>
        <p class="wk-hero-tagline">{{ site.tagline }}</p>
        <div class="wk-hero-actions">
          <a class="wk-btn wk-btn-primary" :href="guide">Get Started</a>
          <a class="wk-btn wk-btn-outline" :href="guide + 'installation.html'"
            >Installation</a
          >
          <a class="wk-btn wk-btn-outline" :href="guide + 'register.html'"
            >Cashier Guide</a
          >
        </div>
      </div>
      <div class="wk-hero-visual">
        <img
          :src="withBase('/images/' + site.folder + '/hero.svg')"
          :alt="site.brand + ' reader confirming a payment at the register'"
          width="520"
          height="410"
          fetchpriority="high"
        />
      </div>
    </div>
    <TrustBadges />
  </section>
  <section class="wk-stats-strip">
    <div class="wk-stats-heading">
      <h2>{{ site.brand }} Payments at the Register</h2>
    </div>
    <div class="wk-stats-grid">
      <a
        v-for="([page, title, body], i) in site.cards"
        :key="page"
        :href="guide + page + '.html'"
        class="wk-stat"
        :class="{ 'wk-stat-accent': i === 0, 'wk-stat-outline': i === 5 }"
      >
        <span class="wk-stat-title">{{ title }}</span><span
          class="wk-stat-sub"
          >{{ body }}</span
        >
      </a>
    </div>
  </section>
  <h2>What's New in Version 1.0.0</h2>
  <ul class="wk-release-list">
    <li
      v-for="[page, text] in site.highlights"
      :key="page"
      class="wk-release-item"
    >
      <span class="wk-release-icon" aria-hidden="true"
        ><svg viewBox="0 0 24 24"><path d="m5 12 4 4L19 6" /></svg
      ></span>
      <div class="wk-release-content">
        {{ text }} <a :href="guide + page + '.html'">Read the steps →</a>
      </div>
    </li>
  </ul>
</template>
