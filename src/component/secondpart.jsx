function SectionTwo() {
  return (
    <section
      className="
        flex flex-col md:flex-row
        items-center md:items-center
        justify-between
        bg-[#E5E5E5]
        bg-[url('/img.png')]
        bg-no-repeat
        bg-center md:bg-top-right
        bg-contain md:bg-[length:50%_auto]
        h-[700px] md:h-[700px]
        px-6 sm:px-10 md:px-15 lg:px-24
        py-40 md:py-0
      "
    >
      <div
        className="
          flex flex-col justify-center
          w-full md:w-1/2
          text-center md:text-left
          mt-5 md:mt-30
          gap-8 md:gap-7
        "
      >
        <h1 className="font-bold text-4xl sm:text-5xl md:text-8xl tracking-normal leading-tight font-poppins">
          Brand New <br /> Collection
        </h1>

        <p className="text-gray-700 text-sm sm:text-base md:text-lg font-bold leading-relaxed">
          Mauris vitae ultricies leo integer malesuada tempor orci dapibus
          ultrices diam in arcu cursus euismod purus viverra accumsan.
        </p>

        <div className=" hidden sm:grid sm:grid-cols-3 sm:gap-4  ">
          {["Top Brands", "High Quality", "Free Delivery"].map((text, i) => (
            <div
              key={i}
              className="flex flex-row gap-2 items-center justify-center sm:justify-start"
            >
              <i className="bi bi-check-circle-fill  text-xl"></i>
              <h2 className=" text-gray-700 text-sm sm:text-base md:text-lg font-medium">
                {text}
              </h2>
            </div>
          ))}
        </div>

        <button className="bg-red-500 px-8 sm:px-10 py-3 sm:py-4 text-white rounded-md shadow-md hover:bg-red-600 transition-all mt-6 self-center md:self-start">
          Explore Shop
        </button>
      </div>
    </section>
  );
}

export default SectionTwo;
