const url = "https://openapi.programming-hero.com/api/levels/all";



fetch(url)
  .then((response) => response.json())
  .then((datas) => getFunction(datas.data));

 const loadwords = (id) => {
  const url1=`https://openapi.programming-hero.com/api/level/${id}`

  fetch(url1)
  .then((response) => response.json())
  .then((ids) => wordFetch(ids.data));

  const wordFetch= ids =>{

  const getid = document.getElementById("word_id");
  getid.innerHTML = "";

  for(const id of ids){

  const newDev=document.createElement("div")
  console.log(id.word)

  newDev.innerHTML=`
  <div class="card h-full border">${id.word}</div>
  `

  getid.appendChild(newDev)



  }


  }

  

  
 }
  


const getFunction = (datas) => {
  const getDev = document.getElementById("fetch_id");
  getDev.innerHTML = "";

   for( const data of datas){
    const createdElement = document.createElement("button");
    // createdElement.classList.add("menuDesign")?
    createdElement.innerHTML = `
        <button onclick="loadwords( ${data.level_no})" class="menuDesign btn btn-active btn-info " id="menuId">
        level
     ${data.level_no}
    </button>

        `;


        
        getDev.appendChild(createdElement)
  };
};






