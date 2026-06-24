import "./chooseStage.css";
import { Link } from "react-router-dom";
import Navbar from "../components/navbar";

const Dashboard = () => {
  const role = localStorage.getItem("role") || "user";

  const allOptions = [
    { 
      title: "Product Setup", 
      icon: "📦", 
      path: "/product-setup/choose", 
      adminOnly: true,
      description: "Configure and manage insurance products, including coverage options, premium structures, policy terms, and eligibility criteria to ensure accurate policy creation."
    },
    { 
      title: "Policy Process", 
      icon: "🛡️", 
      path: "/policy-creation/",
      description: "Handle the complete policy lifecycle, from policy issuance and customer information management to policy approval and record maintenance."
    },
    { 
      title: "Claims Module", 
      icon: "📄", 
      path: "/claims/claim-intimation",
      description: "Manage insurance claims efficiently by recording claim requests, verifying supporting documents, tracking claim status, and processing settlements."
    },
    { 
      title: "Endorsement", 
      icon: "🔖", 
      path: "/policy-creation/endorsement",
      description: "Facilitate modifications to existing policies, such as updating customer details, coverage adjustments, or policy terms while maintaining a complete audit trail."
    },
    { 
      title: "Renewal", 
      icon: "🔁", 
      path: "/policy-creation/Renewal/",
      description: "Automate and manage policy renewals by tracking expiration dates, generating renewal notices, and ensuring uninterrupted insurance coverage."
    },
  ];

  const options = allOptions.filter(opt => !opt.adminOnly || role === "admin");

  return (
    <div className="py-10">
      <Navbar />
      <section className="dashboard-container w-full">
        <h1 className="pt-10 text-primary font-psemibold text-3xl">
          What would you like to use CRM for?
        </h1>
        <div className="grid-container mt-20">
          {options.map((option, index) => (
            <Link to={option.path} className="grid-item" key={index}>
              <span className="icon">{option.icon}</span>
              <h3 className="text-primary font-psemibold">{option.title}</h3>
              <p className="font-pregular">
                {option.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
