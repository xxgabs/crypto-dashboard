"use client"

import { useEffect,useState } from "react"
import { Line } from "react-chartjs-2"
import { Chart as ChartJS,LineElement,PointElement,CategoryScale,LinearScale } from "chart.js"

ChartJS.register(LineElement,PointElement,CategoryScale,LinearScale)

export default function CryptoChart({coin}:any){

const [prices,setPrices] = useState<any[]>([])

useEffect(()=>{

fetch(`https://api.coingecko.com/api/v3/coins/${coin}/market_chart?vs_currency=usd&days=7`)
.then(res=>res.json())
.then(data=>{

const p = data.prices.map((item:any)=>item[1])
setPrices(p)

})

},[coin])

return(

<div className="chart">

<Line
data={{
labels:prices,
datasets:[
{
label:coin,
data:prices,
borderColor:"#00e0ff",
backgroundColor:"rgba(0,224,255,0.2)"
}
]
}}
options={{
plugins:{legend:{display:false}}
}}
/>

</div>

)

}