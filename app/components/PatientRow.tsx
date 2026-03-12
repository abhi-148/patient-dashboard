import { Patient } from "../../types/patient"

type Props = {
  patient: Patient
}

export default function PatientRow({ patient }: Props) {

  return (

    <tr className="border-b">

      <td className="p-2">{patient.patient_name}</td>

      <td className="p-2">{patient.age}</td>

      <td className="p-2 text-red-500">
        {patient.medical_issue}
      </td>

    </tr>

  )

}