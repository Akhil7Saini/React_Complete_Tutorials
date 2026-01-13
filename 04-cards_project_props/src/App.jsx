import React from 'react'
import Card from './components/Card.jsx'

const App = () => {

    const jobs = [
    {
      img: "https://img.freepik.com/premium-photo/amazon-logo-icon-illustration-vector_895118-6116.jpg?w=2000",
      company: "Amazon",
      date_posted: "5 days ago",
      role: "Senior UI/UX Designer",
      tag1: "Part-Time",
      tag2: "Senior Level",
      rate: "120/hr",
      city: "Mumbai",
      country: "India",
    },
    {
      img: "https://static.vecteezy.com/system/resources/previews/013/760/951/original/colourful-google-logo-in-dark-background-free-vector.jpg",
      company: "Google",
      date_posted: "10 days ago",
      role: "Junior Graphic Designer",
      tag1: "Full-Time",
      tag2: "Fixed Schedule",
      rate: "75-120k",
      city: "Hyderabad",
      country: "India",
    },
    {
      img: "https://static.vecteezy.com/system/resources/previews/026/135/316/large_2x/meta-social-media-logo-symbol-white-design-illustration-with-black-background-free-vector.jpg",
      company: "Meta",
      date_posted: "4 weeks ago",
      role: "Senior Motion Designer",
      tag1: "Contract",
      tag2: "Remote",
      rate: "85/hr",
      city: "Chennai",
      country: "India",
    },
    {
      img: "https://tse3.mm.bing.net/th/id/OIP.GNd-47SLqoNBqTgGaeEMYwHaI5?rs=1&pid=ImgDetMain&o=7&rm=3",
      company: "Apple",
      date_posted: "15 days ago",
      role: "UX Designer",
      tag1: "Full-Time",
      tag2: "In Office",
      rate: "200-250k",
      city: "Bangalore",
      country: "India",
    },
    {
      img: "https://freelogopng.com/images/all_img/1656695781microsoft-icon-png.png",
      company: "Microsoft",
      date_posted: "20 days ago",
      role: "Junior UI/UX Designer",
      tag1: "Contract",
      tag2: "Remote",
      rate: "100/hr",
      city: "Delhi",
      country: "India",
    },
    {
      img: "public/images/ChatGPT Image Dec 3, 2025, 04_36_15 PM.png",
      company: "Nvidia",
      date_posted: "3 weeks ago",
      role: "Senior Graphic Designer",
      tag1: "Full-Time",
      tag2: "Remote",
      rate: "145/hr",
      city: "Pune",
      country: "India",
    },
    {
      img: "https://i.pinimg.com/originals/72/a0/50/72a0500ff35991d147a6b48e4bffc721.jpg",
      company: "Netflix",
      date_posted: "Today",
      role: "Senior Motion Designer",
      tag1: "Contract",
      tag2: "In-Office",
      rate: "125-140k",
      city: "Ahmedabad",
      country: "India",
    },

    {
      img: "https://tse3.mm.bing.net/th/id/OIP.NZYfHvAQLRXPet7JYAjxnQHaE8?w=600&h=400&rs=1&pid=ImgDetMain&o=7&rm=3",
      company: "Tesla",
      date_posted: "2 days ago",
      role: "Product Designer",
      tag1: "Full-Time",
      tag2: "Hybrid",
      rate: "150/hr",
      city: "Gurugram",
      country: "India",
    },
    {
      img: "https://tse1.mm.bing.net/th/id/OIP.b5LKWTloWG8CMy0gvOmWMQHaEo?rs=1&pid=ImgDetMain&o=7&rm=3",
      company: "IBM",
      date_posted: "1 week ago",
      role: "Design Researcher",
      tag1: "Contract",
      tag2: "Remote",
      rate: "95/hr",
      city: "Kolkata",
      country: "India",
    },
    {
      img: "https://cdn-icons-png.flaticon.com/512/5968/5968196.png",
      company: "American Express",
      date_posted: "3 days ago",
      role: "Visual Designer",
      tag1: "Full-Time",
      tag2: "In-Office",
      rate: "110/hr",
      city: "Noida",
      country: "India",
    },
  ];

  return (
    <div className='parent'>
      {jobs.map(function (job, index){
        return <div key={index}>
          <Card 
          img={job.img}
          company={job.company}
          date_posted={job.date_posted}
          role={job.role}
          tag1={job.tag1}
          tag2={job.tag2}
          rate={job.rate}
          city={job.city}
          country={job.country}
        />
        </div>
      })}
    </div>
  )
}

export default App
