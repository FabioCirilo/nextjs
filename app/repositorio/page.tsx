'use client'

import { useEffect, useState } from 'react'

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

export default function Repositorio() {
  const [repos, setRepos] = useState<DataProps[]>([])

  useEffect(() => {
    function getData() {
      fetch('https://api.github.com/users/fabiocirilo/repos')
        .then(response => response.json())
        .then((data: DataProps[]) => {
          setRepos(data)
        })
    }

    getData()
  }, [])

  return (
    <div>
      <h1>Pagina repositorio</h1>

      <h3>Meus repositorios</h3>
      {repos.map(item => (
        <div key={item.id}>
          <strong>Repositorio: </strong> <a>{item.name}</a>
          <br /> <br />
        </div>
      ))}
    </div>
  )
}
