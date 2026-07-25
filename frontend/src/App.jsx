import{ useState } from "react";
import './App.css';

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [wasteBatchId, setWasteBatchId] = useState("");
const [fabricType, setFabricType] = useState("");
const [source, setSource] = useState("");
const [quantity, setQuantity] = useState("");
const [color, setColor] = useState("");
const [condition, setCondition] = useState("");
const [collectionDate, setCollectionDate] = useState("");

  const registerUser = async () => {
    console.log("Register button clicked");
  const response = await fetch("http://127.0.0.1:8000/users/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username: username,
      password: password,
      role: role,
    }),
  });
  console.log(response.status);
  

  const data = await response.json();
  console.log(data);
  alert(JSON.stringify(data));
};
const loginUser = async () => {
  const response = await fetch("http://127.0.0.1:8000/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();
  alert(data.message);
};
const addInventory = async () => {
  const response = await fetch("http://127.0.0.1:8000/inventory/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      waste_batch_id: wasteBatchId,
      fabric_type: fabricType,
      source: source,
      quantity: quantity,
      color: color,
      condition: condition,
      collection_date: collectionDate,
    }),
  });
  const data =await response.json();
  alert(data.message);
};


 return (
    <div className="container">
      <h1>Textile Waste Intelligence Platform</h1>

      <h2>Login</h2>

      <input 
  type="text"
  placeholder="Username"
  value={username}
  onChange={(e) => setUsername(e.target.value)}
/>
      <br /><br />

      <input type="password" placeholder="Password"
  value={username}
  onChange={(e) => setUsername(e.target.value)}
 />
      <br /><br />

      <button onClick={loginUser}>Login</button>

      <hr />

      <h2>Register</h2>
      
      <input 
      type="text"
       placeholder="Username" 
      value={username} 
      onChange={(e) => 
      setUsername(e.target.value)} />

      
      <br /><br />

      
      <input 
      type="Password"
       placeholder="Password" 
      value={password} 
      onChange={(e) => 
      setPassword(e.target.value)} />
      <br /><br />

      <input 
      type="text"
       placeholder="role" 
      value={role} 
      onChange={(e) => 
      setRole(e.target.value)} />
      

      <button onClick={registerUser}>
        Register</button>

      <hr />

      <h2>Inventory</h2>

      <input type="text"
       placeholder="Waste Batch ID" 
       value={wasteBatchId}
       onChange={(e) =>
      setWasteBatchId(e.target.value)}
      />
      <br /><br />

      <input type="text"
       placeholder="Fabric Type"
       value={fabrictype}
       onChange={(e) =>
      setFabricType(e.target.value)} 
      />
      <br /><br />

      <input type="text"
       placeholder="Source"
       value={wasteBatchId}
       onChange={(e) =>
      setSource(e.target.value)}
      />
      <br /><br />

      <input type="text"
       placeholder="Quantity"
       value={Quantity}
       onChange={(e) =>
      setQuantity(e.target.value)}
      />
      <br /><br />

      <input type="text" 
      placeholder="Color"
      value={Color}
       onChange={(e) =>
      setColor(e.target.value)} 
      />
      <br /><br />

      <input type="text"
       placeholder="Condition"
       value={Condition}
       onChange={(e) =>
      setCondition(e.target.value)}
       />
      <br /><br />

      <input type="date"
      value={collectionDate}
      onChange={(e) =>
        setCollectionDate(e.target.value)} 
      />
      <br /><br />

      <button onClick={addInventory}>Add Inventory</button>
    </div>
  );
}


export default App;
