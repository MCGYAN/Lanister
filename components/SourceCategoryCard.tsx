import Link from 'next/link';

interface SourceCategoryCardProps {
  title: string;
  description: string;
  icon: string;
  href?: string;
  highlighted?: boolean;
}

export default function SourceCategoryCard({
  title,
  description,
  icon,
  href = '/contact',
  highlighted = false,
}: SourceCategoryCardProps) {
  return (
    <Link
      href={href}
      className={`border-t border-[#E4D3B4] py-6 transition-colors hover:border-brand-accent ${
        highlighted
          ? 'border-brand-accent'
          : ''
      }`}
    >
      <i className={`${icon} text-xl text-brand-accent`} aria-hidden />
      <h3 className="mt-3 font-heading text-lg font-semibold text-brand-black">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
    </Link>
  );
}
