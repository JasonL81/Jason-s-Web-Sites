//////////////////////
// Global Variables //
//////////////////////

const libary = '{"books":[' +
'{"title":"Corduroy" , "author":"Don Freeman" , "publisher":"Viking Books" , "year":"1968" , "jacketColor":"firebrick"},' +
'{"title":"Made From Scratch: The Legendary Success Story of Texas Roadhouse" , "author":"Kent Taylor" , "year":"2021" ,  "publisher":"Simon & Schuster" , "jacketColor":"turquoise"},' +
'{"title":"A+ Guide To  Managing and Maintaining Your PC" , "author":"Jean Andrews, Ph.D." , "publisher":"Thompson Course Technology" , "year":"2006" , "jacketColor": "yellow"},' +
'{"title":"Python Crash Course" , "author":"Eric Matthes" , "publisher":"No Starch Press" , "year":"2019" , "jacketColor":"green"}]}';

var libaryParse = JSON.parse(libary);

///////////////
// Functions //
/////////////// 

// Write your function(s) here

$(document).ready(function(){
  $("#book1Button").click(function(){
    displayBook(1);
  });
  $("#book2Button").click(function(){
    displayBook(2);
  });
  $("#book3Button").click(function(){
    displayBook(3);
  });
  $("#book4Button").click(function(){
    displayBook(4);
  });
});


function displayBook(bookNumber){

  let index = 0;

   switch (bookNumber) {
      
      case 1:
        index = 0;
      break;
      
      case 2:
        index = 1;
      break;

      case 3:
        index = 2;
      break;

      case 4:
        index = 3;
      break;
   }

   $("#bookTitle").text(libaryParse.books[index].title);
   $("#bookAuthor").text(libaryParse.books[index].author);
   $("#bookPublisher").text(libaryParse.books[index].publisher);
   $("#bookYear").text(libaryParse.books[index].year);
   $("#bookDisplay").css("background-color",libaryParse.books[index].jacketColor);
}
