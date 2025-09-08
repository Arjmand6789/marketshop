import { Photo } from "./getphoto.js";
import renderPhoto from "./renderphoto.js";

const containerPhoto = document.querySelector(".card");
const data = await Photo();
renderPhoto(data, containerPhoto);
