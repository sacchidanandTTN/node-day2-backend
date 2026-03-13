let users = [
  {
    id: 1,
    username: "rahul123",
    password: "123",
    firstName: "Rahul",
    lastName: "Sharma"
  },
  {
    id: 2,
    username: "amit99",
    password: "123",
    firstName: "Amit",
    lastName: "Verma"
  }
];


export const getUser = (req,res)=>{
    res.json(users);
}


export const postUser = (req,res)=>{
    const newUser = {id:Date.now(),...req.body};
    users.push(newUser);
    res.json(newUser)
}

export const getUserByUsername = (req,res)=>{
    const query = req.query.username?.toLowerCase()||"";

    const result =  users.filter(user=>
        user.username.toLowerCase().includes(query)
    )

    res.json(result);
}