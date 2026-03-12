"use client"

import { Patient } from "../../types/patient"

type Props = {
  patient: Patient
  onClick: () => void
  search?: string
  active?: boolean
}

export default function PatientCard({
  patient,
  onClick,
  search = "",
  active = false
}: Props) {

  // Highlight search text
  const highlightText = (text: string) => {

    if (!search) return text

    const parts = text.split(new RegExp(`(${search})`, "gi"))

    return parts.map((part, index) =>
      part.toLowerCase() === search.toLowerCase() ? (
        <span key={index} className="bg-yellow-200 px-1 rounded">
          {part}
        </span>
      ) : (
        part
      )
    )
  }

  // Issue color mapping
  const issueColor = (issue: string) => {

    const map: Record<string, string> = {
      fever: "bg-red-100 text-red-600",
      headache: "bg-orange-100 text-orange-600",
      diabetes: "bg-purple-100 text-purple-600",
      asthma: "bg-blue-100 text-blue-600",
      migraine: "bg-pink-100 text-pink-600",
      "back pain": "bg-yellow-100 text-yellow-700"
    }

    return map[issue.toLowerCase()] || "bg-gray-100 text-gray-600"
  }

  return (

    <div
      onClick={onClick}
      className={`bg-white p-6 rounded-xl shadow-md transition-all duration-300 
      transform hover:-translate-y-1 hover:shadow-xl cursor-pointer border
      ${active ? "ring-2 ring-blue-500" : "border-gray-200"}`}
    >

      {/* HEADER */}

      <div className="flex items-center gap-4">

        <img
          src={patient.photo_url || "https://via.placeholder.com/60"}
          alt={patient.patient_name}
          className="w-14 h-14 rounded-full border object-cover"
        />

        <div>

          <h2 className="font-semibold text-lg text-gray-800">

            {highlightText(patient.patient_name)}

          </h2>

          <p className="text-gray-500 text-sm">
            Age: {patient.age}
          </p>

        </div>

      </div>

      {/* ISSUE BADGE */}

      <div className="mt-4">

        <span
          className={`px-3 py-1 rounded-full text-xs font-medium capitalize
          ${issueColor(patient.medical_issue)}`}
        >
          {patient.medical_issue}
        </span>

      </div>

      {/* FOOTER */}

      <div className="mt-4 flex justify-between items-center text-xs text-gray-400">

        <span>Click to view details</span>

        <span className="text-gray-300">
          ID: {patient.patient_id}
        </span>

      </div>

    </div>

  )

}