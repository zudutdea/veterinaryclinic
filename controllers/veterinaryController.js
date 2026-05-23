import Veterinary from '../models/Veterinary.js';


const register =  async (req, res) => {
    const { email } = req.body;
    const existUser  = await Veterinary.findOne({ email });

    if(existUser) {
        const error = new Error("Usuario ya esta registrado");
        return res.status(400).json({ msg: error.message });
    }

    try {
        const veterinary = new Veterinary(req.body);
        const veterinarySave = await veterinary.save();

        res.json({ msg: "Usuario registrado"});
    }
    catch (error){
        console.log(error);
    }

};

const login = (req, res) => {
    res.json({msg: 'Desde API/veterinarios/login' });
};


const confirm = async (req, res) => {
    const { token } = req.params;
    const userConfirm = await Veterinary.findOne({ token });
    
    if(!userConfirm) {
        const error = new Error('Token invalido');
        return res.status()
    }

    try {

        userConfirm.token = null;
        userConfirm.confirm = true;
        await userConfirm.save();

        res.json({ msg: 'Cuenta confirmada...'});
    }
    catch (error) {
        console.log(error);
    }

    
}

const profile = (req, res) => {
    res.json({msg: 'Desde API/veterinarios/perfil' });
};


export {
    register,
    login,
    confirm,
    profile
};