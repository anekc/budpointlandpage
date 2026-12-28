import type { NextConfig } from "next";
import createMDX from "@next/mdx";
import remarkGfm from "remark-gfm";

const nextConfig: NextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  // The app's "Install shortcut" button opens /atajo. Temporary (307) on purpose: the iCloud link changes
  // whenever the shortcut is edited, and browsers would cache a permanent redirect.
  async redirects() {
    return [
      {
        source: "/atajo",
        destination: "https://www.icloud.com/shortcuts/168e59f0f1d447da9bfd5bb7cb72f561",
        permanent: false,
      },
    ];
  },
};

const withMDX = createMDX({
  options: {
    remarkPlugins: [remarkGfm],
  },
});

export default withMDX(nextConfig);
