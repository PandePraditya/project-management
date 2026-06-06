import { User } from '@/state/api'
import Image from 'next/image'
import React from 'react'

type Props = {
    user: User
}

const UserCard = ({ user }: Props) => {
  return (
    <div className="w-full max-w-xl flex items-center rounded border p-4 shadow gap-4">
        {user.profilePictureUrl && (
            <Image 
                src={`/p1.jpeg`}
                alt="Profile Picture"
                width={32}
                height={32}
                className="rounded-full"
            />
        )}
        <div className="gap-2">
            <h3 className="font-semibold">{user.username}</h3>
            <p>{user.email}</p>
        </div>
    </div>
  )
}

export default UserCard