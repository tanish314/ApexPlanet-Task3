const images = [
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=80"
  ];
  
  let currentIndex = 0;
  
  function showImage(index) {
    const img = document.getElementById("carouselImage");
    img.src = images[index];
  }
  
  function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
  }
  
  function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
  }
  
  // Initialize first image on page load
  document.addEventListener("DOMContentLoaded", () => showImage(currentIndex));
  
  // Joke API
  function getJoke() {
    fetch("https://official-joke-api.appspot.com/random_joke")
      .then(res => res.json())
      .then(data => {
        const joke = `${data.setup} 😂 ${data.punchline}`;
        document.getElementById("jokeDisplay").textContent = joke;
      })
      .catch(() => {
        document.getElementById("jokeDisplay").textContent = "Oops! Couldn't fetch a joke.";
      });
  }
  