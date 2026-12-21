import PaddleboardingContent, { title } from './paddleboarding.mdx';

export function PaddleboardingPage() {
  return (
    <>
      <h1 className="page-heading">{title}</h1>
      <div className="about-page-content">
        <PaddleboardingContent />
      </div>
    </>
  );
}
