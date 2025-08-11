const classic = 5;
const straberry = 6;
const limeade = 8;

var classicArray = [];
var strawberryArray = [];
var limeadeArray = [];
var total = [];


$(document).ready(function(){
  $("#addClassicButton").click(function(){
    addToOrder(0);
  });
  $("#clearClassicButton").click(function(){
   removeFromOrder(0);
  });
  $("#addStrawberryButton").click(function(){
    addToOrder(1);
  });
  $("#clearStrawberryButton").click(function(){
   removeFromOrder(1);
  });
  $("#addLimeadeButton").click(function(){
    addToOrder(2);
  });
  $("#clearLimeadeButton").click(function(){
   removeFromOrder(2);
  });
  $("#clearAllButton").click(function(){
   clearAllItems();
   });
});


function addToOrder(item) {
   
  switch (item) {

      case 0:
         classicArray.push(classic);
         total.push(classic);
         classicQuantity(classicArray.length)
         classicCost(classicArray.length * classic)
         break;

      case 1:
         strawberryArray.push(straberry);
         total.push(straberry);
         strawberryQuantity(strawberryArray.length)
         straberryCost(strawberryArray.length * straberry)
         break 

      case 2:
         limeadeArray.push(limeade);
         total.push(limeade);
         limeadeQuantity(limeadeArray.length)
         limeadeCost(limeadeArray.length * limeade)
         break;
   }
      
   grandTotal(total)
}
 

function removeFromOrder(item) {

   switch (item) {

      case 0:
         classicArray.pop(classic);
         total.pop(classic);
         classicQuantity(classicArray.length)
         classicCost(classicArray.length * classic)
      break;

      case 1:
         strawberryArray.pop(straberry);
         total.pop(straberry);
         strawberryQuantity(strawberryArray.length)
         straberryCost(strawberryArray.length * straberry)
      break;

      case 2:
         limeadeArray.pop(limeade);
         total.pop(limeade)
         limeadeQuantity(limeadeArray.length)
         limeadeCost(limeadeArray.length * limeade)
      break;
   }

   grandTotal(total)
}


function clearAllItems() {

   classicArray = [];
   strawberryArray = [];
   limeadeArray = [];
   total = [];

   let classicQuantityClear = classicArray.length;
   classicQuantity(classicQuantityClear)
   
   let strawberryQuantityClear = strawberryArray.length;
   strawberryQuantity(strawberryQuantityClear)
   
   let limeadeQuantityClear = limeadeArray.length;
   limeadeQuantity(limeadeQuantityClear)

   let grandTotalClear = total.length;
   grandTotal(grandTotalClear)

   let classicCostClear = 0;
   classicCost(classicCostClear)

   let strawberryCostClear = 0;
   straberryCost(strawberryCostClear)

   let limeadeCostClear = 0;
   limeadeCost(limeadeCostClear)
}


function classicQuantity(quantity){

   $("#classicQuantity").text(quantity + ":");
}

function strawberryQuantity(quantity){

   $("#strawberryQuantity").text(quantity + ":");
}

function limeadeQuantity(quantity){

   $("#limeadeQuantity").text(quantity + ":");
}

function classicCost(cost){

   $("#classicCost").text("$" + Math.round(cost).toFixed(2));
}

function straberryCost(cost){

   $("#straberryCost").text("$" + Math.round(cost).toFixed(2));
}

function limeadeCost(cost){

   $("#limeadeCost").text("$" + Math.round(cost).toFixed(2));
}

function grandTotal(total){

   let sum = 0;
   for (let i = 0; i < total.length; i += 1) {
         sum += total[i];
   }
   
   $("#totalPrice").text("$" + Math.round(sum).toFixed(2));
}
