import React, { useEffect, useState } from "react";
import axios from "axios";

function DataList() {
    const [users, setUsers] = useState([]);

    useEffect(() => {

        let data = (res) => setUsers(res.data)
        let err = (err) => console.error(err)
        axios
            .get("https://jsonplaceholder.typicode.com/users") 
            .then(data)
            .catch(err);
    }, []);

    return (
        <div>
            <h2>List</h2>
            <ul>
                {users.map((user) => (
                    <li key={user.id}>
                        <strong>{user.name}</strong> ({user.username})
                        <br />
                        {user.email} |  {user.phone}
                        <br />
                        <a href={`http://${user.website}`} target="_blank" rel="noreferrer">
                            {user.website}
                        </a>
                        <br />
                        {user.company.name}, {user.address.city}
                        
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default DataList;
