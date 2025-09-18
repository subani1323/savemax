import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import {
  FaReceipt,
  FaFileAlt,
  FaBook,
  FaChartLine,
  FaUserCog,
  FaChartBar,
} from "react-icons/fa";

const FinancialReports = () => {
  const navigate = useNavigate();

  // Check if user is reports admin
  useEffect(() => {
    const isReportsAdmin = sessionStorage.getItem("isReportsAdmin") === "true";
    if (!isReportsAdmin) {
      navigate("/");
    }
  }, [navigate]);

  const handleReportClick = (reportType) => {
    navigate(`/financial-reports-${reportType}`);
  };

  const reportSections = [
    {
      id: "hst",
      title: "HST Report",
      icon: FaReceipt,
      color: "bg-blue-900",
    },
    {
      id: "disbursements",
      title: "Disbursement Journal",
      icon: FaFileAlt,
      color: "bg-blue-900",
    },
    {
      id: "trust",
      title: "Trust Journal",
      icon: FaBook,
      color: "bg-blue-900",
    },
    {
      id: "trade-ar",
      title: "Trade A/R Journal",
      icon: FaChartLine,
      color: "bg-blue-900",
    },
    {
      id: "agent-payment",
      title: "Agent Payment Report",
      icon: FaUserCog,
      color: "bg-blue-900",
    },
    {
      id: "agent-payment-summary",
      title: "Agent Payment Summary Report",
      icon: FaChartBar,
      color: "bg-blue-900",
    },
  ];

  return (
    <div className="flex flex-col">
      <Navbar />

      <div className="flex-1 p-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">
            Financial Reports
          </h1>

          {/* Report Sections Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {reportSections.map((section) => {
              const IconComponent = section.icon;
              return (
                <div
                  key={section.id}
                  className="bg-white shadow-md hover:shadow-lg transition-all duration-200 rounded-lg p-6 cursor-pointer transform hover:scale-105"
                  onClick={() => handleReportClick(section.id)}
                >
                  <div className="flex flex-col items-center text-center">
                    <div className={`${section.color} rounded-full p-4 mb-4`}>
                      <IconComponent className="text-white text-2xl" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      {section.title}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancialReports;
