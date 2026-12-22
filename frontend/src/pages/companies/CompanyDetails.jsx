import { useParams } from "react-router-dom";
import { company_details } from "../../services/companyService";
import Company from "./Company";
import CompanyDetailsForm from "../../components/companies/CompanyDetailsForm";
import { useEffect, useState } from "react";
import PageMeta from "../../components/common/PageMeta";
import { Link } from "lucide-react";

export default function CompanyDetails(){
    const {id} = useParams();

    const [company, setCompany] = useState(null);

    useEffect(()=>{
        const fetchCompany = async ()=>{
            const res = await company_details(id);
            setCompany(res.data)
        }

        if(id) fetchCompany();
      
    },[id]);

    return (
        <div className="module-page">
            <PageMeta title="Companies" description="Manage the organizations in your workspace." />
            <div className="module-breadcrumb">
                <Link to="/dashboard">Workspace</Link><span>/</span><span>Company Management</span><span>/</span><strong>Company Details</strong>
            </div>

            <section className="module-list-card">
               
                    <CompanyDetailsForm
                       company={company}
                    />
               
            </section>
        </div>        

    );    
    


}