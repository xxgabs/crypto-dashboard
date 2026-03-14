"use client"

import { useEffect,useState } from "react"
import SearchBar from "@/components/SearchBar"
import CryptoChart from "@/components/CryptoChart"
import CryptoTable from "@/components/CryptoTable"

export default function Home(){

const [coins,setCoins] = useState<any[]>([])
const [filtered,setFiltered] = useState<any[]>([])
const [selected,setSelected] = useState("bitcoin")

useEffect(()=>{

fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&sparkline=true")
.then(res=>res.json())
.then(data=>{
setCoins(data)
setFiltered(data)
})

},[])

function searchCoin(text:string){

const result = coins.filter((coin:any)=>
coin.name.toLowerCase().includes(text.toLowerCase())
)

setFiltered(result)

}

return(

<div className="container">

<h1>CRYPTO MARKET DASHBOARD</h1>

<SearchBar onSearch={searchCoin}/>

<CryptoChart coin={selected}/>

<CryptoTable coins={filtered} setSelected={setSelected}/>

</div>

)

}