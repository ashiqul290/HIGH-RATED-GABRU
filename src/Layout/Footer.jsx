import Container from "../Components/Container";

export default function Footer() {
  return (
    <>


    <footer className="bg-[#555555] text-white pt-12 pb-8">
    <Container>
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* FOLLOW US */}
        <div>
          <h3 className="text-[30px] font-semibold mb-6 tracking-wide">
            FOLLOW US
          </h3>
          <ul className="space-y-3 text-gray-200">
            <li className="hover:text-white cursor-pointer text-[20px]">Facebook</li>
            <li className="hover:text-white cursor-pointer text-[20px]">Pinterest</li>
            <li className="hover:text-white cursor-pointer text-[20px]">Twitter</li>
            <li className="hover:text-white cursor-pointer text-[20px]">LinkedIn</li>
            <li className="hover:text-white cursor-pointer text-[20px]">Google News</li>
          </ul>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-[30px] font-semibold mb-6 tracking-wide">
            QUICK LINKS
          </h3>
          <ul className="space-y-3 text-gray-200">
            <li className="hover:text-white cursor-pointer text-[20px]">Home</li>
            <li className="hover:text-white cursor-pointer text-[20px]">Contact Us</li>
            <li className="hover:text-white cursor-pointer text-[20px]">About Us</li>
            <li className="hover:text-white cursor-pointer text-[20px]">Web Stories</li>
            <li className="hover:text-white cursor-pointer text-[20px]">Advertise With Us</li>
          </ul>
        </div>

        {/* CATEGORIES */}
        <div>
          <h3 className="text-[30px] font-semibold mb-6 tracking-wide">
            CATEGORIES
          </h3>
          <ul className="space-y-3 text-gray-200">
            <li className="hover:text-white cursor-pointer text-[20px]">Mental Health</li>
            <li className="hover:text-white cursor- text-[20px]">Disease Management</li>
            <li className="hover:text-white cursor-pointer text-[20px]">Weight Loss</li>
            <li className="hover:text-white cursor-pointer text-[20px]">Healthy Nutrition</li>
          </ul>
        </div>

        {/* CONTACT US */}
        <div>
          <h3 className="text-[30px] font-semibold mb-6 tracking-wide">
            CONTACT US
          </h3>
          <p className="text-gray-200 leading-7 mb-6 text-[20px]">
            Sector-36, Greater Noida,<br />
            Uttar Pradesh, India-201306
          </p>

          <div className="bg-white rounded-lg px-4 py-3 inline-block">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/0/08/Google_News_icon.svg"
              alt="Google News"
              className="h-8"
              />
          </div>
        </div>

      </div>
              </Container>
    </footer>
              </>
  );
}