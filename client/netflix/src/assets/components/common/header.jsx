// functional component
const MyButton = ({ label = "Click Me", fun }) => {
  return (
    <button onClick={() => fun(label)}>
      {label}
    </button>
  );
};

const Card = ({ childComp }) => {
  return (
    <div 
        style=
        {{ backgroundColor: "lightblue", 
        border: "1px solid black", 
        color:"white",
        padding: "10px",}}
        >
      <h1>Child component</h1>
      {childComp}
    </div>
  );
};

export default function Header({ name, age, fun }) {
  return (
    <div>
      <h1>Name: {name} | Age: {age}</h1>

      <Card childComp={
        <>
            <MyButton label="Submit" fun={fun} />
        </>
      }/>

      <div class="mx-auto flex max-w-sm items-center gap-x-4 rounded-xl bg-white p-6 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
  <img class="size-12 shrink-0" src="/img/logo.svg" alt="ChitChat Logo" />
  <div>
    <div class="text-xl font-medium text-black dark:text-white">ChitChat</div>
    <p class="text-gray-500 dark:text-gray-400">You have a new message!</p>
  </div>
</div>
      <MyButton fun={fun} /> 
    </div>
  );
}