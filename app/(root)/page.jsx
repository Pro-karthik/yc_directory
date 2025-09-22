import StartupCard from "../../components/StartupCard";
import SearchForm from "../../components/SearchForm";
import { STARTUPS_QUERY } from "@/sanity/lib/queries";
import { sanityFetch} from "@/sanity/lib/live";
import { SanityLive } from "@/sanity/lib/live"
import { auth } from "@/auth";

export default async function Home({ searchParams }) {
  const query = (await searchParams)?.query || ""
  const params = {search : query || null}
  const {data : posts} = await sanityFetch({query:STARTUPS_QUERY,params})
  const session = await auth()
  console.log(session?.id)
  
  return (
    <>
      <section className="pink_container"> 
        <h1 className="heading">Pitch your startup, <br/>Connect with enterpreneurs</h1>
        <p className="sub-heading !max-w-3xl">submit ideas, vote on pitches and get noticed in virtual competitions</p>
        <SearchForm query={query}/>
      </section>
      <section className="section_container">
         <p className="text-xl text-30-semibold">
          {
            query? `Search results for "${query}"`:'All Startups'
          }
         </p>
         <ul className="card_grid mt-7">
            {
             posts.length > 0 ? (
              posts.map( post => (
              <StartupCard post={post} key={post._id}/>
             ))
             ):
             (<p className="text-lg">No Startups found</p>)
            }
         </ul>
      </section>
      <SanityLive/>
    </>
  );
}
