import topics from "@temp/payment-topics.js";
import { brand, folder } from "../site.json";

const teya = folder === "teya-reader";
const readerMenu = "Point of Sale → Settings → Payment";
const gatewayMenu = "WooCommerce → Settings → Payments";
const outletMenu = "Point of Sale → Outlets → Edit";
const register = "POS → " + brand;
const checkout = "POS → Home → Pay";
const setup = {
  teya: [
    "pair-a-store-and-card-machine",
    "Pair a machine",
    "How do I pair a store and card machine?",
  ],
  sumup: ["pair-a-new-solo", "Pair a Solo", "How do I pair a SumUp Solo?"],
  payarc: [
    "add-the-terminal-by-serial-number",
    "Register a PAX",
    "How do I register a PAX terminal?",
  ],
  mercadopago: [
    "link-a-live-point-terminal",
    "Link Point",
    "How do I link a live Point terminal?",
  ],
  windcave: [
    "match-the-station-to-the-lane",
    "Register a station",
    "How do I register a Windcave HIT station?",
  ],
}[folder.replace("-reader", "")];

export const suggestions = [
  ["Get credentials", "Where do I get my credentials?"],
  teya
    ? ["Gateway setup", "How do I set up the Teya gateway?"]
    : ["Gateway setup", "How do I connect my Sandbox account?"],
  setup.slice(1),
  ...(teya
    ? [
        ["License", "How do I activate the Teya license?"],
        ["Outlet payments", "How do I enable Teya POSLink at an outlet?"],
        ["Cashier setup", "How do I select a card machine at the register?"],
        ["Order Tip", "Where does the tip appear?"],
        ["Cancel payment", "How do I cancel a payment?"],
      ]
    : [
        ["Manage readers", "Where do I manage readers?"],
        ["Assign an outlet", "How do I assign a reader to an outlet?"],
        ["Cashier setup", "How do I select a reader at the register?"],
      ]),
  ["Split payment", "How do I split a payment between cash and card?"],
  ["Print receipt", "How do I print a receipt?"],
  ["Pending payment", "How do I check a pending payment?"],
  ["What’s new", "What’s new in version 1.0.0?"],
];

// Add common cashier vocabulary and navigation hints to the guide headings.
function hints(id) {
  if (id === setup[0])
    return [
      "register pair link new device add reader terminal " + setup[2],
      readerMenu,
    ];
  if (id.startsWith("assign-the-"))
    return [
      "assign select reader terminal outlet location store payment",
      outletMenu,
    ];
  if (id.startsWith("enable-"))
    return [
      "enable select payment method additional option outlet",
      outletMenu,
    ];
  if (/^(connect|select)-the-(?!sandbox)/.test(id))
    return [
      "select connect reader terminal register cashier frontend header",
      register,
    ];
  if (id.endsWith("-payment-free"))
    return ["free license price cost required need"];
  if (
    id.endsWith("-offline") ||
    id.endsWith("-missing-the-order") ||
    id.endsWith("-not-respond")
  )
    return ["reader terminal offline network disconnected"];
  if (id === "what-you-need") return ["obtain access keys credentials dashboard portal"];
  if (id.startsWith("find-")) return ["header frontend home register cashier"];
  return (
    {
      "set-up-the-teya-gateway": [
        "gateway setup settings enable client id secret credentials",
        gatewayMenu,
      ],
      "connect-your-teya-account": ["connect merchant account login", readerMenu],
      "activate-the-teya-license": [
        "license activation purchase code",
        "WooCommerce → Teya POSLink License",
      ],
      "install-the-plugin": ["installation install activate zip", "Plugins → Add Plugin"],
      "install-the-free-add-on": [
        "installation install activate zip",
        "Plugins → Add Plugin",
      ],
      "check-compatibility": [
        "requirement minimum version php wordpress required compatibility",
      ],
      "prepare-the-store-and-terminal": ["currency supported country hardware"],
      "get-the-test-account-details": [
        "credentials secret key token merchant account test",
        gatewayMenu,
      ],
      "connect-the-sandbox-account": [
        "gateway setup settings connect payment test enable credentials",
        gatewayMenu,
      ],
      "prepare-for-live-payments": [
        "production switch mode live account",
        gatewayMenu,
      ],
      "pause-or-disconnect": [
        "disable disconnect account remove pause",
        gatewayMenu,
      ],
      "open-the-reader-list": ["manage reader list add device", readerMenu],
      "edit-a-reader": ["rename edit name", readerMenu],
      "check-the-connection": [
        "check reader online offline status",
        readerMenu,
      ],
      "use-the-virtual-terminal": ["virtual reader sandbox test", readerMenu],
      "open-the-cashier-s-outlet": ["edit outlet store", outletMenu],
      "sign-in-to-the-register": ["login cashier password url address"],
      "open-the-cash-drawer": ["opening balance drawer cashier"],
      "switch-readers-or-refresh-the-list": [
        "switch change disconnect reader refresh",
        register,
      ],
      "add-the-product-and-choose-pay": [
        "cart start checkout sale product",
        checkout,
      ],
      "pay-the-full-amount-by-card": ["card only payment full", checkout],
      "split-the-sale-between-cash-and-card": [
        "take split payment cash card partial tender",
        checkout,
      ],
      "complete-the-payment": [
        "take payment pay checkout confirm invoice",
        checkout,
      ],
      "check-the-result-and-receipt": [
        "print reprint invoice receipt printer successful approved",
      ],
      "check-a-pending-payment": ["pending check status interrupted payment unknown timeout lost"],
      "reopen-an-interrupted-payment": [
        "pending check status interrupted payment unknown timeout lost",
      ],
      "retry-a-confirmed-failure": ["retry declined failed cancelled payment"],
      "review-unresolved-payments": ["unresolved review reference", readerMenu],
      "why-is-the-payment-method-missing": [
        "missing hidden unavailable not showing payment option",
      ],
      "version-1-0-0": [
        "new latest changes release changelog version history 1.0.0",
      ],
    }[id] || []
  );
}

