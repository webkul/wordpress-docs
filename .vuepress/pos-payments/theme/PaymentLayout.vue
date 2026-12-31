<script setup>
import { ref, computed, onBeforeUnmount, watch, nextTick } from "vue";
import { withBase, usePageData } from "vuepress/client";
import Layout from "@vuepress/theme-default/layouts/Layout.vue";
import { brand, folder } from "../site.json";
import { search, suggestions } from "./search.js";

const dialog = ref(),
  input = ref(),
  scroll = ref(),
  manual = ref();
const query = ref(""),
  copied = ref(false),
  fallback = ref("");
const matches = computed(() => search(query.value));
const answer = computed(() => matches.value[0]);
const guide = withBase("/" + folder + "/");
const url = (item) => withBase(item.path) + "#" + item.anchor;
let timer;

function open() {
  if (!dialog.value.open) dialog.value.showModal();
  input.value.focus();
  input.value.select();
}
function ask(question) {
  query.value = question;
  input.value.focus();
}
async function copy() {
  const item = answer.value;
  const text = [item.title, item.answer, item.menu, location.origin + url(item)]
    .filter(Boolean)
    .join("\n\n");
  try {
    await navigator.clipboard.writeText(text);
    copied.value = true;
    clearTimeout(timer);
    timer = setTimeout(() => (copied.value = false), 1800);
  } catch {
    fallback.value = text;
    await nextTick();
    manual.value?.select();
  }
}
watch(query, () => {
  copied.value = false;
  fallback.value = "";
  scroll.value.scrollTop = 0;
});
watch(usePageData(), () => dialog.value?.close());
onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <Layout>
    <template #navbar-after>
      <button
        type="button"
        class="wk-ai-trigger-btn"
        id="wk-ai-search-trigger"
        aria-label="Ask AI"
        aria-haspopup="dialog"
        aria-controls="wk-ai-modal"
        @click="open"
      >
        <span class="wk-ai-badge-icon" aria-hidden="true">✨</span>
        <span class="wk-ai-btn-text">Ask AI</span>
      </button>
    </template>
  </Layout>
  <button
    type="button"
    class="wk-ai-floating-trigger"
    id="wk-ai-floating-trigger"
    aria-label="Search with AI"
    aria-haspopup="dialog"
    aria-controls="wk-ai-modal"
    @click="open"
  >
    <span class="wk-ai-floating-sparkle" aria-hidden="true">✨</span>
    <span class="wk-ai-floating-text">Search with AI</span>
  </button>
  <dialog
    ref="dialog"
    id="wk-ai-modal"
    class="wk-ai-modal-overlay"
    aria-labelledby="wk-ai-title"
    @click.self="dialog.close()"
    @keydown.esc.prevent="dialog.close()"
  >
    <div class="wk-ai-modal-container">
      <header class="wk-ai-modal-header">
        <h2 class="wk-ai-modal-title" id="wk-ai-title">
          <span aria-hidden="true">✨</span> {{ brand }} POS Search Assistant
        </h2>
        <button
          type="button"
          class="wk-ai-modal-close"
          id="wk-ai-close"
          aria-label="Close assistant"
          @click="dialog.close()"
        >
          ×
        </button>
      </header>
      <div class="wk-ai-search-box-wrap">
        <input
          ref="input"
          v-model="query"
          class="wk-ai-search-input-field"
          id="wk-ai-input"
          type="search"
          autocomplete="off"
          autofocus
          :aria-label="'Ask about ' + brand + ' payments'"
          maxlength="240"
          :placeholder="suggestions[1][1]"
        />
        <button
          type="button"
          class="wk-ai-search-clear"
          :class="{ visible: query }"
          id="wk-ai-clear"
          aria-label="Clear search"
          :disabled="!query"
          @click="ask('')"
        >
          ×
        </button>
      </div>
      <div ref="scroll" class="wk-ai-modal-scroll">
        <div class="wk-ai-suggestions-wrap" aria-label="Suggested questions">
          <button
            v-for="[label, question] in suggestions"
            :key="label"
            type="button"
            class="wk-ai-chip"
            :title="question"
            @click="ask(question)"
          >
            {{ label }}
          </button>
        </div>
        <div
          class="wk-ai-modal-results"
          id="wk-ai-results"
          aria-live="polite"
          @click="$event.target.closest('a') && dialog.close()"
        >
          <div v-if="!query.trim()" class="wk-ai-intro">
            <div class="wk-ai-idea">💡</div>
            <h3>What do you need help with?</h3>
            <p>
              Ask about {{ brand }} setup, readers, outlets or checkout, or
              choose a suggested question above.
            </p>
          </div>
          <section v-else-if="!answer" class="wk-ai-answer-card">
            <h3 class="wk-ai-answer-title">No matching topic found</h3>
            <p class="wk-ai-answer-body">
              Try a shorter phrase such as “manage readers” or “split payment”.
            </p>
            <div class="wk-ai-card-footer">
              <a class="wk-ai-doc-link-btn" :href="guide">Browse the guide →</a>
              <a class="wk-ai-full-text" :href="guide + 'troubleshooting.html'"
                >Troubleshooting</a
              >
            </div>
          </section>
          <template v-else>
            <section class="wk-ai-answer-card">
              <span class="wk-ai-answer-badge">✦ {{ answer.label }}</span>
              <h3 class="wk-ai-answer-title">{{ answer.title }}</h3>
              <div class="wk-ai-answer-body">{{ answer.answer }}</div>
              <div v-if="answer.menu" class="wk-ai-path-badge">
                {{ answer.menu }}
              </div>
              <div class="wk-ai-card-footer">
                <a class="wk-ai-doc-link-btn" :href="url(answer)"
                  >Read full guide →</a
                >
                <button
                  v-if="!fallback"
                  id="wk-copy-answer-btn"
                  type="button"
                  class="wk-ai-copy-btn"
                  @click="copy"
                >
                  {{ copied ? "Copied" : "Copy answer" }}
                </button>
                <template v-else>
                  <span>Copy the selected text manually.</span>
                  <textarea
                    ref="manual"
                    class="wk-ai-manual-copy"
                    readonly
                    :value="fallback"
                    aria-label="Selected answer to copy manually"
                  />
                </template>
              </div>
            </section>
            <h4 v-if="matches.length > 1" class="wk-ai-related-head">
              Related topics
            </h4>
            <a
              v-for="item in matches.slice(1)"
              :key="url(item)"
              class="wk-ai-match-item"
              :href="url(item)"
            >
              <div class="wk-ai-match-title">{{ item.title }}</div>
              <div class="wk-ai-match-snippet">
                {{ item.menu || item.label }}
              </div>
            </a>
          </template>
        </div>
      </div>
      <footer class="wk-ai-modal-footer">
        Searches this guide on your device
      </footer>
    </div>
  </dialog>
</template>
