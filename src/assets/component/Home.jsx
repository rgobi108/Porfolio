import React,{useState} from "react";

import Header from "./Header";

export default function Home(){
    const[home,setHome]=useState(false);
    return(

        <>
        <button onClick={()=>{setHome(!home)}}>HOME</button>
        {home && <Header/>}
        
        </>
    );
}