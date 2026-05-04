const element = document.querySelector(".elem");
// button uses class="btn" in HTML
const clickButton = document.querySelector(".btn");
const api = "https://icanhazdadjoke.com/";

const getJoke = async () => {
    try {
        const res = await fetch(api, {
            headers: {
                Accept: "application/json",
            },
        });
        const data = await res.json();
        console.log(data.joke);
       
        element.innerHTML = data.joke;

      
    } catch (error) {
        element.innerHTML = "Error: " + error;
        console.error(error);
    }
};


clickButton.addEventListener("click", getJoke);
