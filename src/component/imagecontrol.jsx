function ImagePart(params) {
  return (
    <div className="bg-[rgb(18,16,23)] mt-13 p-20">
      <div className="grid grid-cols-3 gap-3 h-auto">
        <div className="flex flex-col gap-4">
          <img className="w-[90%] h-[400px]  
            " src="imagepart1.jpg" alt="" />
          <div className=" flex flex-col gap-5 bg-[rgb(18,16,23)] -mt-20 text-white w-[50%]  px-24 py-5 text-center
           items-center transition-colors duration-500 hover:bg-red-500 hover:scale-110">
            <div className="flex flex-row gap-2 font-bold">
              <h3>461</h3>
              <h3>articles</h3>
            </div>
            <h2 className="font-bold text-2xl">Jackets</h2>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <img className="w-[90%] h-[400px]  " src="imagepart2.jpg" alt="" />
          <div className=" flex flex-col gap-5 bg-[rgb(18,16,23)] -mt-20 text-white w-[50%] px-24 py-5 text-center
           items-center transition-colors duration-500 hover:bg-red-500 hover:scale-110 ">
            <div className="flex flex-row gap-2 font-bold">
              <h3>289</h3>
              <h3>articles</h3>
            </div>
            <h2 className="font-bold text-2xl">Sweaters</h2>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <img className="w-[90%] h-[400px]    " src="imagepart3.jpg" alt="" />
          <div className="bg-[rgb(18,16,23)] -mt-20 text-white w-[50%] flex flex-col gap-5 px-24 py-5 text-center
          transition-colors duration-500 hover:bg-red-500 hover:scale-110 items-center">
            <div className="flex flex-row gap-2 font-bold ">
              <h3>345</h3>
              <h3>articles</h3>
            </div>
            <h2 className="font-bold text-2xl">Accessories</h2>
          </div>
        </div>
      </div>
    </div>
  );
}
export default ImagePart;
