//////////////////////
// Global Variables //
//////////////////////

const libary = [ 
{
   title: "Corduroy",
   author: "Don Freeman",
   publisher: "Viking Books",
   year: "1968",
   jacketColor: "firebrick"
},
{
   title: "Made From Scatch: The Legendary Success Story of Texas Roadhouse",
   author: "Kent Taylor",
   publisher: "Simon & Schuster",
   year: "2021",
   jacketColor: "turquoise"
},
{
   title: "A+ Guide To Managing and Maintaining Your PC",
   author: "Jean Andrews, Ph.D.",
   publisher: "Thompson Course Technology",
   year: "2006",
   jacketColor: "yellow"
},
{
   title: "Python Crash Course",
   author: "Eric Matthes",
   publisher: "No Starch Press",
   year: "2019",
   jacketColor: "green"
   }
]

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
   
   document.getElementById("bookTitle").innerHTML = libary[index].title;
   document.getElementById("bookAuthor").innerHTML = libary[index].author;
   document.getElementById("bookPublisher").innerHTML = libary[index].publisher;
   document.getElementById("bookYear").innerHTML = libary[index].year;
   document.getElementById("bookDisplay").style.backgroundColor = libary[index].jacketColor;
}