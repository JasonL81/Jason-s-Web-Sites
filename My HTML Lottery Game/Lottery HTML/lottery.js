var yourNumbers = [];
var winNumbers =  [];
var prizes = [];
var bonuses = [];

var bonusButton = 0;
var bonusButton2 = 0;

var winButtonOne = 0;
var winButtonTwo = 0;
var winButtonThree = 0;
var winButtonFour = 0;

var buttonOne = 0;
var buttonTwo = 0;
var buttonThree = 0;
var buttonFour = 0;
var buttonFive = 0;
var buttonSix = 0;
var buttonSeven = 0;
var buttonEight = 0;
var buttonNine = 0;
var buttonTen = 0;
var buttonEleven = 0;
var buttonTweleve = 0;
var buttonThirteen = 0;
var buttonFourteen = 0;
var buttonFifteen = 0;

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD'});

var reminder = "Make sure to click on all four of your Winning Numbers before clicking on Your Numbers."

$(document).ready(function(){

    //Bonus Buttons

    $("#bonusButton").click(function() {
        bonusButton += 1;
        if (bonusButton == 1) {
            var bonusPrize =  Math.floor(Math.random() * 10) + 1;
            var prize = BonusFunction(bonusPrize);
            if (prize == true) {
                let bonusWin = 100;
                bonuses.push(bonusWin);
                $("#bonusSpan").text("Winner! " + money.format(bonusWin));
                $("#bonusButton").css("background-color", "yellow");
            }
            else if (prize == false) {
                $("#bonusSpan").text("Sorry");
                $("#bonusSpan").css("color", "red");
                $("#bonusButton").css("background-color", "yellow");
            }
        }
    });

    $("#bonusButton2").click(function() {
        bonusButton2 += 1;
        if (bonusButton2 == 1) {
            var bonusPrize =  Math.floor(Math.random() * 10) + 1;
            var prize = BonusFunction(bonusPrize);
            if (prize == true) {
                let bonusWin = 100;
                bonuses.push(bonusWin);
                $("#bonusSpan2").text("Winner! " + money.format(bonusWin));
                $("#bonusButton2").css("background-color", "yellow");
            }
            else if (prize == false) {
                $("#bonusSpan2").text("Sorry");
                $("#bonusSpan2").css("color", "red");
                $("#bonusButton2").css("background-color", "yellow");
            }
        }
    });

    // Winning Numbers
        
    $("#winButton1").click(function() {
        if (winButtonOne == 0) {
            $("#winButton1").css("background-color", "yellow");
            winButtonOne = Math.floor(Math.random() * 100) + 1;
            winNumbers.push(winButtonOne);
            $("#winButton1Display").text(winButtonOne);
        }
    });
    
    $("#winButton2").click(function() {
        if (winButtonTwo == 0) {
            $("#winButton2").css("background-color", "yellow");
            winButtonTwo = Math.floor(Math.random() * 100) + 1;
            winNumbers.push(winButtonTwo);
            $("#winButton2Display").text(winButtonTwo);
        }
    });
    
    $("#winButton3").click(function() {
        if (winButtonThree == 0) {
            $("#winButton3").css("background-color", "yellow");
            winButtonThree = Math.floor(Math.random() * 100) + 1;
            winNumbers.push(winButtonThree);
            $("#winButton3Display").text(winButtonThree);
        }
    });
    
    $("#winButton4").click(function() {
        if (winButtonFour == 0) {
            $("#winButton4").css("background-color", "yellow");
            winButtonFour = Math.floor(Math.random() * 100) + 1;
            winNumbers.push(winButtonFour);
            $("#winButton4Display").text(winButtonFour);
        }
    });

    //Your Numbers

    $("#button1").click(function() {
        if ((buttonOne == 0) && (winNumbers.length == 4)) {
            $("#button1").css("background-color", "red");
            buttonOne = Math.floor(Math.random() * 100) + 1;
            var prize1 = Math.floor(Math.random() * 100) + 1;
            yourNumbers.push(buttonOne);
            $("#button1Display").text(buttonOne);
            $("#prize1").text(money.format(prize1));
            var win1 = winNumbers.includes(buttonOne);
        }
        else if (winNumbers.length < 4) {
            alert(reminder)
        }
        if (win1 == true){
            prizes.push(prize1)
            $("#button1").css("background-color", "green");
            $("#button1Display").css("color", "green");
            $("#prize1").css("color", "green");
        }
    });
    
    $("#button2").click(function() {
        if ((buttonTwo == 0) && (winNumbers.length == 4)) {
            $("#button2").css("background-color", "red");
            buttonTwo = Math.floor(Math.random() * 100) + 1;
            var prize2 = Math.floor(Math.random() * 100) + 1;
            yourNumbers.push(buttonTwo);
            $("#button2Display").text(buttonTwo);
            $("#prize2").text(money.format(prize2));
            var win2 = winNumbers.includes(buttonTwo);
            }
        else if (winNumbers.length < 4) {
                alert(reminder)
            }
        if (win2 == true){
            prizes.push(prize2)
            $("#button2").css("background-color", "green");
            $("#button2Display").css("color", "green");
            $("#prize2").css("color", "green");
            }
    });
    
    $("#button3").click(function() {
        if ((buttonThree == 0) && (winNumbers.length == 4)) {
            $("#button3").css("background-color", "red");
            buttonThree = Math.floor(Math.random() * 100) + 1;
            var prize3 = Math.floor(Math.random() * 100) + 1;
            yourNumbers.push(buttonThree);
            $("#button3Display").text(buttonThree);
            var win3 = winNumbers.includes(buttonThree);
            $("#prize3").text(money.format(prize3));
            }
        else if (winNumbers.length < 4) {
                alert(reminder)
            }
        if (win3 == true){
            prizes.push(prize3)
            $("#button3").css("background-color", "green");
            $("#button3Display").css("color", "green");
            $("#prize3").css("color", "green");
            }
    });
    
    $("#button4").click(function() {
        if ((buttonFour == 0) && (winNumbers.length == 4)) {
            $("#button4").css("background-color", "red");
            buttonFour = Math.floor(Math.random() * 100) + 1;
            var prize4 = Math.floor(Math.random() * 100) + 1;
            yourNumbers.push(buttonFour);
            $("#button4Display").text(buttonFour);
            var win4 = winNumbers.includes(buttonFour);
            $("#prize4").text(money.format(prize4));
            }
        else if (winNumbers.length < 4) {
                alert(reminder)
            }
        if (win4 == true){
            prizes.push(prize4)
            $("#button4").css("background-color", "green");
            $("#button4Display").css("color", "green");
            $("#prize4").css("color", "green");
            }
    });
    
    $("#button5").click(function() {
        if ((buttonFive == 0) && (winNumbers.length == 4)) {
            $("#button5").css("background-color", "red");
            buttonFive = Math.floor(Math.random() * 100) + 1;
            var prize5 = Math.floor(Math.random() * 100) + 1;
            yourNumbers.push(buttonFive);
            $("#button5Display").text(buttonFive);
            var win5 = winNumbers.includes(buttonFive);
            $("#prize5").text(money.format(prize5));
            }
        else if (winNumbers.length < 4) {
                alert(reminder)
            }
        if (win5 == true){
            prizes.push(prize5)
            $("#button5").css("background-color", "green");
            $("#button5Display").css("color", "green");
            $("#prize5").css("color", "green");
            }
    });
    
    $("#button6").click(function() {
        if ((buttonSix == 0) && (winNumbers.length == 4)) {
            $("#button6").css("background-color", "red");
            buttonSix = Math.floor(Math.random() * 100) + 1;
            var prize6 = Math.floor(Math.random() * 100) + 1;
            yourNumbers.push(buttonSix);
            $("#button6Display").text(buttonSix);
            var win6 = winNumbers.includes(buttonSix);
            $("#prize6").text(money.format(prize6));
            }
        else if (winNumbers.length < 4) {
                alert(reminder)
            }
        if (win6 == true){
            prizes.push(prize6)
            $("#button6").css("background-color", "green");
            $("#button6Display").css("color", "green");
            $("#prize6").css("color", "green");
            }
    });
    
    $("#button7").click(function() {
        if ((buttonSeven == 0) && (winNumbers.length == 4)) {
            $("#button7").css("background-color", "red");
            buttonSeven = Math.floor(Math.random() * 100) + 1;
            var prize7 = Math.floor(Math.random() * 100) + 1;
            yourNumbers.push(buttonSeven);
            $("#button7Display").text(buttonSeven);
            var win7 = winNumbers.includes(buttonSeven);
            $("#prize7").text(money.format(prize7));
            }
        else if (winNumbers.length < 4) {
                alert(reminder)
            }
        if (win7 == true){
            prizes.push(prize7)
            $("#button7").css("background-color", "green");
            $("#button7Display").css("color", "green");
            $("#prize7").css("color", "green");
            }
    });
    
    $("#button8").click(function() {
        if ((buttonEight == 0) && (winNumbers.length == 4)) {
            $("#button8").css("background-color", "red");
            buttonEight = Math.floor(Math.random() * 100) + 1;
            var prize8 = Math.floor(Math.random() * 100) + 1;
            yourNumbers.push( buttonEight);
            $("#button8Display").text(buttonEight);
            var win8 = winNumbers.includes(buttonEight);
            $("#prize8").text(money.format(prize8));
            }
        else if (winNumbers.length < 4) {
                alert(reminder)
            }
        if (win8 == true){
            prizes.push(prize8)
            $("#button8").css("background-color", "green");
            $("#button8Display").css("color", "green");
            $("#prize8").css("color", "green");
            }
    });
    
    $("#button9").click(function() {
        if ((buttonNine == 0) && (winNumbers.length == 4)) {
            $("#button9").css("background-color", "red");
            buttonNine = Math.floor(Math.random() * 100) + 1;
            var prize9 = Math.floor(Math.random() * 100) + 1;
            yourNumbers.push(buttonNine);
            $("#button9Display").text(buttonNine);
            var win9 = winNumbers.includes(buttonNine);
            $("#prize9").text(money.format(prize9));
            }
        else if (winNumbers.length < 4) {
                alert(reminder)
            }
        if (win9 == true){
            prizes.push(prize9)
            $("#button9").css("background-color", "green");
            $("#button9Display").css("color", "green");
            $("#prize9").css("color", "green");
            }
    });
    
    $("#button10").click(function() {
        if ((buttonTen == 0) && (winNumbers.length == 4)) {
            $("#button10").css("background-color", "red");
            buttonTen = Math.floor(Math.random() * 100) + 1;
            var prize10 = Math.floor(Math.random() * 100) + 1;
            yourNumbers.push(buttonTen);
            $("#button10Display").text(buttonTen);
            var win10 = winNumbers.includes(buttonTen);
            $("#prize10").text(money.format(prize10));
            }
        else if (winNumbers.length < 4) {
                alert(reminder)
            }
        if (win10 == true){
            prizes.push(prize10)
            $("#button10").css("background-color", "green");
            $("#button10Display").css("color", "green");
            $("#prize10").css("color", "green");
            }
    });
    
    $("#button11").click(function() {
        if ((buttonEleven == 0) && (winNumbers.length == 4)) {
            $("#button11").css("background-color", "red");
            buttonEleven = Math.floor(Math.random() * 100) + 1;
            var prize11 = Math.floor(Math.random() * 100) + 1;
            yourNumbers.push(buttonEleven);
            $("#button11Display").text(buttonEleven);
            var win11 = winNumbers.includes(buttonEleven);
            $("#prize11").text(money.format(prize11));
            }
        else if (winNumbers.length < 4) {
                alert(reminder)
            }
        if (win11 == true){
            prizes.push(prize11)
            $("#button11").css("background-color", "green");
            $("#button11Display").css("color", "green");
            $("#prize11").css("color", "green");
            }
    });
    
    $("#button12").click(function() {
        if ((buttonTweleve == 0) && (winNumbers.length == 4)) {
            $("#button12").css("background-color", "red");
            buttonTweleve = Math.floor(Math.random() * 100) + 1;
            var prize12 = Math.floor(Math.random() * 100) + 1;
            yourNumbers.push(buttonTweleve);
            $("#button12Display").text(buttonTweleve);
            var win12 = winNumbers.includes(buttonTweleve);
            $("#prize12").text(money.format(prize12));
            }
        else if (winNumbers.length < 4) {
                alert(reminder)
            }
        if (win12 == true){
            prizes.push(prize12)
            $("#button12").css("background-color", "green");
            $("#button12Display").css("color", "green");
            $("#prize12").css("color", "green");
            }
    });
    
    $("#button13").click(function() {
        if ((buttonThirteen == 0) && (winNumbers.length == 4)) {
            $("#button13").css("background-color", "red");
            buttonThirteen = Math.floor(Math.random() * 100) + 1;
            var prize13 = Math.floor(Math.random() * 100) + 1;
            yourNumbers.push(buttonThirteen);
            $("#button13Display").text(buttonThirteen);
            var win13 = winNumbers.includes(buttonThirteen);
            $("#prize13").text(money.format(prize13));
            }
        else if (winNumbers.length < 4) {
                alert(reminder)
            }
        if (win13 == true){
            prizes.push(prize13)
            $("#button13").css("background-color", "green");
            $("#button13Display").css("color", "green");
            $("#prize13").css("color", "green");
            }
    });
    
    $("#button14").click(function() {
        if ((buttonFourteen == 0) && (winNumbers.length == 4)) {
            $("#button14").css("background-color", "red");
            buttonFourteen = Math.floor(Math.random() * 100) + 1;
            var prize14 = Math.floor(Math.random() * 100) + 1;
            yourNumbers.push(buttonFourteen);
            $("#button14Display").text(buttonFourteen);
            var win14 = winNumbers.includes(buttonFourteen);
            $("#prize14").text(money.format(prize14));
            }
        else if (winNumbers.length < 4) {
                alert(reminder)
            }
        if (win14 == true){
            prizes.push(prize14)
            $("#button14").css("background-color", "green");
            $("#button14Display").css("color", "green");
            $("#prize14").css("color", "green");
            }
    });
    
    $("#button15").click(function() {
        if ((buttonFifteen == 0) && (winNumbers.length == 4)) {
            $("#button15").css("background-color", "red");
            buttonFifteen = Math.floor(Math.random() * 100) + 1;
            var prize15 = Math.floor(Math.random() * 100) + 1;
            yourNumbers.push(buttonFifteen);
            $("#button15Display").text(buttonFifteen);
            var win15 = winNumbers.includes(buttonFifteen);
            $("#prize15").text(money.format(prize15));
            }
        else if (winNumbers.length < 4) {
                alert(reminder)
            }
        if (win15 == true){
            prizes.push(prize15)
            $("#button15").css("background-color", "green");
            $("#button15Display").css("color", "green");
            $("#prize15").css("color", "green");
            }
        });
        
        //winButton - Displays numbers that won
    
        $("#wins").click(function() {
            if ((yourNumbers.length == 15) && (winNumbers.length == 4) && (bonusButton > 0) && (bonusButton2 > 0)) {
                var wins = yourNumbers.filter((data) => winNumbers.includes(data));
                var prizesWon = sumPrizes(prizes);
                var totalBonus = sumPrizes(bonuses)
                if ((wins == 0) && (totalBonus == 0)) {
                    alert("Sorry, you don't have any wins");
                }
                else if ((wins != null) || (totalBonus != null)) {
                    alert("Your numbers that won: " + wins + ". "  + "Money you won " + money.format(prizesWon + totalBonus) + " Bonuses you won " + money.format(totalBonus));
                }
            }
            else if ((yourNumbers.length < 15) || (winNumbers.length < 4) || (bonusButton < 0) || (bonusButton2 < 0)) {
                alert("Make sure you click on all four of your Winning Numbers, all 15 of Your Numbers, and two of your Bonus Buttons. ")
            };
        });

        //Bonuses Button

        $("#bonusTotal").click(function() {
            var totalBonus = sumPrizes(bonuses)
            alert(money.format(totalBonus))
        });

        //Reset Button

        $("#reset").click(function() {
            location.reload();
    });
});

function sumPrizes(prize) {
    sum = 0;
    for (let i = 0; i < prize.length; i += 1 ) {
        sum += prize[i]
    }
    return sum;
}

function BonusFunction(bonus) {
    var prize = false;
    switch(bonus) {
        case 1:
            prize = false;
            break;
        case 2:
            prize = false;
            break;
        case 3:
            prize = false;
            break;
        case 4:
            prize = false;
            break;
        case 5:
            prize = false;
            break;
        case 6:
            prize = false;
            break;
        case 7:
            prize = true;
            break;
        case 8:
            prize = false;
            break;
        case 9:
            prize = false;
            break;
        case 10:
            prize = false;
            break;
    }
    return prize;
}

