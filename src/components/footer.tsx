import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t py-8 bg-muted/50">
      <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} PulseAI. All rights reserved.</p>
        <div className="mt-2 flex justify-center gap-4">
          <Link href="/brand-guidelines" className="hover:text-primary transition-colors">
            Brand Guidelines
          </Link>
          <Link href="#" className="hover:text-primary transition-colors">
            Privacy
          </Link>
          <Link href="#" className="hover:text-primary transition-colors">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
