import Link from "next/link"
export default function NousJoindre(){
    const phoneNumber="657857548";
    return ( <div className="flex h-52 top-40 mt-2 justify-center relative min-w-screen">
      
        <div className="flex flex-col items-center gap-4 relative p-4">
            <p className="">Avec <span className="text-blue-700 font-bold">Epsilon house</span> vous beneficiez d'un service rapide  fournit par  des experts de ce domaine.</p>
            <p>N'exister pas à nous contacter pour plus d'assistance</p>
            <Link href={`https://wa.me/${phoneNumber}?text=Bonjour`} target="_blank" rel="noopener noreferrer" className="bg-blue-500 active:bg-blue-600 p-3 w-18 relative rounded-xl text-2xl h-14 text-center ">Join us</Link>
        </div>

    </div>

    )
}