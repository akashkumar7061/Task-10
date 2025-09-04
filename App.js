// import React, { useState } from "react";

// // Child Component
// function ChildComponent({ name }) {
//   return <h2>Hello, {name}!</h2>;
// }

// // Parent Component
// function ParentComponent1() {
//   const [name] = useState("Akash Kumar");

//   return (
//     <div className="p-4">
//       <h1 className="text-xl font-bold">Parent Component</h1>
//       <ChildComponent name={name} />
//     </div>
//   );
// }


// export default ParentComponent1;




import React, { useState } from "react";

// Child Component
function ChildComponent({ onIncrement, onDecrement }) {
  return (
    <div className="flex gap-4 mt-4">
      <button
        onClick={onIncrement}
        className="px-4 py-2 bg-green-500 text-white rounded-lg"
      >
        Increment
      </button>
      <button
        onClick={onDecrement}
        className="px-4 py-2 bg-red-500 text-white rounded-lg"
      >
        Decrement
      </button>
    </div>
  );
}

// Parent Component
export default function ParentComponent2() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => setCount(count + 1);
  const handleDecrement = () => setCount(count - 1);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">Counter Example</h1>
      <h2 className="mt-2">Count: {count}</h2>
      <ChildComponent onIncrement={handleIncrement} onDecrement={handleDecrement} />
    </div>
  );
}
