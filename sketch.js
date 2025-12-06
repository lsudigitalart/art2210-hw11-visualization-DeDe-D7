/* 

Make a CSV file called grades.csv, put it in the same directory as your sketch.js file.
Fill grades.csv with the following content:

Student,Grade
Lev,A
Huy,A-
Nick,A+

*/

let grades;

function preload() {
grades = loadTable("Baton_Rouge_Police_Crime_Incidents_20251204.csv", "csv", "header");
}

function setup() {
  createCanvas(400, 400);

  print(grades.getRowCount());

  for(let i = 0; i < grades.getRowCount(); i++) {
    print(grades.get(i, 0));
    print(grades.get(i, 1));

    if(grades.get(i, 1000) == "1A-") {
      fill(255, 0, 0, 100)
      ellipse(width/2, height/2, 50);
    }

    if(grades.get(i, 1000) == "2A") {
      fill(0, 255, 0, 100)
      ellipse(width/2, height/2, 150);
    }

  }

}

function draw() {

}