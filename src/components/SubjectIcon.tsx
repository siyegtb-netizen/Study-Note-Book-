import { Globe, ScrollText, TrendingUp, BookOpen } from 'lucide-react';
import type { SubjectIconKey } from '../data/curriculum';

interface SubjectIconProps {
  icon: SubjectIconKey;
  className?: string;
}

export function SubjectIcon({ icon, className = 'w-6 h-6 text-white' }: SubjectIconProps) {
  switch (icon) {
    case 'history':
      return <ScrollText className={className} strokeWidth={1.9} aria-hidden="true" />;
    case 'geography':
      return <Globe className={className} strokeWidth={1.9} aria-hidden="true" />;
    case 'economics':
      return <TrendingUp className={className} strokeWidth={1.9} aria-hidden="true" />;
    default:
      return <BookOpen className={className} strokeWidth={1.9} aria-hidden="true" />;
  }
}
