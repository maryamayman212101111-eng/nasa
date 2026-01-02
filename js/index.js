var launches =document.querySelector("#launches");
var todayInSpace=document.querySelector("#today-in-space");
var planets=document.querySelector("#planets");
var bt1=document.querySelector(".bt1");
var bt2=document.querySelector(".bt2");
var bt3=document.querySelector(".bt3");


function hideAll()
{
       launches.classList.add("hidden")
  planets.classList.add("hidden")
   todayInSpace.classList.add("hidden")
  
}


bt1.addEventListener("click",function(){
hideAll()
  todayInSpace.classList.remove("hidden")
})

bt2.addEventListener("click",function(){

  hideAll()
 launches.classList.remove("hidden")
  
})

bt3.addEventListener("click",function(){
hideAll()
 planets.classList.remove("hidden")
 
})


// todayApod
async function getTodayApod() {
    var response = await fetch("https://api.nasa.gov/planetary/apod?api_key=bDjb7mNR6auxKj6JEvdzPEou1eMNGYxAetgyyzeg")
    var data = await response.json()
    console.log("Today Apod:",data)
     console.log("Today Apod Date",data.date)
}

// all planets
async function getAllPlanets() {
    var response = await fetch("https://solar-system-opendata-proxy.vercel.app/api/planets")
    var data = await response.json()
    console.log("All Planets:",data)
    
}


// upcoming launch
async function getLaunchesProduction() {
    var response = await fetch("https://ll.thespacedevs.com/2.3.0/launches/upcoming")
    var data = await response.json()
    console.log("Production",data)
    
}


async function getLaunches() {
    var response = await fetch("https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10")
    var data = await response.json()
    console.log("Launches:",data)
    
}


async function display() {
  try{
    await getTodayApod()
    await getAllPlanets()
    await getLaunchesProduction()
    await getLaunches()
  }
  catch(error){
  console.log(error)
}
}
display()

