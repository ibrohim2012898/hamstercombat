import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <div className="container mx-auto p-4">
      <div className="w-[460px] h-[296px] items-center justify-center ml-90 rounded-4xl bg-gradient-to-b from-[#212429]   to-[#F9D838]">
        <h1 className="text-2xl text-center pt-4 font-semibold text-white">
          Hamster Combat
        </h1>
        <div>
          <img
            className="items-center mt-12 ml-10"
            src="/img/Frame 2.png"
            alt=""
          />
          <img
            className="items-center mt-[-35px] ml-79"
            src="/img/Frame 3.png"
            alt=""
          />
        </div>
      </div>
      <div className="w-[460px] h-[762px] bg-[#2C2F35] rounded-4xl border-t-4 border-yellow-500 mt-[-150px] ml-90">
        <div className="flex">
          <div className="bg-[#32363C] rounded-2xl w-[117px] h-750px] mt-8 ml-8">
            <h1 className="font-semibold text-[#F79841] text-center">
              Earn per tap
            </h1>
            <img className="text-center ml-8" src="/img/Frame 4.png" alt="" />
          </div>
          <div className="bg-[#32363C] rounded-2xl w-[140px] h-[70px] mt-8 ml-8">
            <h1 className="font-semibold text-[#6F72E2] text-center">
              Coins to level up
            </h1>
            <h1 className="text-amber-50 ml-12">10 M</h1>
          </div>
          <div className="bg-[#32363C] rounded-2xl w-[140px] h-[70px] mt-8 ml-8">
            <h1 className="text-center  text-[#84CB69] font-semibold">
              Profit per hour
            </h1>
            <img className="mt-2 ml-6" src="/img/Frame 4 (2).png" alt="" />
          </div>
        </div>
        <img className="ml-29 mt-10" src="/img/Frame 9.png" alt="" />
        <img className="ml-12 mt-5" src="/img/Group 12.png" alt="" />
        <img className="ml-12 mt-5" src="/img/image.png" alt="" />
        <div className='flex'>
          <img className="ml-9 mt-5 items-center" src="/img/Vector.png" alt="" />
          <h1 className='text-amber-50 mt-5 ml-4'>6500 / 6500</h1>

<div className='text-amber-50 ml-60 mt-5'>Boost</div>
        </div>
        <img className='ml-14 mt-7' src="/img/Group 13.png" alt="" />
      </div>
    </div>
  )
}
