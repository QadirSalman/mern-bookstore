import User from "../model/user.model.js";
import bcryptjs from "bcryptjs" 

export const signUp = async (req,resp)=>{
    try {
        const {name,email,password} = req.body ?? {}
        if (![name, email, password].every(value => typeof value === "string" && value.trim())) {
            return resp.status(400).json({message: "Name, email and password are required"})
        }
        if (Buffer.byteLength(password, "utf8") > 72) {
            return resp.status(400).json({message: "Password exceeds the 72-byte bcrypt limit"})
        }
        const user = await User.findOne({email})
        if(user){
            return resp.status(400).json({message: 'User exists'})
        }

        const hashPassword = await bcryptjs.hash(password,10)

        const createdUser = new User({
            name:name,
            email:email,
            password:hashPassword
        })
        await createdUser.save()
        return resp.status(200).json({message:'User Created Successfully!',user:{
            _id:createdUser._id,
            name:createdUser.name,
            email:createdUser.email
        }})
    } catch {
        return resp.status(500).json({message:'Internal Server Error'})
    }
}

export const login = async (req, resp) => {
    try {
        const { email, password } = req.body ?? {};
        if (typeof email !== 'string' || !email.trim() || typeof password !== 'string' || !password) {
            return resp.status(400).json({ message: 'Email and password are required' });
        }
        const user = await User.findOne({ email });
        
        if (!user || !(await bcryptjs.compare(password, user.password))) {
            return resp.status(401).json({ message: 'Invalid email or password' });
        }

        resp.status(200).json({
            message: 'Login Successful',
            user: {
                _id: user._id,
                name: user.name,
                email: user.email
            }
        });
    } catch {
        return resp.status(500).json({ message: 'Server Error' });
    }
};
