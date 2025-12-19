function NewsLetter(params) {
  return (
    <div className="p-12 mb-5">
      <div className=" bg-[url('freestocks-unsplash.jpg')] bg-no-repeat bg-cover h-[650px] flex flex-col items-center justify-center
       p-11 gap-6 mt-10">
        <div className="flex flex-col gap-4 text-white">
        <h1 className="text-center font-bold text-4xl">Newsletter Updates</h1>
        <h2 className="text-center font-bold text-2xl">
          Subscribe to receive emails on new product arrivals & <br />
          special offers
        </h2>
        </div>
        <div className="flex flex-row gap-4 w-full max-w-[650px]">
  <input
    className="flex-grow bg-white px-5 py-3"
    type="email"
    placeholder="email address"
  />
  <button className="px-10 py-2 bg-red-600 text-white">Subscribe</button>
</div>

      </div>
    </div>
  );
}
export default NewsLetter;
