import { filterfunc } from "./filterPHoto.js";
import { Photo } from "./getPhoto.js";
import renderPhoto from "./renderphoto.js";
import { finde } from "./search.js"; 


const searchbox = document.querySelector(".search-box");
const containerPhoto = document.querySelector(".card");
const filterproducts = document.querySelectorAll(".type")
const added= document.querySelector(".cartNumber");




const data = await Photo();
export const cart = []
renderPhoto(data, containerPhoto);

export function cartAdd() {
  added.textContent = cart.length;
}
searchbox.addEventListener("input" , (e)=>{
    const search = finde( data ,e.target.value)
    renderPhoto(search,containerPhoto);
});




filterproducts.forEach((item)=>{
    item.addEventListener("click" , (e)=>{
        if(e.target.innerText == "all") renderPhoto(data , containerPhoto);
        else{
            const newilterList= filterfunc(data , e.target.innerText);
            renderPhoto(newilterList , containerPhoto);
        }
    });

})

