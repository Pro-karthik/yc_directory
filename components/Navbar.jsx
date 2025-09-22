import { auth } from "@/auth"
import Image from "next/image"
import Link from "next/link"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { handleSignIn,handleSignOut } from "@/lib/authActions"
import { BadgePlus, LogOut } from "lucide-react"
import { IoLogoGithub } from "react-icons/io5";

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
              <Link href="/startup/create">
                <span className="max-sm:hidden">Create</span>
                <BadgePlus className="size-6 sm:hidden" />
              </Link>

              <form
                action={async () => {
                  "use server";

                  await handleSignOut();
                }}
              >
                <button type="submit">
                  <span className="max-sm:hidden text-red-500">Logout</span>
                  <LogOut className="size-6 sm:hidden text-red-500" />
                </button>
              </form>

              <Link href={`/user/${session?.id}`}>
                <Avatar className="size-10">
                  <AvatarImage
                    src={session?.user?.image || ""}
                    alt={session?.user?.name || ""}
                  />
                  <AvatarFallback>AV</AvatarFallback>
                </Avatar>
              </Link>
            </>
          ):
              (
                 <form action={handleSignIn}>
                  <button className="flex items-center gap-2" type="submit">
                    Login
                    <IoLogoGithub className="h-5 w-5"/>
                    
                  </button>
                 </form>
              )
            }
          </div>
      </nav>
    </header>
  )
}

export default Navbar
