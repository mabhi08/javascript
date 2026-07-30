const accountId=144553
let accountEmail="abhijeet@google.com"
var accountPassword="12345"
accountCity="Jaipur"
let accountState;
//console.log(accountId)
/*prefer not to use var 
because of issue in block scope and functional scope
*/
accountEmail="abhi@google.com"
console.table([accountId,accountEmail,accountPassword,accountCity,accountState])