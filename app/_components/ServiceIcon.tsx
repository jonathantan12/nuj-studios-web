const PATHS: Record<string, string> = {
  "web-development": "M3 5h18v14H3zM3 9h18M7 13h6M7 16h4",
  seo: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5M8 12l2-2 2 2 3-3",
  "content-marketing": "M5 3h10l4 4v14H5zM14 3v5h5M8 12h8M8 16h6",
  "ai-automation": "M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5",
};

export default function ServiceIcon({ slug }: { slug: string }) {
  return (
    <span className="service-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d={PATHS[slug]} />
      </svg>
    </span>
  );
}
