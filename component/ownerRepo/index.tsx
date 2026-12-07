'use client'

import Image from 'next/image'
import { useState } from 'react'

interface OwnerProps {
  avatar_url: string
  name: string
}

export function OwnerRepo({ avatar_url, name }: OwnerProps) {
  const [show, setShow] = useState(false)

  return (
    <div>
      {show && (
        <>
          <Image src={avatar_url} alt="Foto do avatar" width={32} height={32} />
          <strong>{name}</strong>
        </>
      )}
      <button onClick={() => setShow(!show)}>
        {show ? 'Ocultar nome' : 'Mostrar nome'}
      </button>
    </div>
  )
}
