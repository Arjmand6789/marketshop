export function finde(list, keyword) {
   
    const filterPhoto = list.filter((Photo) =>
      Photo.title.toLowerCase().includes(keyword.toLowerCase())
    );

 return filterPhoto;

  }
