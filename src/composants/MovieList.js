import MovieCard from "./MovieCard"

const MovieList=({movies})=>{
    return(
        <>
        <h1 style={{textAlign:'center'}}>VOICI LES FILMS</h1>
        
        <div style={{display:'flex',justifyContent:'space-between',flexWrap:'wrap' }}>
        {
            movies.map((el,i,t)=> <MovieCard   el={el}/>)
        }
        </div>
        </>
    )
}
export default MovieList