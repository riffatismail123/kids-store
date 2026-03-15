import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"
import fs from "fs"
import path from "path"

export async function POST(req:Request){

const {id} = await req.json()

const product = await prisma.product.findUnique({
where:{id}
})

if(product){

const imagePath = path.join(
process.cwd(),
"public",
product.image
)

if(fs.existsSync(imagePath)){
fs.unlinkSync(imagePath)
}

}

await prisma.product.delete({
where:{id}
})

return NextResponse.json({success:true})

}