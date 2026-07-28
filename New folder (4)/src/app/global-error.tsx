"use client";

/**
 * global-error is rendered when the root layout itself throws. It must
 * include its own <html>/<body> because the normal layout is not mounted.
 */
export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
}) {
  return (
    <html lang="en">
      <body
        style={{
          background: "#050912",
          color: "#eaeff5",
          minHeight: "100dvh",
          display: "grid",
          placeItems: "center",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
          padding: "2rem",
        }}
      >
        <main style={{ maxWidth: 480, textAlign: "center" }}>
          <p style={{ color: "#3e86ff", letterSpacing: "0.24em", fontSize: 12, textTransform: "uppercase" }}>
            Critical error
          </p>
          <h1 style={{ marginTop: 12, fontSize: 28, fontWeight: 600, lineHeight: 1.15 }}>
            Application encountered a problem it couldn&apos;t recover from.
          </h1>
          <p style={{ marginTop: 12, color: "#a6b4c6", fontSize: 14 }}>
            Please refresh the page. If this keeps happening, contact support.
          </p>
          <button
            type="button"
            onClick={() => location.reload()}
            style={{
              marginTop: 24,
              padding: "10px 20px",
              borderRadius: 999,
              background: "#ffffff",
              color: "#050912",
              fontWeight: 500,
              border: "none",
              cursor: "pointer",
            }}
          >
            Reload
          </button>
          {error?.digest && (
            <p style={{ marginTop: 16, fontFamily: "monospace", fontSize: 12, color: "#6b7a90" }}>
              reference: {error.digest}
            </p>
          )}
        </main>
      </body>
    </html>
  );
}
