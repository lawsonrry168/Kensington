import Link from "next/link";
import { Logo } from "@/components/Logo";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-rule bg-ink text-paper">
        <div className="container-site flex h-14 items-center justify-between">
          <div className="flex items-center gap-4">
            <Logo variant="mark" inverted />
            <span className="text-sm tracking-wider">Content Admin</span>
          </div>
          <nav className="flex items-center gap-4 text-xs tracking-wider">
            <Link href="/admin" className="hover:text-brass">
              Updates
            </Link>
            <Link href="/admin/updates/new" className="hover:text-brass">
              New
            </Link>
            <Link href="/" className="text-paper/60 hover:text-brass">
              View site
            </Link>
          </nav>
        </div>
      </header>
      <div className="container-site py-10">{children}</div>
    </div>
  );
}
