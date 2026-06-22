import "./style.css";

import { RequestWeather } from "./modules/request-weather";

const submit = document.querySelector("button");
submit.addEventListener("click", async() => {
    const input = document.querySelector("input");
    RequestWeather(input.value);
});

