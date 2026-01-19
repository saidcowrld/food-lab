const menuData = [
    // Main dishes
    {
        name: "Pizza Classic",
        category: "main",
        description: "Classic pizza with cheese and tomato sauce",
        price: "$12",
        image: "images/pizza.jpg"
    },
    {
        name: "Pasta Classic",
        category: "main",
        description: "Italian pasta with creamy sauce",
        price: "$10",
        image: "images/pasta.jpg"
    },
    {
        name: "Burger Classic",
        category: "main",
        description: "Beef burger with fresh vegetables",
        price: "$9",
        image: "images/burger.jpg"
    },
    {
        name: "Steak Classic",
        category: "main",
        description: "Grilled beef steak",
        price: "$18",
        image: "images/steak.jpg"
    },
    {
        name: "Fried Chicken Classic",
        category: "main",
        description: "Crispy fried chicken",
        price: "$11",
        image: "images/chicken.jpg"
    },
    {
        name: "Classic Sandwich",
        category: "main",
        description: "Sandwich with cheese and ham",
        price: "$7",
        image: "images/sandwich.jpg"
    },

    // Drinks
    {
        name: "Black Tea",
        category: "drinks",
        description: "Hot black tea",
        price: "$3",
        image: "images/black-tea.jpg"
    },
    {
        name: "Green Tea",
        category: "drinks",
        description: "Hot green tea",
        price: "$3",
        image: "images/green-tea.jpg"
    },
    {
        name: "Cola",
        category: "drinks",
        description: "Cold Coca-Cola",
        price: "$4",
        image: "images/cola.jpg"
    },
    {
        name: "Fanta",
        category: "drinks",
        description: "Orange soda",
        price: "$4",
        image: "images/fanta.jpg"
    },
    {
        name: "Sprite",
        category: "drinks",
        description: "Lemon soda",
        price: "$4",
        image: "images/sprite.jpg"
    },
    {
        name: "Water",
        category: "drinks",
        description: "Still water",
        price: "$2",
        image: "images/water.jpg"
    },
    {
        name: "Apple Juice",
        category: "drinks",
        description: "Fresh apple juice",
        price: "$4",
        image: "images/apple-juice.jpg"
    },
    {
        name: "Orange Juice",
        category: "drinks",
        description: "Fresh orange juice",
        price: "$4",
        image: "images/orange-juice.jpg"
    },

    // Desserts
    {
        name: "Pancake",
        category: "desserts",
        description: "Sweet pancakes with syrup",
        price: "$6",
        image: "images/pancake.jpg"
    },
    {
        name: "Cupcake",
        category: "desserts",
        description: "Soft cupcake",
        price: "$5",
        image: "images/cupcake.jpg"
    },
    {
        name: "Cherry Pie",
        category: "desserts",
        description: "Pie with cherry filling",
        price: "$6",
        image: "images/cherry-pie.jpg"
    },
    {
        name: "Waffles",
        category: "desserts",
        description: "Crispy waffles",
        price: "$6",
        image: "images/waffles.jpg"
    },
    {
        name: "Vanilla Cake",
        category: "desserts",
        description: "Small vanilla cake",
        price: "$5",
        image: "images/vanilla-cake.jpg"
    }
];


// ELEMENTS
const menuItems = document.getElementById("menuItems");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".categories button");
const orderForm = document.getElementById("orderForm");

// DISPLAY MENU 
function displayMenu(items) {
    menuItems.innerHTML = "";

    items.forEach(item => {
        const div = document.createElement("div");
        div.classList.add("menu-item");

        div.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
            <div class="menu-item-content">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="price">${item.price}</div>
            </div>
        `;

        menuItems.appendChild(div);
    });
}

displayMenu(menuData);

// CATEGORY FILTER
categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        const category = button.dataset.category;

        if (category === "all") {
            displayMenu(menuData);
        } else {
            const filtered = menuData.filter(item => item.category === category);
            displayMenu(filtered);
        }
    });
});

// SEARCH
searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();

    const filtered = menuData.filter(item =>
        item.name.toLowerCase().includes(value)
    );

    displayMenu(filtered);
});

// ORDER FORM
orderForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you! Our manager will contact you.");
    orderForm.reset();
});
