import { useNavigate } from "react-router"

export default function Tools({path,icon,tool}){

    const navigate = useNavigate();

    return(
        <>
        <div className="flex border-2 border-blue-500 rounded-2xl w-50 h-40 bg-black justify-center items-center hover:scale-115 transition duration-400 shadow-2xl shadow-blue-400 cursor-pointer" onClick={() => {navigate(path)}}>
            <h1 className="text-red-600">{icon}</h1>
            <h1 className="font-dancing">{tool}</h1>
            
        </div>
        </>
    )
}