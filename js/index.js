"use strict";

// localStorage variables
let beanCount = parseInt(localStorage.getItem('beans'))||0;
let beansPerClick = parseInt(localStorage.getItem('beansPerClick'))||1;
let extraHands = parseInt(localStorage.getItem('extraHands'))||0;
let critHitChance = parseInt(localStorage.getItem('critHitChance'))||0;
let beanBankInterest = parseInt(localStorage.getItem('beanBankInterest'))||0;
let goldenBeanChance = parseFloat(localStorage.getItem('goldenBeanChance'))||0;
let isGoldenBeanActive = false; // Houdt bij of er al een Golden Bean actief is

// Upgrade costs
let beansNeededForDoubleClick = parseInt(localStorage.getItem('beansNeededForDoubleClick'))||10;
let beansNeededForExtraHand = parseInt(localStorage.getItem('beansNeededForExtraHand'))||50;
let beansNeededForCritHit = parseInt(localStorage.getItem('beansNeededForCritHit'))||1000;
let beansNeededForBeanBank = parseInt(localStorage.getItem('beansNeededForBeanBank'))||500;
let beansNeededForGoldenBean = parseInt(localStorage.getItem('beansNeededForGoldenBean'))||10000;

// DOM elements
const clickerBean = document.querySelector('#clickerBean');
const clickerBeanImg = document.getElementById('clickerBeanImg');
const beans = document.getElementById('beans');
// -----------------------------------------------------------------------
const doubleClickButton = document.getElementById('double_click');
const extraHandButton = document.getElementById('extraHand');
const critHitButton = document.getElementById('critHit');
const beanBankButton = document.getElementById('beanBank');
const goldenBeanButton = document.getElementById('goldenBean');
const interestOfBeanBankAlert = document.getElementById('interestOfBeanBankAlert');
const beansPerClickCount = document.getElementById('beansPerClickCount');
const currentAmountOfHands = document.getElementById('currentAmountOfHands');
const currentChanceOfCritHit = document.getElementById('currentChanceOfCritHit');
const currentPercentageOfBeanBank = document.getElementById('currentPercentageOfInterest');
const currentChanceOfGoldenBean = document.getElementById('currentChanceOfGoldenBean');

//update de hoeveelheid beans
function updateDisplay() {
    document.getElementById('beans').textContent = beanCount;
}

//Slaat data op in localstorage
function saveGame() {
    localStorage.setItem('beans', beanCount);
    localStorage.setItem('beansPerClick', beansPerClick);
    localStorage.setItem('extraHands', extraHands);
    localStorage.setItem('critHitChance', critHitChance);
    localStorage.setItem('goldenBeanChance', goldenBeanChance);
    localStorage.setItem('beanBankInterest',beanBankInterest)
    localStorage.setItem('beansNeededForDoubleClick', beansNeededForDoubleClick);
    localStorage.setItem('beansNeededForExtraHand', beansNeededForExtraHand);
    localStorage.setItem('beansNeededForCritHit',beansNeededForCritHit);
    localStorage.setItem('beansNeededForBeanBank', beansNeededForBeanBank);
    localStorage.setItem('beansNeededForGoldenBean', beansNeededForGoldenBean);
}

// Haalt hoeveelheid beans op uit localstorage en toont deze in de op het scherm
beans.innerHTML = beanCount;

