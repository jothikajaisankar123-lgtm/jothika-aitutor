import Link from 'next/link';
import { GraduationCap } from 'lucide-react';

export default function Logo() {
  return (
    <Link href="/dashboard" className="flex items-center gap-2" prefetch={false}>
      <GraduationCap className="h-6 w-6 text-primary-foreground bg-primary p-1 rounded-md" />
      <span className="font-bold text-lg">StudyBuddy AI</span>
    </Link>
  );
}
