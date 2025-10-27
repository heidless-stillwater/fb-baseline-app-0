import { Skull } from 'lucide-react';
import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/dashboard" className="flex items-center gap-2 group outline-none">
      <Skull className="h-7 w-7 text-primary transition-transform group-hover:rotate-[-15deg] group-focus-visible:rotate-[-15deg]" />
      <span className="text-lg font-bold font-headline text-foreground group-hover:text-primary transition-colors">
        Clash Central
      </span>
    </Link>
  );
}
