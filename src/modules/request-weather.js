export async function RequestWeather(location) {
    const API_KEY = "YKJSEKBXCLGDN4UC9RH8EHQJZ";

    try {
        const responce = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=${API_KEY}`);
        const weatherdata = await responce.json();
        
        const GetWeather = document.querySelector('.getWeather');
        GetWeather.remove();

        const main = document.querySelector("main");

       const weatherDiv = document.createElement("div");
       weatherDiv.classList.add("weather");

        const ConditionLabel = document.createElement("h2");
        ConditionLabel.textContent = "Condition"
        weatherDiv.appendChild(ConditionLabel);

        const Condition = document.createElement("h1");
        Condition.textContent = weatherdata.currentConditions.conditions;
        weatherDiv.appendChild(Condition);

        const TempLabel = document.createElement("h2");
        TempLabel.textContent = "Temperature"
        weatherDiv.appendChild(TempLabel);

        const Temp = document.createElement("h1");
        Temp.textContent = weatherdata.currentConditions.feelslike;
        weatherDiv.appendChild(Temp);

        const uvLabel = document.createElement("h2");
        uvLabel.textContent = "UV Index"
        weatherDiv.appendChild(uvLabel);

        const uv = document.createElement("h1");
        uv.textContent = weatherdata.currentConditions.uvindex;
        weatherDiv.appendChild(uv);

        main.appendChild(weatherDiv);
    }
    catch {
        return "Error";
    };
};