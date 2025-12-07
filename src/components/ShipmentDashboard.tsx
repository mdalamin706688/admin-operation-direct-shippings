import React, { useState } from "react"
import Icon from "./Icon"
import RightSingle from "../assets/dashboardIcons/RightSingle"
import UploadIcon from "../assets/dashboardIcons/UploadIcon"
import Ocean from "../assets/dashboardIcons/Ocean"
import Air from "../assets/dashboardIcons/Air"
import { Check, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react"
import Loading from "../assets/dashboardIcons/Loading"
import LeftArrow from "../assets/dashboardIcons/LeftArrow"
import Toggle from "./Toggle"

export default function ShipmentDashboard() {
  const [expandedRow, setExpandedRow] = useState<string | null>("BGH7891")
  const [selectedRows, setSelectedRows] = useState<string[]>(["BGH7891"])
  const [activeTab, setActiveTab] = useState("ocean")

  const shipments = [
    {
      id: "BGH7891",
      owner: "Matthew Hand-6G76",
      totPkgs: 4,
      totCuFt: 4.5,
      totFreight: "$90.00",
      invTotal: "$1,290.00",
      file: "VIEW",
      status: "Submitted",
      details: {
        name: "Solar Parts",
        items: [
          { id: "8BG56FD", item: "Black iPad", cuFt: 1.4, freight: "$45.00" },
          { id: "8BG56FD", item: "Black iPad", cuFt: 1.4, freight: "$45.00" },
        ],
      },
    },
    {
      id: "HGYAVS89",
      owner: "Ashley Parker-6G76",
      totPkgs: 6,
      totCuFt: 9.5,
      totFreight: "$90.00",
      invTotal: "$1,290.00",
      file: "UPLOAD",
      status: "Ready for submission",
      details: null,
    },
  ]

  const toggleRow = (id: string) => {
    setExpandedRow(expandedRow === id ? null : id)
  }

  const toggleSelect = (id: string) => {
    setSelectedRows((prev) => (prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]))
  }

  return (
    <div className="font-inter min-h-screen text-gray-900 pt-3 pb-6">
      {/* first part */}
      <div className="pl-8 pr-10">
        {/* Header */}
        <header className="flex items-center justify-between px-6 py-3 bg-white">
          <div className="flex items-center gap-4">
            <Icon name="hamburger" />
            <div className="h-3.5 bg-gray-200 w-px"></div>
            <span className="text-sm text-gray-500">Welcome, Jon!</span>
          </div>
          <div className="flex items-center gap-2 pl-1.5 pr-3.5 py-1.5 bg-white border border-gray-200 rounded-full text-xs cursor-pointer">
            <div className="px-2 h-5 bg-red-500 rounded-2xl flex items-center justify-center text-white text-xs font-semibold">12</div>
            <span className="font-semibold">Notifications</span>
          </div>
        </header>

        {/* Title Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-white">
          <div className="flex items-center gap-3">
            <button className="w-9 h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center cursor-pointer text-lg text-gray-700"><LeftArrow /></button>
            <h1 className="text-xl font-semibold text-gray-900">Anguilla shipments</h1>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 rounded-lg text-sm font-medium cursor-pointer">
              <UploadIcon /> Upload files
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 border-0 rounded-lg text-sm font-medium text-white cursor-pointer">
              Finalize all entries <span className="mt-1"><RightSingle /></span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs second.. */}
      <div className="flex gap-2 px-6 py-4 bg-white border-b border-t border-gray-200 pl-14">
        <button
          className={activeTab === "ocean" ? "flex items-center gap-2 px-8 py-2 bg-blue-50 rounded-3xl text-xs font-bold text-blue-600 cursor-pointer" : "flex items-center gap-2 px-8 py-2 bg-white border border-gray-200 rounded-3xl text-xs font-bold text-gray-500 cursor-pointer"}
          onClick={() => setActiveTab("ocean")}
        >
          <Ocean /> OCEAN
        </button>
        <button className={activeTab === "air" ? "flex items-center gap-2 px-8 py-2 bg-blue-50  rounded-3xl text-xs font-bold text-blue-600 cursor-pointer" : "flex items-center gap-2 px-8 py-2 bg-white border border-gray-200 rounded-3xl text-xs font-bold text-gray-500 cursor-pointer"} onClick={() => setActiveTab("air")}>
          <Air /> AIR
        </button>
      </div>

      {/* last part */}
      <div className="pl-8 pr-10">
        {/* Date Period */}
        <div className="flex items-center gap-1 px-6 pt-4 bg-white text-base">
          <span className="underline font-medium cursor-pointer">Date period</span>
          <ChevronRight color="black" strokeWidth={1} />
          <span className="text-[#1B1B1B] font-medium">Aug 25, 2025 - Aug 29, 2025</span>
        </div>

        {/* Main Content */}
        <div className="flex gap-12 px-6 py-4 bg-white">
          {/* Table Section */}
          <div className="flex-1 bg-white rounded-lg border border-gray-200 overflow-visible p-5">
            {/* Table Header */}
            <div className="px-3 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 px-4 py-2 bg-[#F4F4F4] border border-gray-200 rounded-lg w-[270px]">
                    <Icon name="search" />
                    <input type="text" placeholder="Search" className="border-0 bg-transparent outline-none text-sm w-full" />
                  </div>
                  <div className="flex items-center justify-between gap-2 px-4 py-2 bg-[#F4F4F4] border border-gray-200 rounded-lg text-sm text-gray-500 cursor-pointer w-44">
                    Assign to period <ChevronDown size={20} strokeWidth={1} />
                  </div>
                </div>
                <button className="flex items-center gap-2 bg-white border border-black pt-0.5 pr-2.5 pb-[3px] pl-3 rounded-2xl text-base font-medium cursor-pointer">Finalize entry <Check size={20} /></button>
              </div>
              <div className="w-full h-px bg-gray-200"></div>
            </div>

            {/* Table */}
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="pl-3 pr-2 py-2 text-left text-xs font-medium text-gray-500 whitespace-nowrap w-10"></th>
                  {/* <th className="px-2 py-2 text-left text-xs font-medium text-gray-500 whitespace-nowrap w-10"></th> */}
                  <th className="px-2 py-2 text-right text-xs font-medium text-gray-500 whitespace-nowrap">
                    <div className="flex items-center justify-center gap-1">ID <Icon name="sort" /></div>
                  </th>
                  <th className="px-2 py-2 text-right text-xs font-medium text-gray-500 whitespace-nowrap min-w-[120px]">
                    <div className="flex items-center justify-start gap-1">OWNER <Icon name="sort" /></div>
                  </th>
                  <th className="px-2 py-2 text-right text-xs font-medium text-gray-500 whitespace-nowrap">
                    <div className="flex items-center justify-start gap-1">TOT. PKGS <Icon name="sort" /></div>
                  </th>
                  <th className="px-2 py-2 text-right text-xs font-medium text-gray-500 whitespace-nowrap">
                    <div className="flex items-center justify-start gap-1">TOT. CU.FT <Icon name="sort" /></div>
                  </th>
                  <th className="px-2 py-2 text-right text-xs font-medium text-gray-500 whitespace-nowrap">
                    <div className="flex items-center justify-start gap-1">TOT. FREIGHT <Icon name="sort" /></div>
                  </th>
                  <th className="px-2 py-2 text-right text-xs font-medium text-gray-500 whitespace-nowrap">
                    <div className="flex items-center justify-start gap-1">INV. TOTAL <Icon name="sort" /></div>
                  </th>
                  <th className="px-2 py-2 text-right text-xs font-medium text-gray-500 whitespace-nowrap">
                    <div className="flex items-center justify-start gap-1">FILE <Icon name="sort" /></div>
                  </th>
                  <th className="px-2 py-2 text-right text-xs font-medium text-gray-500  whitespace-nowrap min-w-[140px]">
                    <div className="flex items-center justify-end gap-1">STATUS <Icon name="sort" /></div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {shipments.map((shipment) => (
                  <React.Fragment key={shipment.id}>
                    <tr>
                      <td className="pl-3 pr-2 py-2 text-sm">
                        <input
                          type="checkbox"
                          className="w-4.5 h-4.5 accent-blue-600"
                          checked={selectedRows.includes(shipment.id)}
                          onChange={() => toggleSelect(shipment.id)}
                        />
                      </td>
                      {/* <td className="px-2 py-2 text-sm  align-middle">
                      
                    </td> */}
                      <td className="px-2 py-2 text-sm font-medium text-center align-middle">
                        <div className="flex items-center justify-center">
                          <button className="bg-transparent border-0 cursor-pointer p-1 text-gray-500 text-xs" onClick={() => toggleRow(shipment.id)}>
                            <div className="bg-gray-200/50 rounded-full p-1">
                              {expandedRow === shipment.id ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                            </div>
                          </button>
                          {shipment.id}
                        </div>
                      </td>
                      <td className="px-2 py-2 text-sm font-medium text-start align-middle whitespace-nowrap">{shipment.owner}</td>
                      <td className="px-2 py-2 text-sm font-medium text-start align-middle">{shipment.totPkgs}</td>
                      <td className="px-2 py-2 text-sm font-medium text-start align-middle">{shipment.totCuFt}</td>
                      <td className="px-2 py-2 text-sm font-medium text-start align-middle">{shipment.totFreight}</td>
                      <td className="px-2 py-2 text-sm font-medium text-start align-middle">{shipment.invTotal}</td>
                      <td className="px-2 py-2 text-sm font-medium text-start align-middle">
                        {shipment.file === "VIEW" ? (
                          <span className="text-gray-900 underline cursor-pointer text-sm">{shipment.file}</span>
                        ) : (
                          <span className="text-blue-600 underline cursor-pointer text-sm font-medium">{shipment.file}</span>
                        )}
                      </td>
                      <td className="px-2 py-2 text-xs font-medium text-end align-middle whitespace-nowrap">
                        <span className={shipment.status === "Submitted" ? "inline-block px-2 py-1 bg-green-100 text-green-600 rounded-2xl text-xs font-semibold" : "inline-block px-2 py-1 bg-amber-100 text-amber-600 rounded-2xl text-xs font-semibold"}>
                          {shipment.status}
                        </span>
                      </td>
                    </tr>
                    {expandedRow === shipment.id && shipment.details && (
                      <tr className="">
                        <td colSpan={10}>
                          <div className="px-3 py-4">
                            <div className="bg-[#F4F4F4] p-3 rounded-t-lg">
                              <div className="text-xs text-gray-500 mb-1 font-medium">SHIPMENT DETAILS</div>
                              <div className="text-sm font-semibold mb-4">{shipment.details.name}</div>
                            </div>
                            <div className="w-full border-2 rounded-lg border-[#E8E8E8] -mt-2 bg-white">
                              <table className="table-auto">
                                <thead>
                                  <tr>
                                    <th className="pl-5 pr-12 py-2 text-left text-xs font-medium text-gray-500">
                                      <div className="flex items-center gap-1">ID <Icon name="sort" /></div>
                                    </th>
                                    <th className="px-12 py-2 text-left text-xs font-medium text-gray-500">
                                      <div className="flex items-center gap-1">ITEM <Icon name="sort" /></div>
                                    </th>
                                    <th className="px-12 py-2 text-left text-xs font-medium text-gray-500">
                                      <div className="flex items-center gap-1">CU.FT <Icon name="sort" /></div>
                                    </th>
                                    <th className="px-12 py-2 text-left text-xs font-medium text-gray-500">
                                      <div className="flex items-center gap-1">FREIGHT <Icon name="sort" /></div>
                                    </th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {shipment.details.items.map((item, idx) => (
                                    <tr key={idx}>
                                      <td className="pl-5 pr-12 font-medium py-3 text-xs">{item.id}</td>
                                      <td className="px-12 py-3 font-medium text-xs">{item.item}</td>
                                      <td className="px-12 py-3 font-medium text-xs">{item.cuFt}</td>
                                      <td className="px-12 py-3 font-medium text-xs">{item.freight}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>

            {/* Table Footer */}
            <div className="px-3 py-3 space-y-4">
              <div className="w-full h-px bg-gray-200"></div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Toggle />
                  <span>DENSE</span>
                </div>
                <div className="flex items-center gap-4 text-xs text-[#1B1B1B]">
                  <div className="flex items-center gap-2 font-medium">
                    <span>Rows per page:</span>
                    <span className="flex items-center gap-1">5 <ChevronDown /></span>
                  </div>
                  <span className="font-medium">1-5 of 24</span>
                  <div className="flex items-center gap-1">
                    <button className="cursor-pointer"><ChevronLeft /></button>
                    <button className="cursor-pointer"><ChevronRight /></button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-70 bg-[#F9F9F9] rounded-lg border border-gray-200 p-3 h-fit">
            <div className="text-xs text-gray-500 mb-1 font-medium">Entry for:</div>
            <div className="text-base font-semibold mb-5 text-gray-900">Matthew Hand-6G76</div>

            <div className="flex justify-between items-center mb-3">
              <span className="text-sm text-[#1B1B1B] font-medium">ICD FEE</span>
              <input type="text" defaultValue="$0.00" className="px-[15px] py-[11px] border border-[#E8E8E8] rounded-md text-xs text-left bg-[#FFFFFF] w-[132px] h-10 outline-none text-[#969696] font-medium" />
            </div>

            <div className="flex justify-between items-center mb-3">
              <span className="text-sm text-[#1B1B1B] font-medium">CSF FEE</span>
              <input type="text" defaultValue="$0.00" className="px-[15px] py-[11px] border border-[#E8E8E8] rounded-md text-xs text-left bg-[#FFFFFF] w-[132px] h-10 outline-none text-[#969696] font-medium" />
            </div>

            <div className="flex justify-between items-center mb-3">
              <span className="text-sm text-[#1B1B1B] font-medium">GDT FEE</span>
              <input type="text" defaultValue="$0.00" className="px-[15px] py-[11px] border border-[#E8E8E8] rounded-md text-xs text-left bg-[#FFFFFF] w-[132px] h-10 outline-none text-[#969696] font-medium" />
            </div>

            <div className="flex justify-between items-center mb-3">
              <span className="text-sm text-[#1B1B1B] font-medium">PORT FEES</span>
              <input type="text" defaultValue="$0.00" className="px-[15px] py-[11px] border border-[#E8E8E8] rounded-md text-xs text-left bg-[#FFFFFF] w-[132px] h-10 outline-none text-[#969696] font-medium" />
            </div>

            <div className="flex justify-between items-center mb-3">
              <span className="text-sm text-[#1B1B1B] font-medium">DELIVERY & HANDLING</span>
              <input type="text" defaultValue="25.00" className="px-[15px] py-[11px] border border-[#E8E8E8] rounded-md text-xs text-left bg-[#FFFFFF] w-[132px] h-10 outline-none text-[#1B1B1B] font-medium" />
            </div>

            <div className="flex justify-between items-center mb-3">
              <span className="text-sm text-[#1B1B1B] font-bold">TOTAL (XCD)</span>
              <input type="text" defaultValue="68.25" className="px-[15px] py-[11px] border border-[#E8E8E8] rounded-md text-xs text-left bg-[#F9F9F9] w-[132px] h-10 outline-none text-[#969696] font-medium" />
            </div>

            <div className="flex justify-between items-center mb-3">
              <span className="text-sm text-[#1B1B1B] font-bold">TOTAL (USD)</span>
              <input type="text" defaultValue="25.00" className="px-[15px] py-[11px] border border-[#E8E8E8] rounded-md text-xs text-left bg-[#F9F9F9] w-[132px] h-10 outline-none text-[#969696] font-medium" />
            </div>


            <button className="flex items-center justify-center gap-2 w-full px-5 py-3 bg-white border border-[#1B1B1B] rounded-lg text-sm font-medium cursor-pointer mt-5">
              Finalize Entry <UploadIcon />
            </button>
          </div>
        </div>

        {/* Status Section */}
        <div className="p-6 flex flex-col gap-5">
          <div className="flex items-center gap-2 pr-3 pl-2 py-1 bg-[#004EF8]/8 rounded-full border border-gray-200 text-xs text-[#004EF8] w-fit">
            <Loading /> <span className="font-semibold text-[#004EF8]">Uploading files</span>
          </div>
          <div className="flex items-center gap-2 pr-3 pl-2 py-1 bg-[#004EF8]/8 rounded-full border border-gray-200 text-xs text-[#004EF8] w-fit">
            <Loading /> <span className="font-semibold text-[#004EF8]">Processing files</span>
          </div>
          <div className="flex items-center gap-2 pr-3 pl-2 py-1 bg-[#004EF8]/8 rounded-full border border-gray-200 text-xs text-[#004EF8] w-fit">
            <Loading /> <span className="font-semibold text-[#004EF8]">Finalizing entries (1 of 19)</span>
          </div>

          <button className="flex items-center gap-1.5 px-4 py-2.5 bg-[#004EF8] border-0 rounded-full font-medium cursor-pointer w-fit">
            <span className="bg-yellow-300 rounded-full"><svg width="16" height="16" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6.32734 2.39355L3.12201 5.59889L1.66504 4.14192" stroke="#004EF8" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            </span><span className="text-white text-xs">Done</span>
          </button>
        </div>
      </div>
    </div>
  )
}
