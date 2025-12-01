import mobile from "./assets/image/image-product-mobile.jpg";
import desktop from "./assets/image/image-product-desktop.jpg";
import icon from "./assets/image/icon-cart.svg";
import "./App.css";

function App() {
  return (
    <>
      <div className="bg-[#f2ebe3ff]  w-screen h-screen pt-15 px-4 min-[1440px]:flex min-[1440px]:flex-row min-[1440px]:items-center min-[1440px]:justify-center">
        <div className=" flex flex-col max-w-[375px] mx-auto justify-center justify-items-center bg-white rounded-lg min-[1440px]:flex min-[1440px]:flex-row min-[1440px]:max-w-none">
          <img src={mobile} alt="mobile" className=" rounded-t-lg min-[1440px]:hidden" />
          <img src={desktop} alt="desktop" className="w-80 rounded-l-lg max-[1440px]:hidden" />
          <div className="p-7 rounded-b-lg min-[1440px]:flex min-[1440px]:flex-col min-[140px]:">
            <div className="font-secend py-4 tracking-[5px] uppercase min-[1400px]:w-50">perfume</div>
            <div className="font-primery font-bold text-3xl pb-5 min-[1400px]:w-50">Gabrielle Essence Eau De Parfum</div>
            <div className="font-secend font-normal  pb-5 min-[1400px]:w-60">
              A floral, solar and voluptuaus interpretion composed by Olivier
              Polage, Perfumer-Creator for the House of CHANEL.
            </div>
            <div className="flex flex-row gap-4 items-center">
              <div className=" font-primery  font-bold text-4xl text-[#3c8067ff]">$149.99</div>
              <div className=" font-secend line-through">$169.99</div>
            </div>
            <div className="flex justify-center items-center bg-[#3c8067ff] mt-5 w-67 h-13 gap-2 rounded-lg">
              <img src={icon} alt="icon" className="" />
              <div className="font-secend font-bold text-white">Add to Cart</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
