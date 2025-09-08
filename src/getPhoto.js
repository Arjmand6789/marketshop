export async function Photo() {
  const { data } = await axios.get("https://fakestoreapi.com/products");
  
  return data;
}
Photo([5]);
