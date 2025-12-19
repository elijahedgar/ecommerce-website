function DataType(props) {
  return (
    <div className="ml-16">
      <div className="flex flex-col gap-6 justify-between h-full">
        <div className="flex bg-gray-100 p-5">
          <h1>{props.availability}</h1>
          <img className="w-[90%]" src={props.image} alt="" />
        </div>

        <div>
          <h1>{props.description}</h1>
        </div>

        <div className="flex flex-row gap-3">
          <h4>
            {props.mainprice ? `$${Number(props.mainprice).toFixed(2)}` : ""}
          </h4>
          <p>
            {props.otherprice ? `$${Number(props.otherprice).toFixed(2)}` : ""}
          </p>
        </div>

        <div>
          <span>{props.text}</span>
        </div>

        <div>
          <h3>{props.type}</h3>
        </div>

        <div>
          <button>Add to cart</button>
        </div>
      </div>
    </div>
  );
}

