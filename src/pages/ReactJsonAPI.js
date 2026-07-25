import { useState } from "react";
import CodeViewer from "../components/CodeViewer";

function ReactJsonAPI() {

    const steps = [
        {
            title: "Install Axios",
            description:
                "Install the Axios package.",

            file: "Terminal",
            code:
                `npm install axios`
        },
        {
            title: "Import Axios",
            description:
                "Import Axios into the component.",
            file: "Users.jsx",
            code:
                `import axios from "axios";
import { useEffect, useState } from "react";`
        },
        {
            title: "Create State",
            description:
                "Create a state to store the API data.",

            file: "Users.jsx",
            code:
                `const [users, setUsers] = useState([]);`
        },
        {
            title: "Fetch API",
            description:
                "Send a GET request inside useEffect.",
            file: "Users.jsx",
            code:
                `useEffect(() => {

   axios
      .get("http://localhost:3001/users")
      .then((res) => {

          setUsers(res.data);

      });

}, []);`
        },
        {
            title: "Display Data",
            description:
                "Display the API data on the screen.",
            file: "Users.jsx",
            code:
                `return (

<div>

{

users.map((user)=>(

<div key={user.id}>

<h3>{user.name}</h3>

<p>{user.city}</p>

</div>

))

}

</div>

);`
        },
        {
            title: "Complete Component",
            description:
                "Complete GET API Example.",
            file: "Users.jsx",
            code:
                `import axios from "axios";
import { useEffect, useState } from "react";

function Users(){

 const [users,setUsers]=useState([]);

 useEffect(()=>{

   axios
   .get("http://localhost:3001/users")
   .then((res)=>{
      setUsers(res.data);
   });

 },[]);

 return(

 <>
 {

 users.map((item)=>(

 <div key={item.id}>

 <h2>{item.name}</h2>

 <p>{item.city}</p>

 </div>

 ))

 }

 </>

 )

}

export default Users;`
        }
    ];

    const [step, setStep] = useState(0);

    return (
        <div className="reactApi">
            <h1>React with JSON API</h1>
            <p className="intro">
                Learn how React fetches data from JSON Server using Axios.
            </p>
            <div className="stepBox">
                <h2>
                    Step {step + 1} : {steps[step].title}
                </h2>
                <p>{steps[step].description}</p>
                <CodeViewer
                    file={steps[step].file}
                    code={steps[step].code}
                />
                <div className="buttons">
                    <button
                        disabled={step === 0}
                        onClick={() => setStep(step - 1)}
                    >
                        Previous
                    </button>

                    <button
                        disabled={step === steps.length - 1}
                        onClick={() => setStep(step + 1)}
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ReactJsonAPI;