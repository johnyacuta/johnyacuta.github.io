import SkiingContent, { title } from './skiing.mdx';

export function SkiingPage() {
  return (
    <>
      <h1 className="page-heading">{title}</h1>
      <div className="about-page-content">
        <SkiingContent />
      </div>
    </>
  );
}
