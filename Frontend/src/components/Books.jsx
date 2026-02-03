    import React from 'react'
    import Navbar from './Landing/Navbar'
    const Books = () => {
    return (
        <div>
            <Navbar/>
            <div className='h-screen w-screen bg-[#FFF5FA]'>
                <div className='pt-[110px] px-8 border-2 w-screen  h-full'>
                    <p className='font-bold text-2xl font-[Ubuntu]'>Good Morning, <span className='text-[#A83DFF]'>Atharva</span></p>
                    <div className="pt-5 w-full h-[calc(100vh-180px)] flex flex-col gap-8 overflow-y-auto scrollbar-hide">
                    <div>
                        <p className="text-xl font-semibold mb-4 flex items-center gap-2">
                            Recommended for First Trimester
                        </p>

                        <div className="min-h-[250px] bg-red-200 rounded-xl p-4 flex justify-evenly">
                            <div className="w-40 h-48 bg-white rounded-xl shadow-sm"></div>
                            <div className="w-40 h-48 bg-white rounded-xl shadow-sm"></div>
                            <div className="w-40 h-48 bg-white rounded-xl shadow-sm"></div>
                            <div className="w-40 h-48 bg-white rounded-xl shadow-sm"></div>
                            <div className="w-40 h-48 bg-white rounded-xl shadow-sm"></div>
                            <div className="w-40 h-48 bg-white rounded-xl shadow-sm"></div>
                        </div>
                    </div>


                    <div>
                        <p className="text-xl font-semibold
                                    mb-4 flex items-center gap-2">
                        Recomended for Second Trimester
                        </p>
                        <div className="min-h-[250px] bg-red-200 rounded-xl p-4 flex justify-evenly">
                            <div className="w-40 h-48 bg-white rounded-xl shadow-sm"></div>
                            <div className="w-40 h-48 bg-white rounded-xl shadow-sm"></div>
                            <div className="w-40 h-48 bg-white rounded-xl shadow-sm"></div>
                            <div className="w-40 h-48 bg-white rounded-xl shadow-sm"></div>
                            <div className="w-40 h-48 bg-white rounded-xl shadow-sm"></div>
                            <div className="w-40 h-48 bg-white rounded-xl shadow-sm"></div>
                        </div>
                    </div>

                    <div>
                        <p className="text-xl font-semibold
                                    mb-4 flex items-center gap-2">
                        Recomended for Third Trimester
                        </p>
                        <div className="min-h-[250px] bg-red-200 rounded-xl p-4 flex justify-evenly">
                        {Array(6).fill(0).map((_, i) => (
                            <div className='flex flex-col justify center items-center'>
                                <div
                                key={i}
                                className="w-40 h-48 bg-white rounded-xl shadow-sm overflow-hidden 
                                            flex items-center justify-center"
                                >
                                <img
                                    src="/images/Cover.png"
                                    alt="Book"
                                    className="w-full h-full object-contain"
                                />
                                </div>
                                <div>Title</div>
                                <div>Author</div>
                            </div>
                        ))}
                        </div>


                    </div>

                    <div>
                        <p className="text-xl font-semibold
                                    mb-4 flex items-center gap-2">
                        Baby Care Essentials
                        </p>
                        <div className="min-h-[250px] bg-red-200 rounded-xl p-4 flex justify-evenly">
                            <div className="w-40 h-48 bg-white rounded-xl shadow-sm"></div>
                            <div className="w-40 h-48 bg-white rounded-xl shadow-sm"></div>
                            <div className="w-40 h-48 bg-white rounded-xl shadow-sm"></div>
                            <div className="w-40 h-48 bg-white rounded-xl shadow-sm"></div>
                            <div className="w-40 h-48 bg-white rounded-xl shadow-sm"></div>
                            <div className="w-40 h-48 bg-white rounded-xl shadow-sm"></div>
                        </div>
                    </div>
                    </div>

                </div>
            </div>
        </div>
    )
    }

    export default Books
