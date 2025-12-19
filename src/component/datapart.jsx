function DataType(props) {
  return (
    <div className="ml-7 mr-4">
      <div className="flex flex-col gap-6 justify-between h-full ">
        <div className="relative bg-gray-100 p-5 rounded-lg overflow-hidden">
          {props.availability && (
            <span className="absolute top-3 left-3 bg-red-500 text-white text-sm px-3 py-1 rounded">
              {props.availability}
            </span>
          )}

          <img
            className="w-[90%] mx-auto object-contain transition-transform duration-500 hover:scale-110"
            src={props.image}
            alt={props.description || "Product image"}
          />
        </div>
        {props.description && (
          <p className="mt-3 text-start text-black  font-medium text-[20px]">
            {props.description}
          </p>
        )}

        <div className="flex flex-row gap-2">
          <h4 className="text-2xl font-bold text-black">
            {props.mainprice ? `$${Number(props.mainprice).toFixed(2)}` : ""}
          </h4>
          <p className="line-through text-gray-500 text-[15px]">
            {props.otherprice ? `$${Number(props.otherprice).toFixed(2)}` : ""}
          </p>
        </div>
        <div>
          <span className="text-orange-400 tracking-[1em] ">{props.text}</span>
        </div>
        <div className="text-gray-500">
          <h3>{props.type}</h3>
        </div>

        <div>
          <button className="bg-red-600 text-white px-3 py-3 hover:bg-red-800 transition-all">Add to cart</button>
        </div>
      </div>
    </div>
  );
}
export default DataType;
