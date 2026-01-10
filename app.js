 
 //************CHAPTER # 15to17*************//

        //#########Question No 1##########// 
var studentNames = [];
console.log("Student Names Array:", studentNames);


       //#########Question No 2##########//
var studentname =['Sania','mehmoona','ayesha'];
console.log(studentname);


       //#########Question No 3##########//
 var string =["apple","mango","banana"];
 console.log(string);


        //#########Question No 4##########//
 var number =[1,3,5,7,9,11,13];
 console.log(number);


       //#########Question No 5##########//
var boolean =['true','flase','true'];
console.log(boolean);


        //#########Question No 6##########// 
 var mixed =["sania",13,true];
 console.log(mixed);


       //#########Question No 7##########// 
var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
for (var i = 0; i < qualifications.length; i++) {
console.log((i + 1) + ") " + qualifications[i]);}



        //#########Question No 8##########// 
 var studentName =["sania","mehmoona","ayesha"];
 var studentScore =[480,470,460];
 var totalmarks =500;       

 for (var i =0; i <studentName.length; i++ ) {
 var percentage = (studentScore[i] / totalmarks) * 100;
 console.log("Score of " + studentName[i] + " is "+ studentScore[i] + ". Percentage: " + percentage + "%");}


       //#########Question No 9##########//     
var colors = ["Red", "Blue", "Green"];
console.log("Initial Colors Array:", colors);

//a. Add colortothebeginning
var colorBegin = prompt("Which color do you want to add at the beginning?");
colors.unshift(colorBegin);
console.log("After adding color at beginning:", colors);

 //b. Add color to the end
var colorEnd = prompt("Which color do you want to add at the end?");
colors.push(colorEnd);
console.log("After adding color at the end:", colors);

 //c.Add two more colors to the beginning
colors.unshift("Pink", "Purple");
console.log("After adding two colors at beginning:", colors);

// d. Delete the first color
colors.shift();
console.log("After deleting first color:", colors);

// e. Delete the last color
colors.pop();
console.log("After deleting last color:", colors);

// f. Add color at desired index
var addIndex = parseInt(prompt("At which index do you want to add a color?"));
var addColor = prompt("Which color do you want to add?");
colors.splice(addIndex, 0, addColor);
console.log("After adding color at index " + addIndex + ":", colors);

// g. Delete color(s) at desired index
var delIndex = parseInt(prompt("At which index do you want to delete color(s)?"));
var delCount = parseInt(prompt("How many color(s) do you want to delete?"));
colors.splice(delIndex, delCount);
console.log("After deleting " + delCount + " color(s) from index " + delIndex + ":", colors);



       //#########Question No 10##########// 
 var studentScores = [320, 230, 480, 120];
console.log("Scores before sorting:", studentScores);
studentScores.sort(function(a, b){ return a - b; });
console.log("Scores after sorting in ascending order:", studentScores);


     //#########Question No 11##########// 
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
var selectedCities = cities.slice(0, 3);
console.log("Selected Cities Array:", selectedCities);




     //#########Question No 12##########//
var arr = ["This ", "is ", "my ", "cat"];
var joinedString = arr.join("");
console.log("Joined String:", joinedString);



     //#########Question No 13##########//
var devices = [];
devices.push("Keyboard");
devices.push("Mouse");
devices.push("Printer");
devices.push("Monitor");
document.write(devices.shift() + "<br>");
document.write(devices.shift() + "<br>");
document.write(devices.shift() + "<br>");
document.write(devices.shift() + "<br>");


        //#########Question No 14##########//
devices.push("Keyboard");
devices.push("Mouse");
devices.push("Printer");
devices.push("Monitor");
document.write(devices.pop() + "<br>");
document.write(devices.pop() + "<br>");
document.write(devices.pop() + "<br>");
document.write(devices.pop() + "<br>");


        //#########Question No 15##########//
var devices = [];
var manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
document.write("<select>");
document.write("<option>" + manufacturers[0] + "</option>");
document.write("<option>" + manufacturers[1] + "</option>");
document.write("<option>" + manufacturers[2] + "</option>");
document.write("<option>" + manufacturers[3] + "</option>");
document.write("<option>" + manufacturers[4] + "</option>");
document.write("<option>" + manufacturers[5] + "</option>");
document.write("</select>");       



//-----------------------***************----------------------------


      