const stop = new Set(
  (
    "a an the at in and for as into to of on is it can could i do with where what how my your does are from why did me need get use should please about between this that pos webkul woocommerce plugin " +
    brand.toLowerCase() +
    " " +
    brand.toLowerCase().replaceAll(" ", "")
  ).split(" "),
);
const aliases = {
  connecting: "connect",
  connected: "connect",
  pairing: "pair",
  paired: "pair",
  registering: "register",
  assigning: "assign",
  assigned: "assign",
  selecting: "select",
  branch: "outlet",
  location: "outlet",
  device: "reader",
  till: "register",
  installing: "install",
  configuring: "setup",
  configure: "setup",
  declined: "decline",
  failed: "failure",
  failing: "failure",
  printing: "print",
  accepting: "take",
  paying: "pay",
  methods: "method",
};
function words(text) {
  const tokens =
    text
      .toLowerCase()
      .replace(/set up/g, "setup")
      .replace(/(?:sign|log)[ -]?in\b/g, "login")
      .match(/[a-z0-9]+(?:\.[0-9]+)*/g) || [];
  return new Set(
    tokens
      .filter((t) => t.length > 1 && !stop.has(t))
      .map((t) => aliases[t] || t.replace(/([^su])s$/, "$1")),
  );
}

const index = topics.map((topic) => {
  const [extra = "", menu] = hints(topic.anchor);
  return {
    topic: { ...topic, menu },
    title: words(topic.title),
    extra: words(extra),
    body: words(topic.answer),
  };
});

export function search(query) {
  const terms = words(query);
  if (!terms.size) return [];
  const preferred = {
    credential: "what-you-need",
    "test credential": "what-you-need",
    reader: teya ? setup[0] : "open-the-reader-list",
    free: "is-" + brand.toLowerCase().replaceAll(" ", "-") + "-payment-free",
    pair: setup[0],
    "change reader": "switch-readers-or-refresh-the-list",
    "take split payment": "split-the-sale-between-cash-and-card",
    connect: teya ? "connect-your-teya-account" : "connect-the-sandbox-account",
    setup: teya ? "set-up-the-teya-gateway" : "connect-the-sandbox-account",
    outlet: "open-the-cashier-s-outlet",
    checkout: "add-the-product-and-choose-pay",
    payment: "complete-the-payment",
    cashier: "sign-in-to-the-register",
    receipt: "check-the-result-and-receipt",
    pending: teya ? "check-a-pending-payment" : "reopen-an-interrupted-payment",
  }[[...terms].join(" ")];
  // "Register a terminal" is an admin task. "At the register" is a cashier task.
  const [first] = terms;
  const addingReader =
    (first === "pair" && !terms.has("already")) ||
    (first === "register" && terms.size > 1 && !terms.has("login"));
  const results = [];
  for (const { topic, title, extra, body } of index) {
    if (topic.anchor === preferred) {
      results.push({ topic, score: 20 });
      continue;
    }
    let hits = 0,
      score = 0;
    for (const term of terms) {
      if (title.has(term)) score += 9;
      else if (extra.has(term)) score += 7;
      else if (
        term.length >= 4 &&
        [...title].some((word) => word.startsWith(term))
      )
        score += 4;
      else if (body.has(term)) score += 1;
      else continue;
      hits++;
    }
    if (topic.anchor === setup[0] && addingReader) score += 12;
    if (hits > terms.size / 2 && (score > hits || hits === terms.size))
      results.push({ topic, score });
  }
  results.sort((a, b) => b.score - a.score);
  return results
    .filter((r) => r.score >= results[0].score * 0.4)
    .slice(0, 4)
    .map((r) => r.topic);
}
