
function salesByPerson() {

   const matt = [45, 50, 47];
   const mike = [95, 73, 40];
   const mark = [10, 32, 24];
   const milt = [86, 74, 80];

   let mattSales = 0;
   let mikeSales = 0;
   let markSales = 0;
   let miltSales = 0;

   for (let i = 0; i < matt.length; i += 1) {
      mattSales += matt[i];
   }
   for (let i = 0; i < mike.length; i += 1) {
      mikeSales += mike[i];
   }
   for (let i = 0; i < mark.length; i += 1) {
      markSales += mark[i];
   }
   for (let i = 0; i < milt.length; i += 1) {
      miltSales += milt[i];
   }

   alert("Matt/East Total Q1 Sales = $"+ Math.round(mattSales).toFixed(2) + "\n" +
         "Mike/West Total Q1 Sales = $"+ Math.round(mikeSales).toFixed(2) + "\n" +
         "Mark/Westshore Total Q1 Sales = $"+ Math.round(markSales).toFixed(2) + "\n" +
         "Milt/Metro Total Q1 Sales = $"+ Math.round(miltSales).toFixed(2)); 
}

    
function bestAndWorst() {

   const matt = [45, 50, 47];
   const mike = [95, 73, 40];
   const mark = [10, 32, 24];
   const milt = [86, 74, 80];

   let mattSales = 0;
   let mikeSales = 0;
   let markSales = 0;
   let miltSales = 0;

   for (let i = 0; i < matt.length; i += 1) {
      mattSales += matt[i];
   }
   for (let i = 0; i < mike.length; i += 1) {
      mikeSales += mike[i];
   }
   for (let i = 0; i < mark.length; i += 1) {
      markSales += mark[i];
   }
   for (let i = 0; i < milt.length; i += 1) {
      miltSales += milt[i];
   }
   
   let bestWorst = [];

   bestWorst.push(mattSales, mikeSales, markSales, miltSales);

   let highestSales = bestWorst.length;
   let max = -Infinity;
   while (highestSales--){
      if (bestWorst[highestSales] > max) {
         max = bestWorst[highestSales];
      }
   }

   let lowestSales = bestWorst.length;
   let min = Infinity;
   while (lowestSales--){
      if (bestWorst[lowestSales] < min) {
         min = bestWorst[lowestSales]
      }
   }

   let bestSalesPerson = null;
   let worstSalesPerson = null;
     
   if (mattSales == max) {
         bestSalesPerson = "Matt";
      }  else if (mikeSales == max){
            bestSalesPerson = "Mike";
      }  else if (markSales == max) {
            bestSalesPerson = "Mark";
      }  else if (miltSales == max) {
            bestSalesPerson = "Milt"
      }

  if (mattSales == min) {
         worstSalesPerson = "Matt";
      }  else if (mikeSales == min){
            worstSalesPerson = "Mike";
      }  else if (markSales == min) {
            worstSalesPerson = "Mark";
      }  else if (miltSales == min) {
            worstSalesPerson = "Milt"
   }
   
   alert(bestSalesPerson + " had the highest total sales at $" + Math.round(max).toFixed(2) + "\n" +
         worstSalesPerson + " had the lowest total sales at $" + Math.round(min).toFixed(2));
}


function commissionsByMonth() {

   const salesPerson = [
      {
         name: "Matt's Commission",
         January: 45,
         February: 50,
         March: 47,
      },
      {
         name: "Mike's Commission",
         January: 95,
         February: 73,
         March: 40,
      },
      {
         name: "Mark's Commission",
         January: 10,
         February: 32,
         March: 24,
      },
      {
         name: "Milt's Commission",
         January: 86,
         February: 74,
         March: 80,
      }
   ]

   let a = null;
   let b = 0;
   let c = 0;
   let d = 0;

   let message = [];
   
   salesPerson.forEach(function(element) {
       a = element.name;
       b = Math.round(element.January * .13).toFixed(2);
       c = Math.round(element.February * .13).toFixed(2);
       d = Math.round(element.March * .13).toFixed(2);
       message.push(a + " - " + "January"+ " = $" + b +",  " +"February"+" = $" + c+ ",  " + "March" + " = $"+ d + "\n");
       
     })

     let messageString = message.join('');

     alert(messageString);
       
   }
    
  
