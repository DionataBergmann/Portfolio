// Renders plain text with inline Markdown links: [label](https://...)
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, index) => {
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!link) return part;
        return (
          <a key={index} href={link[2]} target="_blank" rel="noopener noreferrer" className="underline">
            {link[1]}
          </a>
        );
      })}
    </>
  );
}
