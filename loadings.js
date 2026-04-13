const loadNavbar = () => {
    fetch('../navbar.html')
    .then(response => response.text())
    .then(data => 
        document.getElementById('navbar-mainpage').innerHTML = data
    );
}

const loadCarousel = () => {
    fetch('../carousel.html')
    .then(response => response.text())
    .then(data => 
        document.getElementById('carousel-mainpage').innerHTML = data
    );
}

const loadMinicards = () => {
    fetch('../minicard.html')
    .then(response => response.text())
    .then(data =>{
        let allMinicards = '';
        for(let i = 0; i < 5; i++) {
            allMinicards += data;
        }
        document.getElementById('minicards-mainpage').innerHTML = allMinicards
    });
}

const loadBigcards = () => {
    fetch('../bigcard.html')
    .then(response => response.text())
    .then(data =>{
        let allBigcards = '';
        for(let i = 0; i < 3; i++) {
            allBigcards += data;
        }
        document.getElementById('bigcards-mainpage').innerHTML = allBigcards
        document.getElementById('bigcards-mainpage2').innerHTML = allBigcards

    });
}

document.addEventListener('DOMContentLoaded', loadNavbar);
document.addEventListener('DOMContentLoaded', loadCarousel);
document.addEventListener('DOMContentLoaded', loadMinicards);
document.addEventListener('DOMContentLoaded', loadBigcards);