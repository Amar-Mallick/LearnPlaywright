let env = "staging";
function setUp() {
    let timeout = 1000;
    let env = "Production";
    console.log(env);
    console.log(timeout);

}
setUp();//Production      1000
console.log(env);//staging
//console.log(timeout); //ReferenceError: timeout is not defined



