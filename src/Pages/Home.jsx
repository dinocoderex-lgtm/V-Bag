import { useState } from "react";
import { NotebookPen, LaptopMinimalCheck } from "lucide-react";
import Tools from "../Components/Tools";

export default function Home(){

    const [icard,setIcard] = useState(false)

    return(
        <>

      <div className="flex gap-20 h-150  absolute lg:left-170 justify-center items-center flex-col lg:flex-row">
        <div className="border border-red-700 w-10 h-10 rounded-full object-cover absolute lg:-top-2 lg:left-230 -top-30 left-60 z-100" onClick={() =>{
            if(icard){
                setIcard(false)
            }
            else{
                setIcard(true)
            }
        }}>
            <img src="" alt="" />
        </div>
        <div className={`flex lg:w-500 lg:h-510 h-500 w-100 backdrop-blur-2xl bg-black/40 absolute ${icard ? "" : "hidden"}`}>
        <div className="border border-red-700 w-50 h-50"></div>
        </div>
         <h1 className="text-6xl font-dancing absolute top-0 ">{icard ? "I-Card" : "Tools"}</h1>
          <Tools  path={"/register"} icon={<NotebookPen size={50}/>} tool={"Notes"}/>
        <Tools  path={"/login"} icon={<LaptopMinimalCheck size={50}/>} tool={"Todo"}/>
      </div>
        
        </>
    )
}