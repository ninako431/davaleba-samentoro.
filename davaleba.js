// შექმენი 2 ცვლადი
const mode = `dark`; // string
let bgColor = ``; // string

if (mode === `dark`) {
bgColor = `bg-${mode}`
}
console.log(bgColor); 





//შექმენი 2 ცვლადი
const discount = 10; // number
let displaytext = `ფასდაკლება`; //string

if (discount >= 10) {
 displaytext = `დღის შეთავაზება ${discount} %`
}
if (discount <=10){
   displaytext = `ფასდაკლება ${discount} % `
}
console.log(displaytext);




// შექმენი 2 ცვლადი
const  myTimeIs = 6; // number
let displayTimeText = ``; // string

if  (myTimeIs > 10 ){
    displayTimeText = `დილამშვიდობისა`
}

    if (myTimeIs > 10 || myTimeIs < 14){
        displayTimeText = `შუადღემშვიდობისა`
    }
if (myTimeIs > 14 && myTimeIs < 20){
 displayTimeText = `საღამომშვიდობისა`
}
 console.log (displayTimeText);



 // შექმენი ცვლადი
 let myAge = 18 ;
 let greetText = ``;

 if (myAge >= 17) {
 greetText = `თქვემ გაქვთ ამ გვერდის ნახვის უფლება`
}
  if (myAge >= 20) {
    greetText = `ამ გვერდზე წვდომა შეზღუდულია` 
  }

console.log(greetText) 


// შექმენი ცვლადი
let lang =`ka`;
let transText =``;

 if (lang === `ka`) {
    transText = `გამარჯობა!`
 }
 if  (lang === `en`) {
    transText = `Hello!`
 }
 if ( lang === `es`) {
    transText = `Hola!`
 }
  if ( lang === `gr`) {
    transText =`Γειά σου!`
 }

console.log(bgColor)
console.log(displaytext)
console.log(displayTimeText)
console.log(greetText)
console.log(transText)


 




