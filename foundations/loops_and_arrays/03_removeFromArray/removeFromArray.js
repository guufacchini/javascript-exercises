const removeFromArray = function(array, ...valores) {
   return array.filter(function(item){
    return !valores.includes(item);
   });
   };

// Do not edit below this line
module.exports = removeFromArray;
