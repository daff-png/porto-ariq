import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-mono/latin-400.css";
import "@fontsource/playfair-display/latin-400.css";
import "@fontsource/playfair-display/latin-400-italic.css";
import "./globals.css";
import portfolio from "../data/portfolio.json";

export const metadata = {
  title: "Ariq Rozandhiya Portfolio",
  description: portfolio.profile.intro,
  icons: {
    icon: { url: "/monogram.svg", type: "image/svg+xml", sizes: "any" },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
