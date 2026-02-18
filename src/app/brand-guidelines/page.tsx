import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function BrandGuidelinesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-8">PulseAI Brand Guidelines</h1>
            <p className="text-xl text-muted-foreground mb-12">
              Consistent visual identity helps us connect with our customers. Use these
              guidelines to represent PulseAI accurately.
            </p>

            {/* Colors */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Colors</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: "Primary", hex: "#2563eb", text: "white" },
                  { name: "Secondary", hex: "#e4e4e7", text: "black" },
                  { name: "Background", hex: "#ffffff", text: "black" },
                  { name: "Foreground", hex: "#0a0a0a", text: "white" },
                  { name: "Muted", hex: "#f4f4f5", text: "black" },
                  { name: "Accent", hex: "#f4f4f5", text: "black" },
                  { name: "Destructive", hex: "#ef4444", text: "white" },
                  { name: "Border", hex: "#e4e4e7", text: "black" },
                ].map((color) => (
                  <div
                    key={color.name}
                    className="rounded-lg overflow-hidden border"
                  >
                    <div
                      className="h-32"
                      style={{ backgroundColor: color.hex }}
                    ></div>
                    <div className="p-4 bg-background">
                      <p className="font-medium">{color.name}</p>
                      <p className="text-sm text-muted-foreground font-mono">
                        {color.hex.toUpperCase()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Typography */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Typography</h2>
              <div className="space-y-6 border rounded-lg p-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Primary Font</p>
                  <p className="text-2xl font-bold">Inter</p>
                  <p className="text-sm text-muted-foreground">
                    Clean, modern sans-serif for body text and UI elements
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Usage</p>
                  <p className="text-sm text-muted-foreground">
                    Headlines: Bold, large sizes (32-48px). Body: Regular weight,
                    16-18px. Buttons: Medium weight, uppercase or sentence case.
                  </p>
                </div>
              </div>
            </section>

            {/* Logo Usage */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Logo & Brand Name</h2>
              <div className="border rounded-lg p-6">
                <div className="mb-4">
                  <p className="text-4xl font-bold text-primary">PulseAI</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    The wordmark should always appear in Inter Bold. The &quot;AI&quot;
                    portion can optionally be highlighted in primary blue (#2563eb).
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Minimum Size</p>
                  <p className="text-sm">
                    Digital: 80px width. Print: 1 inch width. Maintain clear space
                    around the logo equal to the height of the &quot;P&quot; in Pulse.
                  </p>
                </div>
              </div>
            </section>

            {/* Tone & Voice */}
            <section>
              <h2 className="text-2xl font-bold mb-6">Tone & Voice</h2>
              <div className="border rounded-lg p-6 space-y-4">
                <div>
                  <p className="font-semibold mb-2">Our Voice</p>
                  <p className="text-muted-foreground">
                    Clear, confident, and approachable. We solve real problems with
                    sophisticated technology, but we explain it in simple terms. No
                    jargon unless we define it.
                  </p>
                </div>
                <div>
                  <p className="font-semibold mb-2">Key Adjectives</p>
                  <p className="text-muted-foreground">
                    Smart but not arrogant. Technical but not cryptic. Friendly but not
                    casual. Professional but not cold.
                  </p>
                </div>
                <div>
                  <p className="font-semibold mb-2">What We Avoid</p>
                  <p className="text-muted-foreground">
                    Hype words like &quot;revolutionary&quot; or &quot;game-changer.&quot;
                    Excessive capitalization or exclamation points. Making promises we
                    can't keep.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
