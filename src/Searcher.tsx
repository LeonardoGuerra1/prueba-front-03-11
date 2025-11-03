interface Props {

  search: string
  onSearch: (newValue: string) => void
  onReaload: () => void
}

function Searcher({ search, onSearch, onReaload }: Props) {
  return (
    <>
      <div className="my-5 flex justify-between items-center">
        <div className="max-w-2xl w-full flex justify-start items-center gap-2">
          <label htmlFor="">Buscar por nombre:</label>
          <input
            type="text"
            className="bg-white text-black px-3 py-1 outline-none rounded-lg w-full"
            name="search"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>

        <button
          className="bg-yellow-600 text-white p-4 text-xl font-semibold px-5 py-2 rounded-lg cursor-pointer"
          onClick={onReaload}
        >
          Recargar
        </button>
      </div>
    </>
  );
}

export default Searcher;