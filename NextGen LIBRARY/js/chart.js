window.onload=function(){

let ctx=document.getElementById("chart");

if(ctx){

new Chart(ctx,{
type:'bar',
data:{
labels:["DS","DBMS","OS","AI"],
datasets:[{
label:"Requested Books",
data:[5,3,4,2],
backgroundColor:"orange"
}]
}
});

}

}