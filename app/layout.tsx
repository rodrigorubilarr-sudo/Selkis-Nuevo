import "./globals.css";

export const metadata = {
  title: "Selkis - Alimentos y Productos del Mar",
  description: "Comercialización de productos del mar y alimentos del sur de Chile. SELKIS SpA – Puerto Montt, Chile.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}
