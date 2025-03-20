import { api } from "@/untils/config";
import Cookies from "js-cookie";



export  const fetchAllCategory = async ()=>{
     try{
        const res = await api.get('/api/category/getall');
        return res.data;
     }catch(e){
        console.error('Lỗi lấy All danh sách Category:',e);
        throw e;
     }
};

export const createCategory = async (category)=>{
    const user = JSON.parse(Cookies.get("userData"));
   const res = await api.post('/api/category', category, {
        headers: {
            Authorization: `Bearer ${user.verificationToken}`
        }
    });
    return res.data;
}

export const updateCategory = async(category)=>{
    const user = JSON.parse(Cookies.get("userData"));
   const res = await api.put('/api/category', category, {
        headers: {
            Authorization: `Bearer ${user.verificationToken}`
        }
    });
    return res.data;
}

export const getCategoryByType = async(type)=>{
    try{
        const res = await api.get(`/api/category/get-by-type-name/${type}`);
        return res.data;
     }catch(e){
        console.error('Lỗi lấy danh sách Category by Type:',e);
        throw e;
     }
}

export const toggleCategory = async(categoryId)=>{
    const user = JSON.parse(Cookies.get("userData"));
    const res = await api.put(`/api/category/${categoryId}/toggle`, {}, {
        headers: {
            Authorization: `Bearer ${user.verificationToken}`,
        }
    });
    return res.data;
}

export const getCategories = async()=>{
    try{
        const res = await api.get('/api/category?pageNumber=1&pageSize=10');
        return res.data.items;
     }catch(e){
        console.error('Lỗi lấy danh sách Category:',e);
        throw e;
     }
}

export const getCategoriesByType = async(type)=>{
    try{
        const res = await api.get(`/api/category/get-by-type-name/${type}`);
        return res.data;
     }catch(e){
        console.error('Lỗi lấy danh sách Category by Type:',e);
        throw e;
     }
}