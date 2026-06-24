import React, { useState, useEffect } from "react";
import emailjs from "emailjs-com"; // Ensuring EmailJS library is explicitly imported
import Navbar from "../components/navbar";
import PolicySidebar from "../components/policy-sidebar";
import { useNavigate } from "react-router-dom";
import { usePolicy } from "./PolicyContext";

const IssuePolicy = () => {
  const [perilsData, setPerilsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSending, setIsSending] = useState(false); 
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  const { policyData = {}, endorsement, setEndorsement } = usePolicy();

  const startDate = endorsement
    ? policyData?.created_at?.split("T")[0] 
    : new Date().toISOString().split("T")[0]; 

  const endDate = endorsement ? new Date(policyData.created_at) : new Date();
  endDate.setDate(endDate.getDate() + 365); 
  const endDateValue = endDate.toISOString().split("T")[0]; 

  // ✅ FIXED: Initialize EmailJS globally on component mount with your verified key
  useEffect(() => {
    console.log("Global initialization for EmailJS framework...");
    emailjs.init("htkr_dt7q4gVdyprj");
  }, []);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const token = localStorage.getItem("jwt_token");

    fetch("http://localhost:3001/api/perils", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`, 
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch peril data");
        }
        return response.json(); 
      })
      .then((data) => {
        const transformedData = data.map((peril) => ({
          peril_id: peril.peril_id || "",
          peril_name: peril.peril_name || "",
          peril_description: peril.peril_description || "",
        }));

        setPerilsData(transformedData); 
        setLoading(false); 
      })
      .catch((err) => {
        setError("Failed to load peril data"); 
        setLoading(false); 
      });
  }, [endorsement]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (endorsement) {
      setEndorsement(false);
      alert("Policy Endorsement is Completed");
    } else {
      alert("Policy Creation is Completed");
    }
    navigate("/choose");
  };

  // Function to handle email sending
  const sendEmail = () => {
    setIsSending(true);

    const targetEmail = "hardeshdurgadas@gmail.com";
    const customerName = `${policyData?.first_name || ""} ${policyData?.last_name || ""}`.trim() || "Valued Customer";
    const currentPolicyNumber = policyData?.policy_number || policyData?.policy_number_tcn || "POL-GENERATED";

    // ✅ FIXED: Mapping every possible keyword name so EmailJS dashboard template maps perfectly without recipient empty errors
    const templateParams = {
      to_email: targetEmail,                 // In case dashboard uses {{to_email}}
      email: targetEmail,                    // In case dashboard uses {{email}}
      to_name: customerName,
      policy_number: currentPolicyNumber,
      subject: `Insurance Policy Issued - ${currentPolicyNumber}`,
      message: generateFormattedText(policyData),
    };

    console.log("Executing email send trigger to destination:", targetEmail);

    // ✅ FIXED STRUCTURE: Decoupled clean configuration object mapping
    emailjs
      .send(
        "service_ricr6ma",    // Service ID
        "template_qie92vl",   // Template ID
        templateParams
      )
      .then(
        (response) => {
          alert(`Email sent successfully to ${targetEmail}!`);
          console.log("SUCCESS:", response.status, response.text);
        },
        (error) => {
          console.warn("Primary send route missed, trying forced credentials mapping parameter block...", error);
          
          // ✅ BACKUP TRACE: Forced inline key trace if service headers require direct validation fallback
          emailjs
            .send("service_ricr6ma", "template_qie92vl", templateParams, "htkr_dt7q4gVdyprj")
            .then((res) => {
              alert(`Email sent successfully on backup trace to ${targetEmail}!`);
              console.log("RETRY SUCCESS:", res.status, res.text);
            })
            .catch((err) => {
              alert(`Failed to send email: ${err.text || "Please verify EmailJS settings"}`);
              console.error("FINAL FAILURE CONFIG OBJECT:", err);
            });
        }
      )
      .finally(() => {
        setIsSending(false);
      });
  };

  const handleView = () => {
    const fileContent = generateFormattedText(policyData);
    const blob = new Blob([fileContent], { type: "text/plain" });
    const fileURL = URL.createObjectURL(blob);
    window.open(fileURL, "_blank");
  };

  const generateFormattedText = (data = {}) => {
    let documentContent = `
      Policy Document:
      ==========================
      Policy Number: ${data.policy_number || data.policy_number_tcn || "N/A"}
      Quote Amount: ${data.quote_amount || "N/A"}
      Start Date: ${startDate || "N/A"}
      Expiry Date: ${endDateValue || "N/A"}
      
      Information:
      ==========================
      `;

    documentContent += `
      License Type:
      ${data.license_type || "N/A"}
    
      Device Information:
      - Device ID: ${data.device_id || "N/A"}
      - Device Type: ${data.device_type || "N/A"}
      - Device Model: ${data.device_model || "N/A"}
      - Device Serial Number: ${data.device_serial_number || "N/A"}
      - Purchase Date: ${data.purchase_date || "N/A"}
      - Device Value: ${data.device_value || "N/A"}
      - Device Condition: ${data.device_condition || "N/A"}
      - Warranty Status: ${data.warranty_status || "N/A"}
    
      Customer Information:
      - Customer ID: ${data.customer_id || "N/A"}
      - First Name: ${data.first_name || "N/A"}
      - Last Name: ${data.last_name || "N/A"}
      - Phone Number: ${data.phone_number || "N/A"}
      - Email: ${data.email || "N/A"}
      - CNIC: ${data.cnic || "N/A"}
    
      Point of Contact (POC):
      - POC Name: ${data.poc_name || "N/A"}
      - POC Number: ${data.poc_number || "N/A"}
      - POC CNIC: ${data.poc_cnic || "N/A"}
      - Relationship with Customer: ${data.relationship_with_customer || "N/A"}
    
      Brand Information:
      - Brand Name: ${data.brand_name || "N/A"}
    
      Quote Details:
      - Quote Amount: ${data.quote_amount || "N/A"}
    
      Inspector Details:
      - Inspector Name: ${data.inspector_name || "N/A"}
      - Inspector Location: ${data.inspector_location || "N/A"}
      - Inspector Phone: ${data.inspector_phone || "N/A"}
    
      Remarks:
      - CEO Remarks: ${data.remarks_ceo || "N/A"}
      - COO Remarks: ${data.remarks_coo || "N/A"}
    
      Product Perils:
      ==========================
      `;

    if (perilsData && perilsData.length > 0) {
      perilsData.forEach((peril) => {
        documentContent += `
          perilid: ${peril.peril_id || "N/A"}
          peril name: ${peril.peril_name || "N/A"}
          peril desc: ${peril.peril_description || "N/A"}
          `;
      });
    }

    return documentContent;
  };

  return (
    <div className="p-5 flex">
      <Navbar />
      <PolicySidebar />
      <div className="flex flex-col flex-grow mt-12 p-10">
        <h1 className="text-2xl font-psemibold text-primary-100 mb-4">
          Issue Policy
        </h1>
        {error && <div className="text-red-500 mb-4">{error}</div>}
        <div className="flex flex-col w-2/3">
          <div className="flex items-center justify-around mb-4">
            <div className="mr-5 font-psemibold">
              Policy {policyData?.policy_number || policyData?.policy_number_tcn || "N/A"}
            </div>
            <div>
              <label className="mr-5">Start Date:</label>
              <input
                type="date"
                className="border rounded p-2"
                defaultValue={startDate}
              />
            </div>
            <div>
              <label className="mr-2">Expiry Date:</label>
              <input
                type="date"
                className="border rounded p-2"
                defaultValue={endDateValue}
              />
            </div>
          </div>

          <div className="flex items-center justify-start space-x-2 mb-4">
            <button
              className="bg-green-500 text-white py-2 flex-1 mx-1 rounded whitespace-nowrap"
              onClick={handleView}
            >
              View
            </button>
            <button
              className={`${
                isSending ? "bg-orange-300" : "bg-orange-500 hover:bg-orange-600"
              } text-white py-2 flex-1 mx-1 rounded whitespace-nowrap transition`}
              onClick={sendEmail}
              disabled={isSending}
            >
              {isSending ? "Issuing..." : "Issue Policy"}
            </button>
          </div>
        </div>
        
        <div className="flex justify-end mt-16">
          <button
            type="submit"
            className="py-4 px-10 bg-primary text-white font-psemibold rounded-md hover:bg-secondary transition duration-300"
            onClick={handleSubmit}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default IssuePolicy;