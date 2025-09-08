import { auth, signIn, signOut } from "@/auth"
import Image from "next/image"
import Link from "next/link"

const Navbar = async () => {
  const session = await auth()
  return (
    <header className='bg-white px-8 py-3 shadow-sm font-sans-work'>
      <nav className='flex justify-between items-center'>
        <Link href='/'>
          <Image src='/logo.png' height={30} width={144} alt="logo"/>
        </Link>
          <div className='flex items-center gap-3 text-black font-medium'>
            {
              session && session?.user ? (
                <>
                   <Link href='/startup/create'>
                      <span>
                        Create
                      </span>
                   </Link>
                   <form action={async () => {
                    "use server"
                    await signOut({redirectTo : "/p"})
                   }}>
                   <button type="submit">
                      Sign Out
                   </button>
                   </form>
                   <Link href={`/user/${session?.user?.id}`}>
                      <span>{session?.user?.name}</span>
                   </Link>
                </>
              ):
              (
                 <form action={async () => {
                  'use server'

                  await signIn('github')
                 }}>
                  <button type="submit">Login</button>
                 </form>
              )
            }
          </div>
      </nav>
    </header>
  )
}

export default Navbar
