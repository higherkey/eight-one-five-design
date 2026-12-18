export default function eleventy (eleventyConfig) {
  // Force Eleventy to output files with .html extensions (no pretty directory folders)
  eleventyConfig.addGlobalData("permalink", "{{ page.filePathStem }}.html");

  // Configure default dev server port
  eleventyConfig.setServerOptions({
    port: 8815
  });

  // Developer tooling, internal plans and their READMEs are not site pages
  eleventyConfig.ignores.add("tools/**");
  eleventyConfig.ignores.add("plans/**");
  eleventyConfig.ignores.add("docs/branch-notes/**");
  // Internal notes and the repository README are not site pages (plan D8)
  eleventyConfig.ignores.add("docs/traces/**");
  eleventyConfig.ignores.add("README.md");

  // Pass through copy for static assets
  eleventyConfig.addPassthroughCopy("css");
  eleventyConfig.addPassthroughCopy("fonts");
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("_redirects");
  eleventyConfig.addPassthroughCopy("llms.txt");
  eleventyConfig.addPassthroughCopy("brand_marks");
  eleventyConfig.addPassthroughCopy("brand_configurations_40.svg");
  eleventyConfig.addPassthroughCopy("docs", { filter: ["**", "!branch-notes/**", "!traces/**"] });
  eleventyConfig.addPassthroughCopy("robots.txt");
  eleventyConfig.addPassthroughCopy("sitemap.xml");
  eleventyConfig.addPassthroughCopy("tectonic-siege");
  eleventyConfig.addPassthroughCopy("tectonic-siege.html");
  eleventyConfig.addPassthroughCopy("slow-burn-frontier");
  eleventyConfig.addPassthroughCopy("frontier");
  eleventyConfig.addPassthroughCopy("frontier.html");
  eleventyConfig.addPassthroughCopy("slow-burn-frontier.html");
  eleventyConfig.addPassthroughCopy("resonance");
  eleventyConfig.addPassthroughCopy("resonance.html");
  eleventyConfig.addPassthroughCopy("aether-dreadnought");
  eleventyConfig.addPassthroughCopy("aether-dreadnought.html");
  eleventyConfig.addPassthroughCopy("seeded-courier");
  eleventyConfig.addPassthroughCopy("seeded-courier.html");
  eleventyConfig.addPassthroughCopy("nested-terminals");
  eleventyConfig.addPassthroughCopy("nested-terminals.html");
  // Bitwright concept output (tools/bitwright/publish-concepts.mjs): static pages, copied as-is
  eleventyConfig.addPassthroughCopy("concepts");

  return {
    dir: {
      input: ".",
      includes: "_includes",
      data: "_data",
      output: "_site"
    }
  };
};
