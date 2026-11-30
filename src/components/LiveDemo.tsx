export function LiveDemo({
  url,
  title,
  note,
}: {
  url?: string;
  title: string;
  note: string;
}) {
  if (!url) {
    return (
      <div className="demo demo-waiting">
        <p>{note}</p>
      </div>
    );
  }

  return (
    <figure className="demo">
      <figcaption>
        <a href={url} target="_blank" rel="noreferrer">
          Open the interface
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <span>{note}</span>
      </figcaption>
      <iframe title={title} src={url} />
    </figure>
  );
}
