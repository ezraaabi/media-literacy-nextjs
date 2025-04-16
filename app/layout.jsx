export const metadata = {
  title: "Media Literacy Class",
  description: "Classroom materials for teaching how images get faked and checked.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ font: "16px/1.6 system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
