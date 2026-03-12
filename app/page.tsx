"use client"

import { useEffect, useState } from "react"
import SearchBar from "./components/SearchBar"
import FilterBar from "./components/FilterBar"
import PatientCard from "./components/PatientCard"
import PatientRow from "./components/PatientRow"
import Pagination from "./components/Pagination"
import PatientModal from "./components/PatientModal"
import { Patient } from "../types/patient"

export default function Home(){

const [patients,setPatients] = useState<Patient[]>([])
const [total,setTotal] = useState(0)
const [page,setPage] = useState(1)
const [search,setSearch] = useState("")
const [sort,setSort] = useState("")
const [issue,setIssue] = useState("")
const [view,setView] = useState<"card"|"row">("card")
const [loading,setLoading] = useState(false)
const [selectedPatient,setSelectedPatient] = useState<Patient|null>(null)
const [section,setSection] = useState("dashboard")

const limit = 21

useEffect(()=>{

const fetchPatients = async()=>{

setLoading(true)

const res = await fetch(
`/api/patients?page=${page}&limit=${limit}&search=${search}&sort=${sort}&issue=${issue}`
)

const data = await res.json()

setPatients(data.data)
setTotal(data.total)

setLoading(false)

}

fetchPatients()

},[page,search,sort,issue])

const avgAge =
patients.length
? Math.round(patients.reduce((a,b)=>a+b.age,0)/patients.length)
: 0

const uniqueIssues =
new Set(patients.map(p=>p.medical_issue)).size

return(

<div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex flex-col md:flex-row">

{/* SIDEBAR */}

<div className="md:w-72 w-full bg-gradient-to-b from-blue-600 to-cyan-600 text-white shadow-xl p-6">

<h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
🩺 Med Dashboard
</h2>

<ul className="space-y-3">

<li
onClick={()=>setSection("dashboard")}
className={`p-3 rounded-lg cursor-pointer ${section==="dashboard"?"bg-white/20":"hover:bg-white/20"}`}
>
Dashboard
</li>

<li
onClick={()=>setSection("patients")}
className={`p-3 rounded-lg cursor-pointer ${section==="patients"?"bg-white/20":"hover:bg-white/20"}`}
>
Patients
</li>

<li
onClick={()=>setSection("reports")}
className={`p-3 rounded-lg cursor-pointer ${section==="reports"?"bg-white/20":"hover:bg-white/20"}`}
>
Reports
</li>

<li
onClick={()=>setSection("settings")}
className={`p-3 rounded-lg cursor-pointer ${section==="settings"?"bg-white/20":"hover:bg-white/20"}`}
>
Settings
</li>

</ul>

<div className="mt-10 space-y-3 text-sm">

<div className="bg-white/20 p-3 rounded-lg">
Total Records: {total}
</div>

<div className="bg-white/20 p-3 rounded-lg">
Active Patients: {patients.length}
</div>

<div className="bg-white/20 p-3 rounded-lg">
Avg Age: {avgAge}
</div>

</div>

</div>

{/* MAIN */}

<div className="flex-1 p-6 md:p-10 max-w-7xl mx-auto">

{/* DASHBOARD */}

{section==="dashboard" && (

<>

<h1 className="text-3xl font-bold mb-8">
Patient Dashboard
</h1>

{/* TOP STATS */}

<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

<div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white p-6 rounded-xl shadow">

<p className="text-sm opacity-80">
Total Patients
</p>

<h2 className="text-3xl font-bold">
{total}
</h2>

</div>

<div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-6 rounded-xl shadow">

<p className="text-sm opacity-80">
Average Age
</p>

<h2 className="text-3xl font-bold">
{avgAge}
</h2>

</div>

<div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-xl shadow">

<p className="text-sm opacity-80">
Unique Issues
</p>

<h2 className="text-3xl font-bold">
{uniqueIssues}
</h2>

</div>

</div>

{/* DASHBOARD ANALYTICS */}

<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

{/* RECENT PATIENTS */}

<div className="bg-white p-6 rounded-xl shadow">

<h3 className="font-semibold mb-4">
Recent Patients
</h3>

<div className="space-y-3">

{patients.slice(0,5).map(p=>(

<div key={p.patient_id} className="flex justify-between text-sm">

<span>{p.patient_name}</span>

<span className="text-gray-500">
Age {p.age}
</span>

</div>
))}

</div>

</div>

{/* AGE DISTRIBUTION */}

<div className="bg-white p-6 rounded-xl shadow">

<h3 className="font-semibold mb-4">
Age Groups
</h3>

<div className="space-y-2 text-sm">

<div className="flex justify-between">
<span>0-18</span>
<span>{patients.filter(p=>p.age<=18).length}</span>
</div>

<div className="flex justify-between">
<span>19-40</span>
<span>{patients.filter(p=>p.age>18 && p.age<=40).length}</span>
</div>

<div className="flex justify-between">
<span>41-60</span>
<span>{patients.filter(p=>p.age>40 && p.age<=60).length}</span>
</div>

<div className="flex justify-between">
<span>60+</span>
<span>{patients.filter(p=>p.age>60).length}</span>
</div>

</div>

</div>

{/* TOP MEDICAL ISSUES */}

<div className="bg-white p-6 rounded-xl shadow">

<h3 className="font-semibold mb-4">
Top Medical Issues
</h3>

<div className="space-y-2 text-sm">

{[...new Set(patients.map(p=>p.medical_issue))]
.slice(0,5)
.map(issue=>{

const count = patients.filter(p=>p.medical_issue===issue).length

return(

<div key={issue} className="flex justify-between">

<span className="capitalize">
{issue}
</span>

<span>
{count}
</span>

</div>

)

})}

</div>

</div>

{/* QUICK ACTIONS */}

<div className="bg-white p-6 rounded-xl shadow">

<h3 className="font-semibold mb-4">
Quick Actions
</h3>

<div className="flex flex-col gap-3">

<button
onClick={()=>setSection("patients")}
className="bg-blue-600 text-white py-2 rounded"

>

View Patients </button>

<button
onClick={()=>setSection("reports")}
className="bg-purple-600 text-white py-2 rounded"

>

View Reports </button>

</div>

</div>

</div>

</>

)}

{/* PATIENTS */}

{section==="patients" && (

<>

<h1 className="text-3xl font-bold mb-6">
Patients ({total})
</h1>

<div className="flex flex-wrap gap-4 mb-6">

<SearchBar setSearch={setSearch}/>

<FilterBar setSort={setSort} setIssue={setIssue}/>

<button
className={`px-4 py-2 rounded border ${view==="card"?"bg-black text-white":""}`}
onClick={()=>setView("card")}

>

Card View </button>

<button
className={`px-4 py-2 rounded border ${view==="row"?"bg-black text-white":""}`}
onClick={()=>setView("row")}

>

Row View </button>

</div>

{loading && (

<div className="grid md:grid-cols-3 gap-6">
{Array.from({length:6}).map((_,i)=>(
<div key={i} className="h-32 bg-gray-200 animate-pulse rounded-xl"/>
))}
</div>
)}

{!loading && view==="card" && (

<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

{patients.map(patient=>(
<PatientCard
key={patient.patient_id}
patient={patient}
search={search}
onClick={()=>setSelectedPatient(patient)}
/>
))}

</div>

)}

{!loading && view==="row" && (

<div className="overflow-x-auto">

<table className="w-full bg-white rounded-xl shadow">

<thead className="bg-gray-100">

<tr>
<th className="p-3">Name</th>
<th className="p-3">Age</th>
<th className="p-3">Issue</th>
</tr>

</thead>

<tbody>

{patients.map(patient=>( <PatientRow
key={patient.patient_id}
patient={patient}
/>
))}

</tbody>

</table>

</div>

)}

<div className="mt-8">
<Pagination page={page} setPage={setPage}/>
</div>

</>

)}

{/* REPORTS */}

{section==="reports" && (

<div className="bg-white p-6 rounded-xl shadow">

<h1 className="text-2xl font-bold mb-6">
Medical Reports
</h1>

{[...new Set(patients.map(p=>p.medical_issue))].map(issue=>{

const count = patients.filter(p=>p.medical_issue===issue).length

return(

<div key={issue} className="flex justify-between border-b py-2">

<span className="capitalize">
{issue}
</span>

<span>
{count} patients
</span>

</div>

)

})}

</div>

)}

{/* SETTINGS */}

{section==="settings" && (

<div className="bg-white p-6 rounded-xl shadow space-y-4">

<h1 className="text-2xl font-bold">
Settings
</h1>

<label className="flex gap-2">
<input type="checkbox"/>
Enable Dark Mode
</label>

<label className="flex gap-2">
<input type="checkbox" defaultChecked/>
Enable Animations
</label>

<button className="bg-blue-600 text-white px-4 py-2 rounded">
Save Settings
</button>

</div>

)}

</div>

{/* MODAL */}

<PatientModal
patient={selectedPatient}
onClose={()=>setSelectedPatient(null)}
/>

</div>

)

}
