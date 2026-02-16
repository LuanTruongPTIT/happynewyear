import './globals.css';

export const metadata = {
  title: 'Happy New Year 🎆',
  description: 'Chúc mừng năm mới! Firework simulator with wishes.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
