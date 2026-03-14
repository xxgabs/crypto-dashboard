type Props = {
onSearch:(text:string)=>void
}

export default function SearchBar({onSearch}:Props){

return(

<input
className="search"
placeholder="Search crypto..."
onChange={(e)=>onSearch(e.target.value)}
/>

)

}