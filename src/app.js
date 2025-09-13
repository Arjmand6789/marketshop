import { filterfunc } from "./filterPHoto.js";
import { Photo } from "./getphoto.js";
import renderPhoto from "./renderphoto.js";
import { finde } from "./search.js"; 

const searchbox = document.querySelector(".search-box");
const containerPhoto = document.querySelector(".card");
const filterproducts = document.querySelectorAll(".type")



const data = await Photo();
renderPhoto(data, containerPhoto);


searchbox.addEventListener("input" , (e)=>{
    const search = finde( data ,e.target.value)
    renderPhoto(search.containerPhoto);
})



filterproducts.forEach((item)=>{
    item.addEventListener("click" , (e)=>{
        if(e.target.innerText == "ALL") renderPhoto(data , containerPhoto);
        else{
            const newilterList= filterfunc(data , e.target.innerText);
            renderPhoto(newilterList , containerPhoto);
        }
    })

})
