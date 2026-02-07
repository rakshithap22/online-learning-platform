import React from 'react'

const Trainer = () => {
  let trainerData = [
    {
      name: "John Doe",
      expertise: "Web Development",
      experience: "5 years",
      image: "https://e0.365dm.com/25/02/1600x900/skysports-virat-kohli-india_6837817.jpg?20250223171250 "
    },
    {
      name: "Jane Smith",
      expertise: "Data Science",
      experience: "3 years",
      image: "https://e0.365dm.com/25/02/1600x900/skysports-virat-kohli-india_6837817.jpg?20250223171250 "
    },
    {
      name: "Mike Johnson",
      expertise: "Digital Marketing",
      experience: "4 years",
      image: " https://e0.365dm.com/25/02/1600x900/skysports-virat-kohli-india_6837817.jpg?20250223171250"
    },
    {
      name: "Emily Davis",
      expertise: "Graphic Design",
      experience: "6 years",
      image: "https://e0.365dm.com/25/02/1600x900/skysports-virat-kohli-india_6837817.jpg?20250223171250 "
    }, {
      name: "John Doe",
      expertise: "Web Development",
      experience: "5 years",
      image: "https://e0.365dm.com/25/02/1600x900/skysports-virat-kohli-india_6837817.jpg?20250223171250 "
    },
    {
      name: "Jane Smith",
      expertise: "Data Science",
      experience: "3 years",
      image: "https://e0.365dm.com/25/02/1600x900/skysports-virat-kohli-india_6837817.jpg?20250223171250 "
    },
    {
      name: "Mike Johnson",
      expertise: "Digital Marketing",
      experience: "4 years",
      image: " https://e0.365dm.com/25/02/1600x900/skysports-virat-kohli-india_6837817.jpg?20250223171250"
    },
    {
      name: "Emily Davis",
      expertise: "Graphic Design",
      experience: "6 years",
      image: "https://e0.365dm.com/25/02/1600x900/skysports-virat-kohli-india_6837817.jpg?20250223171250 "
    }
  ]
  return (
    <>
    <div className="addtrainer">
      <button>Add Trainer</button>
    </div>
      <div className='trainer'>
        <h1>Our Trainers</h1>
        <div className='trainer-container'>
          {
            trainerData.map((trainer) => {
              console.log(trainer);
              return (
                <div className='trainer-cards'>
                  <img src={trainer.image} alt={trainer.name} height={150} width={150} />
                  <h2>{trainer.name}</h2>
                  <p>{trainer.expertise}</p>
                  <p>{trainer.experience}</p>
                </div>
              )
            })
          }
        </div>
      </div>
    </>
  )
}

export default Trainer