"use client"
import { useUser } from '@clerk/nextjs';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react'


type ApiResponse = {
    message:string;
    error?:string;
}

async function createProfileRequest(){
    const response = await axios.post("/api/createprofile",{}) ;
    const data =  await response.data;
    return data as ApiResponse;
}

const  CreateProfilePage =  () => {
    const {isLoaded,isSignedIn} =  useUser();
    const router  = useRouter();
    const {mutate,isPending} = useMutation<ApiResponse,Error>({
        mutationFn:createProfileRequest,
        onSuccess:(data)=>{
            router.push("/mealplan")
        },
        onError:(error)=>{
            console.log(error);
        }
    });

    useEffect(()=>{
       if(isLoaded && isSignedIn && !isPending){
         mutate();
       }
    },[isLoaded,isSignedIn])

  return (
    <div>Processing Sign in...</div>
  )
}

export default CreateProfilePage;