import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SweetTable — Admin & Dapur Panel",
  description:
    "Panel operasional internal staf, kasir, dan dapur SweetTable.",
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#2C1A12] font-sans">
      {children}
    </div>
  );
}