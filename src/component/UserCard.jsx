import React from "react";
const UserCard = ({ data }) => {
  // console.log(data);
  return (
    <div>
       

        {/* card--- */}
      <div className="border-2 border-amber-200 bg-fuchsia-500 ">
        <h4>name: {data.name}</h4>
        <h4>email: {data.email}</h4>
        <p> id: {data.id}</p>
      </div>
    </div>
  );
};

export default UserCard;
