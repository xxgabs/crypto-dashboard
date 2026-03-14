import { Line } from "react-chartjs-2"
import { Chart as ChartJS,LineElement,PointElement,CategoryScale,LinearScale } from "chart.js"

ChartJS.register(LineElement,PointElement,CategoryScale,LinearScale)

export default function Sparkline({data}:any){

return(

<Line
data={{
labels:data,
datasets:[
{
data:data,
borderColor:"#00e0ff",
borderWidth:2,
pointRadius:0
}
]
}}
options={{
plugins:{legend:{display:false}},
scales:{x:{display:false},y:{display:false}}
}}
height={40}
/>

)

}