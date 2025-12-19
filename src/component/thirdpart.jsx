function ThirdPart(params) {
  return (
    <div className=" p-15  items-center justify-center bg-[#000000]">
      <div className="grid grid-cols-4 gap-4  text-white ml-8   ">
        <div className="flex flex-col gap-2">
          <img className="w-[73%] justify-center items-center" src="payment_icon-removebg-preview.png" alt="" />
          <h1 className="text-[20px] font-medium">Secure Payment</h1>
          <p className="font-light leading-relaxed text-gray-400">
            100% secure payment
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <img className="w-[65%] justify-center items-center" src="radio-preview.png" alt="" />
          <h1 className="text-[20px] font-medium">30 Days Return</h1>
          <p className=" font-light leading-relaxed text-gray-400">
            If goods have problems
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <img
            className="w-[53%] justify-center items-center"
            src="coin.png"
            alt=""
          />
          <h1 className="text-[20px] font-medium">24/7 Support</h1>
          <p className="leading-relaxed text-gray-400">Dedicated suport</p>
        </div>
        <div className="flex flex-col gap-2">
          <img
            className="w-[65%] justify-center items-center"
            src="money.png"
            alt=""
          />
          <h1 className="text-[20px] font-medium">Free Delivery</h1>
          <p className="font-light leading-relaxed text-gray-400">
            For all orders above 80%
          </p>
           <video
            playsInline
            loop
            muted
            autoPlay
            className="w-full h-auto mt-3 rounded-lg"
          >
            <source src="/blesing.webm" type="video/webm" />
            <source src="/blesing.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </div>
  );
}
export default ThirdPart;
