import { useEffect, useState } from "react";

function App() {
  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem("saveTasks")) || [];
  });
  // const [tasks, setTasks] =
  //   useState(JSON.parse(localStorage.getItem("saveTasks"))) || [];
  const [doneTasks, setDoneTasks] = useState(() => {
    return JSON.parse(localStorage.getItem("saveDoneTasks")) || [];
  });
  const [value, setValue] = useState("");

  console.log("TASKS EQULES :::", tasks);
  console.log("doneTasks ===", doneTasks);

  // useEffect(() => {
  //   const savedTasks = JSON.parse(localStorage.getItem("saveTasks")) || [];
  //   const savedDoneTasks =
  //     JSON.parse(localStorage.getItem("saveDoneTasks")) || [];

  //   setTasks(savedTasks);
  //   setDoneTasks(savedDoneTasks);
  // }, []);

  useEffect(() => {
    console.log("set local storage");
    localStorage.setItem("saveTasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("saveDoneTasks", JSON.stringify(doneTasks));
  }, [doneTasks]);

  const addTask = () => {
    console.log("add task handler occur");
    if (value.length > 0) {
      setTasks([...tasks, { id: Date.now(), value }]);
      setValue("");
    }
  };

  const changeChecked = (e, index) => {
    console.log("change checked handler occur");

    if (e.target.checked === true) {
      setDoneTasks((prevDoneTasks) => [
        tasks.find((t) => t.id === index),
        ...prevDoneTasks,
      ]);
      setTasks((prevTasks) => prevTasks.filter((t) => t.id !== index));
    }
  };

  return (
    <>
      <div className="w-[70%] h-12 bg-rose-400 m-auto rounded-sm">
        <h1 className="text-white text-4xl font-semibold text-center mt-7">
          To-Do-App
        </h1>
      </div>
      <div className="text-center mt-10">
        <input
          className="w-[90%] h-12 border-2 rounded-2xl p-2.5 outline-0 placeholder:text-lg font-bold  "
          onChange={(e) => setValue(e.target.value)}
          value={value}
          placeholder="write a task and added it ..."
          type="text"
        />
        <button
          onClick={addTask}
          className="w-[90%] h-12 hover:cursor-pointer border-2 rounded-2xl bg-teal-400 mt-2.5 shadow-lg font-bold "
        >
          {" "}
          Add
        </button>
        <button
          onClick={() => {
            localStorage.clear();
            setTasks([]);
            setDoneTasks([]);
          }}
          className="w-[90%] h-12 hover:cursor-pointer border-2 rounded-2xl bg-rose-700 mt-2.5 shadow-lg font-bold "
        >
          {" "}
          reset
        </button>
      </div>
      <h2 className="font-bold text-4xl ml-6 mt-10 text-blue-950 font-mono">
        Tasks
      </h2>
      <ul className=" rounded-2xl w-[90%] mt-2 m-auto flex flex-col space-y-2.5 ">
        {tasks.length > 0 ? (
          tasks.map((t) => (
            <li key={t.id} className="bg-cyan-700 rounded-2xl  p-1.5">
              <input
                className="ml-1.5"
                type="checkbox"
                onChange={(e) => changeChecked(e, t.id)}
              />
              <label className=" font-medium text-white text-lg ml-2 ">
                {t.value}
              </label>
            </li>
          ))
        ) : (
          <p className="text-center text-2xl text-red-400 font-serif font-bold">
            not any task for doing 😊
          </p>
        )}
      </ul>
      <h2 className="font-bold text-4xl ml-6 mt-10 text-violet-500 font-mono">
        Tasks Done✔️
      </h2>
      <ul className=" rounded-2xl w-[90%] mt-2 m-auto flex flex-col space-y-2.5 ">
        {doneTasks.map((t) => (
          <li key={t.id} className="bg-lime-400  rounded-2xl  p-1.5">
            <p className=" font-medium text-black/50 text-lg ml-2 line-through decoration-amber-50 decoration-2 ">
              {t.value}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
