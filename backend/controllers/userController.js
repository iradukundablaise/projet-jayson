import { users } from "../config/data.js"; 
export const getUsers = (req, res) => { res.json(users); 

}; 
export const addUser = (req, res) => { 
    const { username, role, password } = req.body; 
    if (!username || !password) { 
        return res.status(400).json({ error: "Username and password are required" });
    } 
    const newUser = { id: users.length + 1, username, role, password }; 
    users.push(newUser); 
    res.status(201).json(newUser);
};

export const deleteUser = (req, res) => {
    const id = parseInt(req.params.id);
    const index = users.findIndex(u => u.id === id);
    if (index === -1) return res.status(404).json({ error: "User not found" });
    users.splice(index, 1);
    res.json({ message: "User deleted" });
};
  