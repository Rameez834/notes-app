import { useState } from "react"

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [notes, setNotes] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()

    const copyNotes = [...notes]

    copyNotes.push([title, details])

    setNotes(copyNotes)

    console.log(title)
    console.log(details)

    setTitle('')
    setDetails('')
  }

  const deleteNotes = (idx) => {

    const copyNotes = [...notes]

    copyNotes.splice(idx, 1)

    setNotes(copyNotes)
  }

  return (

    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-200 p-5 md:p-10">

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">

        {/* Form Section */}
        <form
          className="flex flex-col w-full lg:w-[38%] bg-white shadow-2xl rounded-3xl p-6 md:p-8 border border-gray-200"
          onSubmit={submitHandler}
        >

          <h1 className="text-3xl font-black text-gray-800 mb-6">
            Add Notes
          </h1>

          <input
            className="text-lg md:text-xl w-full h-14 md:h-16 px-5 border-2 border-gray-200 rounded-2xl outline-none focus:border-black transition-all duration-300"
            type="text"
            placeholder="Enter Notes Heading"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="text-lg md:text-xl border-2 border-gray-200 rounded-2xl p-5 my-5 h-44 md:h-52 w-full outline-none resize-none focus:border-black transition-all duration-300"
            placeholder="Write Details"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />

          <button
            className="bg-black text-white rounded-2xl h-13 w-full cursor-pointer text-lg font-semibold hover:bg-gray-800 active:scale-95 transition-all duration-200 shadow-lg"
          >
            Add Note
          </button>

        </form>

        {/* Notes Section */}
        <div className="w-full lg:w-[62%] bg-white shadow-2xl rounded-3xl md:p-8 border border-gray-200">

          <div className="flex items-center justify-between mb-6">

            <h1 className="text-3xl font-black text-gray-800">
              Recent Notes
            </h1>

            <div className="bg-black text-white px-4 py-2 rounded-xl text-sm font-semibold">
              {notes.length} Notes
            </div>

          </div>

          <div className="flex flex-wrap gap-5 justify-center lg:justify-start">

            {notes.map((elem, idx) => (

              <div
                key={idx}
                className="h-70 w-full sm:w-52 bg-gradient-to-br from-black to-gray-800 rounded-3xl shadow-xl hover:-translate-y-2 transition-all duration-300 p-5"
              >

                <h2 className="text-white text-2xl font-bold mb-3 break-words">
                  {elem[0]}
                </h2>

                <p className="text-white leading-7 break-words">
                  {elem[1]}
                </p>

                <button
                  onClick={() => deleteNotes(idx)}
                  className="mt-5 w-full bg-white text-red-500 border-2 border-red-500 hover:bg-red-500 hover:text-white font-bold py-3 rounded-2xl transition-all duration-300 active:scale-95 shadow-md cursor-pointer"
                >
                  Delete Note
                </button>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>

  )
}

export default App