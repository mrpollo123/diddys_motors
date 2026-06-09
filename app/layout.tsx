import clsx from 'clsx';

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DIDDYS MOTORS | Especialistas en Autos Eléctricos La Paz",
  description: "Taller especializado en mantenimiento de vehículos eléctricos y convencionales en La Paz, Bolivia.",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={clsx('bg-black', 'text-white')}>{children}</body>
    </html>
  );
}