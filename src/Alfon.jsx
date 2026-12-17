import { Link } from "react-router-dom"
import {useState} from 'react'

function Alfon() {
  const[show ,setshow] = useState (false)
    return (
        <div>
            <div className="w-[300px] h-[479px] bg-[#fff] flex  p-[10px] border-[1px] border-[#f2f2f2]">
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
    )
}
export default Alfon