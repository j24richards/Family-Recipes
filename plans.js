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
   "Cut both heads of cauliflower into florets: one for roasting, one for the soup. Chop the soup head's core small.",
   "Halve 3 peppers for stuffing. Dice the onion, the green pepper and any extra pepper for the soup.",
   "Measure the soup broth (4½ cups) and put the dried garlic, salt and pepper for the soup in one small bowl.",
   "Rinse and drain the quinoa. Measure 3 cups broth with the dried garlic for it.",
   "Shred the cheese and mix the yogurt sauce. Put the sauce in the fridge."
  ],
  "steps": [
   {"at": "0 min", "what": "Oven", "text": "Season the roasting cauliflower and the pepper halves (see Smoky Roasted Cauliflower). Cauliflower on the upper rack, peppers on the lower rack. Timer 15 minutes."},
   {"at": "2 min", "what": "Instant Pot", "text": "Sauté the onion and peppers in the oil 4 to 5 minutes."},
   {"at": "8 min", "what": "Instant Pot", "text": "Deglaze with ½ cup broth, add the cauliflower, frozen broccoli, seasoning and the rest of the broth. Seal and set High pressure 5 minutes. It runs on its own from here."},
   {"at": "10 min", "what": "Stove", "text": "Bring the quinoa and broth to a boil, then cover on low. Timer 18 minutes."},
   {"at": "15 min", "what": "Oven", "text": "Take the peppers out and tip out their juice. Flip the cauliflower. Timer 10 minutes."},
   {"at": "25 to 30 min", "what": "Oven", "text": "Take the cauliflower out when golden. Chop 1½ cups of it for the filling."},
   {"at": "28 min", "what": "Stove", "text": "Check the quinoa. Off the heat, covered, 5 minutes."},
   {"at": "about 30 min", "what": "Instant Pot", "text": "When it beeps, quick release and open the lid. Press Cancel and let it sit."},
   {"at": "33 min", "what": "Stove", "text": "Season the quinoa and stir in the chopped cauliflower and ½ cup cheese right in the pot."},
   {"at": "36 min", "what": "Oven", "text": "Fill the pepper halves, top with cheese and bake 10 minutes."},
   {"at": "46 min", "what": "Eat", "text": "Peppers with yogurt sauce and the rest of the roasted cauliflower on the side."},
   {"at": "After dinner", "what": "Instant Pot", "noTimer": true, "text": "Blend the soup, stir in the cheese, taste for salt. Cool and refrigerate within 2 hours."}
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
