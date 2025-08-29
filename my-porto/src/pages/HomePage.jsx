import HeroImage from "../assets/images/hero1.svg";
import AboutImage from "../assets/images/about.svg";
import Proyek1 from "../assets/images/komik.jpg"
import Proyek2 from "../assets/images/twoswords.jpg"
import Proyek3 from "../assets/images/proyek-3.webp"
import Proyek4 from "../assets/images/proyek-4.webp"
import Proyek5 from "../assets/images/proyek-5.webp"

const HomePage = () => {
  return (
    <div className="homepage pb-10">
      <div className="container mx-auto px-4">
        <div className="hero grid md:grid-cols-2 grid-cols-1 items-center gap-20 pt-32">
          <div className="box">
            <h1 className="lg:text-5xl/tight text-3xl font-medium mb-7">
              Welcome To My
              <span className="font-bold text-emerald-500 underline">
                Website
              </span>
            </h1>
            <p className="text-base/8 mb-7">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima
              ipsam sint sed ut ab rem. Ratione esse quisquam aperiam vel non,
              quia expedita, voluptatum maxime minus autem, sunt eaque! Vitae?
            </p>
            <a
              href="#about"
              className="bg-sky-400 hover:bg-sky-500 transition-all py-2 px-5 text-white shadow rounded-full"
            >
              ABOUT <i className="ri-eye-line ms-1"></i>
            </a>
          </div>
          <div className="box">
            <img
              src={HeroImage}
              alt="Image Hero"
              className="md:w-full w-[400px] mx-auto md: m-0"
            />
          </div>
        </div>

        <div className="about grid md:grid-cols-2 grid-cols-1 items-center md:gap-20 gap-10 md:pt-20 pt-32" id="about">
          <div className="box md:order-1 order-2">
            <img
              src={AboutImage}
              alt="About Image"
              className="lg:w-[500px] w-[400px] md:m-0 mx-auto"
            />
          </div>
          <div className="box md:order-2 order-1">
            <h1 className="lg:text-5xl/tight text-3xl font-medium mb-7">
              Visi & Misi
              <span className="font-bold text-emerald-500 underline">Kami</span>
            </h1>
            <p className="text-base/loose">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima
              ipsam sint sed ut ab rem. Ratione esse quisquam aperiam vel non,
              quia expedita, voluptatum maxime minus autem, sunt eaque! Vitae?
            </p>
          </div>
        </div>

        <div className="services pt-28" id="services">
          <h1 className="text-center lg:text-5xl/tight text-3xl font-medium mb-2">
            Layanan
          </h1>
          <p className="text-center">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque
            inventore, reprehenderit aperiam 
          </p>
          <div className="service-box pt-12 grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
            <div className="box bg-indigo-400 rounded-lg shadow p-4">
              <i className="ri-number-1 text-2xl text-white"></i>
              <h3 className="text-xl font-bold text-white mt-6 mb-2">Membuat web</h3>
              <p className="text-white text-base/loose">Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus nobis odit iure delectus nihil,</p>
            </div>
            <div className="box bg-indigo-400 rounded-lg shadow p-4">
              <i className="ri-number-2 text-2xl text-white"></i>
              <h3 className="text-xl font-bold text-white mt-6 mb-2">Create Comic</h3>
              <p className="text-white text-base/loose">Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus nobis odit iure delectus nihil,</p>
            </div>
            <div className="box bg-indigo-400 rounded-lg shadow p-4">
              <i className="ri-number-3 text-2xl text-white"></i>
              <h3 className="text-xl font-bold text-white mt-6 mb-2">Create Story telling</h3>
              <p className="text-white text-base/loose">Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus nobis odit iure delectus nihil,</p>
            </div>
          </div>

          <div className="proyek pt-32" id="proyek">
            <h1 className="text-center lg:text-5xl/tight text-3xl font-medium mb-2">
            Proyek
          </h1>
          <p className="text-center">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque
            inventore, reprehenderit aperiam 
          </p>
          <div className="proyek-box pt-12 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
            <div className="box pd-2 bg-white shadow">
              <img src={Proyek1} alt="Image Proyek" className="w-full h-[220px]"/>
              <h3 className="text-xl font-bold mt-6 mb-2">Comik Nusantara</h3>
              <p className="text-base/loose">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Incidunt obcaecati velit, dolores maxime suscipit eum!</p>
            </div>
            <div className="box pd-2 bg-white shadow">
              <img src={Proyek2} alt="Image Proyek" className="w-full h-[220px]"/>
              <h3 className="text-xl font-bold mt-6 mb-2">Two Sword</h3>
              <p className="text-base/loose">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Incidunt obcaecati velit, dolores maxime suscipit eum!</p>
            </div>
            <div className="box pd-2 bg-white shadow">
              <img src={Proyek3} alt="Image Proyek" className="w-full h-[220px]"/>
              <h3 className="text-xl font-bold mt-6 mb-2">Web Piano sederhana</h3>
              <p className="text-base/loose">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Incidunt obcaecati velit, dolores maxime suscipit eum!</p>
            </div>
            <div className="box pd-2 bg-white shadow">
              <img src={Proyek4} alt="Image Proyek" className="w-full h-[220px]"/>
              <h3 className="text-xl font-bold mt-6 mb-2">Landing Page</h3>
              <p className="text-base/loose">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Incidunt obcaecati velit, dolores maxime suscipit eum!</p>
            </div>
            <div className="box pd-2 bg-white shadow">
              <img src={Proyek5} alt="Image Proyek" className="w-full h-[220px]"/>
              <h3 className="text-xl font-bold mt-6 mb-2">Generate Question</h3>
              <p className="text-base/loose">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Incidunt obcaecati velit, dolores maxime suscipit eum!</p>
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
