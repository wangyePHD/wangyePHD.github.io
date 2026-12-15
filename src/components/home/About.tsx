import ReactMarkdown from 'react-markdown';

export default function About({ content, title }: { content: string; title?: string }) {
  return (
    <div className="prose-copy">
      {title && <h2 className="section-title">{title}</h2>}
      <ReactMarkdown components={{
        a: ({ children, href }) => (
          <a href={href} target={href?.startsWith('https:') ? '_blank' : undefined} rel="noopener noreferrer">{children}</a>
        ),
      }}>{content}</ReactMarkdown>
    </div>
  );
}
