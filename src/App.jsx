import React from 'react'

const App = () => {

  const list = [
    {
      id: 1,
      title: 'การพัฒนาโปรแกรมบนอุปกรณ์เคลื่อนที่',
      desc: 'สาขาวิชา เทคโนโลยีสารสนเทศ',
      image: 'https://images.pexels.com/photos/247522/pexels-photo-247522.jpeg',
    },
    {
      id: 2,
      title: 'การพัฒนาโปรแกรมบนอุปกรณ์เคลื่อนที่',
      desc: 'สาขาวิชา เทคโนโลยีสารสนเทศ',
      image: 'https://images.pexels.com/photos/247522/pexels-photo-247522.jpeg',
    },
    {
      id: 3,
      title: 'การพัฒนาโปรแกรมบนอุปกรณ์เคลื่อนที่',
      desc: 'สาขาวิชา เทคโนโลยีสารสนเทศ',
      image: 'https://images.pexels.com/photos/247522/pexels-photo-247522.jpeg',
    },
    {
      id: 4,
      title: 'การพัฒนาโปรแกรมบนอุปกรณ์เคลื่อนที่',
      desc: 'สาขาวิชา เทคโนโลยีสารสนเทศ',
      image: 'https://images.pexels.com/photos/247522/pexels-photo-247522.jpeg',
    },
  ]

  return (
    <>
      <h2 className='text-4xl fot-semibold text-center m-15'>Card Test tailwindcss</h2>
      <hr className='w- mx-30' />

      <div className='m-10 grid-flow-col grid gap-5'>
        {list.map((l) => (
          <div className='col-md-3 mb-4' key={l.id}>
            <div className='h-auto bg-gray-300 border border-gray-900 rounded-lg shadow-lg '>
              <div className=''>
                <img src={l.image} alt="" className='card-img-top object-fit-cover' />
              </div>
              <div className='px-5 py-6'>
                <h5 className='font-bold'>วิชา : {l.title}</h5>
                <p className='font-light'>{l.desc}</p>
              </div>
              <div className='text-center mb-3'>
                <button className='px-7 py-3 bg-black text-white rounded-4xl hover:bg-gray-600 hover:border-gray-950'>ดูรายละเอียด</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default App