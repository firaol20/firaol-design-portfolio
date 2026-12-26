import "./globals.css";

export const metadata = {
  title: "Firaol Bashada — Product Designer & Software Engineer",
  description:
    "A selection of product design, UI/UX, and software projects by Firaol Bashada.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
