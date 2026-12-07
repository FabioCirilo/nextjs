export const metadata = {
  title: 'Painel do site',
  description: 'Esse e o painel administrativo do site'
}

export default function DashboardLayout({ children }: LayoutProps<'/'>) {
  return (
    <>
      <h3>Header do dashboard</h3>
      {children}
    </>
  )
}
