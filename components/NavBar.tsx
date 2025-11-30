'use client'
import { SignedIn, SignedOut, SignInButton, SignOutButton, UserButton, useUser } from '@clerk/nextjs';
import Link from 'next/link';
import React from 'react';
import { MdFastfood } from "react-icons/md";

const NavBar = () => {
    const {isSignedIn} = useUser()
  // Define a class for the modern green gradient button style (mix of green, teal, and lime)
  const gradientButtonClass = "px-4 py-2 font-semibold text-white rounded-lg shadow-lg " +
                            "bg-gradient-to-r from-teal-500 via-green-500 to-lime-600 " +
                            "hover:from-teal-600 hover:via-green-600 hover:to-lime-700 " +
                            "transition-all duration-300 ease-in-out transform hover:scale-105";

  // Define a class for the logo text
  const logoTextClass = "ml-2 text-xl font-bold tracking-tight text-gray-100";
  
  // Define a class for the green-styled links
  const linkClass = "text-green-300 hover:text-lime-400 font-medium transition-colors duration-200 ease-in-out";

  return (
    <nav className="flex items-center justify-between p-4 bg-gray-900 border-b border-green-700 shadow-xl">

      {/* 🌳 Logo Section (Left Side) */}
      <div className="flex items-center space-x-2">
        <Link href={"/"} className="flex items-center text-white hover:text-green-400 transition-colors">
          {/* Icon: Changed to a vibrant lime/neon green for contrast */}
          <MdFastfood size={36} className="text-lime-400" />
          <span className={logoTextClass}>
            Mealplan
          </span>
        </Link>
      </div>

      {/* Auth/User Section (Right Side) */}
      <div className="flex items-center space-x-4">
        <SignedIn>
          <div className="flex items-center space-x-4">
            {/* User Button */}
            <Link href={"/profile"}>
              <UserButton />
            </Link>

            {/* Sign Out Button - Uses the new gradient style */}
            <SignOutButton>
              <button className={gradientButtonClass}>
                Sign Out
              </button>
            </SignOutButton>
            
          </div>
        </SignedIn>

        <SignedOut>
          {/* Links are now styled with linkClass */}
          <Link href={"/"} className={linkClass}>
            Home
          </Link>
          
          <Link href={"/sign-up"} className={linkClass}>
            Signup
          </Link>
          
          {/* The Sign In button will still use the gradientButtonClass */}
          
        </SignedOut>
      </div>
    </nav>
  )
}

export default NavBar;