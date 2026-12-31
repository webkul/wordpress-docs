import { load } from "cheerio";

// Read VuePress's own headings so the answers and deep links follow each build.
export const paymentSearch = {
  name: "payment-guide-search",
  async onPrepared(app) {
    const topics = [];
    for (const page of app.pages) {
      if (!page.path.endsWith(".html") || page.path === "/404.html") continue;
      const $ = load(page.contentRendered);
      if (page.path === "/changelog.html") $("li a").remove();
      $("h2[id]").each((_, node) => {
        const heading = $(node);
        const body = heading.nextUntil("h2");
        const parts = [];
        body.each((_, item) => {
          const block = $(item);
          if (block.is("table")) {
            block.find("tbody tr").each((_, row) => {
              parts.push(
                $(row)
                  .find("td")
                  .map((_, cell) => $(cell).text())
                  .get()
                  .join(" — "),
              );
            });
          } else if (block.is("ol,ul")) {
            block.children("li").each((i, li) => {
              parts.push((block.is("ol") ? i + 1 + ". " : "• ") + $(li).text());
            });
          } else {
            parts.push(block.text());
          }
        });
        const answer = parts
          .map((p) => p.replace(/\s+/g, " ").trim())
          .filter(Boolean)
          .join("\n");
        if (!answer) return;
        if (!heading.text().trim())
          throw Error("Missing search heading on " + page.path);
        topics.push({
          label: page.title,
          title: heading.text().trim(),
          answer,
          path: page.path,
          anchor: heading.attr("id"),
        });
      });
    }
    if (!topics.length) throw Error("Missing payment guide search topics");
    await app.writeTemp(
      "payment-topics.js",
      "export default " + JSON.stringify(topics),
    );
  },
};
