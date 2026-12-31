import { defineClientConfig } from "vuepress/client";
import PaymentHome from "./PaymentHome.vue";
import GuideTools from "./GuideTools.vue";
import PaymentLayout from "./PaymentLayout.vue";
import "./reference.css";
import "./pos-ai-search.css";
import "./payments.css";

export default defineClientConfig({
  enhance({ app }) {
    app.component("PaymentHome", PaymentHome);
  },
  layouts: { Layout: PaymentLayout },
  rootComponents: [GuideTools],
});
