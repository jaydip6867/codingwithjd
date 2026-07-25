import { useState } from "react";
import CodeViewer from "../components/CodeViewer";

function ReactUseEffect() {

    const steps = [
        {
            title: "Import Hooks",
            description:
                "useState ane useEffect import karo.",
            file: "Users.jsx",
            code:
                `import { useState, useEffect } from "react";`
        },
        {
            title: "Create State",
            description:
                "API data store karva mate state banao.",
            file: "Users.jsx",
            code:
                `const [users, setUsers] = useState([]);`
        },
        {
            title: "Fetch API using useEffect",
            description:
                "Component load thay tyare API call karo.",
            file: "Users.jsx",
            code:
                `useEffect(() => {

fetch("https://jsonplaceholder.typicode.com/users")
    .then((res) => res.json())
    .then((data) => {

        setUsers(data);

    });

}, []);`
        },
        {
            title: "Display API Data",
            description:
                "users array ne map() kari screen par display karo.",
            file: "Users.jsx",
            code:
                `return (

        <div>
        {
            users.map((user)=>(
                <div key={user.id}>
                <h2>{user.name}</h2>
                <p>Username : {user.username}</p>
                <p>Email : {user.email}</p>
                <p>City : {user.address.city}</p>
                </div>
            ))
        }
        </div>
);`
        },
        {
            title: "Complete Component",
            description:
                "Complete useEffect API Example.",
            file: "Users.jsx",
            code:
                `import { useState, useEffect } from "react";

function Users(){

    const [users, setUsers] = useState([]);

    useEffect(() => {

    fetch("https://jsonplaceholder.typicode.com/users")
        .then((res) => res.json())
        .then((data) => {
            setUsers(data);
        });
    }, []);

return(

    <>
        {  users.map((user)=>(

            <div key={user.id}
                style={{
                border:"1px solid #ccc",
                padding:"15px",
                marginBottom:"15px",
                borderRadius:"8px"
                }}
            >

            <h2>{user.name}</h2>
            <p><b>Username :</b> {user.username}</p>
            <p><b>Email :</b> {user.email}</p>
            <p><b>Phone :</b> {user.phone}</p>
            <p><b>Website :</b> {user.website}</p>
            <p><b>City :</b> {user.address.city}</p>
            <p><b>Company :</b> {user.company.name}</p>
            </div>

            ))

        }

    </>

)}

export default Users;`
        }
    ];

    const [step, setStep] = useState(0);

    return (
        <div className="reactApi">

            <h1>React useEffect</h1>

            <p className="intro">
                Learn how to fetch data from an API using the <b>useEffect</b> Hook.
                This example uses the free JSONPlaceholder Users API.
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

export default ReactUseEffect;