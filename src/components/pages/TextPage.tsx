import About from '@/components/home/About';
import type { TextPageConfig } from '@/types/page';

interface TextPageProps {
  config: TextPageConfig;
  content: string;
  embedded?: boolean;
}

export default function TextPage({ config, content, embedded = false }: TextPageProps) {
  const Heading = embedded ? 'h2' : 'h1';
  return (
    <div className="max-w-[78ch]">
      <Heading className="section-title">{config.title}</Heading>
      {config.description && <p className="mb-4">{config.description}</p>}
      <About content={content} />
    </div>
  );
}
