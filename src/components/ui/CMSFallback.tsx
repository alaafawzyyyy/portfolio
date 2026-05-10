export function CMSFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[var(--bg)]">
      <div className="max-w-lg w-full p-8 rounded-2xl surface text-center">
        <div className="w-12 h-12 rounded-xl bg-[var(--accent-glow)] border border-[var(--accent)]/30 flex items-center justify-center mx-auto mb-5">
          <span className="text-[var(--accent)] text-xl">⚡</span>
        </div>

        <h1 className="font-display text-2xl text-[var(--text-primary)] mb-3">
          CMS Not Configured
        </h1>

        <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
          Connect your Contentful CMS to populate this portfolio with your content.
          Copy <code className="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] text-[var(--accent)] text-xs font-mono">.env.local.example</code>{" "}
          to <code className="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] text-[var(--accent)] text-xs font-mono">.env.local</code>{" "}
          and add your credentials.
        </p>

        <div className="text-left space-y-2 text-xs font-mono text-[var(--text-muted)] bg-[var(--bg)] rounded-xl p-4 border border-[var(--border)]">
          <p className="text-[var(--accent)]"># Required environment variables</p>
          <p>CONTENTFUL_SPACE_ID=your_space_id</p>
          <p>CONTENTFUL_ACCESS_TOKEN=your_token</p>
        </div>

        <p className="text-xs text-[var(--text-muted)] mt-5">
          See{" "}
          <a
            href="https://www.contentful.com/developers/docs/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent)] hover:underline"
          >
            Contentful documentation
          </a>{" "}
          to get started.
        </p>
      </div>
    </div>
  );
}
