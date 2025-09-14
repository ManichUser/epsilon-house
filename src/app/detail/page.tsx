"use client";
import { useState,useEffect } from "react";
import { useRouter } from "next/navigation";
import LogementPage from "../logement/page";

export default function Detail(){
    const images=["./img6.png","./img3.png"]
    const [show,setShow]=useState(false)
    const [show2,setShow2]=useState(false)
    const [show3,setShow3]=useState(false)
    

    const [selectedItem, setSelectedItem]=useState<{ 
        Nom:string,
        id:string,
        img:string,
        video:string,
        ville:string, 
        quartier:string,
        price:string,
        nbrBed:string,
        nbrKItchen:string,
        Bath:string,
        space:string
    }| null>(null)

    const router=useRouter();

    useEffect(()=>{
        const savedItem=localStorage.getItem("selectedItem")
        if(savedItem){
            setSelectedItem(JSON.parse(savedItem));
        }else{
            router.push("/");
        }
    },[router])
    if(!selectedItem) return 
     <p>chargement...</p>


    return ( 
        <div className="p-6 flex relative top-44 flex-col items-center max-w-screen min-h-screen">
            <h1 className="font-bold text-2xl " >Plus d'informations</h1>
            <div className="w-screen h-auto p-3">
                <video src={selectedItem.video} controls autoPlay  loop muted className="h-full w-full shadow-lg backdrop:bg-slate-600"></video>
            </div>
            <div>
            <img className="mt-4 w-full" src={selectedItem.img} alt="maison" />
            </div>
            <h1 className="text-xl font-extrabold mt-2 ">{selectedItem.Nom}</h1>
            <div className="w-screen h-auto p-3 flex items-center flex-col space-y-4">
                      <div className="flex items-center gap-2">
                        <img src="./check.png" className="w-2 h-2" alt="icon" /> 
                        <span onClick={()=>setShow(!show)}
                         className="font-bold text-sm cursor-pointer active:text-blue-600 text-blue-950"><span>Bedroom : </span>{selectedItem.nbrBed}
                         </span>
                      </div>
                  {  show &&  (<div className="flex flex-col space-y-6">
                        {images.map((image)=>
                            <img src={image} 
                            className="min-h-full min-w-full "
                            alt="image" />
                        )}
                      </div>)}
                      <div className="flex items-center gap-2">
                        <img src="./check.png" className="w-2 h-2" alt="icon" /> 
                        <span onClick={()=>setShow2(!show2)}
                        className="font-bold cursor-pointer text-sm active:text-blue-600  text-blue-950"><span>Kitchen : </span>{selectedItem.nbrKItchen}</span>
                      </div>
                      {  show2 &&  (<div className="flex flex-col space-y-6">
                        {images.map((image)=>
                            <img src={image} 
                            className="min-h-full min-w-full "
                            alt="image" />
                        )}
                      </div>)}
                      <div className="flex items-center gap-2">
                        <img src="./check.png" className="w-2 h-2" alt="icon" /> 
                        <span onClick={()=>setShow3(!show3)}
                         className="font-bold cursor-pointer text-sm active:text-blue-600  text-blue-950"><span>Bath: </span>{selectedItem.Bath}</span>
                      </div>
                      {  show3 &&  (<div className="flex flex-col space-y-6">
                        {images.map((image)=>
                            <img src={image} 
                            className="min-h-full min-w-full "
                            alt="image" />
                        )}
                      </div>)}
                      <div className="flex items-center gap-2">
                        <img src="./check.png" className="w-2 h-2" alt="icon" /> 
                        <span className="font-bold text-sm text-blue-950"><span>Space : </span>{selectedItem.space}</span>
             </div>
            </div>
        </div>
    )
}