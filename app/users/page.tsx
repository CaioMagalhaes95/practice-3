'use client'
import { useEffect, useState } from "react";

export default function Users(){
    const [user, setUser] = useState([])

    useEffect(() => {
        async function fetchUsers(){
        try{
            const res = await fetch('/api/cad',{
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if(res.ok){
            const data = await res.json();
            setUser(data);
        }
        }
        
        catch(err){
            console.log('Error:', err);
        }
    }
    fetchUsers();
    }, [])

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">User List</h1>
            <table className="bg-gray-100 p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow ">
                <th className="pr-4 p-2 bg-gray-300">
                    ID
                </th>
                <th className="pf-4 p-2 bg-gray-300">
                    Email
                </th>
                {user.map((usr: { id: number; email: string }) => (
                    <tbody key={usr.id} className="mb-2">
                        <tr>
                            <td className="pr-4">{usr.id}</td>
                            <td>{usr.email}</td>
                        </tr>
                    </tbody>
                ))}
            </table>
        </div>
    )
    
}