import React, { use, useState } from "react";
import UserCard from "./UserCard";

const Users = ({ userpromise }) => {
  const oldusers = use(userpromise);
  const[addnewperson,setaddnewperson]=useState(oldusers);
 
  // console.log(oldusers);

  const hendleform = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    // console.log(name, email);
    const newperson = { name, email };

    // sarver----
    fetch("http://localhost:4000/users",{
      method:'POST',
      headers:{
        "content-type": "application/json"
      },
      body:JSON.stringify(newperson)
    })
    .then(res=>res.json())
    .then(data=>{
      console.log('new data addedd',data)

      const add = [...addnewperson, data];
      setaddnewperson(add)
    })
  };
  return (
    <div>
      <h1>totall users: {oldusers.length}</h1>

      {/* form--- */}
      <div className="border-2 mt-5 mb-4 bg-amber-900 p-5">
        <h1>add users</h1>
        <form onSubmit={hendleform}>
          <input placeholder="name" type="text" name="name" id="" />
          <br />
          <input placeholder="email" type="email" name="email" id="" />
          <br />
          <button className="btn border-t-cyan-700">add user</button>
        </form>
      </div>

      {/* map--- */}
      <div>
        <h1>users details</h1>
        {oldusers.map((data) => (
          <UserCard data={data} key={data.id}></UserCard>
        ))}
      </div>
    </div>
  );
};

export default Users;
