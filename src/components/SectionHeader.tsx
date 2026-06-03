import { ReactNode } from 'react';

interface Props {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
}

export const SectionHeader = ({ eyebrow, title, description, align = 'left' }: Props) => (
  <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
    {eyebrow && <div className="eyebrow mb-3">{eyebrow}</div>}
    <h2 className="display-2 text-bone">{title}</h2>
    {description && <p className="mt-5 text-base leading-relaxed text-bone/70">{description}</p>}
  </div>
);
