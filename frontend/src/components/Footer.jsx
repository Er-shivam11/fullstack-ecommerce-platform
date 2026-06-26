const Footer = () => {
  return (
    <footer className="bg-gray-100 py-10 text-sm text-gray-700 mt-auto">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
        
        <div>
          <p className="font-semibold mb-2">© E-Commerce Pvt Ltd</p>
          <p>FSSAI Lic No: 11224999000872</p>
        </div>

        <div>
          <p className="font-semibold mb-2">Company</p>
          <ul className="space-y-1">
            <li>Careers</li>
            <li>Press</li>
            <li>Blog</li>
          </ul>
        </div>

        <div>
          <p className="font-semibold mb-2">Legal</p>
          <ul className="space-y-1">
            <li>Privacy Policy</li>
            <li>Terms of Use</li>
            <li>Responsible Disclosure</li>
          </ul>
        </div>

        <div>
          <p className="font-semibold mb-2">Partners</p>
          <ul className="space-y-1">
            <li>Sell on Platform</li>
            <li>Deliver with Us</li>
            <li>Franchise</li>
          </ul>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
