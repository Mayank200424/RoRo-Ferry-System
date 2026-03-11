import { useEffect, useState } from "react";
import axios from "axios";

const CompanyPage = () => {
    const [companies, setCompanies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [filteredCompanies, setFilteredCompanies] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [statusFilter, setStatusFilter] = useState("pending");
    const companiesPerPage = 10;
    
    const fetchCompanies = async () => {
        setLoading(true);
        try {
            const response = await axios.get(
                `http://localhost:5000/api/admin/approval?status=${statusFilter}`
            );
            setCompanies(response.data.data);
            setFilteredCompanies(response.data.data);
        } catch (error) {
            console.error("Error fetching companies:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCompanies();
    }, [statusFilter]); 

    const handleApprove = async (id) => {
        try {
            const res = await axios.put(`http://localhost:5000/api/admin/approve-company/${id}`);
            const updatedCompany = res.data.company;

            setCompanies((prev) =>
                prev.map((c) => (c._id === id ? updatedCompany : c))
            );
            setFilteredCompanies((prev) =>
                prev.map((c) => (c._id === id ? updatedCompany : c))
            );
        } catch (error) {
            console.error("Error approving company:", error);
        }
    };

    const handleReject = async (id) => {
        try {
            const res = await axios.put(`http://localhost:5000/api/admin/reject-company/${id}`);
            const updatedCompany = res.data.company;

            setCompanies((prev) =>
                prev.map((c) => (c._id === id ? updatedCompany : c))
            );
            setFilteredCompanies((prev) =>
                prev.map((c) => (c._id === id ? updatedCompany : c))
            );
        } catch (error) {
            console.error("Error rejecting company:", error);
        }
    };

    const handleSearch = (e) => {
        const term = e.target.value;
        setSearchTerm(term);
        const filtered = companies.filter(
            (c) =>
                c.name?.toLowerCase().includes(term.toLowerCase()) ||
                c.email?.toLowerCase().includes(term.toLowerCase())
        );
        setFilteredCompanies(filtered);
        setCurrentPage(1);
    };

    const indexOfLastCompany = currentPage * companiesPerPage;
    const indexOfFirstCompany = indexOfLastCompany - companiesPerPage;
    const currentCompanies = filteredCompanies.slice(indexOfFirstCompany, indexOfLastCompany);

    return (
        <div className="h-screen p-6 bg-gray-100">
            <h2 className="text-4xl font-semibold text-gray-700 text-center mb-6">
                Company Approvals
            </h2>

            
            <div className="flex items-center gap-4 mb-4">
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="p-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-400 text-sm"
                >
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                    <option value="all">All</option>
                </select>

                <input
                    type="text"
                    placeholder="Search companies..."
                    value={searchTerm}
                    onChange={handleSearch}
                    className="w-72 p-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-400 text-sm"
                />
            </div>

            
            <div className="overflow-auto bg-white shadow-lg rounded-lg">
                <table className="w-full border-collapse">
                    <thead className="bg-gray-500 text-white">
                        <tr>
                            <th className="p-4 text-left">Company Logo</th>
                            <th className="p-4 text-left">Company Name</th>
                            <th className="p-4 text-left">Email</th>
                            <th className="p-4 text-left">City</th>
                            <th className="p-4 text-left">Contact Number</th>
                            <th className="p-4 text-left">Status</th>
                            <th className="p-4 text-left">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="7" className="text-center p-6">Loading...</td>
                            </tr>
                        ) : currentCompanies.length > 0 ? (
                            currentCompanies.map((company) => (
                                <tr
                                    key={company._id}
                                    className="border-b hover:bg-gray-100 transition"
                                >
                                    <td className="p-4">
                                        <img
                                            src={`http://localhost:5000${company.logo}`}
                                            alt={company.name}
                                            className="w-16 h-16 object-cover rounded-full"
                                        />
                                    </td>

                                    <td className="p-4">{company.name}</td>
                                    <td className="p-4">{company.email}</td>
                                    <td className="p-4">{company.city}</td>
                                    <td className="p-4">{company.contactNumber}</td>
                                    <td className={`p-4 font-semibold ${
                                        company.isApproved
                                        ? "text-green-600"
                                        : company.isRejected
                                        ? "text-red-600"
                                        : "text-yellow-600"
                                    }`}
                                    >
                                    {company.isApproved
                                        ? "Approved"
                                        : company.isRejected
                                        ? "Rejected"
                                        : "Pending"}
                                    </td>

                                    <td className="p-4 flex gap-2">
                                    {!company.isApproved && !company.isRejected && (
                                        <>
                                        <button
                                            onClick={() => handleApprove(company._id)}
                                            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                                        >
                                            Approve
                                        </button>
                                        <button
                                            onClick={() => handleReject(company._id)}
                                            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                                        >
                                            Reject
                                        </button>
                                        </>
                                    )}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="7" className="text-center p-6 text-gray-500">
                                    No companies found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div className="flex justify-center items-center gap-3 mt-6">
                <button
                    onClick={() => setCurrentPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`px-4 py-2 rounded-lg ${currentPage === 1
                        ? "bg-gray-300 cursor-not-allowed"
                        : "bg-blue-500 text-white hover:bg-blue-600"
                        }`}
                >
                    Prev
                </button>
                <span className="text-gray-700 text-lg font-semibold">
                    Page {currentPage}
                </span>
                <button
                    onClick={() => setCurrentPage(currentPage + 1)}
                    disabled={indexOfLastCompany >= filteredCompanies.length}
                    className={`px-4 py-2 rounded-lg ${indexOfLastCompany >= filteredCompanies.length
                        ? "bg-gray-300 cursor-not-allowed"
                        : "bg-blue-500 text-white hover:bg-blue-600"
                        }`}
                >
                    Next
                </button>
            </div>
        </div>
    );
};

export default CompanyPage;
