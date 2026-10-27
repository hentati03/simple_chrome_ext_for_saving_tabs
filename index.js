let myLeads = [];
let inputEl = document.getElementById("input-el");
let inputBtn = document.getElementById("input-btn");
let delBtn = document.getElementById("del-btn");
let tabBtn = document.getElementById("tab-btn")
const ulEl = document.getElementById("leads-list");

renderLeads()

inputBtn.addEventListener("click", function(){
    
    myLeads.push(inputEl.value);
    console.log(JSON.stringify(myLeads))
    localStorage.setItem("myLeads", JSON.stringify(myLeads) )
    renderLeads()
    inputEl.value = "";
});

delBtn.addEventListener("dblclick", function(){
    ulEl.innerHTML = ""
    myLeads = []
    localStorage.removeItem("myLeads")
});

const tabs = [{
    url : 'www.youtube.com'
}]

tabBtn.addEventListener("click" , () => {
    chrome.tabs.query({active: true, currentWindow : true} , function(tabs) {
    myLeads.push(tabs[0].url);
    localStorage.setItem("myLeads", JSON.stringify(myLeads) )
    renderLeads()
    })


})

function renderLead(){
    let listItem = `<li> <a href="${inputEl.value}" target="_blank"> ${inputEl.value}  </a></li>`
    ulEl.innerHTML +=  listItem
}
function renderLeads(){

    ulEl.innerHTML = ""
    myLeads = localStorage.getItem("myLeads") ? JSON.parse(localStorage.getItem("myLeads")) : []
    if(myLeads){
    myLeads.forEach((lead) => {
    ulEl.innerHTML += `<li> <a href="${lead}" target="_blank"> ${lead}  </a></li>`
})}else{
    myLeads = []
}
}