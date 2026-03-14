import "./globals.css"
import { Orbitron } from "next/font/google"

const orbitron = Orbitron({ subsets:["latin"] })

export const metadata = {
title: "Crypto Dashboard",
description: "Realtime Crypto Market Dashboard"
}

export default function RootLayout({children}:{children:React.ReactNode}){

return(
<html lang="en">
<body className={orbitron.className}>
{children}
</body>
</html>
)

}