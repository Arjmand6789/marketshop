function renderPhoto(list, container) {
  container.innerHTML = "";
  list.forEach((Photo) => {
    const card = document.createElement("div");

    card.classList.add(
     "card" , "flex" , "justify-between" , "flex-wrap" , "pt=[50px]" ,
    );

    card.innerHTML = `
                        <div class="  flex flex-wrap items-center justify-between w-[265px] h-[350px] " >
                    <div class=" bg-cover image-box border-2 gap-5 w-[265px] h-[350px]  " style=" background-image: url('${Photo.image}');">
                        
                    </div>
                    <div class=" pt-2  w-[270px] h-[50px] ">
                        <div class=" gap-[10px] flex">
                        <p class=" text-[#000000a1] text-[12px]">${Photo.title}</p>
                        <input class=" w-[20px] h-[20px] " type="color">
                        <span class=" text-[10px] text-[#000000a1]">+5</span>
                        </div>
                        
                        <div class="  flex flex-wrap w-[200px] justify-between">
                        <span class=" text-[14px]">$ 199</span>
                        <span><p class=" description  text-[12px]">${Photo.description}</p></span>
                        </div>
                        
                    </div>
                </div>`;
         container.appendChild(card);
      



         
  });
}

export default renderPhoto;
