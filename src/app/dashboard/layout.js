import { Open_Sans } from "next/font/google";
import "../globals.css";
import Sidebar from '@/components/layout/sidebar';

const openSans = Open_Sans({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-open-sans',
});

export const metadata = {
  title: "Task Manager",
  description: "Monitor and manage every tasks efficiently",
};

export default function RootLayout({ children }) {
  const layoutStyle = {
    display: 'flex',
    flexDirection: 'row',
  };

  const contentStyle = {
    flexGrow: 1, // Mengambil sisa ruang yang tersedia
    padding: '20px',
  };

  return (
    <html lang="en">
      <body
        className={`${openSans.className} antialiased`}
      >
        <div style={layoutStyle}>
          <Sidebar />
          <main style={contentStyle}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
