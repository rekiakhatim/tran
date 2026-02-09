import Stars from "~/assets/Stars.png"
import Earth from "~/assets/Rename.png"
import Person from "~/assets/Person.png"


export default function Header(){




    return (
        <div className="h-full  pt-12 mx-40 ">
            <div className="h-1/2 ">
                <h1 className="text-center text-5xl tracking-[.25em] uppercase font-bold text-black mt-30">Inspiring Persons stories & ideas 
                        <br></br>Hear Them Out</h1>
            </div>

            <div className="flex justify-between mt-4 ">

                <div className="mt-30">
                    <p className="font-light leading-9 text-2xl mb-2 text-black">A place to read, write, 
                        <br></br>and deepen your 
                        <br></br>understanding</p>

                    <img src={Earth} alt="" />
                </div>

                <div className="flex flex-col items-center relative ">
                    <img src={Person} alt="" className="" />

                    <div className="bg-white/30 backdrop-blur-md rounded-full border absolute bottom-20 px-16 py-6 space-x-10">
                        <button className="bg-[#F27F0D] py-4 px-8 rounded-4xl cursor-pointer hover:bg-oranger-500">Write a Story</button>
                        <button className="bg-transparent border border-white py-4 px-8 rounded-4xl cursor-pointer">Join Community</button>
                    </div>
                </div>

                <div>
                    <img src={Stars} alt="" className="mt-30 "/>
                    <p className="font-light text-2xl leading-9 text-right text-black">
                        10 Years Of 
                        <br></br>Existing
                    </p>
                </div>
            </div>

        </div>
    )
}