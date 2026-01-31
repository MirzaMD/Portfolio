"use client"
import { easeIn, easeOut, motion, Variants } from "framer-motion"
import { FaUserCircle, FaBoxes } from "react-icons/fa"
import Link from "next/link"
export default function SecondPage(){
    const fromLeft: Variants ={
        initial:{
            opacity:0, 
            x:-60
        },
        animate:{
            opacity: 1,
            x: 0,
            transition:{
                ease:easeIn,
                duration:0.65,
            }
        }
    }
    const fromRight: Variants ={
        initial:{
            opacity:0, 
            x:60
        },
        animate:{
            opacity: 1,
            x: 0,
            transition:{
                ease:easeOut,
                duration:0.65,
            }
        }
    }
    return(
        <div className="h-screen w-full flex justify-evenly items-center bg-stone-950">
          
           <Link href="/second/projects">
           <motion.div
           variants={fromLeft}
           initial="initial"
           animate="animate"
           className="p-2 sm:p-4 rounded-lg bg-black h-30 w-30 
           sm:h-50 sm:w-50 flex flex-col justify-center items-center
           gap-y-4 hover:bg-stone-900  cursor-pointer"
           style={{boxShadow:` 3px 3px 3px white`}}>
            <FaBoxes className="text-7xl sm:text-9xl text-white
            cursor-pointer"/>
            <p className="text-xl sm:text-3xl font-serif font-bold text-[whitesmoke]">
                Projects
            </p>
           </motion.div>
           </Link>

           <Link href= "/second/profile">
           <motion.div
           variants={fromRight}
           initial="initial"
           animate="animate"
           className="p-2 sm:p-4 rounded-lg bg-black  h-30 w-30 
           sm:h-50 sm:w-50 flex flex-col justify-center items-center
           gap-y-4 hover:bg-stone-900  cursor-pointer"
           style={{boxShadow:` 3px 3px 3px white`}}>
            <FaUserCircle className="text-7xl sm:text-9xl text-white
            cursor-pointer"/>
             <p className="text-xl sm:text-3xl font-serif font-bold text-[whitesmoke]">
                Profile
            </p>
           </motion.div>
           </Link>

        </div>
    )
}