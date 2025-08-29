import { useEffect, useState } from "react";

const Navbar = () => {
  const [jebul, setJebul] = useState(false);
  const [scroll, setScroll] = useState(false)

  const handleClick = () => {
    setJebul(!jebul);
    // console.log(jebul);
  };

  let onMenu = jebul ? "left-0" : "-left-full";

  useEffect(() => {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 7) {
        // console.log('test')
        setScroll(true)
        setJebul(false)
      }else {
        setScroll(false)
      }
    })
  })

  let scrollActive = scroll ? "py-6 bg-white shadow" : "py-4";

  return (
    <div className={`navbar fixed w-full transition-all ${scrollActive}`}>
      <div className="container mx-auto px-4">
        <div className="navbar-box flex items-center justify-between">
          <div className="logo">
            <h1 className="sm:text-2xl text-xl font-bold">Zibnu</h1>
          </div>
          <ul
            className={`flex lg:gap-12 md:static md:flex-row md:shadow-none md:bg-transparent md:w-auto md:h-full md:translate-y-0 md:text-black md:p-0 md:m-0 md:transition-none gap-7 fixed ${onMenu} top-0.5 translate-y-1/2 flex-col px-8 py-6 rounded shadow-lg shadow-slate-300 bg-sky-400 font-bold text-white transition-all`}
          >
            <li className="flex items-center gap-3">
              <i className="ri-home-3-line text-2xl md:hidden block"></i>
              <a href="#home" className="font-medium opacity-70">
                Home
              </a>
            </li>
            <li className="flex items-center gap-3">
              <i className="ri-information-line text-2xl md:hidden block"></i>
              <a href="#about" className="font-medium opacity-70">
                About
              </a>
            </li>
            <li className="flex items-center gap-3">
              <i className="ri-multi-image-line text-2xl md:hidden block"></i>
              <a href="#proyek" className="font-medium opacity-70">
                Proyek
              </a>
            </li>
            <li className="flex items-center gap-3">
              <i className="ri-contacts-line text-2xl md:hidden block"></i>
              <a href="#sosial" className="font-medium opacity-70">
                Contact
              </a>
            </li>
          </ul>
          <div className="sosial flex items-center gap-3" onClick={handleClick}>
            <a
              href="#"
              className="bg-sky-400 px-5 py-2 rounded-full text-white font-bold hover:bg-sky-500 transition-all"
            >
              Login
            </a>
            <i className="ri-menu-line text-3xl md:hidden block"></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
