import React, { useState } from "react";

const AdminDashboardView = () => {
  const [activeTab, setActiveTab] = useState("agents");

  // State Management for all sections
  const [agents, setAgents] = useState([
    { id: 1, name: "Sarah Johnson", email: "sarah.j@gmail.com", status: "Active", policiesIssued: 45 },
    { id: 2, name: "Michael Chen", email: "m.chen@outlook.com", status: "Active", policiesIssued: 32 }
  ]);

  const [policies, setPolicies] = useState([
    { id: 101, number: "POL-GGP-001", customer: "John Doe", status: "Pending" },
    { id: 102, number: "POL-GGP-002", customer: "Alice Smith", status: "Active" }
  ]);

  const [claims, setClaims] = useState([
    { id: 501, policy: "POL-GGP-001", status: "Pending", cost: "45,000 PKR" }
  ]);

  const [revenue, setRevenue] = useState([
    { id: 901, reference: "TXN-99210", total: "25,000 PKR", status: "Unpaid" },
    { id: 902, reference: "TXN-99211", total: "18,000 PKR", status: "Paid" }
  ]);

  // Generic Toggle Function
  const toggleStatus = (list, setList, id, field, val1, val2) => {
    setList(list.map(item => 
      item.id === id ? { ...item, [field]: item[field] === val1 ? val2 : val1 } : item
    ));
  };

  return (
    <div style={{ padding: "40px 20px", backgroundColor: "#f4f6f9", minHeight: "100vh" }}>
      
      {/* Navigation */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        {["agents", "policies", "claims", "revenue"].map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: "10px", background: activeTab === tab ? "#2596be" : "#ccc" }}>
            {tab.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Dynamic Views */}
      <div style={{ background: "#fff", padding: "20px" }}>
        
        {activeTab === "agents" && (
          <table style={{ width: "100%" }}>
            {agents.map(a => (
              <tr key={a.id}>
                <td>{a.name}</td>
                <td>{a.status}</td>
                <td><button onClick={() => toggleStatus(agents, setAgents, a.id, "status", "Active", "Suspendeded")}>suspened</button></td>
              </tr>
            ))}
          </table>
        )}

        {activeTab === "policies" && (
          <table style={{ width: "100%" }}>
            {policies.map(p => (
              <tr key={p.id}>
                <td>{p.number}</td>
                <td>{p.status}</td>
                <td><button onClick={() => toggleStatus(policies, setPolicies, p.id, "status", "Pending", "Active")}>Approve</button></td>
              </tr>
            ))}
          </table>
        )}

        {activeTab === "claims" && (
          <table style={{ width: "100%" }}>
            {claims.map(c => (
              <tr key={c.id}>
                <td>{c.policy}</td>
                <td>{c.status}</td>
                <td><button onClick={() => toggleStatus(claims, setClaims, c.id, "status", "Pending", "Processed")}>Process</button></td>
              </tr>
            ))}
          </table>
        )}

        {activeTab === "revenue" && (
          <table style={{ width: "100%" }}>
            {revenue.map(r => (
              <tr key={r.id}>
                <td>{r.reference}</td>
                <td>{r.total}</td>
                <td>{r.status}</td>
                <td><button onClick={() => toggleStatus(revenue, setRevenue, r.id, "status", "Unpaid", "Paid")}>Mark Paid</button></td>
              </tr>
            ))}
          </table>
        )}

      </div>
    </div>
  );
};

export default AdminDashboardView;