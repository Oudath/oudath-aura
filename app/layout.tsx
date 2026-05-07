import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Oudath Aura",
  description: "Intermédiaire olfactif à Parakou — trouvez le parfum qui vous ressemble.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>
        {children}
      </body>
    </html>
  )
}