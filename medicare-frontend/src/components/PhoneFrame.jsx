function PhoneFrame({ children }) {
  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center py-6">
      <div className="relative w-[390px] h-[844px] bg-black rounded-[45px] p-3 shadow-2xl">
        <div className="relative w-full h-full bg-white rounded-[35px] overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-11 flex items-center justify-between px-7 z-50">
            <span className="text-xs font-semibold">9:41</span>
            <div className="absolute top-1 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-full"></div>
            <span className="text-xs font-semibold">100%</span>
          </div>

          <div className="w-full h-full overflow-y-auto">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PhoneFrame