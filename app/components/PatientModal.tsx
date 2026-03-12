"use client"

import { useEffect } from "react"
import { Patient } from "../../types/patient"

type Props = {
  patient: Patient | null
  onClose: () => void
}

export default function PatientModal({ patient, onClose }: Props) {

  // ESC key close
  useEffect(() => {

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }

    window.addEventListener("keydown", handleEsc)

    return () => window.removeEventListener("keydown", handleEsc)

  }, [onClose])

  if (!patient) return null

  const contact = patient.contact?.[0]

  return (

    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"
    >

      <div
        onClick={(e)=>e.stopPropagation()}
        className="bg-white rounded-2xl shadow-2xl p-8 w-[420px] animate-[fadeIn_.25s_ease]"
      >

        {/* HEADER */}

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-xl font-bold text-gray-800">
            Patient Details
          </h2>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-black text-lg"
          >
            ✕
          </button>

        </div>

        {/* PATIENT PROFILE */}

        <div className="flex items-center gap-4 mb-6">

          <img
            src={patient.photo_url || "https://via.placeholder.com/80"}
            alt={patient.patient_name}
            className="w-16 h-16 rounded-full border object-cover"
          />

          <div>

            <h3 className="font-semibold text-lg">
              {patient.patient_name}
            </h3>

            <p className="text-gray-500 text-sm">
              Age: {patient.age}
            </p>

          </div>

        </div>

        {/* MEDICAL ISSUE */}

        <div className="mb-6">

          <p className="text-sm text-gray-500 mb-2">
            Medical Issue
          </p>

          <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-medium capitalize">

            {patient.medical_issue}

          </span>

        </div>

        {/* CONTACT DETAILS */}

        {contact && (

          <div className="border-t pt-4 space-y-2">

            <p className="text-sm text-gray-500">
              Contact Information
            </p>

            <p className="text-sm">
              📞 {contact.number}
            </p>

            <p className="text-sm">
              ✉️ {contact.email}
            </p>

            <p className="text-sm text-gray-600">
              📍 {contact.address}
            </p>

          </div>

        )}

        {/* ACTION */}

        <div className="mt-6 text-right">

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-black text-white hover:bg-gray-800 transition"
          >
            Close
          </button>

        </div>

      </div>

    </div>

  )

}