listOfPlanets=[
  {
    name: "Mercury",
    image: "./images/mercury.png",
    description: "Mercury is the smallest planet in the Solar System and the closest to the Sun. Its orbit around the Sun takes 87.97 Earth days, the shortest of all the planets in the Solar System.",
    distance: "140.6M km",
    radius: "2439 km",
    mass: "3.30114 × 10^23 kg",
    density: "5.43 g/cm³",
    orbitalPeriod: "365.25 days",
    rotation: "24 hours",
    moons: "0",
    gravity: "9.8 m/s²",
    discoverer: "Known since antiquity",
    discoveryDate: "Ancient",
    bodyType: "Planet",
    volume: "1.08321×10¹² km³",
    facts: [
      "Mass: 3.30114 × 10^23 kg",
      "Surface gravity: 3.7 m/s²",
      "Density: 5.4291 g/cm³",
      "Axial tilt: 0.0352°"
    ],
    perihelion: "147.1M km",
    aphelion: "152.1M km",
    eccentricity: "0.0167",
    inclination: "0.00°",
    axialTilt: "23.44°",
    temp: "15°C",
    escape: "11.2 km/s"
  },
  {
    name: "Venus",
    image: "./images/venus.png",
    description: "Venus is the second planet from the Sun. It is named after the Roman goddess of love and beauty. As the second-brightest natural object in the night sky after the Moon, Venus can cast shadows.",
    distance: "227.9M km",
    radius: "6052 km",
    mass: "4.86747 × 10^24 kg",
    density: "5.24 g/cm³",
    orbitalPeriod: "688 days",
    rotation: "24.7 hours",
    moons: "0",
    gravity: "3.7 m/s²",
    discoverer: "Known since antiquity",
    discoveryDate: "Ancient",
    bodyType: "Planet",
    volume: "9.2843 × 10^11 km³",
    facts: [
      "Mass: 4.86747 × 10^24 kg",
      "Surface gravity: 8.87 m/s²",
      "Density: 5.243 g/cm³",
      "Axial tilt: 177.36"
    ],
    perihelion: "206.7M km",
    aphelion: "249.2M km",
    eccentricity: "0.0934",
    inclination: "1.85°",
    axialTilt: "25.19°",
    temp: "-63°C",
    escape: "5.03 km/s"
  },
  {
    name: "Earth",
    image: "./images/earth.png",
    description: "Earth is the third planet from the Sun and the only astronomical object known to harbor life...",
    distance: "149.6M km",
    radius: "6,371 km",
    mass: "5.97 × 10²⁴ kg",
    density: "5.51 g/cm³",
    orbitalPeriod: "365.25 days",
    rotation: "24 hours",
    moons: "1",
    gravity: "9.8 m/s²",
    discoverer: "Known since antiquity",
    discoveryDate: "Ancient",
    bodyType: "Planet",
    volume: "1.08321×10¹² km³",
    facts: [
      "Only known planet with liquid water",
      "Atmosphere contains 78% nitrogen",
      "Magnetic field protects from solar wind",
      "Formed 4.54 billion years ago"
    ],
    perihelion: "147.1M km",
    aphelion: "152.1M km",
    eccentricity: "0.0167",
    inclination: "0.00°",
    axialTilt: "23.44°",
    temp: "15°C",
    escape: "11.2 km/s"
  },
  {
    name: "Mars",
    image: "./images/mars.png",
    description: "Mars is the fourth planet from the Sun and the second-smallest planet in the Solar System. Named after the Roman god of war, it is often referred to as the Red Planet due to its reddish appearance.",
    distance: "227.9M km",
    radius: "3390 km",
    mass: "6.41712 × 10^23 kg",
    density: "3.93 g/cm³",
    orbitalPeriod: "687 days",
    rotation: "24.6 hours",
    moons: "2",
    gravity: "3.7 m/s²",
    discoverer: "Known since antiquity",
    discoveryDate: "Ancient time",
    bodyType: "Planet",
    volume: "1.6318×10¹¹ km³",
    facts: [
      "Mass: 6.41712 × 10^23 kg",
      "Surface gravity: 3.71 m/s²",
      "Density: 3.9341 g/cm³",
      "Axial tilt: 25.19°"
    ],
    perihelion: "206.7M km",
    aphelion: "249.2M km",
    eccentricity: "0.0934",
    inclination: "1.85°",
    axialTilt: "25.19°",
    temp: "-63°C",
    escape: "5.03 km/s"
  },
  {
    name: "Jupiter",
    image: "./images/jupiter.png",
    description: "Jupiter is the fifth planet from the Sun and the largest in the Solar System. It is a gas giant with a mass one-thousandth that of the Sun, but two-and-a-half times that of all the other planets combined.",
    distance: "149.6M km",
    radius: "69911 km",
    mass: "1.89819 × 10^27 kg",
    density: "1.33 g/cm³",
    orbitalPeriod: "365.25 days",
    rotation: "24 hours",
    moons: "97",
    gravity: "9.8 m/s²",
    discoverer: "Known since antiquity",
    discoveryDate: "Ancient",
    bodyType: "Planet",
    volume: "1.43128 × 10^15 km³",
    facts: [
      "Mass: 1.89819 × 10^27 kg",
      "Surface gravity: 24.79 m/s²",
      "Density: 1.3262 g/cm³",
      "Axial tilt: 3.12°"
    ],
    perihelion: "147.1M km",
    aphelion: "152.1M km",
    eccentricity: "0.0167",
    inclination: "0.00°",
    axialTilt: "23.44°",
    temp: "15°C",
    escape: "11.2 km/s"
  },
  {
    name: "Saturn",
    image: "./images/saturn.png",
    description: "Saturn is the sixth planet from the Sun and the second-largest in the Solar System. It is a gas giant with an average radius about nine times that of Earth, and is best known for its extensive ring system.",
    distance: "227.9M km",
    radius: "58232 km",
    mass: "5.68336 × 10^26 kg",
    density: "0.69 g/cm³",
    orbitalPeriod: "687 days",
    rotation: "24.6 hours",
    moons: "274",
    gravity: "10.44 m/s²",
    discoverer: "Known since antiquity",
    discoveryDate: "Ancient",
    bodyType: "Planet",
    volume: "8.2713 × 10^14 km³",
    facts: [
      "Mass: 5.68336 × 10^26 kg",
      "Surface gravity: 10.44 m/s²",
      "Density: 0.6871 g/cm³",
      "Axial tilt: 26.73°"
    ],
    perihelion: "206.7M km",
    aphelion: "249.2M km",
    eccentricity: "0.0934",
    inclination: "1.85°",
    axialTilt: "25.19°",
    temp: "-63°C",
    escape: "5.03 km/s"
  },
  {
    name: "Uranus",
    image: "./images/uranus.png",
    description: "Uranus is the seventh planet from the Sun. It has the third-largest planetary radius and fourth-largest planetary mass in the Solar System. Uranus is unique in that it rotates on its side.",
    distance: "227.9M km",
    radius: "25362 km",
    mass: "8.68127 × 10^25 kg",
    density: "1.27 g/cm³",
    orbitalPeriod: "687 days",
    rotation: "24.6 hours",
    moons: "29",
    gravity: "3.7 m/s²",
    discoverer: "Known since antiquity",
    discoveryDate: "Ancient",
    bodyType: "Planet",
    volume: "1.6318×10¹¹ km³",
    facts: [
      "Mass: 8.68127 × 10^25 kg",
      "Surface gravity: 8.87 m/s²",
      "Density: 1.27 g/cm³",
      "Axial tilt: 97.77°"
    ],
    perihelion: "206.7M km",
    aphelion: "249.2M km",
    eccentricity: "0.0934",
    inclination: "1.85°",
    axialTilt: "25.19°",
    temp: "-63°C",
    escape: "5.03 km/s"
  },
  {
    name: "Neptune",
    image: "./images/neptune.png",
    description: "Neptune is the eighth and farthest known planet from the Sun in the Solar System. It is the fourth-largest planet by diameter and the third-most-massive planet.",
    distance: "227.9M km",
    radius: "24622 km",
    mass: "1.02413 × 10^26 kg",
    density: "1.64 g/cm³",
    orbitalPeriod: "687 days",
    rotation: "24.6 hours",
    moons: "16",
    gravity: "3.7 m/s²",
    discoverer: "Known since antiquity",
    discoveryDate: "Ancient",
    bodyType: "Planet",
    volume: "1.6318×10¹¹ km³",
    facts: [
      "Mass: 1.02413 × 10^26 kg",
      "Surface gravity: 11.15 m/s²",
      "Density: 1.638 g/cm³",
      "Axial tilt: 28.3°"
    ],
    perihelion: "206.7M km",
    aphelion: "249.2M km",
    eccentricity: "0.0934",
    inclination: "1.85°",
    axialTilt: "25.19°",
    temp: "-63°C",
    escape: "5.03 km/s"
  },
 
];

