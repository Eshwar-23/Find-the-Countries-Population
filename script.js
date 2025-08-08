let searchInputele = document.getElementById('searchInput');
let resultCountriesele = document.getElementById("resultCountries");
let spinnerele = document.getElementById("spinner");
let searchInputvalue = "";
let countrieslist = [];

function createandappend(country) {
    
    let countryele = document.createElement("div");
    countryele.classList.add("country-card", "col-11", "col-md-5", "mr-auto", "d-flex", "flex-row");
    resultCountriesele.appendChild(countryele);

    let countryflagel = document.createElement("img");
    countryflagel.src = country.flag;
    countryflagel.classList.add("country-flag", "mt-auto", "mb-auto");
    countryele.appendChild(countryflagel);

    let countryInfoel = document.createElement("div");
    countryInfoel.classList.add("d-flex", "flex-column", "ml-4");
    countryele.appendChild(countryInfoel);

    let countrynameele = document.createElement("p");
    countrynameele.textContent = country.name;
    countrynameele.classList.add("country-name");
    countryInfoel.appendChild(countrynameele);

    let countrypopulationel = document.createElement("p");
    countrypopulationel.textContent = country.population;
    countrypopulationel.classList.add("country-population");
    countryInfoel.appendChild(countrypopulationel);
    
}

function displaysearchresults() {
    resultCountriesele.textContent = "";
    
    for (let country of countrieslist) {
        let countryname = country.name;

        if (countryname.includes(searchInputvalue)) {
            createandappend(country);
        }
    }
}

function getcontries() {
    let options = {
        method: "GET"
    };
    spinnerele.classList.remove("d-none");
    fetch("https://apis.ccbp.in/countries-data", options)
        .then(function(response) {
            return response.json();
        })
        .then(function(jsonData) {
            spinnerele.classList.add("d-none");
            countrieslist = jsonData;
            displaysearchresults();
        });
}

function onchangesearchinput(event) {
    searchInputvalue = event.target.value;
    displaysearchresults();
}

getcontries();
searchInputele.addEventListener("keydown", onchangesearchinput);