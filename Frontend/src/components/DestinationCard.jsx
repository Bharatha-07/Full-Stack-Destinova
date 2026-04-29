import "../styles/destinationcard.css";

function DestinationCard({ image, location, description, onBook }) {
    // console.log(location, typeof location);

    return (
        <div className="destination-card">
            <img src={`http://localhost:8000${image}`} alt={location} className="card-image" />

            <div className="card-content">
                <h2>{location.length > 15 ? location.slice(0, 15) + "..." : location}</h2>
                <p>{description}</p>

                <button onClick={onBook}>Book a Visit</button>
            </div>
        </div>
    );
}

export default DestinationCard;