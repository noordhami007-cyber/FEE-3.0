const recipes = [
  {
    id: 1,
    name: "Butter Chicken",
    categories: ["Dinner", "Non-Vegetarian"],
    cuisine: "Indian",
    cookingTime: "40 min",
    servings: 4,
    budget: 450,
    difficulty: "Medium",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=1200&q=80",
    ingredients: [
      { name: "Chicken", quantity: "500 g" },
      { name: "Butter", quantity: "50 g" },
      { name: "Tomatoes", quantity: "3" },
      { name: "Onion", quantity: "1" },
      { name: "Heavy Cream", quantity: "100 ml" },
      { name: "Ginger-Garlic Paste", quantity: "2 tbsp" },
      { name: "Garam Masala", quantity: "1 tsp" },
      { name: "Red Chili Powder", quantity: "1 tsp" },
      { name: "Salt", quantity: "1 tsp" }
    ],
    instructions: [
      "Marinate the chicken with yogurt, chili powder, garam masala and salt.",
      "Heat butter in a pan and cook the chicken until lightly browned.",
      "In another pan, sauté onion and ginger-garlic paste.",
      "Add chopped tomatoes and cook until soft.",
      "Blend the tomato mixture into a smooth sauce.",
      "Add the sauce to the chicken and simmer for 10 minutes.",
      "Add cream and garam masala and cook for another 5 minutes.",
      "Serve hot with rice or naan."
    ]
  },

  {
    id: 2,
    name: "Paneer Tikka",
    categories: ["Snacks", "Vegetarian", "High Protein"],
    cuisine: "Indian",
    cookingTime: "30 min",
    servings: 3,
    budget: 300,
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=1200&q=80",
    ingredients: [
      { name: "Paneer", quantity: "250 g" },
      { name: "Capsicum", quantity: "1" },
      { name: "Onion", quantity: "1" },
      { name: "Yogurt", quantity: "100 g" },
      { name: "Red Chili Powder", quantity: "1 tsp" },
      { name: "Turmeric", quantity: "1/2 tsp" },
      { name: "Garam Masala", quantity: "1 tsp" },
      { name: "Lemon Juice", quantity: "1 tbsp" },
      { name: "Salt", quantity: "1/2 tsp" }
    ],
    instructions: [
      "Cut paneer, onion and capsicum into medium-sized pieces.",
      "Mix yogurt with all spices and lemon juice.",
      "Add paneer and vegetables to the marinade.",
      "Let everything marinate for 30 minutes.",
      "Place the pieces on skewers.",
      "Grill or pan-fry until lightly charred.",
      "Serve hot with mint chutney."
    ]
  },

  {
    id: 3,
    name: "Vegetable Fried Rice",
    categories: ["Lunch", "Vegetarian", "Quick"],
    cuisine: "Chinese",
    cookingTime: "25 min",
    servings: 3,
    budget: 180,
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=1200&q=80",
    ingredients: [
      { name: "Cooked Rice", quantity: "3 cups" },
      { name: "Carrot", quantity: "1" },
      { name: "Capsicum", quantity: "1" },
      { name: "Green Peas", quantity: "1/2 cup" },
      { name: "Onion", quantity: "1" },
      { name: "Garlic", quantity: "1 tbsp" },
      { name: "Soy Sauce", quantity: "2 tbsp" },
      { name: "Cooking Oil", quantity: "2 tbsp" },
      { name: "Black Pepper", quantity: "1/2 tsp" }
    ],
    instructions: [
      "Heat oil in a large wok.",
      "Add garlic and onion and sauté for 2 minutes.",
      "Add carrot, capsicum and peas.",
      "Stir-fry the vegetables for 4–5 minutes.",
      "Add cooked rice.",
      "Pour in soy sauce and add black pepper.",
      "Mix everything well and cook for 3 minutes.",
      "Serve hot."
    ]
  },

  {
    id: 4,
    name: "Creamy Tomato Pasta",
    categories: ["Lunch", "Dinner", "Vegetarian", "Quick"],
    cuisine: "Italian",
    cookingTime: "30 min",
    servings: 2,
    budget: 220,
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=80",
    ingredients: [
      { name: "Pasta", quantity: "200 g" },
      { name: "Tomato Sauce", quantity: "1 cup" },
      { name: "Onion", quantity: "1" },
      { name: "Garlic", quantity: "1 tbsp" },
      { name: "Heavy Cream", quantity: "100 ml" },
      { name: "Parmesan Cheese", quantity: "50 g" },
      { name: "Olive Oil", quantity: "1 tbsp" },
      { name: "Oregano", quantity: "1 tsp" },
      { name: "Chili Flakes", quantity: "1/2 tsp" }
    ],
    instructions: [
      "Boil pasta according to the package instructions.",
      "Heat olive oil and sauté onion and garlic.",
      "Add tomato sauce and cook for 5 minutes.",
      "Add cream and mix well.",
      "Add cooked pasta to the sauce.",
      "Season with oregano and chili flakes.",
      "Top with parmesan cheese and serve."
    ]
  },

  {
    id: 5,
    name: "Classic Pancakes",
    categories: ["Breakfast", "Vegetarian", "Quick"],
    cuisine: "American",
    cookingTime: "20 min",
    servings: 2,
    budget: 150,
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1200&q=80",
    ingredients: [
      { name: "All-Purpose Flour", quantity: "1 cup" },
      { name: "Milk", quantity: "3/4 cup" },
      { name: "Egg", quantity: "1" },
      { name: "Sugar", quantity: "2 tbsp" },
      { name: "Butter", quantity: "2 tbsp" },
      { name: "Baking Powder", quantity: "1 tsp" },
      { name: "Salt", quantity: "1/4 tsp" }
    ],
    instructions: [
      "Mix flour, sugar, baking powder and salt.",
      "Add milk and egg and whisk until combined.",
      "Heat a lightly buttered pan.",
      "Pour a small amount of batter onto the pan.",
      "Cook until bubbles appear on the surface.",
      "Flip and cook the other side.",
      "Serve with syrup or fresh fruit."
    ]
  },

  {
    id: 6,
    name: "Grilled Chicken",
    categories: ["Healthy", "High Protein", "Quick", "Non-Vegetarian"],
    cuisine: "American",
    cookingTime: "30 min",
    servings: 2,
    budget: 280,
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=1200&q=80",
    ingredients: [
      { name: "Chicken Breast", quantity: "2 pieces" },
      { name: "Olive Oil", quantity: "2 tbsp" },
      { name: "Lemon Juice", quantity: "1 tbsp" },
      { name: "Garlic", quantity: "1 tbsp" },
      { name: "Oregano", quantity: "1 tsp" },
      { name: "Black Pepper", quantity: "1/2 tsp" },
      { name: "Salt", quantity: "1/2 tsp" }
    ],
    instructions: [
      "Mix olive oil, lemon juice, garlic and seasonings.",
      "Coat the chicken breasts with the marinade.",
      "Let the chicken rest for at least 20 minutes.",
      "Heat a grill or grill pan.",
      "Cook chicken for 6–8 minutes per side.",
      "Ensure the chicken is cooked through.",
      "Rest for 5 minutes before serving."
    ]
  },

  {
    id: 7,
    name: "Greek Salad",
    categories: ["Healthy", "Vegetarian", "Quick"],
    cuisine: "Greek",
    cookingTime: "10 min",
    servings: 2,
    budget: 180,
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=80",
    ingredients: [
      { name: "Cucumber", quantity: "1" },
      { name: "Tomatoes", quantity: "2" },
      { name: "Red Onion", quantity: "1/2" },
      { name: "Feta Cheese", quantity: "100 g" },
      { name: "Olives", quantity: "1/2 cup" },
      { name: "Olive Oil", quantity: "2 tbsp" },
      { name: "Lemon Juice", quantity: "1 tbsp" },
      { name: "Black Pepper", quantity: "1/4 tsp" }
    ],
    instructions: [
      "Chop cucumber, tomatoes and onion.",
      "Add vegetables and olives to a bowl.",
      "Crumble feta cheese over the vegetables.",
      "Drizzle with olive oil and lemon juice.",
      "Season with black pepper.",
      "Toss gently and serve."
    ]
  },

  {
    id: 8,
    name: "Chicken Biryani",
    categories: ["Dinner", "Lunch", "Non-Vegetarian"],
    cuisine: "Indian",
    cookingTime: "60 min",
    servings: 4,
    budget: 500,
    difficulty: "Hard",
    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/A_picture_of_chicken_biryani.jpg",
    ingredients: [
      { name: "Chicken", quantity: "500 g" },
      { name: "Basmati Rice", quantity: "2 cups" },
      { name: "Onion", quantity: "2" },
      { name: "Tomatoes", quantity: "2" },
      { name: "Yogurt", quantity: "1/2 cup" },
      { name: "Ginger-Garlic Paste", quantity: "2 tbsp" },
      { name: "Biryani Masala", quantity: "2 tbsp" },
      { name: "Mint", quantity: "1/4 cup" },
      { name: "Coriander", quantity: "1/4 cup" },
      { name: "Cooking Oil", quantity: "3 tbsp" },
      { name: "Salt", quantity: "1 tsp" }
    ],
    instructions: [
      "Marinate chicken with yogurt, ginger-garlic paste and biryani masala.",
      "Wash and partially cook the basmati rice.",
      "Fry sliced onions until golden.",
      "Cook marinated chicken with tomatoes.",
      "Layer rice over the chicken.",
      "Add fried onions, mint and coriander.",
      "Cover and cook on low heat for 20 minutes.",
      "Gently mix and serve."
    ]
  },

  {
    id: 9,
    name: "Vegetable Sandwich",
    categories: ["Breakfast", "Snacks", "Vegetarian", "Quick"],
    cuisine: "American",
    cookingTime: "10 min",
    servings: 2,
    budget: 120,
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=1200&q=80",
    ingredients: [
      { name: "Bread", quantity: "4 slices" },
      { name: "Tomato", quantity: "1" },
      { name: "Cucumber", quantity: "1/2" },
      { name: "Onion", quantity: "1/2" },
      { name: "Cheese", quantity: "2 slices" },
      { name: "Butter", quantity: "1 tbsp" },
      { name: "Black Pepper", quantity: "1/4 tsp" },
      { name: "Salt", quantity: "1/4 tsp" }
    ],
    instructions: [
      "Spread butter on the bread slices.",
      "Slice tomato, cucumber and onion.",
      "Place vegetables and cheese on the bread.",
      "Season with salt and pepper.",
      "Close the sandwich.",
      "Toast if desired and serve."
    ]
  },

  {
    id: 10,
    name: "Chocolate Brownie",
    categories: ["Dessert", "Vegetarian"],
    cuisine: "American",
    cookingTime: "40 min",
    servings: 8,
    budget: 300,
    difficulty: "Medium",
    image:
      "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=1200&q=80",
    ingredients: [
      { name: "All-Purpose Flour", quantity: "1 cup" },
      { name: "Cocoa Powder", quantity: "1/2 cup" },
      { name: "Sugar", quantity: "1 cup" },
      { name: "Butter", quantity: "100 g" },
      { name: "Eggs", quantity: "2" },
      { name: "Dark Chocolate", quantity: "100 g" },
      { name: "Vanilla Extract", quantity: "1 tsp" },
      { name: "Salt", quantity: "1/4 tsp" }
    ],
    instructions: [
      "Preheat the oven to 180°C.",
      "Melt butter and dark chocolate together.",
      "Whisk eggs, sugar and vanilla.",
      "Add the melted chocolate mixture.",
      "Fold in flour, cocoa powder and salt.",
      "Pour the batter into a lined baking pan.",
      "Bake for approximately 25–30 minutes.",
      "Cool before cutting into squares."
    ]
  },

  {
    id: 11,
    name: "Chicken Tacos",
    categories: ["Dinner", "Non-Vegetarian", "Quick"],
    cuisine: "Mexican",
    cookingTime: "30 min",
    servings: 3,
    budget: 320,
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=1200&q=80",
    ingredients: [
      { name: "Chicken", quantity: "300 g" },
      { name: "Taco Shells", quantity: "6" },
      { name: "Onion", quantity: "1" },
      { name: "Capsicum", quantity: "1" },
      { name: "Cheddar Cheese", quantity: "100 g" },
      { name: "Tomato", quantity: "1" },
      { name: "Lime Juice", quantity: "1 tbsp" },
      { name: "Chili Powder", quantity: "1 tsp" },
      { name: "Cumin", quantity: "1/2 tsp" }
    ],
    instructions: [
      "Cut chicken into small pieces.",
      "Season with chili powder, cumin and salt.",
      "Cook chicken in a hot pan.",
      "Add onion and capsicum.",
      "Cook until vegetables are tender.",
      "Warm the taco shells.",
      "Fill shells with chicken mixture.",
      "Top with tomato, cheese and lime juice."
    ]
  },

  {
    id: 12,
    name: "Margherita Pizza",
    categories: ["Snacks", "Lunch", "Vegetarian"],
    cuisine: "Italian",
    cookingTime: "35 min",
    servings: 2,
    budget: 280,
    difficulty: "Medium",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1200&q=80",
    ingredients: [
      { name: "Pizza Dough", quantity: "1 ball" },
      { name: "Tomato Sauce", quantity: "1/2 cup" },
      { name: "Mozzarella Cheese", quantity: "150 g" },
      { name: "Fresh Basil", quantity: "1/4 cup" },
      { name: "Olive Oil", quantity: "1 tbsp" },
      { name: "Salt", quantity: "1/4 tsp" }
    ],
    instructions: [
      "Preheat the oven to 220°C.",
      "Roll the pizza dough into a round shape.",
      "Spread tomato sauce over the dough.",
      "Add mozzarella cheese.",
      "Bake for 12–15 minutes.",
      "Top with fresh basil.",
      "Drizzle with olive oil and serve."
    ]
  },

  {
    id: 13,
    name: "Avocado Toast",
    categories: ["Breakfast", "Healthy", "Vegetarian", "Quick"],
    cuisine: "American",
    cookingTime: "10 min",
    servings: 2,
    budget: 200,
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=1200&q=80",
    ingredients: [
      { name: "Bread", quantity: "2 slices" },
      { name: "Avocado", quantity: "1" },
      { name: "Lemon Juice", quantity: "1 tsp" },
      { name: "Chili Flakes", quantity: "1/4 tsp" },
      { name: "Black Pepper", quantity: "1/4 tsp" },
      { name: "Salt", quantity: "1/4 tsp" }
    ],
    instructions: [
      "Toast the bread until golden.",
      "Mash the avocado with lemon juice.",
      "Spread avocado over the toast.",
      "Season with salt and pepper.",
      "Sprinkle chili flakes on top.",
      "Serve immediately."
    ]
  },

  {
    id: 14,
    name: "Thai Vegetable Noodles",
    categories: ["Lunch", "Snacks", "Vegetarian", "Quick"],
    cuisine: "Thai",
    cookingTime: "25 min",
    servings: 2,
    budget: 220,
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=1200&q=80",
    ingredients: [
      { name: "Noodles", quantity: "200 g" },
      { name: "Carrot", quantity: "1" },
      { name: "Bell Pepper", quantity: "1" },
      { name: "Broccoli", quantity: "1 cup" },
      { name: "Soy Sauce", quantity: "2 tbsp" },
      { name: "Peanut Butter", quantity: "1 tbsp" },
      { name: "Garlic", quantity: "1 tsp" },
      { name: "Sesame Oil", quantity: "1 tsp" }
    ],
    instructions: [
      "Cook noodles according to package instructions.",
      "Stir-fry garlic and vegetables.",
      "Mix soy sauce and peanut butter.",
      "Add noodles to the vegetables.",
      "Pour over the sauce.",
      "Toss everything together.",
      "Finish with sesame oil and serve."
    ]
  },

  {
    id: 15,
    name: "Mango Smoothie",
    categories: ["Breakfast", "Healthy", "Vegetarian", "Quick"],
    cuisine: "Indian",
    cookingTime: "5 min",
    servings: 2,
    budget: 140,
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=1200&q=80",
    ingredients: [
      { name: "Mango", quantity: "1 large" },
      { name: "Milk", quantity: "1 cup" },
      { name: "Yogurt", quantity: "1/2 cup" },
      { name: "Honey", quantity: "1 tbsp" },
      { name: "Ice Cubes", quantity: "1 cup" }
    ],
    instructions: [
      "Peel and chop the mango.",
      "Add mango, milk and yogurt to a blender.",
      "Add honey and ice.",
      "Blend until smooth.",
      "Pour into glasses and serve chilled."
    ]
  },

  {
    id: 16,
    name: "Chocolate Chip Cookies",
    categories: ["Dessert", "Vegetarian"],
    cuisine: "American",
    cookingTime: "25 min",
    servings: 12,
    budget: 260,
    difficulty: "Medium",
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1200&q=80",
    ingredients: [
      { name: "All-Purpose Flour", quantity: "1.5 cups" },
      { name: "Butter", quantity: "100 g" },
      { name: "Brown Sugar", quantity: "3/4 cup" },
      { name: "White Sugar", quantity: "1/4 cup" },
      { name: "Egg", quantity: "1" },
      { name: "Vanilla Extract", quantity: "1 tsp" },
      { name: "Chocolate Chips", quantity: "1 cup" },
      { name: "Baking Soda", quantity: "1/2 tsp" },
      { name: "Salt", quantity: "1/4 tsp" }
    ],
    instructions: [
      "Preheat the oven to 180°C.",
      "Cream butter and both sugars together.",
      "Add egg and vanilla and mix well.",
      "Add flour, baking soda and salt.",
      "Fold in chocolate chips.",
      "Place spoonfuls of dough on a baking tray.",
      "Bake for 10–12 minutes.",
      "Cool before serving."
    ]
  },

  {
    id: 17,
    name: "Rajma Chawal",
    categories: ["Lunch", "Dinner", "Healthy", "Vegetarian", "High Protein"],
    cuisine: "Indian",
    cookingTime: "45 min",
    servings: 4,
    budget: 240,
    difficulty: "Medium",
    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Rajma_chawal.jpg",
    ingredients: [
      { name: "Rajma", quantity: "1.5 cups" },
      { name: "Basmati Rice", quantity: "2 cups" },
      { name: "Onion", quantity: "2" },
      { name: "Tomatoes", quantity: "3" },
      { name: "Ginger-Garlic Paste", quantity: "1 tbsp" },
      { name: "Cumin", quantity: "1 tsp" },
      { name: "Turmeric", quantity: "1/2 tsp" },
      { name: "Red Chili Powder", quantity: "1 tsp" },
      { name: "Coriander Powder", quantity: "1 tsp" },
      { name: "Garam Masala", quantity: "1 tsp" },
      { name: "Cooking Oil", quantity: "2 tbsp" },
      { name: "Salt", quantity: "1 tsp" }
    ],
    instructions: [
      "Soak rajma overnight and pressure cook until soft.",
      "Heat oil and sauté cumin and chopped onions.",
      "Add ginger-garlic paste and cook for 1–2 minutes.",
      "Add chopped tomatoes and all the spices.",
      "Cook until the masala becomes thick.",
      "Add cooked rajma and mix well.",
      "Add some water and simmer for 15–20 minutes.",
      "Serve hot with steamed basmati rice."
    ]
  },

  {
    id: 18,
    name: "Aloo Paratha",
    categories: ["Breakfast", "Vegetarian"],
    cuisine: "Indian",
    cookingTime: "35 min",
    servings: 4,
    budget: 160,
    difficulty: "Medium",
    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Aloo_paratha_with_butter.jpg",
    ingredients: [
      { name: "Wheat Flour", quantity: "2 cups" },
      { name: "Potatoes", quantity: "3 medium" },
      { name: "Onion", quantity: "1" },
      { name: "Green Chili", quantity: "1" },
      { name: "Fresh Coriander", quantity: "2 tbsp" },
      { name: "Cumin", quantity: "1/2 tsp" },
      { name: "Red Chili Powder", quantity: "1/2 tsp" },
      { name: "Garam Masala", quantity: "1/2 tsp" },
      { name: "Salt", quantity: "1 tsp" },
      { name: "Ghee", quantity: "3 tbsp" }
    ],
    instructions: [
      "Mix wheat flour with water and salt to make a soft dough.",
      "Boil the potatoes, peel them and mash them well.",
      "Add onion, green chili, coriander and spices.",
      "Stuff the dough with the potato filling.",
      "Seal and gently roll into a round paratha.",
      "Cook on a hot tawa on both sides.",
      "Apply ghee and cook until golden.",
      "Serve hot with yogurt, pickle or butter."
    ]
  },

  {
    id: 19,
    name: "Dal Tadka",
    categories: ["Lunch", "Dinner", "Healthy", "Vegetarian", "High Protein"],
    cuisine: "Indian",
    cookingTime: "35 min",
    servings: 4,
    budget: 150,
    difficulty: "Easy",
    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Dal_Tadka-Delhi.jpg",
    ingredients: [
      { name: "Yellow Dal", quantity: "1 cup" },
      { name: "Onion", quantity: "1" },
      { name: "Tomatoes", quantity: "2" },
      { name: "Garlic", quantity: "4 cloves" },
      { name: "Green Chili", quantity: "1" },
      { name: "Turmeric", quantity: "1/2 tsp" },
      { name: "Cumin", quantity: "1 tsp" },
      { name: "Red Chili Powder", quantity: "1/2 tsp" },
      { name: "Ghee", quantity: "2 tbsp" },
      { name: "Fresh Coriander", quantity: "2 tbsp" },
      { name: "Salt", quantity: "1 tsp" }
    ],
    instructions: [
      "Wash the dal thoroughly.",
      "Pressure cook the dal with turmeric, salt and water until soft.",
      "Heat ghee and add cumin seeds.",
      "Add garlic and green chili.",
      "Add chopped onion and cook until golden.",
      "Add tomatoes and red chili powder.",
      "Cook until tomatoes become soft.",
      "Add cooked dal and simmer for 5–10 minutes.",
      "Garnish with fresh coriander."
    ]
  },

  {
    id: 20,
    name: "Chole Bhature",
    categories: ["Lunch", "Dinner", "Vegetarian", "High Protein"],
    cuisine: "Indian",
    cookingTime: "60 min",
    servings: 4,
    budget: 220,
    difficulty: "Hard",
    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Chole_Bhature-Noida-UP-SP002.jpg",
    ingredients: [
      { name: "Chickpeas", quantity: "2 cups" },
      { name: "Onion", quantity: "2" },
      { name: "Tomatoes", quantity: "3" },
      { name: "Ginger-Garlic Paste", quantity: "1 tbsp" },
      { name: "Chole Masala", quantity: "2 tbsp" },
      { name: "Cumin", quantity: "1 tsp" },
      { name: "Turmeric", quantity: "1/2 tsp" },
      { name: "Red Chili Powder", quantity: "1 tsp" },
      { name: "Cooking Oil", quantity: "3 tbsp" },
      { name: "All-Purpose Flour", quantity: "2 cups" },
      { name: "Yogurt", quantity: "1/2 cup" },
      { name: "Baking Powder", quantity: "1 tsp" }
    ],
    instructions: [
      "Soak chickpeas overnight and pressure cook until soft.",
      "Heat oil and add cumin seeds.",
      "Add chopped onions and cook until golden.",
      "Add ginger-garlic paste.",
      "Add tomatoes and spices.",
      "Cook until the masala becomes thick.",
      "Add chickpeas and simmer for 15–20 minutes.",
      "Mix flour, yogurt, baking powder and salt for bhature.",
      "Make a soft dough and let it rest.",
      "Roll and deep-fry until puffed and golden.",
      "Serve hot bhature with chole."
    ]
  },

  {
    id: 21,
    name: "Bhel Puri",
    categories: ["Snacks", "Vegetarian", "Quick"],
    cuisine: "Indian",
    cookingTime: "15 min",
    servings: 2,
    budget: 100,
    difficulty: "Easy",
    image:
      "https://i0.wp.com/kalimirchbysmita.com/wp-content/uploads/2019/09/Mumbai-BhelPuri-02.jpg?fit=1024%2C683&ssl=1",
    ingredients: [
      { name: "Puffed Rice", quantity: "2 cups" },
      { name: "Boiled Potato", quantity: "1" },
      { name: "Onion", quantity: "1/2 cup" },
      { name: "Tomato", quantity: "1/2 cup" },
      { name: "Green Chutney", quantity: "2 tbsp" },
      { name: "Tamarind Chutney", quantity: "2 tbsp" },
      { name: "Chaat Masala", quantity: "1/2 tsp" },
      { name: "Sev", quantity: "as needed" }
    ],
    instructions: [
      "Add puffed rice to a large mixing bowl.",
      "Add chopped onion, tomato and boiled potato.",
      "Add green chutney and tamarind chutney.",
      "Add chaat masala and salt.",
      "Mix everything well.",
      "Top with sev and serve immediately."
    ]
  },

  {
    id: 22,
    name: "Samosa",
    categories: ["Snacks", "Vegetarian"],
    cuisine: "Indian",
    cookingTime: "35 min",
    servings: 4,
    budget: 120,
    difficulty: "Medium",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=80",
    ingredients: [
      { name: "All-Purpose Flour", quantity: "2 cups" },
      { name: "Potatoes", quantity: "3" },
      { name: "Peas", quantity: "1/2 cup" },
      { name: "Cumin Seeds", quantity: "1 tsp" },
      { name: "Garam Masala", quantity: "1 tsp" },
      { name: "Red Chili Powder", quantity: "1/2 tsp" },
      { name: "Coriander Powder", quantity: "1/2 tsp" },
      { name: "Oil", quantity: "for frying" },
      { name: "Salt", quantity: "to taste" }
    ],
    instructions: [
      "Prepare dough using flour, salt and a little oil.",
      "Mash potatoes and mix with peas and spices.",
      "Roll dough into small circles and cut in half.",
      "Shape each piece into a cone.",
      "Fill with potato mixture and seal.",
      "Deep fry until golden and crispy.",
      "Serve hot with chutney."
    ]
  },

  {
    id: 23,
    name: "Chips Chaat",
    categories: ["Snacks", "Vegetarian", "Quick"],
    cuisine: "Indian",
    cookingTime: "10 min",
    servings: 2,
    budget: 100,
    difficulty: "Easy",
    image:
      "https://www.mygingergarlickitchen.com/wp-content/uploads/2021/05/chips-chaat-6.jpg",
    ingredients: [
      { name: "Potato Chips", quantity: "2 cups" },
      { name: "Onion", quantity: "1/2 cup" },
      { name: "Tomato", quantity: "1/2 cup" },
      { name: "Boiled Potato", quantity: "1/2 cup" },
      { name: "Green Chutney", quantity: "2 tbsp" },
      { name: "Tamarind Chutney", quantity: "2 tbsp" },
      { name: "Chaat Masala", quantity: "1/2 tsp" },
      { name: "Sev", quantity: "as needed" },
      { name: "Fresh Coriander", quantity: "as needed" }
    ],
    instructions: [
      "Place potato chips in a large bowl.",
      "Add onion, tomato and boiled potato.",
      "Drizzle green chutney and tamarind chutney.",
      "Sprinkle chaat masala.",
      "Add sev and fresh coriander.",
      "Mix gently and serve immediately."
    ]
  },

  {
    id: 24,
    name: "McCain Fries",
    categories: ["Snacks", "Vegetarian", "Quick"],
    cuisine: "Continental",
    cookingTime: "15 min",
    servings: 2,
    budget: 150,
    difficulty: "Easy",
    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/French_Fries.JPG",
    ingredients: [
      { name: "Frozen French Fries", quantity: "2 cups" },
      { name: "Salt", quantity: "1 tsp" },
      { name: "Black Pepper", quantity: "1/2 tsp" },
      { name: "Oil", quantity: "for frying" },
      { name: "Tomato Ketchup", quantity: "as needed" }
    ],
    instructions: [
      "Heat oil in a deep pan.",
      "Add frozen fries directly into hot oil.",
      "Fry until golden and crispy.",
      "Remove and drain excess oil.",
      "Season with salt and black pepper.",
      "Serve hot with ketchup."
    ]
  },

  {
    id: 25,
    name: "Peri Peri Fries",
    categories: ["Snacks", "Vegetarian", "Quick"],
    cuisine: "Fusion",
    cookingTime: "20 min",
    servings: 2,
    budget: 160,
    difficulty: "Easy",
    image:
      "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/peri_peri_fries.jpg",
    ingredients: [
      { name: "French Fries", quantity: "2 cups" },
      { name: "Peri Peri Seasoning", quantity: "1 tbsp" },
      { name: "Chilli Powder", quantity: "1/2 tsp" },
      { name: "Garlic Powder", quantity: "1/2 tsp" },
      { name: "Salt", quantity: "to taste" },
      { name: "Oil", quantity: "for frying" }
    ],
    instructions: [
      "Prepare French fries by frying or baking.",
      "Cook until golden and crispy.",
      "Place fries in a large bowl.",
      "Add peri peri seasoning, chilli powder and garlic powder.",
      "Toss well.",
      "Serve hot."
    ]
  },

  {
    id: 26,
    name: "Potato Chips",
    categories: ["Snacks", "Vegetarian"],
    cuisine: "International",
    cookingTime: "25 min",
    servings: 4,
    budget: 120,
    difficulty: "Easy",
    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Potato-Chips.jpg",
    ingredients: [
      { name: "Potatoes", quantity: "3 large" },
      { name: "Oil", quantity: "for frying" },
      { name: "Salt", quantity: "1/2 tsp" },
      { name: "Black Pepper", quantity: "1/2 tsp" }
    ],
    instructions: [
      "Wash and peel the potatoes.",
      "Slice the potatoes very thin.",
      "Soak slices in cold water for 10 minutes.",
      "Drain and dry completely.",
      "Deep fry until golden and crispy.",
      "Season with salt and black pepper.",
      "Allow them to cool before serving."
    ]
  },

  {
    id: 27,
    name: "White Sauce Pasta",
    categories: ["Lunch", "Snacks", "Vegetarian", "Quick"],
    cuisine: "Italian",
    cookingTime: "30 min",
    servings: 2,
    budget: 220,
    difficulty: "Easy",
    image:
      "https://cdn.vatrin.app/lucca-cafe/mkrwnhwaytsws-0-1705776171336.jpg?optimizer=image&quality=75&width=1000",
    ingredients: [
      { name: "Pasta", quantity: "2 cups" },
      { name: "Butter", quantity: "2 tbsp" },
      { name: "All-Purpose Flour", quantity: "2 tbsp" },
      { name: "Milk", quantity: "2 cups" },
      { name: "Grated Cheese", quantity: "1/2 cup" },
      { name: "Black Pepper", quantity: "1/2 tsp" },
      { name: "Oregano", quantity: "1/2 tsp" },
      { name: "Mixed Vegetables", quantity: "1/2 cup" },
      { name: "Salt", quantity: "to taste" }
    ],
    instructions: [
      "Boil pasta according to package instructions.",
      "Melt butter in a pan.",
      "Add flour and cook for 1 minute.",
      "Slowly add milk while stirring.",
      "Cook until creamy.",
      "Add cheese, salt, pepper and oregano.",
      "Add vegetables and pasta.",
      "Mix well and serve hot."
    ]
  },

  {
    id: 28,
    name: "Vegetable Maggi",
    categories: ["Snacks", "Vegetarian", "Quick"],
    cuisine: "Indian",
    cookingTime: "15 min",
    servings: 2,
    budget: 100,
    difficulty: "Easy",
    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Maggi_noodles.jpg",
    ingredients: [
      { name: "Maggi Noodles", quantity: "2 packets" },
      { name: "Water", quantity: "1 cup" },
      { name: "Onion", quantity: "1/2 cup" },
      { name: "Capsicum", quantity: "1/2 cup" },
      { name: "Carrot", quantity: "1/2 cup" },
      { name: "Peas", quantity: "1/2 cup" },
      { name: "Tastemaker", quantity: "2 packets" },
      { name: "Oil", quantity: "1 tsp" }
    ],
    instructions: [
      "Heat oil in a pan.",
      "Add onion, capsicum, carrot and peas.",
      "Cook vegetables for 2–3 minutes.",
      "Add water and bring to a boil.",
      "Add noodles and tastemaker.",
      "Cook for 2–3 minutes.",
      "Mix well and serve hot."
    ]
  },

  {
    id: 29,
    name: "Oats Vegetable Chilla",
    categories: ["Healthy", "Breakfast", "Vegetarian", "Quick"],
    cuisine: "Indian",
    cookingTime: "20 min",
    servings: 2,
    budget: 120,
    difficulty: "Easy",
    image:
      "https://maayeka.com/wp-content/uploads/2019/08/oats-chilla-uttapam.jpg",
    ingredients: [
      { name: "Oats", quantity: "1 cup" },
      { name: "Onion", quantity: "1/2 cup" },
      { name: "Carrot", quantity: "1/2 cup" },
      { name: "Capsicum", quantity: "1/2 cup" },
      { name: "Green Chili", quantity: "1" },
      { name: "Cumin", quantity: "1/2 tsp" },
      { name: "Salt", quantity: "to taste" },
      { name: "Water", quantity: "as needed" },
      { name: "Oil", quantity: "1 tsp" }
    ],
    instructions: [
      "Grind oats into a fine powder.",
      "Add vegetables, cumin, chilli and salt.",
      "Add water and make a smooth batter.",
      "Heat a non-stick pan.",
      "Pour and spread the batter evenly.",
      "Cook both sides until golden.",
      "Serve with green chutney."
    ]
  },

  {
    id: 30,
    name: "Moong Dal Chilla",
    categories: ["Healthy", "Breakfast", "Vegetarian", "High Protein", "Quick"],
    cuisine: "Indian",
    cookingTime: "25 min",
    servings: 2,
    budget: 130,
    difficulty: "Easy",
    image:
      "https://img.etimg.com/thumb/msid-122313588,width-640,height-480,resizemode-75,imgsize-2315853/moong-dal-chilla-indian-lentil-pancake.jpg",
    ingredients: [
      { name: "Moong Dal", quantity: "1 cup" },
      { name: "Onion", quantity: "1/2 cup" },
      { name: "Tomato", quantity: "1/2 cup" },
      { name: "Green Chili", quantity: "1" },
      { name: "Cumin", quantity: "1/2 tsp" },
      { name: "Turmeric", quantity: "1/2 tsp" },
      { name: "Salt", quantity: "to taste" },
      { name: "Water", quantity: "as needed" },
      { name: "Oil", quantity: "1 tsp" }
    ],
    instructions: [
      "Soak moong dal for 3–4 hours.",
      "Drain and blend into a smooth batter.",
      "Add vegetables and spices.",
      "Heat a non-stick pan.",
      "Spread batter into a thin circle.",
      "Cook both sides until golden.",
      "Serve with mint chutney."
    ]
  },

  {
    id: 31,
    name: "Paneer Salad",
    categories: ["Healthy", "Vegetarian", "High Protein", "Quick"],
    cuisine: "Indian",
    cookingTime: "15 min",
    servings: 2,
    budget: 220,
    difficulty: "Easy",
    image:
      "https://greenbowl2soul.com/wp-content/uploads/2023/03/Paneer-salad-1.jpg",
    ingredients: [
      { name: "Paneer", quantity: "150 g" },
      { name: "Cucumber", quantity: "1" },
      { name: "Tomato", quantity: "1" },
      { name: "Onion", quantity: "1/2" },
      { name: "Capsicum", quantity: "1/2" },
      { name: "Lemon Juice", quantity: "1 tbsp" },
      { name: "Black Pepper", quantity: "1/2 tsp" },
      { name: "Salt", quantity: "to taste" },
      { name: "Fresh Coriander", quantity: "as needed" }
    ],
    instructions: [
      "Cut paneer and vegetables into small pieces.",
      "Add everything to a large bowl.",
      "Add lemon juice, pepper and salt.",
      "Mix gently.",
      "Garnish with fresh coriander.",
      "Serve fresh."
    ]
  },

  {
    id: 32,
    name: "Sprouts Salad",
    categories: ["Healthy", "Vegetarian", "High Protein", "Quick"],
    cuisine: "Indian",
    cookingTime: "10 min",
    servings: 2,
    budget: 130,
    difficulty: "Easy",
    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Sprouts_Salad.JPG",
    ingredients: [
      { name: "Mixed Sprouts", quantity: "1 cup" },
      { name: "Cucumber", quantity: "1/2" },
      { name: "Tomato", quantity: "1" },
      { name: "Onion", quantity: "1/2" },
      { name: "Lemon Juice", quantity: "1 tbsp" },
      { name: "Black Pepper", quantity: "1/2 tsp" },
      { name: "Salt", quantity: "to taste" },
      { name: "Fresh Coriander", quantity: "as needed" }
    ],
    instructions: [
      "Add boiled sprouts to a bowl.",
      "Add chopped cucumber, tomato and onion.",
      "Add lemon juice, pepper and salt.",
      "Mix everything well.",
      "Garnish with coriander.",
      "Serve immediately."
    ]
  },

  {
    id: 33,
    name: "Grilled Paneer Salad",
    categories: ["Healthy", "Vegetarian", "High Protein", "Quick"],
    cuisine: "Indian",
    cookingTime: "20 min",
    servings: 2,
    budget: 230,
    difficulty: "Easy",
    image:
      "https://images.mrcook.app/recipe-image/0193877a-eac6-765b-9ccf-08b3f8c5a58f?cacheKey=U3VuLCAxMiBKYW4gMjAyNSAwMzozODoyNCBHTVQ%3D",
    ingredients: [
      { name: "Paneer", quantity: "150 g" },
      { name: "Capsicum", quantity: "1" },
      { name: "Onion", quantity: "1" },
      { name: "Cucumber", quantity: "1" },
      { name: "Tomato", quantity: "1" },
      { name: "Olive Oil", quantity: "1 tsp" },
      { name: "Black Pepper", quantity: "1/2 tsp" },
      { name: "Chaat Masala", quantity: "1/2 tsp" },
      { name: "Salt", quantity: "to taste" }
    ],
    instructions: [
      "Cut paneer and vegetables into pieces.",
      "Season paneer with spices and salt.",
      "Grill paneer until lightly golden.",
      "Grill vegetables briefly.",
      "Combine paneer and vegetables.",
      "Serve warm or chilled."
    ]
  },

  {
    id: 34,
    name: "Fruit & Yogurt Bowl",
    categories: ["Healthy", "Breakfast", "Vegetarian", "Quick"],
    cuisine: "International",
    cookingTime: "10 min",
    servings: 2,
    budget: 200,
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=80",
    ingredients: [
      { name: "Greek Yogurt", quantity: "1 cup" },
      { name: "Banana", quantity: "1" },
      { name: "Strawberries", quantity: "1/2 cup" },
      { name: "Blueberries", quantity: "1/2 cup" },
      { name: "Honey", quantity: "1 tbsp" },
      { name: "Chia Seeds", quantity: "1 tbsp" },
      { name: "Granola", quantity: "2 tbsp" }
    ],
    instructions: [
      "Add Greek yogurt to a bowl.",
      "Slice the fruits.",
      "Arrange fruits over the yogurt.",
      "Add chia seeds and granola.",
      "Drizzle honey on top.",
      "Serve chilled."
    ]
  },

  {
    id: 35,
    name: "Vegetable Poha",
    categories: ["Healthy", "Breakfast", "Vegetarian", "Quick"],
    cuisine: "Indian",
    cookingTime: "20 min",
    servings: 2,
    budget: 100,
    difficulty: "Easy",
    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Vegetable_Poha.jpg",
    ingredients: [
      { name: "Poha", quantity: "2 cups" },
      { name: "Onion", quantity: "1/2 cup" },
      { name: "Peas", quantity: "1/2 cup" },
      { name: "Carrot", quantity: "1/2 cup" },
      { name: "Green Chili", quantity: "1" },
      { name: "Mustard Seeds", quantity: "1/2 tsp" },
      { name: "Turmeric", quantity: "1/2 tsp" },
      { name: "Oil", quantity: "1 tsp" },
      { name: "Salt", quantity: "to taste" },
      { name: "Lemon Juice", quantity: "as needed" }
    ],
    instructions: [
      "Wash poha gently and drain the water.",
      "Heat oil and add mustard seeds.",
      "Add onion, chilli and vegetables.",
      "Cook until vegetables become slightly soft.",
      "Add turmeric and salt.",
      "Add poha and mix gently.",
      "Cook for 2–3 minutes.",
      "Finish with lemon juice."
    ]
  },

  {
    id: 36,
    name: "Oats Chaat",
    categories: ["Healthy", "Snacks", "Vegetarian", "Quick"],
    cuisine: "Indian",
    cookingTime: "15 min",
    servings: 2,
    budget: 110,
    difficulty: "Easy",
    image:
      "https://www.spiceupthecurry.com/wp-content/uploads/2014/03/Oats-Chaat-Recipe-Indian-Oats-recipe-6.jpg",
    ingredients: [
      { name: "Roasted Oats", quantity: "1 cup" },
      { name: "Boiled Potato", quantity: "1" },
      { name: "Tomato", quantity: "1/2 cup" },
      { name: "Onion", quantity: "1/2 cup" },
      { name: "Green Chutney", quantity: "2 tbsp" },
      { name: "Tamarind Chutney", quantity: "2 tbsp" },
      { name: "Chaat Masala", quantity: "1/2 tsp" },
      { name: "Lemon Juice", quantity: "1 tbsp" },
      { name: "Fresh Coriander", quantity: "as needed" }
    ],
    instructions: [
      "Roast oats lightly in a pan.",
      "Add oats to a mixing bowl.",
      "Add boiled potato, onion and tomato.",
      "Add both chutneys.",
      "Sprinkle chaat masala.",
      "Add lemon juice and coriander.",
      "Mix well and serve fresh."
    ]
  }
];

export default recipes;