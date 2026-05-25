import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Toaster } from "sonner";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "ប្រព័ន្ធរំលឹកវត្តមាន",
  description: "ប្រព័ន្ធរំលឹកវត្តមាន | MEF Reminder",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>
        {children}

        <Toaster
          position="top-right"
          richColors
          closeButton
          duration={2000}
          toastOptions={{
            style: {
              fontSize: "14px",
              borderRadius: "12px",
              padding: "10px 14px",
              background: "white",
              border: "1px solid #e5e7eb",
              boxShadow:
                "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
            },
            className: "custom-toast battambang-regular",
          }}
        />
      </body>
    </html>
  );
}
