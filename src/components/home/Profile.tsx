import Image from 'next/image';
import { ArrowUpRight, Mail } from 'lucide-react';
import type { ReactNode } from 'react';
import type { SiteConfig } from '@/lib/config';

interface ProfileProps {
  author: SiteConfig['author'];
  social: SiteConfig['social'];
  children: ReactNode;
}

export default function Profile({ author, social, children }: ProfileProps) {
  const links = [
    ['CV', social.cv],
    ['Google Scholar', social.google_scholar],
    ['GitHub', social.github],
    ['ORCID', social.orcid],
    ['LinkedIn', social.linkedin],
  ];

  return (
    <header className="profile">
      <Image src={author.avatar} alt={author.name} width={200} height={220} priority
        className="portrait rounded-sm object-cover object-[32%_center]" />
      <h1 className="flex items-baseline gap-x-4 font-serif text-[clamp(2rem,4vw,2.85rem)] leading-tight tracking-tight text-primary">
        {author.name}
        <span className="text-[0.6em] tracking-normal text-neutral-600">{author.alternate_name}</span>
      </h1>
      {children}
      <div className="profile-links flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
        {social.email && (
          <a className="inline-flex items-center gap-1.5" href={`mailto:${social.email}`}>
            <Mail size={15} aria-hidden="true" />{social.email}
          </a>
        )}
        {links.map(([label, href]) => href && (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5">
            {label}<ArrowUpRight size={13} aria-hidden="true" />
          </a>
        ))}
      </div>
    </header>
  );
}
