import { formatDate } from "@/lib/utils"
import Image from "next/image"
import { Eye } from "lucide-react"
import Link from "next/link"
import { Button } from "./ui/button"
import { Skeleton } from "./ui/skeleton"


const StartupCard = ({post}) => {
  const {_id,author,description,title,views,_createdAt,category,image} = post
  return (
    <li className='startup-card'>
      <div className='flex-between'>
         <p className="startup-card_date">{formatDate(_createdAt)}</p>
         <div className="flex items-center gap-1.5">
          <Eye className="size-5 text-primary"/>
          <span>{views}</span>
         </div>
      </div>
      <div className="flex-between mt-5 gap-5">
         <div className="flex-1">
            <Link href={`/user/${author._id}`}>
              <p className="text-16-medium line-clamp-1">{author.name}</p>
            </Link>
            <Link href={`/startup/${_id}`}>
              <h3 className="text-26-semibold line-clamp-1">{title}</h3>
            </Link>
         </div>
         <Link href={`/user/${author._id}`}>
           <Image src={author.image} alt={author.name} height={48} width={48} className="rounded-full"/>
        </Link>
      </div>
      <Link href={`/startup/${_id}`}>
        <p className="startup-card_desc">
          {description}
        </p>
        <img className="startup-card_img" src={image} alt={title}/>
      </Link>
      <div className="flex-between gap-3 mt-5">
        <Link href={`/?query=${category?.toLowerCase()}`}>
           <p className="text-16-medium">{category}</p>
        </Link>
        <Button className='startup-card_btn'>
          <Link href={`/startup/${_id}`}>
             Details
          </Link>
        </Button>
      </div>
    </li>
  )
}

export const StartupCardSkeleton = () => (
  <>
    {
      [0,1,2,3,4,5].map(i => (
        <li key={i}>
          <Skeleton className='startup-card_skeleton'/>
        </li>
      ))
    }
  </>
)

export default StartupCard
