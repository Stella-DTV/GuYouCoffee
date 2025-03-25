import { api } from "@/untils/config";
import Cookies from "js-cookie";

export const fetchCoffeeMix = async()=>{
    try{
        const res = await api.get('/api/coffeemix/getall');
        return res.data;
    }catch(error){
        console.error('Error fetching Coffee Mix', error);
        throw error;
    }
}

export const getCoffeeMixAdmin = async()=>{
    try{
        const res = await api.get('/api/coffeemix/filter?isRecommend=true');
        return res.data.items;
    }catch(error){
        console.error('Error fetching Coffee Mix', error);
        throw error;
    }
}

export const createCoffeeMix = async(coffeeMix) => {
    const user = JSON.parse(Cookies.get("userData"));
    const res = await api.post('/api/coffeemix', coffeeMix, {
        headers: {
            Authorization: `Bearer ${user.verificationToken}`,
            // "Content-Type": "multipart/form-data",
            // Don't set Content-Type here - let Axios set it with boundary parameter
        }
    });
    return res.data;
}

export const updateCoffeeMix = async(coffeMix) => {
    const user = JSON.parse(Cookies.get("userData"));
    const res = await api.put(`/api/coffeemix`, coffeMix, {
        headers: {
            Authorization: `Bearer ${user.verificationToken}`,
            // "Content-Type": "multipart/form-data",
            // Don't set Content-Type here - let Axios set it with boundary parameter
        }
    });
    return res.data;
}

export const toggleCoffeeMix = async(coffeeMixId) => {
    const user = JSON.parse(Cookies.get("userData"));
    const res = await api.put(`/api/coffeemix/${coffeeMixId}/toggle`, {}, {
        headers: {
            Authorization: `Bearer ${user.verificationToken}`,
        }
    });
    return res.data;
}

export const getCoffeeMixByCategory = async (category,pageNumber) => {
    try {
        const res = await api.get(`/api/coffeemix/filter?category=${encodeURIComponent(category)}&pageNumber=1&pageSize=${pageNumber}&isRecommend=true`);
        return res.data.items;
    } catch (error) {
        console.error(`Error fetching Coffee Mix by Category: ${category}`, error);
        throw error;
    }
};

export const getCoffeeMixById = async (coffeeMixId) => {
    try{
        const res = await api.get(`/api/coffeemix/${coffeeMixId}`);
        return res.data;
    }catch(error){
        console.error('Error fetching Coffee Mix by ID', error);
        throw error;    
    }
};

export const createCustomCoffeeMix = async (coffeeMix)=>{
    const user = JSON.parse(Cookies.get("userData"));
    const res = await api.post('/api/coffeemix/for-customer', coffeeMix, {
        headers: {
            Authorization: `Bearer ${user.verificationToken}`,
        }
    });
    return res.data;
}