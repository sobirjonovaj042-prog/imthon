import { Link } from "react-router-dom"
import { useState } from "react"

function Mis() {
    const[Mis, setMis] = useState(false) 
    return (
        <div>
            {/* <div className="w-[1700px] h-[60px] bg-[#fff] flex">
                <div className="w-[900px] h-[50px] absolute  flex">
                    <img className="w-[64px] h-[64px] ml-[60px] p-[3px]" src="https://img.icons8.com/3d-fluency/94/linkedin--v1.png" alt="linkedin--v1" />
                    <div className="w-[300px] h-[200px] ">
                        <div className=" w-[350px] ml-[20px] h-[40px]  mt-[10px]  rounded-[20px]  border-[#fff] border-[2px]   ">
                            <h2 className="ml-[30px] mt-[5px]">search</h2>
                        </div>
                        <img className="w-[20px] h-[20px] mt-[-30px] ml-[25px] " src="https://img.icons8.com/ios-glyphs/30/search--v1.png" alt="search--v1" />
                    </div>

                </div>
                <div className="w-[152px] h-[100px] p-[10px] ml-[620px] ">
                    <div className="w-[95px] h-[100px] mt-[-10px]  ml-[20px]">
                        <img className="" width="35" height="35" src="https://img.icons8.com/sf-regular-filled/48/home-page.png" alt="home-page" />
                        <h1 className="text-[15px]">Home</h1>
                    </div>

                </div>
                <div className="w-[95px] h-[100px]   ">
                    <img className="" width="35" height="35" src="https://img.icons8.com/sf-regular-filled/48/home-page.png" alt="home-page" />
                    <h1 className="text-[15px]">Home</h1>
                </div>
                <div className="w-[95px] h-[100px]  ">
                    <img className="" width="35" height="35" src="https://img.icons8.com/sf-regular-filled/48/home-page.png" alt="home-page" />
                    <h1 className="text-[15px]">Home</h1>
                </div>
                <div className="w-[95px] h-[100px]   ">
                    <img className="" width="35" height="35" src="https://img.icons8.com/sf-regular-filled/48/home-page.png" alt="home-page" />
                    <h1 className="text-[15px]">Home</h1>
                </div>
                <div className="w-[95px] h-[100px]   ">
                    <img className="" width="35" height="35" src="https://img.icons8.com/sf-regular-filled/48/home-page.png" alt="home-page" />
                    <h1 className="text-[15px]">Home</h1>
                </div>
                <div  className="w-[95px] h-[100px]  flex ">
                    <img className="w-[30px] h-[30px] rounded-[50px]  mt-[5px]" src="https://i.pinimg.com/vwebp/736x/75/f0/f6/75f0f6b7dd94dbd496b5a49f7c534862.webp" alt="" />
                    <h1 className="mt-[35px] ml-[-24px]">Me</h1>

                    <div className="w-[50px] h-[80px]  ">
                        <img className="ml-[80px] mt-[2px]" width="30" height="30" src="https://img.icons8.com/ios-glyphs/30/1A1A1A/circled-menu--v2.png" alt="circled-menu--v2" />
                        <h2 className="w-[60px] h-[40px] text-[10px] ml-[70px] mt-[5px] ">For  Business</h2>
                        <div className="w-[50px] h-[90px] ">
                            <div className="w-[25px] h-[25px] bg-[#F2BF07] ml-[160px] mt-[-70px]"></div>
                            <h2 className="w-[100px] h-[40px] mt-[5px] ml-[150px] text-[10px]"> Try premium for £0</h2>


                        </div>
                    </div>
                    <div className="w-[2px] h-[60px] bg-[#9E9998]"></div>

                </div>
            </div>
            <div className="w-[1693px] h-[750px] bg-[#f2f2f2] p-[10px] ">
                <div className="w-[900px] h-[700px] bg-[#fff] ml-[90px] mt-[30px] rounded-[20px]   ">
                    <div className="w-[900px] h-[200px]  ">
                        <img className="w-[900px] h-[200px] object-cover" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8UCZG_Cf4JOdbhSf9bV4x9t6GsR2TsLOTFzmsuzD3EVwDHXrWUIprgxR1&s=10" alt="" />
                        <div className="w-[200px] h-[200px]   absolute ml-[60px] mt-[-80px] ">
                            <img className="rounded-[100px]" src="https://i.pinimg.com/vwebp/736x/75/f0/f6/75f0f6b7dd94dbd496b5a49f7c534862.webp" alt="" />

                        </div>
                        <div className="w-[330px] h-[335px]  mt-[140px] ml-[10px]  ">
                            <div className=" w-[60px] h-[60px] ">
                                <h2 className=" w-[500px] h-[60px] text-[30px] ml-[10px]">Jasmina Sobirjonova</h2>
                                <h2 className=" w-[90px] h-[30px] ml-[600px] mt-[-50px]">it company</h2>
                                <span className="ml-[20px]">--</span>
                            </div>


                            <div className="w-[450px] h-[120px] bg-[#f2f2f2] mt-[20px] p-[10px] ml-[10px] ">
                                <h2 className="text-[20px] ml-[10px]">Jasmina you eren`t  verified yet</h2>

                                <p className="text-[15px] ml-[10px]">verifed members get 60% more profile views on average </p>
                                <div className="w-[90px] h-[30px] border-[2px] border-[#000] rounded-[20px] mt-[10px] ml-[20px]">
                                    <h2 className="text-[15px] ml-[5px]">verify now</h2>
                                </div>
                            </div>
                            <h2 className=" ml-[15px] mt-[10px]">Toshkent Uzbekiston <a className="text-[#190EED] fond-bold" href="\">Consloct info</a></h2>
                            <div className="w-[500px] h-[90px] flex mt-[20px]">
                                <div className="w-[100px] h-[30px] border-[2px] border-[#190EED] bg-[#190EED] rounded-[20px] mt-[10px] ml-[20px]">
                                    <h1 className="text-[#fff] ml-[11px]">open to</h1>

                                </div>

                                <div className="w-[140px] h-[30px] border-[2px] border-[#190EED]  rounded-[20px] mt-[10px] ml-[20px]">
                                    <h1 className="text-[#190EED] ml-[19px]">add Section</h1>

                                </div>
                                <div className="w-[140px] h-[30px] border-[2px] border-[#190EED]  rounded-[20px] mt-[10px] ml-[20px]">
                                    <h1 className="text-[#190EED] ml-[19px]">add Section</h1>

                                </div>
                                <div className="w-[40px] h-[40px] border-[2px] border-[#CFC8C8]  rounded-[20px] mt-[5px] ml-[20px]">
                                    <h1 className="text-[#190EED] ml-[14px] "></h1>

                                </div>
                            </div>
                        </div>

                    </div>

                    <div className=" w-[450px] h-[250px] bg-[#fff] ml-[950px] mt-[-200px] p-[10px]">

                        <h2 className="text-[25px] ml-[20px] mt-[20px]">Profile lamguge</h2>
                        <p className="text-[15px] ml-[20px]">Engilish</p>
                        <div className="w-[30px] h-[30px] bg-[#f2f2f2] ml-[400px] mt-[-60px] p-[10px]">
                            <img className="w-[15px] h-[15px] mt-[-5px] object-cover" src="https://img.icons8.com/material/24/pencil--v2.png" alt="pencil--v2" />
                        </div>
                        <div className=" h-[2px] bg-[#f2f2f2] mt-[30px] mt-[60px]"></div>
                        <h2 className="text-[25px] mt-[10px] ml-[10px]">Public frofile & URL</h2>
                        <p className="text-[12px] mt-[10px] ml-[10px]">www.linkeden.com.in/jasmina <br /> Sobirjonova-b118a1925</p>
                        <div className="w-[30px] h-[30px] bg-[#f2f2f2] ml-[400px] mt-[-60px] p-[10px]">
                            <img className="w-[15px] h-[15px] mt-[-5px] object-cover" src="https://img.icons8.com/material/24/pencil--v2.png" alt="pencil--v2" />
                        </div>


                    </div>
                    <div className="w-[450px] h-[300px]  ml-[950px] mt-[20px]">
                        <img className="w-[450px] h-[400px]" src="https://yt3.googleusercontent.com/i6KNxiy3gME-BulL4WnuGkTGqHuSYF8jl1WRn0rXftcJdSYK7dHKcJ3gLAaPc-KfhmLSYPwf824=s900-c-k-c0x00ffffff-no-rj" alt="" />
                    </div>
                </div>
               
                    <div onClick={() => setMis(true)}  className="w-[230px] h-[35px] bg-[#f2f2f2] ml-[1200px] mt-[-25px] p-[10px] flex border-[2px] border-[#A5A5B5] rounded-[10px]">
                        <img className="w-[20px] h-[20px] mt-[-5px] rounded-[10px]" src="https://i.pinimg.com/vwebp/736x/75/f0/f6/75f0f6b7dd94dbd496b5a49f7c534862.webp" alt="" />
                        <h1 className="mt-[-5px] ml-[10px]">Messageing</h1>
                        <p className="ml-[60px] mt-[-10px]">...</p>
                        <img className="w-[15px] h-[15px] ml-[5px] object-cover" src="https://img.icons8.com/material/24/pencil--v2.png" alt="pencil--v2" />

                    </div>
                    {Mis &&(
                        <div onClick={() => setMis(false)}>
            <div className="w-[486px] h-[790px] bg-[#f2f2f2] ml-[600px] absolute mt-[-760px]">
                <div className="w-[486px] h-[60px] bg-[#fff] p-[10px] flex border-[1px] border-[#A5A5B5]">
                    <img className="w-[40px] h-[40px] rounded-[20px]" src="https://i.pinimg.com/vwebp/736x/75/f0/f6/75f0f6b7dd94dbd496b5a49f7c534862.webp" alt="" />
                    <h2 className="ml-[20px] mt-[5px]">Massaging</h2>
                    <p className=" w-[20px] h-[20px] ml-[250px]">...</p>
                    <img className="w-[20px] h-[20px] ml-[5px] mt-[10px] object-cover" src="https://img.icons8.com/material/24/pencil--v2.png" alt="pencil--v2" />
                    <img className="w-[25px] h-[25px] mt-[7px]" src="https://img.icons8.com/ios-glyphs/30/expand-arrow--v1.png" alt="expand-arrow--v1" />
                </div>
                <div className=" w-[450px] ml-[20px] h-[40px]  mt-[10px]  rounded-[10px]  border-[#fff] border-[2px] flex   ">
                    <h2 className="ml-[40px] mt-[5px]">search Masaging</h2>
                    <img className="w-[45px] h-[45px] ml-[220px] mt-[-4px]" src="https://img.icons8.com/external-flat-papa-vector/78/external-Adjustments-photo-and-video-flat-papa-vector.png" alt="external-Adjustments-photo-and-video-flat-papa-vector" />
                </div>
                <img className="w-[20px] h-[20px] mt-[-30px] ml-[30px] " src="https://img.icons8.com/ios-glyphs/30/search--v1.png" alt="search--v1" />
                <div className="w-[450px] h-[40px] bg-[#f2f2f2] mt-[20px] ml-[20px] flex">
                    <h1 className="ml-[40px] text-[25px] text-[#13EB0C]">Facused</h1>
                    <h2 className="ml-[170px] text-[25px]  text-[#333]">Other</h2>

                </div>
                <div className="w-[600px] h-[1px] bg-[#fff] mt-[15px]">
                    <div className="w-[200px] h-[1px] bg-[#13EB0C]"></div>
                </div>
                <div className="w-[450px] h-[550px] bg-[#fff] mt-[10px] ml-[15px] p-[10px]">
                    <img className="mt-[50px]" src="/Screenshot 2026-08-02 141743.png" alt="" />
                    <h2   className="ml-[150px]">  No massages get</h2>
                    <p  className=" ml-[10px] mt-[10px] text-center">Reach out and start a converston <br />to advearnce your career</p>
                    <div className="w-[150px] h-[30px] border-[1px] border-[#000] ml-[150px] rounded-[20px] mt-[20px]"> 
                        <h2 className="ml-[10px]">send a massages</h2>
                    </div>

                </div>
            </div>



        </div> 
                    )}
                


            </div> */}


<div  className=" w-[1520px] h-[418px]">
    <img className="w-[1566px] h-[600px] " src="https://artelelectronics.com/_next/image?url=%2Fvideos%2Fstove-animation%2Fnew%2Fbg.webp&w=1920&q=75" alt="" />
    <img className="mt-[-350px] w-[720px] h-[403px] ml-[400px] object-cover" src="https://artelelectronics.com/_next/image?url=%2Fvideos%2Fstove-animation%2Fnew%2Fstove.webp&w=1920&q=75" alt="" />
        <img className="w-[270px] h-[97px] mt-[-450px] ml-[300px] " src="https://artelelectronics.com/videos/stove-animation/icons/5%20Multi-uz.svg" alt="" />
        <img className="w-[270px] h-[97px]  ml-[600px] mt-[-80px]" src="https://artelelectronics.com/videos/stove-animation/icons/300-uz.svg" alt="" />
        <img className="w-[270px] h-[97px] ml-[900px] mt-[-95px]" src="https://artelelectronics.com/videos/stove-animation/icons/Eco-uz.svg" alt="" />
        <div className="w-[1545px] h-[418px]  ">
            <div className="w-[1545px] h-[418px] mt-[-80px]">

            </div>
            <img className="   " src="https://artelelectronics.com/_next/image?url=%2Fvideos%2Frefrigerator-animation%2Fnew%2Fmain.webp&w=1920&q=75" alt="" />
            <img className="mt-[-887px] ml-[10px]" src="https://artelelectronics.com/_next/image?url=%2Fvideos%2Frefrigerator-animation%2Fnew%2Flight.webp&w=1920&q=75" alt="" />
        </div>
   

</div>



























        </div>
    )
}
export default Mis