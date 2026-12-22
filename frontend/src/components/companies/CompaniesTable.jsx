import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

const statusClass = (status) => {
  const normalized = status.toLowerCase();
  if (["active", "present", "approved", "completed", "ready", "issued", "healthy", "published", "configured", "verified", "created"].includes(normalized)) return "status-positive";
  if (["pending", "trial", "processing", "in progress", "unread", "late"].includes(normalized)) return "status-warning";
  if (["past due", "suspended", "at risk", "needs review", "low", "exhausted"].includes(normalized)) return "status-danger";
  return "status-neutral";
};

const editCompany = (id)=>{
  useNavigate(`/company/${id}`);
}

function CompaniesTable({ companies, search, setSearch, filters, status, setStatus }) {

  return (
    <>
       <div className="module-list-heading">
                    <div>
                        <h2>Companies list</h2>
                        <p>View and manage companies in your workspace.</p>
                    </div>
                    <span className="module-count">{companies.length} records</span>
                </div>
                <div className="module-toolbar">
                    <label className="module-search">
                        <Search size={17} aria-hidden="true" />
                        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search Companies..." aria-label="Search Companies" />
                    </label>
                    <div className="module-filters" aria-label="Filter by status">
                        {filters.map((filter) => (
                            <button key={filter} className={status === filter ? "module-filter active" : "module-filter"} onClick={() => setStatus(filter)}>{filter}</button>
                        ))}
                    </div>
                </div>
                  <div className="module-table-wrap">
        <table className="module-table" style={{whiteSpace:"normal"}}>
            <thead>
              <tr><th>Company</th><th>Slug</th><th>Subdomain</th><th>Status</th><th>Last updated</th><th>Action</th></tr>
            </thead>
            <tbody>
              {companies.map((row) => {
                const { name = "", slug = "", subdomain="", status = "Active", date = "" } = row;
                return (
                  <tr key={row.slug}>
                    <td><span className="module-avatar">{name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}</span><strong>{name}</strong></td>
                    <td className="module-slug-cell">{slug}</td>
                    <td className="module-subdomain-cell">{subdomain}</td>
                    <td><span className={`module-status ${statusClass(status)}`}><span />{status}</span></td>
                    <td className="module-date-cell">{date}</td>
                    <td><button type="button" className="module-edit-link" onClick={()=>editCompany(row.id)}>Edit</button></td>
                  </tr>
                );
              })}
              {companies.length === 0 && <tr><td className="module-empty" colSpan="5">No companies match your search.</td></tr>}
            </tbody>
          </table>
          </div>
          </>
  )
}

export default CompaniesTable;

