import logos from "../../assets/logo.png";

const Navbar = () => {
  return (
    <div className="bg-[#FFFFFF] shadow-lg">
      <div className="navbar  container mx-auto">
        <div className="navbar-start">
          <img className="w-[120px] h-[55px]" src={logos}></img>
        </div>
        <div className="navbar-end gap-5">
          <div className="dropdown block md:hidden">
            <label className="btn btn-circle swap swap-rotate">
              <input type="checkbox" />

              <svg
                className="swap-off fill-current"
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 512 512"
              >
                <path d="M64,384H448V341.33H64Zm0-106.67H448V234.67H64ZM64,128v42.67H448V128Z" />
              </svg>

              {/* close icon */}
              <svg
                className="swap-on fill-current"
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 512 512"
              >
                <polygon points="400 145.49 366.51 112 256 222.51 145.49 112 112 145.49 222.51 256 112 366.51 145.49 400 256 289.49 366.51 400 400 366.51 289.49 256 400 145.49" />
              </svg>
            </label>

            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow cursor-pointer"
            >
              <li>Home</li>
              <li>FAQ</li>
              <li>Changelog</li>
              <li>Blog</li>
              <li>Download</li>
              <li>Contact</li>
            </ul>
          </div>
          <ul className="md:flex md:gap-5  hidden md:block">
            <li>Home</li>
            <li>FAQ</li>
            <li>Changelog</li>
            <li>Blog</li>
            <li>Download</li>
            <li>Contact</li>
          </ul>
          <button className=" text-[15px] md:text-md px-2 py-1 md:px-4 md:py-2 rounded-lg text-white font-medium md:font-semibold bg-gradient-to-r from-[#7c42ef] to-[#b92bfb]">
            + New Ticket
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
