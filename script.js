/* ==========================================
   DEVSHPERE - TASK 3 JAVASCRIPT
========================================== */


/* ==========================================
   MOBILE MENU
========================================== */

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("show");

    menuBtn.textContent =
        navMenu.classList.contains("show")
            ? "✕"
            : "☰";

});


/* Close menu after clicking link */

document.querySelectorAll("#navMenu a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("show");

        menuBtn.textContent = "☰";

    });

});


/* ==========================================
   DARK / LIGHT MODE
========================================== */

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {

        themeBtn.textContent = "☀️";

        showToast("Light mode enabled ☀️");

    } else {

        themeBtn.textContent = "🌙";

        showToast("Dark mode enabled 🌙");

    }

});


/* ==========================================
   IMAGE CAROUSEL
========================================== */

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let currentSlide = 0;


function showSlide(index) {

    slides.forEach(slide => {

        slide.classList.remove("active");

    });

    dots.forEach(dot => {

        dot.classList.remove("active");

    });


    slides[index].classList.add("active");

    dots[index].classList.add("active");

    currentSlide = index;

}


function nextSlide() {

    currentSlide++;

    if (currentSlide >= slides.length) {

        currentSlide = 0;

    }

    showSlide(currentSlide);

}


function previousSlide() {

    currentSlide--;

    if (currentSlide < 0) {

        currentSlide = slides.length - 1;

    }

    showSlide(currentSlide);

}


nextBtn.addEventListener("click", nextSlide);

prevBtn.addEventListener("click", previousSlide);


/* Dot navigation */

dots.forEach(dot => {

    dot.addEventListener("click", () => {

        const slideNumber =
            Number(dot.dataset.slide);

        showSlide(slideNumber);

    });

});


/* Automatic carousel */

setInterval(nextSlide, 5000);


/* ==========================================
   QUIZ
========================================== */

const questions = [

    {
        question: "Which language is used to style web pages?",
        answers: [
            "HTML",
            "CSS",
            "Python",
            "Java"
        ],
        correct: 1
    },

    {
        question: "Which method is used to fetch API data in JavaScript?",
        answers: [
            "fetch()",
            "getData()",
            "apiCall()",
            "requestData()"
        ],
        correct: 0
    },

    {
        question: "Which keyword declares a constant in JavaScript?",
        answers: [
            "var",
            "let",
            "const",
            "constant"
        ],
        correct: 2
    },

    {
        question: "Which CSS feature helps create responsive layouts?",
        answers: [
            "Media Queries",
            "Loops",
            "Functions",
            "Arrays"
        ],
        correct: 0
    },

    {
        question: "Which HTML tag is used to connect JavaScript?",
        answers: [
            "<css>",
            "<script>",
            "<javascript>",
            "<code>"
        ],
        correct: 1
    }

];


let questionIndex = 0;

let score = 0;

let answered = false;


const questionElement =
    document.getElementById("question");

const answersElement =
    document.getElementById("answers");

const questionNumber =
    document.getElementById("questionNumber");

const scoreText =
    document.getElementById("scoreText");

const progressBar =
    document.getElementById("progressBar");

const quizMessage =
    document.getElementById("quizMessage");

const nextQuestionBtn =
    document.getElementById("nextQuestion");


function loadQuestion() {

    answered = false;

    const current =
        questions[questionIndex];


    questionElement.textContent =
        current.question;


    questionNumber.textContent =
        `Question ${questionIndex + 1} / ${questions.length}`;


    scoreText.textContent =
        `Score: ${score}`;


    progressBar.style.width =
        `${((questionIndex + 1) / questions.length) * 100}%`;


    answersElement.innerHTML = "";


    current.answers.forEach((answer, index) => {

        const button =
            document.createElement("button");

        button.className = "answer";

        button.textContent = answer;

        button.addEventListener("click", () => {

            selectAnswer(index, button);

        });

        answersElement.appendChild(button);

    });


    quizMessage.textContent =
        "Choose the correct answer.";

    nextQuestionBtn.textContent =
        questionIndex === questions.length - 1
            ? "Finish Quiz ✓"
            : "Next →";

}


function selectAnswer(index, selectedButton) {

    if (answered) return;

    answered = true;


    const correctIndex =
        questions[questionIndex].correct;


    const buttons =
        document.querySelectorAll(".answer");


    buttons.forEach((button, buttonIndex) => {

        button.disabled = true;

        if (buttonIndex === correctIndex) {

            button.classList.add("correct");

        }

    });


    if (index === correctIndex) {

        score++;

        selectedButton.classList.add("correct");

        quizMessage.textContent =
            "Correct! 🎉 Great job.";

        showToast("Correct answer! 🎉");

    } else {

        selectedButton.classList.add("wrong");

        quizMessage.textContent =
            "Not quite! The correct answer is highlighted.";

        showToast("Try the next one! 💡");

    }


    scoreText.textContent =
        `Score: ${score}`;

}


nextQuestionBtn.addEventListener("click", () => {

    if (!answered) {

        showToast("Please select an answer first!");

        return;

    }


    if (questionIndex < questions.length - 1) {

        questionIndex++;

        loadQuestion();

    } else {

        finishQuiz();

    }

});


