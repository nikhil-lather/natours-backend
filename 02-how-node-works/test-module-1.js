// class calculator {
//     add(a,b){
//         return a+b;
//     }
//     subtract(a,b){
//         return a-b;
//     }
//       multiply(a,b){
//         return a*b;
//     }
// }
// module.exports = calculator;

module.exports = class {
  add(a, b) {
    return a + b;
  }
  subtract(a, b) {
    return a - b;
  }
  multiply(a, b) {
    return a * b;
  }
};
