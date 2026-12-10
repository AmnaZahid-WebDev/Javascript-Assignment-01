let result = document.getElementById("result");

let choice = prompt(
    "Select a season:\n1. Summer\n2. Winter\n3. Autumn\n4. Spring\n5. Rainy\n6. Windy\n\nType season name:"
).toLowerCase();

if (choice == "summer") {
document.body.style.backgroundImage = "url('Assets/B1.jpg')";
    result.innerHTML = `
        <div class="container">
            <div class="card">

                <div class="image">
                    <img src="Assets/W1.jpg" alt="Summer Season">
                </div>

                <div class="content">
                    <h1>It's Summer Season</h1>
                    <p>
                        • Wishing you a summer full of sunshine, good food, and great company.
                        <br>
                        • Hope this season brings you rest, adventure, and plenty of sunny days.
                    </p>
                </div>

            </div>
        </div>
    `;

}

else if (choice == "winter") {
document.body.style.backgroundImage = "url('Assets/B2.jpg')";
    result.innerHTML = `
        <div class="container">
            <div class="card">

                <div class="image">
                    <img src="Assets/W2.jpg" alt="Winter Season">
                </div>

                <div class="content">
                    <h1>It's Winter Season</h1>
                    <p>
                        • Enjoy the beauty of chilly days and cozy nights.
                        <br>
                        • May your winter be filled with warmth and happiness.
                    </p>
                </div>

            </div>
        </div>
    `;

}

else if (choice == "autumn") {

    document.body.style.backgroundImage = "url('Assets/B3.jpg')";

    result.innerHTML = `
        <div class="container">
            <div class="card">

                <div class="image">
                    <img src="assets/W3.jpg" alt="Autumn Season">
                </div>

                <div class="content">
                    <h1>It's Autumn Season</h1>
                    <p>
                        • Enjoy the beautiful colors of falling leaves.
                        <br>
                        • May this season bring warmth and peaceful moments.
                    </p>
                </div>

            </div>
        </div>
    `;
}

else if (choice == "spring") {

    document.body.style.backgroundImage = "url('Assets/B4.jpg')";

    result.innerHTML = `
        <div class="container">
            <div class="card">

                <div class="image">
                    <img src="Assets/W4.webp" alt="Spring Season">
                </div>

                <div class="content">
                    <h1>It's Spring Season</h1>
                    <p>
                        • Enjoy the fresh air and beautiful blooming flowers.
                        <br>
                        • May this season bring new beginnings and happiness.
                    </p>
                </div>

            </div>
        </div>
    `;
}

else if (choice == "rainy") {

    document.body.style.backgroundImage = "url('Assets/B5.avif')";

    result.innerHTML = `
        <div class="container">
            <div class="card">

                <div class="image">
                    <img src="Assets/W5.avif" alt="Rainy Season">
                </div>

                <div class="content">
                    <h1>It's Rainy Season</h1>
                    <p>
                        • Enjoy the peaceful sound of raindrops.
                        <br>
                        • May the rain bring freshness and happiness.
                    </p>
                </div>

            </div>
        </div>
    `;
}

else if (choice == "windy") {

    document.body.style.backgroundImage = "url('Assets/B6.jpg')";

    result.innerHTML = `
        <div class="container">
            <div class="card">

                <div class="image">
                    <img src="Assets/W6.jpg" alt="Windy Season">
                </div>

                <div class="content">
                    <h1>It's Windy Season</h1>
                    <p>
                        • Feel the cool breeze and enjoy the fresh air.
                        <br>
                        • Let the gentle winds bring peace and happiness.
                    </p>
                </div>

            </div>
        </div>
    `;
}

else {
    alert("Please select a valid season");
}
