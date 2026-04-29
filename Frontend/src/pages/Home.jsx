import React, { useState, useEffect } from 'react'
import DestinationCard from '../components/DestinationCard'
import axios from 'axios'
import '../styles/home.css'
import Globe from '../components/Globe'
import { useNavigate } from 'react-router-dom'

const Home = () => {

  // const navigate = useNavigate()
  // const handleContinentClick = (continent) => {
  //   // Navigate to destinations page filtered by continent
  //   navigate(`/destinations?continent=${encodeURIComponent(continent)}`);
  // };

  const [formData, setFormData] = useState({
    image: null,
    location: "",
    description: ""
  })

  const [destinations, setDestinations] = useState([])

  // ✅ Fetch existing records on mount
  useEffect(() => {
    axios.get("/api/destinations/").then(res => setDestinations(res.data))
  }, [])

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleFileChange = (e) => {
    setFormData(prev => ({ ...prev, image: e.target.files[0] }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const data = new FormData()
    data.append("image", formData.image)
    data.append("location", formData.location)
    data.append("description", formData.description)


    try {
      const res = await axios.post("/api/destinations/", data)
      setDestinations(prev => [...prev, res.data])
      setFormData({ image: null, location: "", description: "" })
    } catch (err) {
      console.error(err.response?.data)
    }
  }

  return (
    <div className="home">
      <form className="home-form" onSubmit={handleSubmit}>
        <input type="file" onChange={handleFileChange} name="image" />
        <input type="text" onChange={handleChange} value={formData.location} name="location" placeholder="Location" />
        <input type="text" onChange={handleChange} value={formData.description} name="description" placeholder="Description" />
        <button type="submit">Submit</button>
      </form>

      <Globe/>

      <div className="destinations-grid">
        {destinations.map((item, i) => (
          <DestinationCard
            key={item.id}
            image={item.image}
            location={item.location}
            description={item.description}
            onBook={() => console.log("Booked:", item.location)}
          />
        ))}
      </div>
    </div>
  )
}

export default Home