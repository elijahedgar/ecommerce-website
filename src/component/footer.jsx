function FooterOne() {
  return (
    <footer className="bg-white text-gray-700 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        
        
        <div>
          <h3 className="font-semibold text-lg mb-3">About Us</h3>
          <p className="text-sm mb-2">
            Mauris vitae ultricies leo integer malesuada. <br /> Odio tempor orci
            dapibus ultricies in. Egestas diam in <br /> arcu cursus euismod.
          </p>
          <p className="text-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, <br /> sed do
            eiusmod tempor incididunt.
          </p>
        </div>

        
        <div>
          <h3 className="font-semibold text-lg mb-3">Account</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-gray-900">My Account</a></li>j
            <li><a href="#" className="text-red-500 hover:text-red-600">My Wishlist</a></li>
            <li><a href="#" className="hover:text-gray-900">My Cart</a></li>
            <li><a href="#" className="hover:text-gray-900">Sign in</a></li>
            <li><a href="#" className="hover:text-gray-900">Check out</a></li>
          </ul>
        </div>

       
        <div>
          <h3 className="font-semibold text-lg mb-3">Shipping</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-gray-900">New Products</a></li>
            <li><a href="#" className="hover:text-gray-900">Best Sellers</a></li>
            <li><a href="#" className="hover:text-gray-900">Manufacturers</a></li>
            <li><a href="#" className="hover:text-gray-900">Suppliers</a></li>
            <li><a href="#" className="hover:text-gray-900">Specials</a></li>
          </ul>
        </div>

        
        <div>
          <h3 className="font-semibold text-lg mb-3">Contact Us</h3>
          <address className="not-italic text-sm space-y-1">
            <div>Phone: (+63) 555 1212</div>
            <div>Fax: (+63) 555 0100</div>
            <div>96th Street, NY 10129</div>
            <div>New York</div>
          </address>
        </div>
      </div>

      
      <div className="border-t border-gray-200 text-center py-6">
        <span className="font-semibold text-lg">Arderobe</span>
      </div>
    </footer>
  );
};

export default FooterOne;