var planetdetailimage = document.getElementById("planet-detail-image");
var planetdetailname = document.getElementById("planet-detail-name");
var planetdetaildescription = document.getElementById("planet-detail-description");
var planetdistance = document.getElementById("planet-distance");
var planetradius = document.getElementById("planet-radius");
var planetmass = document.getElementById("planet-mass");
var planetdensity = document.getElementById("planet-density");
var planetorbitalperiod = document.getElementById("planet-orbital-period");
var planetrotation = document.getElementById("planet-rotation");
var planetmoons = document.getElementById("planet-moons");
var planetgravity=document.getElementById("planet-gravity");
var planetdiscoverer = document.getElementById("planet-discoverer");
var planetdiscoverydate = document.getElementById("planet-discovery-date");
var planetbodytype=document.getElementById("planet-body-type");
var planetvolume = document.getElementById("planet-volume");
var planetfacts=document.getElementById("planet-facts");
var planetperihelion = document.getElementById("planet-perihelion");
var planetaphelion=document.getElementById("planet-aphelion");
var planeteccentricity = document.getElementById("planet-eccentricity");
var planetinclination = document.getElementById("planet-inclination");
var planetaxialtilt=document.getElementById("planet-axial-tilt");
var planettemp = document.getElementById("planet-temp");
var planetescape=document.getElementById("planet-escape");
var i;
var mercury=document.querySelector(".mercury")
var venus=document.querySelector(".venus")
var earth=document.querySelector(".earth")
var mars=document.querySelector(".mars")
var jupiter=document.querySelector(".jupiter")
var saturn=document.querySelector(".saturn")
var uranus=document.querySelector(".uranus")
var neptune=document.querySelector(".neptune")

function displayPlanets(i) {
  planetdetailname.innerText = listOfPlanets[i].name;
  planetdetaildescription.innerText = listOfPlanets[i].description;

  planetdetailimage.src = listOfPlanets[i].image;

  planetdistance.innerText = listOfPlanets[i].distance;
  planetradius.innerText = listOfPlanets[i].radius;
  planetmass.innerText = listOfPlanets[i].mass;
  planetdensity.innerText = listOfPlanets[i].density;
  planetorbitalperiod.innerText = listOfPlanets[i].orbitalPeriod;
  planetrotation.innerText = listOfPlanets[i].rotation;
  planetmoons.innerText = listOfPlanets[i].moons;
  planetgravity.innerText = listOfPlanets[i].gravity;
  planetdiscoverer.innerText = listOfPlanets[i].discoverer;
  planetdiscoverydate.innerText = listOfPlanets[i].discoveryDate;
  planetbodytype.innerText = listOfPlanets[i].bodyType;
  planetvolume.innerText = listOfPlanets[i].volume;

  // facts
  planetfacts.innerHTML = "";
  listOfPlanets[i].facts.forEach(fact => {
    planetfacts.innerHTML += `<li>${fact}</li>`;
  });
}

mercury.addEventListener("click", function () {
  displayPlanets(0);
});

venus.addEventListener("click", function () {
  displayPlanets(1);
});

earth.addEventListener("click", function () {
  displayPlanets(2);
});

mars.addEventListener("click", function () {
  displayPlanets(3);
});

jupiter.addEventListener("click", function () {
  displayPlanets(4);
});

saturn.addEventListener("click", function () {
  displayPlanets(5);
});

uranus.addEventListener("click", function () {
  displayPlanets(6);
});

neptune.addEventListener("click", function () {
  displayPlanets(7);
});