import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t bg-muted/30 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold tracking-tight">Leadmanager</span>
            <span className="text-sm text-muted-foreground">· Pilotaje 2026</span>
          </div>

          <nav className="flex flex-wrap justify-center gap-4">
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Términos
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Privacidad
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Contacto
            </Link>
          </nav>

          <p className="text-sm text-muted-foreground">contacto@leadmanager.com</p>
        </div>
      </div>
    </footer>
  )
}
