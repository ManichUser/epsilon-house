"use client";
import { useRouter } from "next/navigation";
import { useState} from "react";
import Lottie from "lottie-react";
import { video } from "framer-motion/client";

export default function LogementPage() {

    const router=useRouter();
    const optionLogement=[{value:'Stutio',libelle:'Studio'},
                          {value:'Appartement',libelle:'Appartement'},
                          {value:'Duplex',libelle:'Duplex'},
                          {value:'Triplex',libelle:'Triplex'} ];
    const standingLogement=[{value:'haut standing',libelle:'haut standing'},
                            {value:'moyen standing',libelle:'moyen standing'},
                            {value:'standar',libelle:'standar'}]
    const infoLogement=[{Nom:'OTK house',
                         id:'1',
                         img:'./img2.png',
                         video:'./mentTravel.mp4',
                         ville:'Douala', 
                         quartier:'village',
                         price:'280,000 XAF',
                         nbrBed:'2',
                         nbrKItchen:'2',
                         Bath:'2',
                         space:'200 m2'
                          },
                          {Nom:'Hilton hotel',
                           id:'2',
                          img:'./img1.png',
                         video:'./mentTravel.mp4',
                         ville:'Douala', 
                         quartier:'bonapriso',
                         price:'500,000 XAF',
                         nbrBed:'5',
                         nbrKItchen:'2',
                         Bath:'4',
                         space:'700 m2'
                          },
                          {Nom:'maison blanche',
                           id:'3',
                          img:'./img3.png',
                          video:'./mentTravel.mp4',
                          ville:'Yaounde', 
                          quartier:'mvan',
                          price:'380,000 XAF',
                          nbrBed:'2',
                          nbrKItchen:'1',
                          Bath:'2',
                          space:'300 m2'
                          },
                          {Nom:'Belvogar',
                          id:'4',
                          img:'./img4.png',
                          video:'./mentTravel.mp4',
                          ville:'Douala', 
                         quartier:'ndogpassi 2',
                         price:'340,000 XAF',
                         nbrBed:'3',
                         nbrKItchen:'1',
                         Bath:'2',
                         space:'230 m2'
                          },
                          {Nom:'house beach',
                           id:'5',
                          img:'./img5.png',
                          video:'./mentTravel.mp4',
                          ville:'Douala', 
                         quartier:'village-boko',
                         price:'770,000 XAF',
                         nbrBed:'7',
                         nbrKItchen:'1',
                         Bath:'4',
                         space:'510 m2'
                          }      
                        ]
    const filter=document.getElementById('filter');

    const [isVisible,setVisibile]=useState(false);
       const logClick=(
        item:{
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
        })=>{
          localStorage.setItem("selectedItem",JSON.stringify(item))
          router.push(`./detail`)
       }
      const handleClick=()=>{
          setVisibile(!isVisible)
      };
    return (
      <main className="p-10 relative top-44 items-center flex flex-col ">
        <h1 className=" text-2xl font-bold ">Find Any Property</h1>
        <h1>choose from the most avantageous offer</h1>
        
        <div className="relative p-6 mt-5 bg-blue-300/45 w-screen items-center flex flex-col h-auto">
        <div className   = "flex gap-2 items-center">
                <input type= "text"  className="p-3 w-56 "
                id="search" 
                placeholder="Enter a keyword"/>
               <button type="submit">
                <img src="./searchicon.png" 
                  className="w-10 h-10 hover:scale-125"
                alt="search" />
                </button> 
            </div> 
        <button id="filter" onClick={handleClick}
             className="font-bold  mt-2 text-gray-500 active:text-blue-700">filter setting</button>
        <form  method="post " className="items-center flex flex-col">
             <div className={`mt-4 h-auto ${isVisible? "flex flex-col space-y-3":"hidden"}`}>
             <div><input type="submit" className="text-blue-900 font-bold active:text-black" value="Appliquer" /></div> 
              <div className="flex gap-2">
                    <input name="localisation" type="text"
                    className="rounded-md p-2 w-36"
                    placeholder="ville-quartier" />
                  
                  <select  name="stylelogemet" id="selection" title="style logement" 
                  className="rounded-md h-10 w-36" >
                    <option value="">style de logement</option>
                    {optionLogement.map((option)=>(<option key={option.value}
                                        value={option.value}>{option.libelle}</option>
                                        ))}
                  </select>
              </div>
              <div className="flex gap-2" >
                  <select  name="standing" id="standing" title="standing" 
                  className="rounded-md h-10 w-36" >
                    <option value="">standing</option>
                    {standingLogement.map((option)=>(<option key={option.value}
                                        value={option.value}>{option.libelle}</option>
                                        ))}
                  </select>
                  <input name="budget" type="number"
                    className="rounded-md p-2 w-36"
                    placeholder="Budget   XAF"  min='0' /> 
              </div>
              </div>
            </form>  
        </div>
        <div id="container" className="h-auto flex space-y-4 flex-col p-4 w-screen bg-slate-50 mt-4 shadow-md backdrop:bg-zinc-400 ">
            {infoLogement.map((logement)=>(
              <div onClick={()=>{logClick(logement)}} className="flex gap-2 bg-blue-100/30 hover:scale-105">
                        <img src={logement.img}
                    className="w-44  rounded-l-lg"
                    alt="image" />
                <div id={logement.id} className="p-2 items-center">
                  <h1 className="font-bold text-black">{logement.Nom}</h1>
                  <h1 className="text-black"><span>{logement.ville}</span>, <span>{logement.quartier}</span></h1>
                  <h1 className="font-extrabold text-blue-700">{logement.price}</h1>
                  <div>
                      <div className="flex items-center gap-2">
                        <img src="./check.png" className="w-2 h-2" alt="icon" /> 
                        <span className="font-bold text-sm  text-blue-950"><span>Bedroom : </span>{logement.nbrBed}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <img src="./check.png" className="w-2 h-2" alt="icon" /> 
                        <span className="font-bold text-sm  text-blue-950"><span>Kitchen : </span>{logement.nbrKItchen}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <img src="./check.png" className="w-2 h-2" alt="icon" /> 
                        <span className="font-bold text-sm  text-blue-950"><span>Bath: </span>{logement.Bath}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <img src="./check.png" className="w-2 h-2" alt="icon" /> 
                        <span className="font-bold text-sm  text-blue-950"><span>Space : </span>{logement.space}</span>
                      </div>
                  </div>
                </div>
              </div>
            ))}
       
        </div>
      </main>
    );
  }
  