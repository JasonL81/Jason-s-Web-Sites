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
   
   document.getElementById("bookTitle").innerHTML = libaryParse.books[index].title;
   document.getElementById("bookAuthor").innerHTML = libaryParse.books[index].author
   document.getElementById("bookPublisher").innerHTML = libaryParse.books[index].publisher;
   document.getElementById("bookYear").innerHTML = libaryParse.books[index].year;
   document.getElementById("bookDisplay").style.backgroundColor = libaryParse.books[index].jacketColor;
}