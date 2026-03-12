type Props = {
  setSort: (value: string) => void
  setIssue: (value: string) => void
}

export default function FilterBar({ setSort, setIssue }: Props) {

  return (

    <div className="flex gap-4">

      <select
        className="border p-2 rounded"
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="">Sort</option>
        <option value="name">Name</option>
        <option value="age">Age</option>
      </select>

      <select
        className="border p-2 rounded"
        onChange={(e) => setIssue(e.target.value)}
      >
        <option value="">All Issues</option>
        <option value="fever">Fever</option>
        <option value="headache">Headache</option>
        <option value="rash">Rash</option>
        <option value="sore throat">Sore throat</option>
      </select>

    </div>

  )

}