function finishQuiz() {

    const percentage =
        Math.round(
            (score / questions.length) * 100
        );


    questionElement.textContent =
        `Quiz Completed! 🎉`;


    answersElement.innerHTML = `
        <div style="
            grid-column:1/-1;
            text-align:center;
            padding:30px;
        ">
            <div style="font-size:60px;">🏆</div>

            <h2>
                ${score} / ${questions.length}
            </h2>

            <p>
                You scored ${percentage}%.
            </p>
        </div>
    `;


    questionNumber.textContent =
        "Completed";

    quizMessage.textContent =
        "Amazing! Keep learning and building.";

    nextQuestionBtn.textContent =
        "Restart Quiz ↻";


    nextQuestionBtn.onclick =
        restartQuiz;


    progressBar.style.width = "100%";

    showToast(`Quiz finished: ${percentage}% 🏆`);

}


function restartQuiz() {

    questionIndex = 0;

    score = 0;

    nextQuestionBtn.onclick = null;

    loadQuestion();

}


/* Start quiz */

loadQuestion();


/* ==========================================
   WEATHER API
========================================== */

const cityInput =
    document.getElementById("cityInput");

const weatherBtn =
    document.getElementById("weatherBtn");

const weatherResult =
    document.getElementById("weatherResult");


/*
   Open-Meteo API is used here.
   It does not require an API key.
*/


async function getWeather() {

    const city =
        cityInput.value.trim();


    if (city === "") {

        showToast("Please enter a city name.");

        return;

    }


    weatherResult.innerHTML = `
        <div class="weather-icon">⏳</div>

        <div>
            <h3>Loading...</h3>
            <p>Fetching live weather data.</p>
        </div>
    `;


    try {

        /* STEP 1:
           Convert city name to coordinates
        */

        const geoResponse =
            await fetch(
                `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
            );


        const geoData =
            await geoResponse.json();


        if (!geoData.results ||
            geoData.results.length === 0) {

            throw new Error(
                "City not found"
            );

        }


        const location =
            geoData.results[0];


        /* STEP 2:
           Get weather using coordinates
        */

        const weatherResponse =
            await fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`
            );


        const weatherData =
            await weatherResponse.json();


        const current =
            weatherData.current;


        /* STEP 3:
           Display data
        */

        const weatherInfo =
            getWeatherInfo(
                current.weather_code
            );


        weatherResult.innerHTML = `

            <div class="weather-icon">
                ${weatherInfo.icon}
            </div>

            <div>

                <h3>
                    ${location.name},
                    ${location.country_code}
                </h3>

                <p>
                    ${weatherInfo.text}
                </p>

                <p>
                    🌡️ ${current.temperature_2m}°C
                    &nbsp; | &nbsp;
                    💧 ${current.relative_humidity_2m}%
                    &nbsp; | &nbsp;
                    💨 ${current.wind_speed_10m} km/h
                </p>

            </div>
        `;


        showToast(
            `Weather loaded for ${location.name} 🌤️`
        );


    } catch (error) {

        weatherResult.innerHTML = `

            <div class="weather-icon">
                ❌
            </div>

            <div>

                <h3>
                    Unable to find weather
                </h3>

                <p>
                    Please check the city name and try again.
                </p>

            </div>
        `;

        showToast("Something went wrong.");

        console.error(error);

    }

}


/* Weather code converter */

function getWeatherInfo(code) {

    if (code === 0) {

        return {
            icon: "☀️",
            text: "Clear sky"
        };

    }

    if (code >= 1 && code <= 3) {

        return {
            icon: "🌤️",
            text: "Partly cloudy"
        };

    }

    if (code >= 45 && code <= 48) {

        return {
            icon: "🌫️",
            text: "Foggy"
        };

    }

    if (code >= 51 && code <= 67) {

        return {
            icon: "🌧️",
            text: "Rain"
        };

    }

    if (code >= 71 && code <= 77) {

        return {
            icon: "❄️",
            text: "Snow"
        };

    }

    if (code >= 80 && code <= 82) {

        return {
            icon: "🌦️",
            text: "Rain showers"
        };

    }

    if (code >= 95) {

        return {
            icon: "⛈️",
            text: "Thunderstorm"
        };

    }


    return {
        icon: "🌍",
        text: "Current weather"
    };

}


weatherBtn.addEventListener(
    "click",
    getWeather
);


/* Press Enter in search box */

cityInput.addEventListener(
    "keypress",
    (event) => {

        if (event.key === "Enter") {

            getWeather();

        }

    }
);


/* ==========================================
   TOAST NOTIFICATION
========================================== */

function showToast(message) {

    const toast =
        document.getElementById("toast");


    toast.textContent = message;

    toast.classList.add("show");


    setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


/* ==========================================
   SCROLL REVEAL EFFECT
========================================== */

const revealElements =
    document.querySelectorAll(
        ".feature-card, .quiz-card, .weather-card"
    );


const observer =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        },
        {
            threshold: 0.15
        }
    );


revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(30px)";

    element.style.transition =
        "0.7s ease";

    observer.observe(element);

});


console.log(
    "DevSphere Task 3 loaded successfully 🚀"
);