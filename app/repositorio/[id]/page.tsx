import { cacheLife } from 'next/cache'

interface DetailProps {
  params: Promise<{
    id: string
  }>
}

async function getData(id: string) {
  'use cache'
  cacheLife('hours')
  // * https://api.github.com/users/fabiocirilo/repos
  const response = await fetch('https://api.github.com/users/fabiocirilo/repos')

  return response.json()
}

export default async function RepositorioId({ params }: DetailProps) {
  const { id } = await params
  const data = await getData(id)

  return (
    <div>
      <h1>Pagina detalhes do repositorio {id}</h1>
    </div>
  )
}
