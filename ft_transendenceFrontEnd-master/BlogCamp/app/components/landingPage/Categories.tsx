import Person from "~/assets/Person.png"


export default function Categories(){



    return (
        <div className="mt-20 px-10">
            <div className="bg-white/30 backdrop-blur-md rounded-3xl  flex py-10 space-x-8 items-center">
                <div className="bg-red-300 rotate-90  relative">
                    <span className="p-4 bg-orange-500 absolute bottom-0 right-30">Categories</span>
                </div>

                <div className="ml-30 ">
                    <div className="space-y-4 mb-6">
                        <h3 className="font-bold text-4xl">Our categories</h3>
                        <p className="font-thin text-xl">Ultimately, our goal is to deepen our collective<br></br>
                        understanding of the world through the power of writing.</p>
                    </div>

                    <div className="space-y-10">
                        <div className="border border-white rounded-full p-4 text-center text-xl font-bold">
                            <span></span>
                            <h3>UI / UX Design</h3>
                        </div>

                        <div className="border border-white rounded-full p-4 text-center text-xl font-bold">
                            <span></span>
                            <h3>Fullstack Developement</h3>
                        </div>

                        <div className="border border-white rounded-full p-4 text-center text-xl font-bold">
                            <span></span>
                            <h3>Mobile developement</h3>
                        </div>

                        <div className="border border-white rounded-full p-4 text-center text-xl font-bold">
                            <span></span>
                            <h3>Cyber Security</h3>
                        </div>
                    </div>
                </div>
            
                <div>
                    <div className="">
                        <img src={Person} alt="" />
                    </div>
                </div>
            </div>
        </div>
    )
}