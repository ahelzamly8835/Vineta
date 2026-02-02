const itemsBoxs = document.querySelector(".items-boxs");
function ShowAll() {

    for (let i = 0; i < 7; i++) {
    
        itemsBoxs.innerHTML += 
        
        `  
        <div class="card group">
      <!-- الصورة + الأيقونات -->
      <div
        class="boxs-picks w-full overflow-hidden relative cursor-pointer rounded-xl"
      >
        <!-- الأيقونات -->
        <div
          class="absolute top-2 right-2 flex flex-col items-center gap-2 z-20"
        >
          <button
            class="w-10 h-10 translate-x-16 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition duration-500 ease-in-out delay-0 rounded-full overflow-hidden"
          >
            <span
              class="w-10 h-10 flex items-center justify-center bg-white text-black rounded-full transition-colors duration-200 ease-in-out hover:bg-black hover:text-white"
            >
              <i class="fa-regular fa-heart text-lg"></i>
            </span>
          </button>
          <button
            class="w-10 h-10 translate-x-16 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition duration-500 ease-in-out delay-100 rounded-full overflow-hidden"
          >
            <span
              class="w-10 h-10 flex items-center justify-center bg-white text-black rounded-full transition-colors duration-200 ease-in-out hover:bg-black hover:text-white"
            >
              <i class="fa-regular fa-eye text-lg"></i>
            </span>
          </button>
          <button
            class="w-10 h-10 translate-x-16 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition duration-500 ease-in-out delay-200 rounded-full overflow-hidden"
          >
            <span
              class="w-10 h-10 flex items-center justify-center bg-white text-black rounded-full transition-colors duration-200 ease-in-out hover:bg-black hover:text-white"
            >
              <i class="fa-regular fa-chart-bar text-lg"></i>
            </span>
          </button>
          <button
            class="w-10 h-10 translate-x-16 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition duration-500 ease-in-out delay-300 rounded-full overflow-hidden"
          >
            <span
              class="w-10 h-10 flex items-center justify-center bg-white text-black rounded-full transition-colors duration-200 ease-in-out hover:bg-black hover:text-white"
            >
              <i class="fa-solid fa-cart-shopping text-lg"></i>
            </span>
          </button>
        </div>
    
        <!-- الخصم -->
        <span
          class="absolute z-20 top-2 left-2 bg-red-400 text-white text-sm font-bold px-3 py-1 rounded-full"
          >20% off</span
        >
    
        <!-- الصورة -->
        <img
          src="./assets/imge/women-black-1.jpg"
          alt=""
          class="w-full h-full object-cover object-center duration-500 ease-in-out hover:scale-105"
        />
      </div>
    
      <!-- التفاصيل تحت الصورة -->
      <div class="contnt mt-3 pb-10">
        <h2
          class="font-semibold text-lg hover:text-red-400 duration-200 cursor-pointer"
        >
          Graphic Printed Drop Shoulder Sleeves
        </h2>
        <div class="flex items-center gap-2">
          <span class="text-red-400 font-bold text-lg">$120.00</span>
          <span class="font-semibold text-gray-500 line-through"
            >$150.00</span
          >
        </div>
    
        <!-- الألوان -->
        <div class="color-span py-3 flex gap-3">
          <span
            class="bg-[#b58e68] duration-300 hover:scale-110 ease-in-out cursor-pointer rounded-full w-5 h-5 inline-block"
          ></span>
          <span
            class="bg-black rounded-full duration-300 hover:scale-110 ease-in-out cursor-pointer w-5 h-5 inline-block"
          ></span>
          <span
            class="bg-[#784e39] duration-300 hover:scale-110 ease-in-out rounded-full cursor-pointer w-5 h-5 inline-block"
          ></span>
        </div>
      </div>
    </div>

        `
      }
    }
    
    ShowAll();
    
    
    
    