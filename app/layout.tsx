export const metadata = {
  title: 'KluskisApp',
  description: 'Listas compartidas'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body style={{
        margin: 0,
        background: '#090909'
      }}>
        {children}
      </body>
    </html>
  )
}