import { useNavigate } from "react-router-dom";

const movies = [
  { id: 1, title: "Avengers", img: "/images/m1.jpg" },
  { id: 2, title: "Inception", img: "/images/m2.jpg" },
  { id: 3, title: "Interstellar", img: "/images/m3.jpg" },
  { id: 4, title: "Joker", img: "/images/m4.jpg" }
];

function MovieList() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 20 }}>
      <h2>Movie List</h2>

      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(4, 1fr)", 
        gap: 20 
      }}>

        {movies.map(movie => (
          <div
            key={movie.id}
            onClick={() => navigate(`/movie/${movie.id}`)}
            style={{
              border: "1px solid gray",
              padding: 10,
              cursor: "pointer",
              textAlign: "center"
            }}
          >
            {/* 👇 IMAGE GOES HERE */}
            <img
              src={movie.img}
              alt={movie.title}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
            />

            <h4>{movie.title}</h4>
          </div>
        ))}

      </div>
    </div>
  );
}

export default MovieList;
