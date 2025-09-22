import { client } from "@/sanity/lib/client"
import { PLAYLIST_BY_SLUG_QUERY, STARTUP_BY_ID_QUERY } from "@/sanity/lib/queries"
import { notFound } from "next/navigation"
import { formatDate } from "@/lib/utils"
import Link from "next/link"
import Image from "next/image"
import MarkdownIt from "markdown-it"
import { Suspense } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import View from "@/components/View"
import StartupCard from "@/components/StartupCard"

export const experimental_ppr = true

const md = MarkdownIt()

const page = async ({params}) => {
  const id  = (await params).id
  const [postDetails,playlist] = await Promise.all([client.fetch(STARTUP_BY_ID_QUERY, { id }),client.fetch(PLAYLIST_BY_SLUG_QUERY,{slug : 'editor-picks-1'})])
  // const postDetails = await client.fetch(STARTUP_BY_ID_QUERY, { id })
  // const playlist = await client.fetch(PLAYLIST_BY_SLUG_QUERY,{slug : 'editor-picks-1'})

  const editorPosts = playlist.select
  if(!postDetails) return notFound()
  const {_createdAt,_id,author,category,description,image,pitch,title,views} = postDetails
  const parsedContent = md.render(pitch)

  return (
    <>
      <section className="pink_container !w-full !min-h-[230px]">
          <p className="tag">{formatDate(_createdAt)}</p>
          <h1 className="heading">{title}</h1>
          <p className="sub-heading !max-w-4xl">{description}</p>
      </section>
      <section className="section_container">
         <img src={image}
               alt='thumbnail'
               className="w-full h-auto rounded-xl"/>
          <div className="space-y-5 max-w-4xl mt-10 mx-auto">
            <div className="flex-between gap-5">
              <Link className="flex gap-2 items-center mb-3" href={`/user/${author._id}`}>
                  <Image src={author.image} alt='avathar' height={48} width={48} className="rounded-full"/>
                   <div>
                <p className="text-20-medium">{author.name}</p>
                <p className="text-16-medium !text-black-300">@{author.username}</p>
              </div>
              </Link>
              <p className="category-tag">{category}</p>
            </div>
            <h3 className="text-30-bold">Pitch Details</h3>
           {
            parsedContent? (
              <article className="prose max-w-4xl font-work-sans break-all" dangerouslySetInnerHTML={{__html:parsedContent}}/>
            ):(<p>No data found</p>)
           }
          </div>
          <hr className="divider"/>
          {
            editorPosts?.length > 0 && (
              <div className="max-w-4xl mx-auto">
                  <p className="text-30-semibold">Editor Picks</p>
                  <ul className="mt-7 card_grid-sm">
                      {
                        editorPosts.map(item => (<StartupCard key={item._id} post={item}/>))
                      }
                  </ul>
              </div>
            )
          }
          <Suspense fallback={<Skeleton className='view_skeleton'/>}>
             <View id={id}/>
          </Suspense>
      </section> 
    </>
  )
}

export default page
