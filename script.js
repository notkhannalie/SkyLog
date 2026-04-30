const apiKey = "ddae61c805fc7fed360ae5a371184c90";

function getWeather() {
  const city = document.getElementById("cityInput").value;

  if (city === "") {
    alert("Please enter a city");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      document.getElementById("cityName").innerText = data.name;
      document.getElementById("temperature").innerText = Math.round(data.main.temp) + "°C";
      document.getElementById("condition").innerText = data.weather[0].main;

      setWeatherMood(data.weather[0].main);
    })
    .catch(error => {
      alert("City not found or API error");
      console.log(error);
    });
}

function setWeatherMood(condition) {
  const body = document.body;
  const moodText = document.getElementById("moodText");

  body.className = "";

  if (condition.includes("Rain")) {
    body.classList.add("rainy");
    moodText.innerText = "Mood: calm, sleepy, emotional";
  } else if (condition.includes("Clear")) {
    body.classList.add("sunny");
    moodText.innerText = "Mood: bright, social, energetic";
  } else if (condition.includes("Cloud")) {
    body.classList.add("cloudy");
    moodText.innerText = "Mood: quiet, slow, reflective";
  } else if (condition.includes("Snow")) {
    body.classList.add("snowy");
    moodText.innerText = "Mood: soft, cozy, still";
  } else {
    moodText.innerText = "Mood: mysterious and changing";
  }
}

function addMood() {
  const mood = document.getElementById("userMood").value;
  const note = document.getElementById("note").value;
  const city = document.getElementById("cityName").innerText;
  const imageInput = document.getElementById("imageInput");

  if (city === "Your City") {
    alert("Please check the weather for a city first");
    return;
  }

  if (note.trim() === "") {
    alert("Please write a mood note first");
    return;
  }

  let imageURL = "";

  if (imageInput && imageInput.files[0]) {
    imageURL = URL.createObjectURL(imageInput.files[0]);
  }

  const post = document.createElement("div");
  post.className = "mood-post";

  post.innerHTML = `
    <p><strong>Place:</strong> ${city}</p>
    <p><strong>Mood:</strong> ${mood}</p>
    <p><strong>Note:</strong> ${note}</p>
    ${imageURL ? `<img src="${imageURL}" class="mood-img">` : ""}
  `;

  document.getElementById("moodFeed").prepend(post);

  document.getElementById("note").value = "";

  if (imageInput) {
    imageInput.value = "";
  }
}