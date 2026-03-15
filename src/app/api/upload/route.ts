import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"
import fs from "fs"
import path from "path"
import { v4 as uuidv4 } from "uuid"

export async function POST(req:Request){

const data = await req.formData()

const name = data.get("name") as string
const price = Number(data.get("price"))
const category = data.get("category") as string

const file = data.get("image") as File

const bytes = await file.arrayBuffer()

const buffer = Buffer.from(bytes)

const filename = uuidv4()+"-"+file.name

const uploadDir = path.join(process.cwd(),"public/uploads")

if(!fs.existsSync(uploadDir)){
fs.mkdirSync(uploadDir,{recursive:true})
}

const filepath = path.join(uploadDir,filename)

fs.writeFileSync(filepath,buffer)

const imageUrl = "/uploads/"+filename

await prisma.product.create({

data:{
name,
price,
category,
image:imageUrl
}

})

return NextResponse.json({success:true})

}