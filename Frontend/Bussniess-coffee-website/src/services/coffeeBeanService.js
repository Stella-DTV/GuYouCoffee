import { api } from "@/untils/config";
import Cookies from "js-cookie";



export const fetchAllCoffeeBean = async() =>{
    try{
        const res = await api.get(`/api/coffeebean?pageNumber=1&pageSize=100`);
        return res.data;
    }catch(error){
        console.error('Error fetching Coffee Bean', error);
        throw error;
    }
}

export const createCoffeeBean = async (coffeeBean)=>{
    const user = JSON.parse(Cookies.get("userData"));
    const res = await api.post('/api/coffeebean', coffeeBean, {
        headers: {
            Authorization: `Bearer ${user.verificationToken}`
        }
    });
    return res.data;
}

export const updateCoffeeBean = async(coffeeBean)=>{
    const user = JSON.parse(Cookies.get("userData"));
    const res = await api.put(`/api/coffeebean`, coffeeBean, {
        headers: {
            Authorization: `Bearer ${user.verificationToken}`
        }
    });
    return res.data;
}
