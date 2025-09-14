import Link from "next/link";
export default function Hero () {
    return(  <section className="relative h-auto w-full  pt-2 lg:h-screen lg:flex">
    <img 
        src="/mobileImg/hero.jpeg" 
        alt="hero" 
        className="h-screen top-0 lef-0 w-screen absolute z-1000 " 
    />

 <div className="lg:flex lg:flex-col lg:w-2/3 lg:p-8 lg:mr-4">
 <h1 className="relative top-40 text-white  lg:text-6xl font-bold text-4xl m-5 "> Get your <span className="text-blue-700">Property</span> with agents.</h1>

    <div className=" hidden relative top-32 lg:flex lg:gap-10 lg:flex-col justify-between mt-16 items-center lg:w-auto  p-3 h-18 max-w-sm">
        <div className="hidden lg:w-auto lg:text-white lg:relative lg:flex lg:text-2xl lg:gap-4 lg:pl-12 lg:flex-col">
            <h1>- Des agents experimentes</h1>
            <h1>- Des agents disponibles</h1>
            <h1>- Des agents fiere d'accomplir leur devoir</h1>
        </div>
        <Link href="/logement"  className="text-blue-500 text-xs hidden  lg:flex gap-1 relative active:scale-110 "> 
        <span>See all property</span>
        <img 
        src="/mobileImg/flechas.png" 
        className="hover:scale-x-110"
        alt="fleche" 
         />
        </Link>
    </div>
 </div>
 <div id="rigthcomp" className="lg:w-full lg:h-full  lg:absolute lg:right-0 lg:left-1/2 lg:pr-16 lg:flex lg:justify-end">

        <div className="lg:w-full lg:flex  lg:flex-col lg:pr-5">
           <div className="relative top-48 rounded-xl  flex p-2 ml-3 mr-3 justify-center bg-white h-80
                            lg:h-2/3 lg:w-1/2  ">
              <img 
              src="/img1.png" 
              alt="logement"
              className=" h-auto object-fill border-dashed relative rounded-xl "
              />
              <div className="absolute lg:w-full  lg:pl-28 lg:justify-center lg:p-8 lg:flex lg:flex-col lg:space-y-4
                               bg-black/30  bottom-2 rounded-b-xl shadow-sm p-4 h-1/2 mt-32">
                <div className="lg:w-full
                                flex justify-between items-center lg:text-4xl">
                  <p className="text-lg text-blue-500 font-bold lg:text-4xl relative">280,000 <span className="text-blue-500">XAF</span></p>
                  <div className="flex items-center gap-2">
                  <img src="/check.png"
                  className="h-3 w-3 lg:w-6 lg:h-6"
                  alt="etoile" />
                  <span className="font-bold text-yellow-400">3.5</span>
                  </div>
                </div>
                <h1 className="lg:text-4xl
                                text-2xl font-bold text-white relative">Residence hilton hotel</h1>
                  <div className=" flex  gap-2 items-center lg:w-full ">
                    <img src="/check.png" 
                    className="h-4 w-3 lg:h-8 lg:w-6"
                    alt="icon"  />
                    <span className="lg:text-2xl
                                    text-slate-200">Douala, Bonapriso, Av: l'independance</span>
                  </div>
                  <div className="flex m-2 items-center lg:w-full lg:flex lg:items-center ">

                  <img src="Line1.png" className="hidden lg:flex" alt="line"  />
                  <img src="Line1.png" className="hidden lg:flex" alt="line"  />
                  <img src="Line1.png" className="hidden lg:flex" alt="line"  />
                  <img src="Line1.png" className="hidden lg:flex" alt="line"  />
                  <img src="Line1.png"  alt="line"  />
                  <img src="Line1.png"  alt="line"  />
                  <img src="Line1.png"  alt="line"  />
                  <img src="Line1.png"  alt="line"  />
                  <img src="Line1.png"  alt="line"  />
                  <img src="Line1.png"  alt="line"  />
                  <img src="Line1.png"  alt="line"  />
              
                  </div>
                  <div className="lg:w-4/5
                                  flex w-fill mt-2 justify-between pl-6 pr-6">
                    <div className=" flex gap-1 items-center">
                      <img src="/check.png" 
                      className="h-4 w-3"
                      alt="icon"  />
                      <span className="text-slate-200">3 Bed</span>
                    </div>
                    <div className=" flex gap-1 items-center">
                      <img src="/check.png" 
                      className="h-4 w-3"
                      alt="icon"  />
                      <span className="text-slate-200">3 Bed</span>
                    </div>
                    <div className=" flex gap-1 items-center">
                      <img src="/check.png" 
                      className="h-4 w-3"
                      alt="icon"  />
                      <span className="text-slate-200">2 Bath</span>
                    </div> 
                  </div>
              </div>
            </div>
        
            <div className="relative top-32 lg:justify-center lg:left-16 flex justify-between mt-16 items-center  p-3 h-auto max-w-sm">
              <div className="relative  flex justify-center gap-2   p-3 h-18 max-w-sm">
                  <div className="relative h-1 w-6 bg-white "></div>
                  <div className="relative h-1 w-6 bg-white "></div>
                  <div className="relative h-1 w-16 bg-blue-700 "></div> 
              </div>
                <Link href="/logement"  className="text-blue-500 text-xs flex gap-1 relative active:scale-110 lg:hidden"> 
                <span>See all property</span>
                <img 
                src="/mobileImg/flechas.png" 
                className="hover:scale-x-110"
                alt="fleche" 
                />
                </Link>
            </div>
        </div>
    </div>
 
    </section>
);
}
