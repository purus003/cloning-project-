import React from "react";
import Navbar from "./navbar";
import { useSelector } from "react-redux";
export default function Dashboard(){
    const  result  = useSelector((state) => state.log.result);

    return(<>
    <Navbar/>
    <div>
         <h5 style={{color:"#057092"}} className="mt-5 ms-5">Welcome ,{result.first_name}</h5>
    </div>
    </>)
}