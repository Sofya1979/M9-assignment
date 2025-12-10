let my = [
    [34123413, "Zak Ruvalcaba", 3424, "zak@vectacorp.com", "Executive"],
    [23424665, "Sally Smith", 2344, "sally@vectacorp.com", "Administrative"],
    [12341244, "Mark Martin", 5352, "mark@vectacorp.com", "Sales"],
    [14545423, "Robin Banks", 7867, "robin@vectacorp.com", "Marketing"],
    [13413453, "Sue Wedge", 1235, "sue@vectacorp.com", "QA"]
]

module.exports = my;

const modifiedMy = my.map(item => {
  return {
    id: item[0], // The first element of the sub-array
    name: item[1],
    ext: item[2],
    email: item[3],
    department: item[4] // The second element of the sub-array
  };
});

console.log(modifiedMy);
console.log(JSON.stringify(modifiedMy, null, 2));
const fs = require('fs'); // Module for working with files
// Specify the path to the folder (for example, 'output' or 'data')
const jsonString = JSON.stringify(modifiedMy, null, 2);
const filePath = './js/modules/employees.json'; 

// 4. We are saving the file.
fs.writeFile(filePath, jsonString, (err) => {
  if (err) {
    console.error("Error writing file:", err);
  } else {
    console.log(`The file was successfully saved to the following path:: ${filePath}`);
  }
});