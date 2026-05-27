function showhero(name, image) {
    const heroContainer = document.createElement('div');
    heroContainer.classList.add('hero-container');
    const heroImage = document.createElement('img');
    heroImage.src = image;
    heroImage.alt = name;
    const heroName = document.createElement('p');
    heroName.textContent = name;
    heroContainer.appendChild(heroImage);
    heroContainer.appendChild(heroName);
    document.body.appendChild(heroContainer);
}

const heroes = [
    {
        name: "Airi",
        image: "https://example.com/airi-image.jpg"
    },
    {
        name: "Alice",
        image: "https://example.com/alice-image.jpg"
    },
    {
        name: "Mortos",
        image: "https://example.com/mortos-image.jpg"
    }
];