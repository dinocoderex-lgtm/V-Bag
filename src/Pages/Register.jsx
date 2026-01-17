import { use, useState } from "react"
import { Eye, EyeOff, ArrowBigRightDash } from "lucide-react"

export default function Register(){

 const [show, setShow] = useState(false)
 const [hover1, setHover1] = useState(false)
 const [name, setName] = useState(null)
 const [email, setEmail] = useState(null)
 const [password, setPassword] = useState(null)
 

    return(
        <>
        <div className="flex">

            <form className="border-2 border-blue-400 flex flex-col rounded-3xl p-5 bg-black relative gap-8 w-80 shadow-2xl shadow-blue-600">

                <h1 className="text-3xl font-dancing">Admission Form</h1>

                <h3 className="absolute top-15 left-7 font-dancing">Name</h3>
                <input

                onChange={(e) => {setName(e.target.value)}}

                value={name}
                
                type="text"
                
                name="student"
                
                placeholder="Alex"
                
                className="border border-blue-400 outline-none rounded-2xl p-5 focus:border-blue-300 transition-all duration-700 focus:scale-90" />

                <h3 className="absolute top-40 left-7 font-dancing">Email</h3>
                 <input

                   onChange={(e) => {setEmail(e.target.value)}}

                   value={email}
                 
                 type="text"
                 
                 name="email"
                 
                 placeholder="your@gmail.com"
                 
                 className="border border-blue-400 outline-none rounded-2xl p-5 focus:border-blue-300 transition-all duration-700 focus:scale-90" />

                 <h3 className="absolute top-65 left-7 font-dancing">Password</h3>
                  <input

                    onChange={(e) => {setPassword(e.target.value)}}

                    value={password}
                  
                  type={show ? "text" : "password"}
                  
                  name="password"
                  
                  placeholder="Passeord"
                  
                  className="border border-blue-400 outline-none rounded-2xl p-5 focus:border-blue-300 transition-all duration-700 focus:scale-90" />

                  <span 
                  
                  className=" flex w-10 h-10 absolute top-74 left-60 active:scale-90 transition-all duration-100 justify-center items-center"
                  
                onClick={() =>{
                    if(show){
                        setShow(false)
                    }

                    else{
                        setShow(true)
                    }
                }}

                  >{ show ? <Eye /> : <EyeOff />}</span>
                 <div className=" border rounded-2xl h-15 border-blue-400 overflow-hidden relative cursor-pointer" onMouseEnter={() =>{setHover1(true)}} onMouseLeave={() =>{setHover1(false)}}>
                  <button className={`rounded-2xl h-15 z-10 relative transition-all duration-700 w-70 cursor-pointer font-dancing ${hover1 ? "text-red-700 scale-125 font-bold" : ""}`}>Admit</button>

                  <div className={`rounded-2xl h-15 bg-blue-400 relative -top-15 transition-all duration-700 ${ hover1 ? "left-40  scale-125 opacity-100" : "left-90 opacity-0"}`}></div>
                  <div className={`rounded-2xl h-15 bg-blue-400 relative -top-30 transition-all duration-700 ${ hover1 ? "-left-37  scale-125 opacity-100" : "-left-90 opacity-0"}`}></div>
                  </div>
            </form>
        </div>
        </>
    )
}