//Alles wat gebeurt als er op de clickerBean wordt geklikt
//Alles wat gebeurt als er op de clickerBean wordt geklikt
clickerBean.onclick = function() {
    let isCrit = Math.random() *100<critHitChance;
    let isGoldenBean = !isGoldenBeanActive && Math.random()*100<goldenBeanChance; // Alleen spawnen als er geen actieve Golden Bean is
    let isEarned = isCrit ? beansPerClick * 10 : beansPerClick;
    beanCount+= isEarned;
    updateDisplay();
    saveGame();

    if(isGoldenBean) {
        beans.innerHTML = beanCount;
        clickerBeanImg.src = "images/ClickerBean_Gold.png";
        
        // Markeer dat Golden Bean nu actief is
        isGoldenBeanActive = true;
        
        // Activeer tijdelijke 50x multiplier voor 10 seconden
        let originalBeansPerClick = beansPerClick;
        beansPerClick *= 50;
                
        
        // Update display om de boost te tonen
        beansPerClickCount.innerHTML = `One click = ${beansPerClick} <img src="images/ClickerBean.png" style="width: 20px; height: 20px;"> (50x BOOST!)`;
        
        // Reset de multiplier na 10 seconden
        setTimeout(() => {
            beansPerClick = originalBeansPerClick;
            beansPerClickCount.innerHTML = `One click = ${beansPerClick} <img src="images/ClickerBean.png" style="width: 20px; height: 20px;">`;
            clickerBeanImg.src = "images/ClickerBean.png";
            isGoldenBeanActive = false; // Markeer dat Golden Bean niet meer actief is
        }, 10000);
    }
    else if(isCrit && !isGoldenBeanActive) {
        // Critical hit effect alleen als Golden Bean niet actief is
        beans.innerHTML = beanCount;
        clickerBeanImg.src = "images/ClickerBean_CritHit.png";
        setTimeout(() => {
            if(!isGoldenBeanActive){
                clickerBeanImg.src = "images/ClickerBean.png";
            }
        }, 250);
    }
};

//Alles dat er gebeurt wanneer de pagina wordt geladen
window.onload = function() {
  updateDisplay();
  if(localStorage.getItem('extraHands')>0){
    setInterval(() => {
        beanCount += extraHands;
        beans.innerHTML = beanCount;
    }, 1000);
  }
  doubleClickButton.innerHTML = `Double click (Cost: ${beansNeededForDoubleClick} <img src="images/ClickerBean.png" style="width: 20px; height: 20px;">)`;
  beansPerClickCount.innerHTML = `One click = ${beansPerClick} <img src="images/ClickerBean.png" style="width: 20px; height: 20px;">`;
  extraHandButton.innerHTML = `Extra hand (Cost: ${beansNeededForExtraHand} <img src="images/ClickerBean.png" style="width: 20px; height: 20px;">)`;
  currentAmountOfHands.innerHTML=`Current amount of hands: ${extraHands}`
    critHitButton.innerHTML = `Critical Hit (Cost: ${beansNeededForCritHit} <img src="images/ClickerBean.png" style="width: 20px; height: 20px;">)`;
    currentChanceOfCritHit.innerHTML = `Current chance of a critical hit: ${critHitChance}%`;
    beanBankButton.innerHTML = `Bean Bank (Cost: ${beansNeededForBeanBank} <img src="images/ClickerBean.png" style="width: 20px; height: 20px;">)`;
    currentPercentageOfBeanBank.innerHTML = `Current percentage of interest: ${beanBankInterest}%`;
    goldenBeanButton.innerHTML = `Golden Bean (Cost: ${beansNeededForGoldenBean} <img src="images/ClickerBean.png" style="width: 20px; height: 20px;">)`;
    currentChanceOfGoldenBean.innerHTML = `Current chance of golden bean spawn: ${goldenBeanChance.toFixed(1)}%`;
}

// Alles dat er gebeurt wanneer de golden bean button wordt geklikt
doubleClickButton.onclick = function() {
    if(beanCount >= beansNeededForDoubleClick) {
        beanCount -= beansNeededForDoubleClick;
        beans.innerHTML = beanCount;
        beansPerClick *= 2;
        beansNeededForDoubleClick*=10;
        updateDisplay();
        saveGame();
        doubleClickButton.innerHTML = `Double click (Cost: ${beansNeededForDoubleClick} <img src="images/ClickerBean.png" style="width: 20px; height: 20px;">)`;
        beansPerClickCount.innerHTML = `One click = ${beansPerClick} <img src="images/ClickerBean.png" style="width: 20px; height: 20px;">`;

    }
    else{
        alert("You don't have enough beans to buy this upgrade! Keep clicking!");
    }
    
}

