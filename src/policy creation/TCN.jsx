import React, { useState, useEffect } from "react";
import emailjs from "emailjs-com"; // Import the EmailJS library
import Navbar from "../components/navbar";
import PolicySidebar from "../components/policy-sidebar";
import { useNavigate } from "react-router-dom";
import { usePolicy } from "./PolicyContext";

const TemporaryCNWithQuote = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [perilsData, setPerilsData] = useState([]);
  const [isSending, setIsSending] = useState(false); // Added sending status tracker

  const { policyData = {}, endorsement } = usePolicy();
  const navigate = useNavigate();

  const startDate = new Date().toISOString().split("T")[0]; // Get today's date
  const endDate = new Date();
  endDate.setDate(endDate.getDate() + 7); // Add 7 days to today's date
  const endDateValue = endDate.toISOString().split("T")[0]; // Get date after 7 days

  // ✅ FIXED 1: Globally pre-initializing framework with your new verified Public Key on Mount
  useEffect(() => {
    console.log("Global initialization for EmailJS framework in TCN layout...");
    emailjs.init("htkr_dt7q4gVdyprj");
  }, []);

  useEffect(() => {
    if (endorsement) {
      navigate("/policy-creation/issue-policy");
    }
    // Clear previous errors and set loading to true when the component mounts
    setLoading(true);
    setError(null);

    // Get JWT token from localStorage
    const token = localStorage.getItem("jwt_token");

    // Fetch peril data from the backend API
    fetch(
      "http://localhost:3001/api/perils",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`, // Attach the token for authentication
        },
      }
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch peril data");
        }
        return response.json(); // Parse the JSON response
      })
      .then((data) => {
        // Map through the fetched data and transform it
        const transformedData = data.map((peril) => ({
          peril_id: peril.peril_id || "",
          peril_name: peril.peril_name || "",
          peril_description: peril.peril_description || "",
        }));

        setPerilsData(transformedData); // Set the transformed data into state
        setLoading(false); // Set loading to false once data is fetched
      })
      .catch((err) => {
        setError("Failed to load peril data"); // Set error message if fetch fails
        setLoading(false); // Stop loading even if there's an error
      });
  }, []); 

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/policy-creation/issue-policy");
  };
//
  // Function to handle email sending
  const sendEmail = () => {
    setIsSending(true);

    const targetEmail = "hardeshdurgadas@gmail.com";
    const customerName = `${policyData?.first_name || ""} ${policyData?.last_name || ""}`.trim() || "Valued Customer";
    const currentPolicyNumber = policyData?.policy_number || "POL-GENERATED";

    // ✅ FIXED 2: Multi-layer keyword targeting parameter setup to solve 'recipients address empty' error
    const templateParams = {
      to_email: targetEmail,                 // Maps to {{to_email}} placeholder
      email: targetEmail,                    // Maps to {{email}} placeholder
      to_name: customerName,
      policy_number: currentPolicyNumber,
      subject: "Temporary CN Issued",
      message: generateFormattedText(policyData),
    };

    console.log("Executing email send trigger for Temporary CN payload to:", targetEmail);

    // ✅ FIXED 3: Standard decoupled method parameter signature targeting verified template key
    emailjs
      .send(
        "service_ricr6ma", // EmailJS service ID
        "template_qie92vl", // EmailJS template ID
        templateParams
      )
      .then(
        (response) => {
          alert(`Email sent successfully to ${targetEmail}!`);
          console.log("SUCCESS:", response.status, response.text);
        },
        (error) => {
          console.warn("Primary send missed, trying forced runtime parameter execution block...", error);
          
          // ✅ BACKUP TRACE: Inline authorization parameters override injection
          emailjs
            .send("service_ricr6ma", "template_8t86qhn", templateParams, "htkr_dt7q4gVdyprj")
            .then((res) => {
              alert(`Email sent successfully on backup trace to ${targetEmail}!`);
              console.log("RETRY SUCCESS:", res.status, res.text);
            })
            .catch((err) => {
              alert(`Failed to send email: ${err.text || "Please verify EmailJS configs"}`);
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

    // Open the pop-up with the file content
    window.open(fileURL, "_blank");
  };

  const generateFormattedText = (data = {}) => {
    let documentContent = `
    TCN Document:
    ==========================
    Policy Number: ${data.policy_number || "N/A"}
    Quote Amount: ${data.quote_amount || "N/A"}
    Start Date: ${startDate || "N/A"}
    Expiry Date: ${endDateValue || "N/A"}
    
    Information:
    ==========================
    `;

    // Append additional policy data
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
    - Relationship with Customer: ${
      data.relationship_with_customer || "N/A"
    }
  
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
          Temporary CN with Quote
        </h1>
        {error && <div className="text-red-500 mb-4">{error}</div>}
        <div className="flex flex-col w-2/3">
          <div className="flex items-center justify-around mb-4">
            <div className="mr-5 font-psemibold">
              Policy {policyData?.policy_number || "N/A"}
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
              {isSending ? "Issuing TCN..." : "Issue TCN"}
            </button>
          </div>
        </div>
        <div>
          <div className="text-2xl font-psemibold text-primary-100 my-8">
            Finance
          </div>
          <div>
            <table className="min-w-full bg-white border border-gray-300">
              <thead>
                <tr className="bg-gray-100 font-psemibold">
                  <th className="py-2 px-4 border-b">Payment Type</th>
                  <th className="py-2 px-4 border-b">Issue Date</th>
                  <th className="py-2 px-4 border-b">Amount</th>
                  <th className="py-2 px-4 border-b">Tax</th>
                  <th className="py-2 px-4 border-b">Payment Date</th>
                </tr>
              </thead>
              <tbody>
                <tr className="font-pregular text-center">
                  <td className="py-2 px-4 border-b">Cash</td>
                  <td className="py-2 px-4 border-b">{startDate}</td>
                  <td className="py-2 px-4 border-b">
                    {policyData?.quote_amount || "0"} PKR
                  </td>
                  <td className="py-2 px-4 border-b">4,000 PKR</td>
                  <td className="py-2 px-4 border-b">Pending</td>
                </tr>
              </tbody>
            </table>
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

export default TemporaryCNWithQuote;
