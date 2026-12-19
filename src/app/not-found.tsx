import Link from "next/link"

const OVS_CSS = `
.ovs-root{--ovs-ink:#10150d;--ovs-ink2:#4b5546;--ovs-paper:#f4f6f0;--ovs-card:#ffffff;--ovs-mist:#e6eff5;--ovs-line:rgba(16,21,13,.12);--ovs-bark:#3b3424;--ovs-leaf2:#6f9a2a;--ovs-forest:#0e1a10;--ovs-hero-ink:#0f130c;--ovs-soft:#9ca88b;--ovs-sans:"Inter Display","Inter","SF Pro Display",-apple-system,BlinkMacSystemFont,"Segoe UI","Helvetica Neue",Arial,sans-serif;--ovs-serif:"Bodoni Moda","Didot","Bodoni 72","Playfair Display","Libre Caslon Display","Times New Roman","Liberation Serif",serif;position:relative;min-height:var(--ovs-h);background:var(--ovs-paper);color:var(--ovs-ink);font-family:var(--ovs-sans);font-size:16px;line-height:1.5;-webkit-font-smoothing:antialiased;overflow-x:clip;isolation:isolate;text-align:left}
.ovs-root[data-scheme="dark"]{--ovs-ink:#edf1e6;--ovs-ink2:#a5b09d;--ovs-paper:#0b110e;--ovs-card:#121a16;--ovs-mist:#131d2c;--ovs-line:rgba(237,241,230,.13);--ovs-bark:#8a7a5c;--ovs-leaf2:#5f8a3a;--ovs-forest:#060c08;--ovs-hero-ink:#f3f4ec}
.ovs-root *,.ovs-root *::before,.ovs-root *::after{box-sizing:border-box}
.ovs-root :where(h1,h2,h3,p,ul,ol,dl,dd,figure,blockquote){margin:0;padding:0}
.ovs-root :where(button){font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
.ovs-root :where(a){color:inherit;text-decoration:none}
`

export default function NotFound() {
  return (
    <div className="ovs-root" data-scheme="dark">
      <style dangerouslySetInnerHTML={{ __html: OVS_CSS }} />
      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100dvh",
        textAlign: "center",
        padding: "40px 20px",
        background: "var(--ovs-forest)"
      }}>
        <h1 style={{
          fontSize: "clamp(60px, 10vw, 120px)",
          fontFamily: 'var(--ovs-serif)',
          fontWeight: 700,
          background: "linear-gradient(180deg,var(--ovs-soft),color-mix(in oklab,var(--ovs-soft) 40%,var(--ovs-forest)) 92%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          margin: "0 0 20px 0",
          letterSpacing: "-.05em"
        }}>
          404
        </h1>
        <h2 style={{
          fontSize: "clamp(28px, 4vw, 48px)",
          fontFamily: 'var(--ovs-serif)',
          fontWeight: 500,
          color: "var(--ovs-ink)",
          margin: "0 0 16px 0"
        }}>
          Page not found
        </h2>
        <p style={{
          fontSize: "clamp(16px, 2vw, 20px)",
          fontFamily: 'var(--ovs-serif)',
          color: "var(--ovs-ink2)",
          margin: "0 0 32px 0",
          maxWidth: "480px"
        }}>
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link href="/" style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "10px",
          padding: "14px 28px",
          background: "linear-gradient(180deg,var(--ovs-soft),color-mix(in oklab,var(--ovs-soft) 40%,var(--ovs-forest)) 92%)",
          color: "var(--ovs-paper)",
          borderRadius: "999px",
          textDecoration: "none",
          fontSize: "15px",
          fontWeight: 500,
          transition: "transform .2s"
        }}>
          Back to home
        </Link>
      </div>
    </div>
  )
}