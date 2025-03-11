import { api } from "@/untils/config";
import Cookies from "js-cookie";

// const user = JSON.parse(Cookies.get("userData"));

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