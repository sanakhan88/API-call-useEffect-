import React, { useEffect, useState } from "react";
import './App.css'

const API = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [user, setUser] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(res => {
        console.log(res);
        setUser(res);

      }).catch(error => {
        console.log(error);
        setError(true);

      })
        
      .finally(() => {
        setLoading(false)
      })
  }, [])

  return (
    <>
      <div className="bg-amber-500 text-center text-white p-10 font-bold text-5xl">API CALL(useEffect)</div>

      {loading && <h1>Loading.....</h1>}
      {error && <h2>Find error</h2>}

      {user &&
        user.map(item => {
         return <h3 key={item.id}>{item.name}</h3>
         })}
    </>
  )
}

export default API



