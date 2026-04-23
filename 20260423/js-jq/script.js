const button = $("#btn");
//console.log(button);
const title = $("#titel");
const text =$("#text");

button.click(function(){
    title.text("clicked");
    title.css("color","red");
    text.hide();

});

