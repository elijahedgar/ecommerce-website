function SectionInfo(params) {
  return (
    <div className="p-6 m-6  ">
      <div className="flex flex-row  ">
        <div className=" flex flex-col gap-6 text-white bg-[rgb(18,16,23)] p-16 h-[40%] mt-28 -mr-12 ">
          <h1 className="text-4xl font-bold leading-tight">
            New Cloth <br /> Technologies
          </h1>
          <p className="text-start text-[12px]  text-gray-300 mt-6 ">
            Mauris vitae ultricies leo integer malesuada. <br />
            Odio tempor orci dapibus ultrices in. <br />
            Egestas diam in arcu cursus euismod. <br />
            Dictum purus viverra accumsan in nisl. <br />
            Tempor id eu
          </p>

          <div className="flex flex-col gap-4">
            <h1 className="font-semibold">Alice W</h1>
            <h4>Alice Autumn, CEO</h4>
          </div>
        </div>
        <div className="">
          <img
            className="w-[70%] "
            src="home-page-ceo-image2_optimized.webp"
            alt=""
          />
        </div>
      </div>
    </div>
  );
}
export default SectionInfo;
