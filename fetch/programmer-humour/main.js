const getComic = async(url) => {
 try {
  const response=await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`)
  }
  const data=await response.json();
  return data;}
  catch (error){console.error("Error fetching comic:",error)}
} 
getComic("https://xkcd.now.sh/?comic=latest").then(data => {
  console.log(data);
  const section=document.querySelector(".comic");
  const img=document.createElement('img')
  img.src=data.img;
  section.append(img);

})