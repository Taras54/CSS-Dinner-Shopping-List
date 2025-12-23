function mouseClick()
{
var chbox;

chbox=document.getElementById('dishes');
	if (chbox.checked) {
		 document.getElementsByClassName('hightext')[0].style.textDecoration = "line-through";
		 document.getElementsByClassName('lowtext')[0].style.textDecoration = "line-through";
		 document.getElementsByClassName('hightext')[0].style.color ="#bab6de";

           }

	else {
		document.getElementsByClassName('hightext')[0].style.textDecoration = "none";
		document.getElementsByClassName('lowtext')[0].style.textDecoration = "none";
		document.getElementsByClassName('hightext')[0].style.color ="white";
		
	}
}
function buttonClick(){
	alert("Order is accepted!")
}
