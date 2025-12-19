import DataType from "./datapart";
import dataOne from "./data";

function RepeatPart() {
  return (
    <div className="p-10 bg-white  text-white">
      <div className="text-center mb-6">
        <h1 className="text-lg font-semibold text-gray-500">Check out popular products</h1>
        <h2 className="text-2xl font-bold text-black">Popular Products</h2>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {dataOne.map((item) => (
          <DataType key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
}

export default RepeatPart;