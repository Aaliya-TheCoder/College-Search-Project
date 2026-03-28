let btn =document.querySelector("button");
let inp =document.querySelector("input");
let loader = document.querySelector(".load");
btn.addEventListener("click",async()=>{
    let state=inp.value.toLocaleLowerCase();
    let h2=document.querySelector("h2");
    h2.classList.add("fade-in");
    loader.style.display="block";
    let colArr=await getCollege(state);
    h2.innerText=`All Universities of ${state}`;
    loader.style.display="none";
    show(colArr);
});
function show(colArr){
    let list=document.querySelector("#list");
    list.style.display="block";
    list.innerText="";
    for(let col of colArr){
        let li=document.createElement("li");
        li.innerText=col.name;
        list.appendChild(li);
        li.classList.add("ele");
        li.classList.add("fade-in");
    }
}
 async function getCollege(state){
    try{
        let res = await axios.get("http://universities.hipolabs.com/search?country=India");
        let data=res.data;
        let filtered = data.filter(col => col["state-province"] && col["state-province"].toLowerCase().includes(state));
        return filtered;
    }
    catch(err){
        console.log(err);
        return [];
    } 
}