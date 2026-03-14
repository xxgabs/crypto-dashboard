import Sparkline from "@/components/Sparkline"

export default function CryptoTable({coins,setSelected}:any){

return(

<table>

<thead>
<tr>
<th>Coin</th>
<th>Price</th>
<th>24h</th>
<th>Trend</th>
</tr>
</thead>

<tbody>

{coins.map((coin:any)=>{

const change = coin.price_change_percentage_24h ?? 0

return(

<tr key={coin.id} onClick={()=>setSelected(coin.id)}>

<td className="coin">

<img src={coin.image} width="25"/>

{coin.name}

</td>

<td>${coin.current_price}</td>

<td style={{color:change>0?"#00ff9c":"#ff4d4d"}}>

{change.toFixed(2)}%

</td>

<td>

<Sparkline data={coin.sparkline_in_7d.price}/>

</td>

</tr>

)

})}

</tbody>

</table>

)

}