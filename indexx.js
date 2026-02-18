// /**
//  * @param {Function} func - The function you want to execute.
//  * @param {number} delay - The wait time in milliseconds (2000ms = 2s).
//  */
// function debounce(func, delay) {
//   let timer;

//   return function(...args) {
//     // 1. Clear any existing timer to "reset" the clock
//     clearTimeout(timer);

//     // 2. Start a new timer
//     timer = setTimeout(() => {
//       // 3. Apply the function after the delay
//       func.apply(this, args);
//     }, delay);
//   };
// }

// // --- Usage Example ---

// const myButton = document.querySelector('button');

// const handleClick = () => {
//   console.log("Button action executed at:", new Date().toTimeString());
// };

// // Wrap the handler in our debounce function with a 2000ms delay
// const debouncedClick = debounce(handleClick, 2000);

// myButton.addEventListener('click', debouncedClick);

