import api from "./axios.js";
export async function getCompanies(){
    const response = await api.get('/companies');
    return response.data;
}

export async function add_company(data){
    const response = await api.post('/add_company', data);
    return response.data;
}

export async function company_details(id){
    const response = await api.get(`/company/id`);
    return response.data;
}