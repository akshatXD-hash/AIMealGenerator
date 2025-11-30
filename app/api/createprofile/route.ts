import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/prisma/db"


export async function POST(req:NextRequest){
    try{
        const clerkUser = await currentUser();
    if(!clerkUser){
        return NextResponse.json({
            message:"Clerk User not found",
            
        },{status:400})
    }

    const email = clerkUser.emailAddresses[0].emailAddress;

    if(!email){
        return NextResponse.json({
            message:"User has not given his email",
        },{status:400})
    }

    const existingUser = await prisma.profile.findUnique({
        where:{
            userId : clerkUser.id
        }
    })

    if(existingUser){
        return NextResponse.json({
            success:true,
            message:"User already exists in the database"
        },{status:200})
    }

    const user = await prisma.profile.create({
        data:{
            userId:clerkUser.id,
            email,
           
        }
    })

    return NextResponse.json({
        success:true,
        message:"User created successfully"
    },{status:201})

        
    }catch(error:any){

        return NextResponse.json({message:"Error internally"},{status:500})
    }
    
    
}