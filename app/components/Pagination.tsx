type Props = {
  page: number
  setPage: (value: number) => void
}

export default function Pagination({ page, setPage }: Props) {

  return (

    <div className="flex items-center gap-4 mt-8">

      <button
        className="border px-4 py-2 rounded"
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        Prev
      </button>

      <span className="font-semibold">
        Page {page}
      </span>

      <button
        className="border px-4 py-2 rounded"
        onClick={() => setPage(page + 1)}
      >
        Next
      </button>

    </div>

  )

}