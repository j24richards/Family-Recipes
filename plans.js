// "Cook it together" dinner plans: one timeline when two or more recipes are made at the same time.
// Each recipe in a plan can carry "plan": "<plan slug>" so its page links here.
// Loads after own-recipes.js. Times are minutes from the start ("0 min").
(function(){
window.PLANS = (window.PLANS || []).concat([
 {
  "slug": "stuffed-peppers-and-cauliflower-soup-night",
  "title": "Stuffed Peppers and Soup Night",
  "credit": "Jordan",
  "summary": "Dinner of Quinoa-Stuffed Peppers with Smoky Roasted Cauliflower, plus a pot of Cauliflower Broccoli Cheese Soup for the next few days. The oven, the Instant Pot and the stovetop run at the same time.",
  "serves": "3 for dinner, plus about 6 servings of soup",
  "total": "About 1 hour 15 minutes, start to finish",
  "recipes": ["quinoa-stuffed-peppers", "smoky-roasted-cauliflower", "cauliflower-broccoli-cheese-soup"],
  "equipment": ["Oven", "Instant Pot (6 qt)", "3-quart or bigger pot with a lid", "2 rimmed baking sheets with foil", "Large bowl", "Fine-mesh strainer", "Immersion blender (or a regular blender)"],
  "prep": [
   "Turn the oven on to 425°F first, so it heats while you prep.",
   "Cut 2 heads of cauliflower into florets: one for roasting, one for the soup. Chop the soup head's core small. Pat the roasting florets dry.",
   "Halve 3 bell peppers lengthwise for stuffing and take out the seeds and ribs.",
   "For the soup, dice 1 onion, 1 green bell pepper and 1 red bell pepper together in one bowl.",
   "Put the soup's 2 tsp dried minced garlic, 1¼ tsp salt and ¼ tsp black pepper in one small bowl.",
   "Mix the filling spices in another small bowl: ¾ tsp garlic powder, 1½ tsp smoked paprika, ¾ tsp cumin, a heaping ¼ tsp salt and ⅓ tsp black pepper.",
   "Rinse 1½ cups quinoa.",
   "Shred 2 cups Mexican-blend cheese (1 for the peppers, 1 for the soup).",
   "Stir together the yogurt sauce (1 cup Greek yogurt, ½ tsp dried minced garlic soaked 5 minutes in 1 tsp lemon juice, ¼ tsp salt, a pinch of cumin) and put it in the fridge."
  ],
  "steps": [
   {"at": "0 min", "what": "Oven", "text": "Toss the roasting cauliflower in a large bowl with 3 tbsp olive oil, then 1 tsp salt, ½ tsp black pepper, 1 tsp garlic powder and 1 tsp smoked paprika, and spread it on a foil-lined sheet. Rub the pepper halves with 1 tsp olive oil in the same bowl, set them cut side up on a second sheet, and sprinkle with ¼ tsp salt and ¼ tsp garlic powder. Cauliflower on the upper rack, peppers on the lower. Timer 15 minutes."},
   {"at": "2 min", "what": "Instant Pot", "text": "Sauté: heat 2 tbsp olive oil or butter, then cook the onion and peppers 4 to 5 minutes, until soft."},
   {"at": "8 min", "what": "Instant Pot", "text": "Pour in ½ cup chicken broth and scrape the bottom, then press Cancel. Add the soup cauliflower and core, 1 bag (12 oz) frozen broccoli, the garlic bowl and the other 4 cups broth. Seal and set High pressure 5 minutes. It runs on its own from here."},
   {"at": "10 min", "what": "Stove", "text": "Bring the 1½ cups quinoa, 3 cups chicken broth and 1½ tsp dried minced garlic to a boil, then cover on low. Timer 18 minutes."},
   {"at": "15 min", "what": "Oven", "text": "Take the peppers out, tip out their juice and set them cut side down. Flip the cauliflower. Timer 10 minutes."},
   {"at": "25 to 30 min", "what": "Oven", "text": "Take the cauliflower out when golden. Chop 1½ cups of it for the filling."},
   {"at": "28 min", "what": "Stove", "text": "Check the quinoa. Off the heat, covered, 5 minutes."},
   {"at": "about 30 min", "what": "Instant Pot", "noTimer": true, "text": "When it beeps, quick release and open the lid. Press Cancel and let it sit."},
   {"at": "33 min", "what": "Stove", "text": "Stir the filling spice bowl, the 1½ cups chopped cauliflower and ½ cup cheese into the quinoa, right in the pot."},
   {"at": "36 min", "what": "Oven", "text": "Fill each pepper half with ⅓ to ½ cup filling, top with the other ½ cup cheese, and bake on the middle rack 10 minutes."},
   {"at": "46 min", "what": "Eat", "text": "Peppers with a spoonful of yogurt sauce and the rest of the roasted cauliflower on the side."},
   {"at": "After dinner", "what": "Instant Pot", "noTimer": true, "text": "Blend the soup, stir in 1 cup cheese ¼ cup at a time, and taste for salt. Cool and refrigerate within 2 hours."}
  ],
  "fewerDishes": [
   "Mix the filling in the quinoa pot, not a separate bowl.",
   "Use one bowl to season both the cauliflower and the pepper halves.",
   "Foil on both sheets. The peppers roast and bake on the same sheet.",
   "The soup never leaves the Instant Pot if you use an immersion blender."
  ],
  "notes": [
   "**Prep everything first.** It keeps the cooking calm once three things are going.",
   "**The soup isn't on a deadline.** If it starts late, dinner still comes out on time. Blend it after you eat."
  ]
 }
]);
})();
