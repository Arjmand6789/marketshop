export function filterfunc(products , title){

    const newList = products.filter(item => item.category.includes(title));
         
    return newList
    
}