export const metadata = {
  title: "GGW | Global Gaming World",
  description: "One world. All gamers. All games."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
