import { Link } from "react-router-dom"
import { useState } from "react"
function Salom() {
    const [salom, setSalom] = useState(false)
        const [salom2, setSalom2] = useState(false)

    return (
        <div>
            
                <div className="w-[1600px] h-[60px] bg-[#f2f2f2] flex">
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
                    <div onClick={() => setSalom(true)} className="w-[95px] h-[100px]  flex ">
                        <img className="w-[30px] h-[30px] rounded-[50px]  mt-[5px]" src="https://i.pinimg.com/vwebp/736x/75/f0/f6/75f0f6b7dd94dbd496b5a49f7c534862.webp" alt="" />
                        <h1 className="mt-[35px] ml-[-24px]">Me</h1>
                        <img src="" alt="" />
                        <div className="w-[50px] h-[90px] ">

                        </div>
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
                    {salom && (
                         
            <div onClick={()=> setSalom(false)}>
            <div className="w-[300px] h-[479px] bg-[#fff] flex ml-[-300px] absolute  p-[10px] mt-[70px] border-[1px] border-[#f2f2f2]">
                <div className="w-[300px] h-[60px]">
                    <img className="w-[60px] h-[60px] rounded-[30px] " src="https://i.pinimg.com/vwebp/736x/75/f0/f6/75f0f6b7dd94dbd496b5a49f7c534862.webp" alt="" />
                    <h2 className="ml-[80px] mt-[-40px]">Jasmina Sobirjonova</h2>
                    <div className="w-[289px] h-[1px] bg-[#f2f2f2] mt-[40px]"></div>
                    <div className="w-[400px] h-[40px] flex gap-[10px]">
                        <div className="w-[120px] h-[30px] border-[2px]  border-[#190EED]  rounded-[20px] mt-[10px] ml-[0px]">
                            <h1 className="text-[#190EED] ml-[19px]">view profile</h1>

                        </div>
                        <div className="w-[120px] h-[30px] bg-[#190EED]  border-[2px] border-[#190EED]  rounded-[20px] mt-[10px] ml-[0px]">
                            <h1 className="text-[#fff] ml-[19px]">verify now</h1>

                        </div>
                    </div>
                    <div className="w-[600px] h-[1px] bg-[#fff] mt-[15px]"></div>
                    <div className="w-[278px] h-[150px] bg-[#fff]  ">
                        <h2>Account</h2>
                        <div className="w-[300px] h-[90px] flex mt-[10px]">
                            <div className="w-[25px] h-[25px] bg-[#F2BF07] ]"></div>
                            <h2 className="w-[200px] h-[40px] ml-[10px] text-[15px] text-[##B0A9A9]"> Try premium for £0</h2>

                        </div>
                        <div className="w-[200px] h-[20px] mt-[-50px] text-[#CCC6C6]">
                            <h1>settings & Privacy</h1>
                            <h3>help</h3>
                            <h4>Language</h4>
                        </div>
                        <div className="w-[289px] h-[1px] bg-[#f2f2f2] mt-[60px]"></div>


                        <h2 className="mt-[0px]">Manage</h2>
                        <div className="w-[200px] h-[20px] mt-[10px] text-[#CCC6C6]">
                            <h1>settings & Privacy</h1>
                            <h3>help</h3>
                            <h4>Language</h4>
                        </div>
                        <div className="w-[289px] h-[1px] bg-[#f2f2f2] mt-[60px]"></div>
                        <h2 className="mt-[5px] text-[#CCC6C6]">Sign ont</h2>
                    </div>

                </div>



            </div>

        </div>

        
                    )}
                </div>
                <div className="w-[300px] h-[300px] bg-[#f2f2f2] mt-[20px]    ml-[20px]">
                    <div className="w-[300px] h-[70px]  ">
                        <img className="w-[300px] h-[70px] object-cover" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8UCZG_Cf4JOdbhSf9bV4x9t6GsR2TsLOTFzmsuzD3EVwDHXrWUIprgxR1&s=10" alt="" />
                        <Link to='/mis'>
                            <div className="w-[70px] h-[70px]     absolute mt-[-30px] ml-[40px]">
                                <img className="rounded-[50px]" src="https://i.pinimg.com/vwebp/736x/75/f0/f6/75f0f6b7dd94dbd496b5a49f7c534862.webp" alt="" />

                            </div>

                        </Link>

                        <div className="w-[300px] h-[150px] bg-[] mt-[50px] ">
                            <h1 className="w-[350px] h-[40px] text-[30px] ml-[10px]">Jasmina sobirjo.....</h1>
                            <h2 className="ml-[10px]">--</h2>
                            <p className="w-[150px] h-[60px] mt-[10px] ml-[10px] text-[#333]">Topshkent ,Tashkent</p>
                            <span className="w-[60px] h-[40px] ml-[10px] text-[#000]">it home</span>
                        </div>
                    </div>




                </div>
                <div className="w-[300px] h-[95px] bg-[#f2f2f2] mt-[20px] ml-[20px] ">

                    <h2 className="w-[250px] h-[60px] ml-[20px] ">Unlock premiun tools and grow  <br />your career</h2>
                    <div className="w-[300px] h-[90px] flex">
                        <div className="w-[30px] h-[30px]  bg-[#F7F30C] ml-[10px]"></div>
                        <h2 className="ml-[10px]">Try 1 month for £60</h2>
                    </div>


                </div>
                <div className="w-[300px] h-[70px] bg-[#f2f2f2] mt-[20px] ml-[20px] p-[10px]">
                    <h2 className="w-[50px] h-[20px] ml-[20px] mt-[-5px]">Connection</h2>

                    <p className=" w-[150px] h-[30px] ml-[20px] text-[#333] "> Grow your netwook</p>

                </div>
                <div className="w-[300px] h-[200px] bg-[#f2f2f2] mt-[20px] ml-[20px]">

                </div>
                <div className="w-[800px] h-[100px] bg-[#fff] ml-[400px]   mt-[-700px] p-[10px] flex border-[#f2f2f2] border-[3px]  rounded-[20px]">
                    <img className=" w-[60px] h-[60px]  rounded-[50px] ml-[10px] " src="https://i.pinimg.com/vwebp/736x/75/f0/f6/75f0f6b7dd94dbd496b5a49f7c534862.webp" alt="" />
                    <div className=" w-[900px] ml-[20px] h-[40px]    rounded-[20px]   border-[#f2f2f2] border-[2px]   ">
                        <h2 className="ml-[20px] mt-[5px]">Start a post</h2>
                        <div onClick={() => setSalom2(true)} className="w-[500px]  h-[40px] gap-[60px] mt-[15px]   ml-[60px] flex">
                            <img className="w-[24px] h-[24px] " src="https://img.icons8.com/material-rounded/24/40C057/video.png" alt="video"  />
                            <h1 className="ml-[-50px]">video</h1>
                            <img className="w-[24px] h-[24px] " src="https://img.icons8.com/material-rounded/24/40C057/video.png" alt="video"  />
                            <h1 className="ml-[-50px]">video</h1>
                            <img className="w-[24px] h-[24px] " src="https://img.icons8.com/material-rounded/24/40C057/video.png" alt="video"  />
                            <h1 className="ml-[-50px]">video</h1>



                        </div>
                        {salom2 && (
                             <div onClick={() => setSalom2(false)}>
        <div className="w-[w-[1520px] h-[600px] absolute bg-[#fff] flex">
            <h1  className="ml-[20px] mt-[10px] text-[20px]">Editor</h1>
            <h2  className="ml-[1598px] mt-[10px] text-[">x</h2>
             <div className="w-[8089px] h-[1px] bg-[red] mt-[60px] ml-[-1670px]"></div>
        </div>
        <img  className="mt-[-400px] ml-[600px]" src="/Screenshot 2026-08-03 114840.png" alt="" />
        <div className="w-[250px] h-[150px] bg-[#fff] ml-[700px]">
<h2 className=" w-[600px] text-[40px] ml-[-40px]">select files to blgin</h2>
<p  className="text-center text-[15px]">shere images or a singel video in your post</p>
<div className="w-[190px] h-[30px] border-[2px] border-[#190EED] bg-[#190EED]  rounded-[20px] mt-[20px] ml-[40px]">
                                    <h1 className="text-[#fff] ml-[12px]">upload from computer</h1>

                                </div>
        </div>
       </div>
                        )}
                    </div>

                </div>
                <div className="w-[800px] h-[550px] bg-[#fff] ml-[400px] mt-[20px] rounded-[20px]  border-[#f2f2f2] border-[5px] ">
                    <h2 className="ml-[40px] mt-[20px]">recommended for you</h2>
                    <div className="w-[550px] h-[120px] bg-[#fff] ml-[10px] mt-[-10px] p-[40px] flex ">
                        <img className="w-[50px] h-[50px] object-cover  rounded-[50px]  ml-[10px] mt-[5px]" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbxl82gz1Yc1MdgjsFbvEWOSU8Fh-f4y-qzP1YAgJtpL0v19ErB0BcUAAQ&s=10" alt="" />
                        <div className="w-[500px] h-[50px]  ml-[20px] ">
                            <h2 className="text-[20px]">Alisher Sadullaeov </h2>
                            <p> santor | stanford | youth affarirs Agency | chess </p>
                            <p> prfil</p>
                            <p className="text-[#333] text-[12px]">prpotlar on linkonfan </p>
                        </div>

                    </div>
                    <div className="w-[550px] h-[69xpx] bg-[#fff] ml-[30px] mt-[40px] p-[10px] flex">
                        <img className="w-[50px] h-[50px] object-cover  rounded-[50px]  ml-[10px] mt-[5px]" src="https://www.gazeta.uz/media/img/2021/11/kKyupf16372120756123_l.jpg" alt="" />
                        <div className="w-[500px] h-[50px]  ml-[30px]">
                            <h2 className="text-[20px]">sherzoid shermatov</h2>
                            <p>Minister of Digital| Technologises of  the repubilc of   </p>
                            <p>uzbekiston </p>
                            <p className="text-[#333] text-[12px]">prpotlar on linkonfan </p>
                        </div>

                    </div>
                    <div className="w-[550px] h-[69xpx] bg-[#fff] ml-[30px] mt-[40px] p-[10px] flex">
                        <img className="w-[50px] h-[50px] object-cover  rounded-[50px]  ml-[10px] mt-[5px]" src="https://cdn.uza.uz/2025/12/30/10/05/BFTDIgsGXGQKlLAYqDpiQLWZzwzIWeuU_front.jpg" alt="" />
                        <div className="w-[500px] h-[50px]  ml-[30px]">
                            <h2 className="text-[20px]">Gunoza Ismoyilva</h2>
                            <p>Dr,.porf |Exescutive Director of the  El-Yurt umidi Foundation|Morther of 3 sors  </p>
                            <p className="text-[#333] text-[12px]">prpotlar on linkonfan </p>
                        </div>

                    </div>
                    <div className="w-[790px] h-[3px] bg-[#f2f2f2] mt-[60px]"> </div>
                </div>

                <div className="w-[360px] h-[312px] bg-[#fff] ml-[1243px] mt-[-700px]  rounded-[20px]  border-[#f2f2f2] border-[2px] ">
                    <p className=" w-[413px] h-[41px] text-[20px] ml-[20px] p-[10px]      ">today`s pizzles</p>
                    <div className=" w-[372px] h-[48px]  ml-[10px] p-[20px] flex">
                        <img className="w-[40px] h-[40px] object-cover rounded-[50px] ml-[10px] mt-[-5px] " src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxhN64C4VJuNtim-izvWINBu7kwMg8-Rn-XFdI-hobKUvvDFHic0l5-xVf&s=10" alt="" />
                        <div className="w-[2000px] h-[30px]  ml-[20px]">
                            <h2 className="ml-[10px]">zip# 999</h2>
                            <p className="text-[#333] text-[12px]">wedeve throungh wordds</p>
                        </div>
                    </div>
                    <div className=" w-[372px] h-[48px]  ml-[10px] p-[20px] flex mt-[10px]">
                        <img className="w-[40px] h-[40px] object-cover rounded-[50px] ml-[10px] mt-[-5px] " src="https://www.spot.uz/media/img/2021/05/nLT2Ls16212351959142_b.jpg" alt="" />
                        <div className="w-[2000px] h-[30px]  ml-[20px]">
                            <h2 className="ml-[10px]">pubg</h2>
                            <p className="text-[#333] text-[12px]">wedeve throungh wordds</p>
                        </div>
                    </div>
                    <div className=" w-[372px] h-[48px]  ml-[10px] p-[20px] flex mt-[10px]">
                        <img className="w-[40px] h-[40px] object-cover rounded-[50px] ml-[10px] mt-[-5px] " src="https://play-lh.googleusercontent.com/_F5HGr24WofoYQdZ8MmfD6T_Od_8WlkMWabwtTudYiUTMmhr9xlhW-Wn8M9ERSXwypOElsPdnmvAkK0FP9rWzw=s96-rw" alt="" />
                        <div className="w-[2000px] h-[30px]  ml-[20px]">
                            <h2 className="ml-[10px]">waend #51</h2>
                            <p className="text-[#333] text-[12px]">wedeve throungh wordds</p>

                        </div>
                    </div>
                    <div className=" w-[372px] h-[48px]  ml-[10px] p-[20px] flex mt-[10px]">
                        <img className="w-[40px] h-[40px] object-cover rounded-[50px] ml-[10px] mt-[-5px] " src="https://play-lh.googleusercontent.com/_F5HGr24WofoYQdZ8MmfD6T_Od_8WlkMWabwtTudYiUTMmhr9xlhW-Wn8M9ERSXwypOElsPdnmvAkK0FP9rWzw=s96-rw" alt="" />
                        <div className="w-[2000px] h-[30px]  ml-[20px]">
                            <h2 className="ml-[10px]">waend #51</h2>
                            <p className="text-[#333] text-[12px]">wedeve throungh wordds</p>

                        </div>
                    </div>



                </div>
                <div className="w-[390px] h-[500px]  ml-[1241px] mt-[20px] border-[#f2f2f2] border-[2px] rounded-[20px] ">
                    <h2 className="ml-[20px] p-[10px]"> Add  to  your feed</h2>
                    <div className="w-[600px] h-[40px] flex  mt-[0px] ml-[20px]">
                        <img className="w-[50px] h-[50px] object-cover ml-[20px] rounded-[50px]" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbxl82gz1Yc1MdgjsFbvEWOSU8Fh-f4y-qzP1YAgJtpL0v19ErB0BcUAAQ&s=10" alt="" />
                        <h2 className="text-[20px] ml-[20px]">Samina akbarova</h2> <br />
                        <br />
                        <p className="mt-[20px] ml-[-150px] p-[5px]">masolchi</p>
                    </div>

                    <div className="w-[600px] h-[40px] flex mt-[70px] ml-[20px]">
                        <img className="w-[50px] h-[50px] object-cover ml-[20px] rounded-[50px]" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjiOvp6MXrCUMD7_9x01HieBQHFLPePd8uRokw53_eEcw3O0nXlHEfB1H6&s=10" alt="" />
                        <h2 className="text-[20px] ml-[20px]">Samina akbarova</h2> <br />
                        <br />
                        <p className="mt-[20px] ml-[-150px] p-[5px]">masolchi</p>
                    </div>

                    <div className="w-[600px] h-[40px] flex mt-[50px] ml-[20px]">
                        <img className="w-[50px] h-[50px] object-cover ml-[20px] rounded-[50px]" src="https://play-lh.googleusercontent.com/_F5HGr24WofoYQdZ8MmfD6T_Od_8WlkMWabwtTudYiUTMmhr9xlhW-Wn8M9ERSXwypOElsPdnmvAkK0FP9rWzw=s96-rw" alt="" />
                        <h2 className="text-[20px] ml-[20px]">Samina akbarova</h2> <br />
                        <br />
                        <p className="mt-[20px] ml-[-150px] p-[5px]">masolchi</p>
                    </div>
                </div>
         
        </div>
    )
}
export default Salom