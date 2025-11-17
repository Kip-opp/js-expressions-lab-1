//! Start by creating the variables for the data recorded
//* Then work on the conversion of the temperature from Celsius to Fahrenheit (or viceversa)


//! Start the calculation of the total temperatures
//* Then apply the conversion to calculate the total in the other unit of measurement
//* Call the variables: tot_temperature_in_fahrenheit and tot_temperature_in_celsius

//! Start the calculation of the average temperatures
//* Call the variables: avg_temperature_in_fahrenheit and avg_temperature_in_celsius
// Step 1: Define Temperature Data for Each Day

const day1TempF = 32;
const day2TempC = 25;
const day3TempF = 70;
const day4TempC = 18;
const day5TempF = 80;
const day6TempC = 15;
const day7TempF = 72;
const day8TempC = 28;
const day9TempF = 68;
const day10TempC = 20;
const day11TempF = 75;
const day12TempC = 23;
const day13TempF = 82;
const day14TempC = 30;
const day15TempF = 65;
const day16TempC = 22;
const day17TempF = 77;
const day18TempC = 26;
const day19TempF = 78;
const day20TempC = 24;
const day21TempF = 73;
const day22TempC = 21;
const day23TempF = 79;
const day24TempC = 27;
const day25TempF = 71;
const day26TempC = 19;
const day27TempF = 74;
const day28TempC = 17;
const day29TempF = 76;
const day30TempC = 29;

// Step 2: Convert All Temps to Celsius for Consistency

const temp1C = (day1TempF - 32) * 5 / 9;
const temp2C = day2TempC;
const temp3C = (day3TempF - 32) * 5 / 9;
const temp4C = day4TempC;
const temp5C = (day5TempF - 32) * 5 / 9;
const temp6C = day6TempC;
const temp7C = (day7TempF - 32) * 5 / 9;
const temp8C = day8TempC;
const temp9C = (day9TempF - 32) * 5 / 9;
const temp10C = day10TempC;
const temp11C = (day11TempF - 32) * 5 / 9;
const temp12C = day12TempC;
const temp13C = (day13TempF - 32) * 5 / 9;
const temp14C = day14TempC;
const temp15C = (day15TempF - 32) * 5 / 9;
const temp16C = day16TempC;
const temp17C = (day17TempF - 32) * 5 / 9;
const temp18C = day18TempC;
const temp19C = (day19TempF - 32) * 5 / 9;
const temp20C = day20TempC;
const temp21C = (day21TempF - 32) * 5 / 9;
const temp22C = day22TempC;
const temp23C = (day23TempF - 32) * 5 / 9;
const temp24C = day24TempC;
const temp25C = (day25TempF - 32) * 5 / 9;
const temp26C = day26TempC;
const temp27C = (day27TempF - 32) * 5 / 9;
const temp28C = day28TempC;
const temp29C = (day29TempF - 32) * 5 / 9;
const temp30C = day30TempC;

// Step 3: Convert All Temps to Fahrenheit

const temp1F = day1TempF;
const temp2F = (day2TempC * 9 / 5) + 32;
const temp3F = day3TempF;
const temp4F = (day4TempC * 9 / 5) + 32;
const temp5F = day5TempF;
const temp6F = (day6TempC * 9 / 5) + 32;
const temp7F = day7TempF;
const temp8F = (day8TempC * 9 / 5) + 32;
const temp9F = day9TempF;
const temp10F = (day10TempC * 9 / 5) + 32;
const temp11F = day11TempF;
const temp12F = (day12TempC * 9 / 5) + 32;
const temp13F = day13TempF;
const temp14F = (day14TempC * 9 / 5) + 32;
const temp15F = day15TempF;
const temp16F = (day16TempC * 9 / 5) + 32;
const temp17F = day17TempF;
const temp18F = (day18TempC * 9 / 5) + 32;
const temp19F = day19TempF;
const temp20F = (day20TempC * 9 / 5) + 32;
const temp21F = day21TempF;
const temp22F = (day22TempC * 9 / 5) + 32;
const temp23F = day23TempF;
const temp24F = (day24TempC * 9 / 5) + 32;
const temp25F = day25TempF;
const temp26F = (day26TempC * 9 / 5) + 32;
const temp27F = day27TempF;
const temp28F = (day28TempC * 9 / 5) + 32;
const temp29F = day29TempF;
const temp30F = (day30TempC * 9 / 5) + 32;

// Step 4: Calculate Totals

const tot_temperature_in_celsius  = (
  temp1C + temp2C + temp3C + temp4C + temp5C + temp6C + temp7C + temp8C + temp9C + temp10C +
  temp11C + temp12C + temp13C + temp14C + temp15C + temp16C + temp17C + temp18C + temp19C + temp20C +
  temp21C + temp22C + temp23C + temp24C + temp25C + temp26C + temp27C + temp28C + temp29C + temp30C
);

const tot_temperature_in_fahrenheit = (
  temp1F + temp2F + temp3F + temp4F + temp5F + temp6F + temp7F + temp8F + temp9F + temp10F +
  temp11F + temp12F + temp13F + temp14F + temp15F + temp16F + temp17F + temp18F + temp19F + temp20F +
  temp21F + temp22F + temp23F + temp24F + temp25F + temp26F + temp27F + temp28F + temp29F + temp30F
);

// Step 5: Calculate Averages

const avg_temperature_in_celsius = tot_temperature_in_celsius / 30;
const avg_temperature_in_fahrenheit = tot_temperature_in_fahrenheit / 30;

// You may want to log the results to see them:
console.log("Total Celsius:", tot_temperature_in_celsius);
console.log("Total Fahrenheit:", tot_temperature_in_fahrenheit);
console.log("Average Celsius:", avg_temperature_in_celsius);
console.log("Average Fahrenheit:", avg_temperature_in_fahrenheit);

//! Console.log the results for your own inspection if you'd like

//! After creating the four variables mentioned above, uncomment the following lines
//* This way you can export them to the test file, this is essential for the tests to work

module.exports = {
    // tot_temperature_in_fahrenheit,
    // tot_temperature_in_celsius,
    // avg_temperature_in_fahrenheit,
    // avg_temperature_in_celsius
};