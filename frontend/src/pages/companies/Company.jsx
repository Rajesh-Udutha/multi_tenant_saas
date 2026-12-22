import { useCallback, useEffect, useMemo, useState } from "react";
import { add_company, getCompanies } from "../../services/companyService";
import CompaniesTable from "../../components/companies/CompaniesTable";
import PageMeta from "../../components/common/PageMeta";
import { Link } from "react-router-dom";
import { Plus, X } from "lucide-react";
import "../module-pages.css";
import { validateCompanyRegistrationForm } from "../../validations/companyRegistrationValidation";
import { register } from "../../services/authService";


const initialState = {
    company_name: '',
    subdomain: '',
    name: '',
    email: ''

}

export default function Company() {
    const [formData, setFormData] = useState(initialState);
    const [companies, setCompanies] = useState([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [notice, setNotice] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [successData, setSuccessData] = useState('');
    const [generalError, setGeneralError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const fetchCompanies = useCallback(async () => {
            try {
                const data = await getCompanies();
                setCompanies(data.data);

            } catch (err) {
                setError("Unable to load companies");
            } finally {
                setLoading(false);
            }
    },[]);
    useEffect(() => {
        fetchCompanies()
    }, [fetchCompanies]);


    const closeForm = () => {
        setShowForm(false);
    };



    const handleCompanyNameChange = (e) => {
        const name = e.target.value;
        const generatedSubDomain = name.toLowerCase().trim().replace(/[^a-z0-9]/g, '-')
            .replace(/-+/g, '-')
            .replace(/^-|-$/g, '');

        setFormData((prev) => ({
            ...prev,
            company_name: name,
            subdomain: generatedSubDomain
        }))
    }

    


    useEffect(() => {
        if (!successData) return;

        const timer = setTimeout(() => {
            setSuccessData('');
        }, 5000)
    }, [successData]);


    const handleSave = async (e) => {
        e.preventDefault();

        const validationErrors = validateCompanyRegistrationForm(formData, false);
        if (Object.keys(validationErrors).length > 0) {
            setError(validationErrors);
            return;
        }

        setError({});
        setSubmitting(true);
        try {
            const response = await add_company(formData);

            console.log('Registration response:', response);

            // Successful registration - HTTP 201
            setSuccessData({
                message: response.message,
                loginUrl: response.login_url,
            });

            setFormData(initialState)
            await fetchCompanies();
            closeForm();


        } catch (err) {

            console.error('Registration error:', err);

            // Laravel validation error - HTTP 422
            if (err.response?.status === 422) {

                const backendErrors = err.response.data?.errors || {};

                const formattedErrors = {};

                Object.keys(backendErrors).forEach((key) => {
                    formattedErrors[key] = backendErrors[key][0];
                });

                setError(formattedErrors);

                return;
            }

            // Laravel backend/database/runtime error - HTTP 500
            if (err.response?.status === 500) {

                setGeneralError(
                    err.response.data?.message ||
                    'Unable to create workspace. Please try again.'
                );

                return;
            }

            // Server unreachable / network error
            if (!err.response) {

                setGeneralError(
                    'Unable to connect to the server. Please try again.'
                );

                return;
            }

            // Any other HTTP error
            setGeneralError(
                err.response.data?.message ||
                'Something went wrong. Please try again.'
            );

        } finally {
            setSubmitting(false);
        }

    }

    

    const rows = useMemo(() => companies.filter((company) => {
        const matchesSearch = company.name.toLowerCase().includes(search.toLowerCase()) ||
            company.slug.toLowerCase().includes(search.toLowerCase()) ||
            company.subdomain.toLowerCase().includes(search.toLowerCase());

        const matchesStatus = statusFilter === "All" || company.status.toLowerCase() === statusFilter.toLowerCase();

        return matchesSearch && matchesStatus;
    }, [companies, search, statusFilter]));

    const filters = useMemo(() => ["All", ...new Set(companies.map(({ status }) => status).filter(Boolean))], [companies]);

    return (
        <div className="module-page">
            <PageMeta title="Companies" description="Manage the organizations in your workspace." />
            <div className="module-breadcrumb">
                <Link to="/dashboard">Workspace</Link><span>/</span><span>Company Management</span><span>/</span><strong>Companies</strong>
            </div>
            {successData && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">

                    <p className="text-sm mt-1">{successData.message}</p>

                </div>
            )}
            <section className="module-heading">
                <div>
                    <h1>Companies</h1>
                </div>
                <button className="module-primary-button" onClick={() => setShowForm(true)}>
                    <Plus size={17} /> Add Company
                </button>
            </section>


            <section className="module-list-card">
                {loading ? (
                    <p> Loading companies...</p>
                ) : (
                    <CompaniesTable
                        companies={rows}
                        search={search}
                        setSearch={setSearch}
                        filters={filters}
                        status={statusFilter}
                        setStatus={setStatusFilter}
                    />
                )}
            </section>

            {showForm && (

                <div className="module-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) closeForm(); }}>
                    <section className=" module-modal m-auto" role="dialog" aria-modal="true" aria-labelledby="module-modal-title" style={{ width: "min(100% - 2rem, 56rem)", maxWidth: "56rem" }}>
                        <button className="module-modal-close" aria-label="Close" onClick={closeForm}><X size={19} /></button>
                        <p className="module-eyebrow">Company Management</p>
                         {generalError && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded">
                            ⚠️ {generalError}
                        </div>
                    )}

                        <h2 id="module-modal-title">Add Company</h2>
                        <form onSubmit={handleSave}>
                            <div className="grid max-h-[60vh] grid-cols-1 gap-4 overflow-y-auto p-5 sm:grid-cols-2 sm:p-6">

                                <label><span>Company name <span style={{ color: "red" }}>*</span></span><input autoFocus type="text" name="company_name" value={formData.company_name} onChange={handleCompanyNameChange} placeholder="Acme Corporation" id="company_name" />
                                    {error.company_name && <p className="text-sm text-red-600">{error.company_name}</p>}</label>

                                <label><span>Workspace URL <span style={{ color: "red" }}>*</span></span> <div className="mt-1 flex rounded border border-gray-300 overflow-hidden"><input type="text" name="subdomain" value={formData.subdomain} onChange={(e) => setFormData({ ...formData, subdomain: e.target.value.toLowerCase() })} id="subdomain" placeholder="acme" className="flex-1 p-2 outline-none" /> <span className="bg-gray-100 text-gray-500 px-3 py-2 text-sm flex items-center border-l">
                                    .localhost:5173
                                </span></div> {error.subdomain && <p className="text-sm text-red-600">{error.subdomain}</p>}</label>
                                <label><span>Full name <span style={{ color: "red" }}>*</span></span><input type="text" name="name" id="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Jan Doe" />  {error.name && <p className="text-sm text-red-600">{error.name}</p>}</label>

                                <label><span>Work email <span style={{ color: "red" }}>*</span></span><input name="email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="jane@acme.com" id="email" /> {error.email && <p className="text-sm text-red-600">{error.email}</p>}</label>

                            </div>
                            <div className="module-modal-actions">
                                <button type="button" className="module-secondary-button" onClick={closeForm}>Cancel</button>
                                <button
                                    type="submit"
                                    className="module-primary-button"
                                    disabled={submitting}
                                >
                                    Add Company
                                </button>
                            </div>
                        </form>
                    </section>
                </div>
            )}
        </div>
    )
}