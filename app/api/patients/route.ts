import { NextResponse } from "next/server"
import data from "../../data/MOCK_DATA.json"
import { Patient } from "../../../types/patient"

export async function GET(request: Request) {

  const { searchParams } = new URL(request.url)

  const page = Number(searchParams.get("page")) || 1
  const limit = Number(searchParams.get("limit")) || 12
  const search = searchParams.get("search") || ""
  const sort = searchParams.get("sort") || ""
  const issue = searchParams.get("issue") || ""

  let patients: Patient[] = [...(data as Patient[])]

  // SEARCH
  if (search) {
    patients = patients.filter((p) =>
      p.patient_name.toLowerCase().includes(search.toLowerCase())
    )
  }

  // FILTER ISSUE
  if (issue) {
    patients = patients.filter((p) =>
      p.medical_issue.toLowerCase() === issue.toLowerCase()
    )
  }

  // SORT AGE
  if (sort === "age") {
    patients.sort((a, b) => a.age - b.age)
  }

  // SORT NAME
  if (sort === "name") {
    patients.sort((a, b) =>
      a.patient_name.localeCompare(b.patient_name)
    )
  }

  // PAGINATION
  const start = (page - 1) * limit
  const end = start + limit

  const result = patients.slice(start, end)

  return NextResponse.json({
    total: patients.length,
    page,
    limit,
    data: result
  })

}