import Navbar from "../../components/Navbar"
import { Toaster } from "@/components/ui/toaster"

const layout = ({children}) => {
  return (
   <main className="font-work-sans">
    <Navbar/>
     {children}
     <Toaster position="top-right" />
   </main>
  )
}


export default layout