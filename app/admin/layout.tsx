import type { Viewport } from "next";
import NoZoom from "@/components/admin/NoZoom";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="admin-root">
      <NoZoom />
      {children}
    </div>
  );
}
