//Closure = A function definned inside  of another function, 
// The inner function has access to the variables and scope  of the outer function.
// Allow for private variables and state maintence
// Used frrequently in Js frameworks: Ract, Vue, Angular


function outer() {
    let message = "Hello";
    function inner() {
        console.log(message);
    }
    inner();
}

outer(); 

