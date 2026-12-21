import HikingContent, { title } from './hiking.mdx';

export function HikingPage() {
  return (
    <>
      <h1 className="page-heading">{title}</h1>
      <div className="about-page-content">
        <HikingContent />
      </div>
    </>
  );
}