// Alles dat er gebeurt wanneer de extra hand button wordt geklikt
extraHandButton.onclick = function() {
    if(beanCount>=beansNeededForExtraHand){
        beanCount -= Math.round(beansNeededForExtraHand);
        beans.innerHTML=beanCount;
        setInterval(() => {
            beanCount += 1;
            beans.innerHTML = beanCount;
        }, 1000);
        beansNeededForExtraHand*=1.5;
        extraHands += 1;
        updateDisplay();
        saveGame();
        extraHandButton.innerHTML = `Extra hand (Cost: ${Math.round(beansNeededForExtraHand)} <img src="images/ClickerBean.png" style="width: 20px; height: 20px;">)`;
        currentAmountOfHands.innerHTML=`Current amount of hands: ${extraHands}`

    }
    else{
        alert("You don't have enough beans to buy this upgrade! Keep clicking!");
    }
}

// Alles dat er gebeurt wanneer de crit hit button wordt geklikt
critHitButton.onclick = function() {
    if(beanCount>=beansNeededForCritHit){
        beanCount-=Math.round(beansNeededForCritHit);
        beans.innerHTML=beanCount;
        critHitChance+=1;
        beansNeededForCritHit = Math.round(beansNeededForCritHit * 1.5);
        updateDisplay();
        saveGame();
        critHitButton.innerHTML = `Critical Hit (Cost: ${Math.round(beansNeededForCritHit)} <img src="images/ClickerBean.png" style="width: 20px; height: 20px;">)`;
        currentChanceOfCritHit.innerHTML = `Current chance of a critical hit: ${critHitChance}%`;
    }
    else{
        alert("You don't have enough beans to buy this upgrade! Keep clicking!");
    }
}

// Alles dat er gebeurt wanneer de bean bank button wordt geklikt
beanBankButton.onclick = function() {
    if(beanCount>=beansNeededForBeanBank){
        beanCount -= beansNeededForBeanBank;
        beans.innerHTML = beanCount;
        beanBankInterest += 1;
        beansNeededForBeanBank *= 2;
        updateDisplay();
        saveGame();
        beanBankButton.innerHTML = `Bean Bank (Cost: ${beansNeededForBeanBank} <img src="images/ClickerBean.png" style="width: 20px; height: 20px;">)`;
        currentPercentageOfBeanBank.innerHTML = `Current percentage of interest: ${beanBankInterest}%`;
    }
    else{
        alert("You don't have enough beans to buy this upgrade! Keep clicking!")
    }
    
}

//Geeft elke minuut x procent interest op de beans
if(beanBankInterest > 0) {
    setInterval(() => {
    
        let interest = Math.round(beanCount * (beanBankInterest / 100));
        beanCount += interest;
        beans.innerHTML = beanCount;
        interestOfBeanBankAlert.innerHTML = `You earned ${interest} beans from your Bean Bank!`;
        setTimeout(() => {
            interestOfBeanBankAlert.innerHTML = '';
        }, 2000);
        updateDisplay();
        saveGame();
        }, 600000);
    }

// Alles dat er gebeurt wanneer de golden bean button wordt geklikt
goldenBeanButton.onclick=function(){
    if(beanCount>=beansNeededForGoldenBean){
        beanCount -= beansNeededForGoldenBean;
        beans.innerHTML = beanCount;

        goldenBeanChance += 0.1;
                
        beansNeededForGoldenBean *= 2;
        updateDisplay();
        saveGame();
        goldenBeanButton.innerHTML = `Golden Bean (Cost: ${beansNeededForGoldenBean} <img src="images/ClickerBean.png" style="width: 20px; height: 20px;">)`;
        currentChanceOfGoldenBean.innerHTML = `Current chance of golden bean spawn: ${goldenBeanChance.toFixed(1)}%`;
    }
    else{
        alert("You don't have enough beans to buy this upgrade! Keep clicking!");
    }
}














    
setInterval(() => {
    saveGame();
},30000);