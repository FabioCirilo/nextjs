import { OwnerRepo } from '@/component/ownerRepo'

//import { cacheLife } from 'next/cache'
export const instant = false

interface DataProps {
  id: number
  name: string
  full_name: string
  owner: {
    login: string
    id: number
    avatar_url: string
    url: string
  }
}

async function delayFetch(url: string, delay: number) {
  await new Promise(resolve => setTimeout(resolve, delay))
  const response = await fetch(url)
  return response.json()
}

// async function getData() {
//   'use cache'
//   cacheLife('hours')
//   // * https://api.github.com/users/fabiocirilo/repos
//   const response = await fetch('https://api.github.com/users/fabiocirilo/repos')

//   return response.json()
// }

// ! Usando o delay
async function getData() {
  const data = await delayFetch(
    'https://api.github.com/users/fabiocirilo/repos',
    2000
  )
  return data
}

export default async function Home() {
  const data: DataProps[] = await getData()
  return (
    <main>
      <h1>Pagina Home</h1>
      <span>Seja bem vindo a pagina home</span>
      <br />

      <h3>Meus repositorios</h3>
      {data.map(item => (
        <div key={item.id}>
          <strong>Repositorio: </strong> <a>{item.name}</a>
          <br />
          <OwnerRepo
            avatar_url={item.owner.avatar_url}
            name={item.owner.login}
          />
          <br />
        </div>
      ))}
    </main>
  )
}
