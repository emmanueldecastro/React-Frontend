import Header from "./components/Header.jsx";
import UserCards from "./components/UserCards.jsx";
import { useState } from "react";

function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [users, setUsers] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = { name, email, password };

    console.log(user);

    setUsers([...users, user]);
    setName('');
    setEmail('');
    setPassword('');
    console.log(users);
  };


  return (
    <>
      <Header name={"imang."} course={"BSIT"} />

      <form onSubmit={handleSubmit}>
        <div className="flex mt-5">
          
          <div className="w-1/2 p-5 bg-gray-100 border-2 border-purple-400 rounded-lg shadow-lg">

        <h2 className="font-bold text-3xl mb-5">input details:</h2>
            <input
              type="text"
              name="name"
              className="border-2 w-full mb-4 border-purple-400 p-2 rounded-md"
              placeholder="Enter your name"
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="text"
              name="email"
              className="border-2 w-full mb-4 border-purple-400 p-2 rounded-md"
              placeholder="Enter your email"
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              name="password"
              className="border-2 w-full mb-4 border-purple-400 p-2 rounded-md"
              placeholder="Enter your password"
              onChange={(e) => setPassword(e.target.value)}
            />

           
            <button
              type="submit"
              className="w-full py-2 mt-4 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition"
            >
              Save
            </button>
          </div>

          
          <div className="w-1/2 p-5 ml-5 mr-5 border-2 border-purple-400 rounded-lg shadow-lg">
          <h2 className="font-bold text-3xl mb-5">Output</h2>
            <UserCards users={users} />
          </div>
        </div>
      </form>

    </>

    
  );
}

export default App;

