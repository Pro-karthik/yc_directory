import StartupCard from "../../components/StartupCard";
import SearchForm from "../../components/SearchForm";

export default async function Home({ searchParams }) {
  const query = (await searchParams)?.query || ""
  const posts = [{
    _createdAt : new Date(),
    _id : 1,
    views: 67,
    author : {
      _id : 67,
      name : "karthikeya"
    },
    description: "THis is description",
    image: "https://img.freepik.com/free-vector/cartoon-style-robot-vectorart_78370-4103.jpg?semt=ais_hybrid&w=740",
    title: "My robot",
    category : "Robot"
  },{
    _createdAt : new Date(),
    _id : 2,
    views: 67,
    author : {
      _id : 67,
      name : "karthikeya"
    },
    description: "THis is description",
    image: "https://img.freepik.com/free-vector/cartoon-style-robot-vectorart_78370-4103.jpg?semt=ais_hybrid&w=740",
    title: "My robot",
    category : "Robot"
  }]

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
    </>
  );
}
