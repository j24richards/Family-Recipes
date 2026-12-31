// Prep lists and ways to save dishes and time, added on top of the recipe files by slug.
// prep: done before cooking starts. Only list measuring for things that get mixed or go in together.
// fewerDishes and saveTime show in the "Save dishes and time" box.
// Loads after card-estimates.js. If a slug is renamed, check window.TIP_MISSES is empty.
(function(){
const TIPS = {
 "loaded-hash-brown-egg-bake": {
  prep: [
   "Thaw the hash browns in the fridge the night before.",
   "Turn the oven on to 425°F.",
   "While the hash browns bake, chop 1 sweet onion, 2 baby bella mushrooms, ½ cup broccoli, 1 bell pepper, 4 slices deli ham and 1 to 2 cups spinach. They all go in together, so pile them in one bowl."
  ],
  fewerDishes: [
   "Line the sheet pan for the hash browns with foil.",
   "Whisk the eggs in a big measuring cup or bowl, then stir the cheese into the same one."
  ],
  saveTime: [
   "Chop the vegetables and ham the night before and keep them in one container.",
   "Baked in two 9x13 pans or one bigger pan, the layer is thinner and cooks faster. Start checking at about 30 minutes."
  ]
 },
 "herb-roasted-turkey-thanksgiving": {
  prep: [
   "Thaw the turkey in the fridge: about 1 day for every 4 to 5 pounds.",
   "Mix the rub into a paste: 2½ tbsp olive oil, 1¾ tbsp garlic powder, 1¾ tbsp onion powder, 2½ tsp poultry seasoning, ¾ tsp dried rosemary or sage, 1¾ tsp smoked paprika, 1¾ tsp black pepper and 2½ tsp kosher salt.",
   "Before you touch the raw turkey, cut the vegetables so you only clean the board once: for the cavity, 1 onion quartered, 1 lemon halved, 1 carrot and 1 celery stalk; for the pan, 1 onion roughly chopped, 2 carrots and 2 celery stalks in 2 to 3 inch chunks."
  ],
  fewerDishes: [
   "Use baby carrots for the cavity and the pan, so there's nothing to peel.",
   "Wear disposable gloves to spread the rub under the skin."
  ],
  saveTime: [
   "Mix the rub up to a few days ahead and keep it covered in the fridge.",
   "Rub the turkey the night before and keep it in the fridge in the roasting pan. It's ready to go in the oven in the morning."
  ]
 },
 "herb-turkey-rub": {
  fewerDishes: [
   "Mix it in a jar with a lid. Shake the dry spices, then stir in the oil."
  ],
  saveTime: [
   "Mix the dry spices weeks ahead and keep the jar in the pantry. Stir in the oil on the day."
  ]
 },
 "sweet-potato-bites": {
  prep: [
   "Scrub 2 large sweet potatoes, pat them dry and halve them lengthwise."
  ],
  fewerDishes: [
   "Rub the oil on with your hands right on the foil-lined tray. No bowl.",
   "Cut them into cubes after cooking on the same board you halved them on."
  ]
 },
 "air-fryer-cowboy-butter-broccoli": {
  prep: [
   "Cut 2 heads of broccoli into 1½-inch florets, rinse, and let them drain while the air fryer heats."
  ],
  fewerDishes: [
   "The zip-top bag does the tossing, so no bowl to wash."
  ],
  saveTime: [
   "Bagged pre-cut florets skip the cutting.",
   "For a big batch, roast it all on one sheet in the oven at 425°F for about 20 minutes instead of two air fryer batches."
  ]
 },
 "air-fryer-buffalo-broccoli": {
  prep: [
   "Cut 2 heads of broccoli into 1½-inch florets, rinse, and let them drain while the air fryer heats."
  ],
  fewerDishes: [
   "The zip-top bag does the tossing, so no bowl to wash."
  ],
  saveTime: [
   "Bagged pre-cut florets skip the cutting.",
   "For a big batch, roast it all on one sheet in the oven at 425°F for about 20 minutes instead of two air fryer batches."
  ]
 },
 "smoky-chipotle-chili": {
  prep: [
   "Chop 1 large sweet onion and 2 bell peppers. They go in together, so keep them in one bowl.",
   "Mince 6 garlic cloves and 1 chipotle pepper (keep 1 tbsp of its adobo sauce).",
   "Mix the spices in one small bowl, since they go in at the same time: 3 tbsp plus 1 tsp chili powder, 2 tsp cumin, 1 tsp smoked paprika, 1 tsp dried oregano, a pinch of ancho, 1 tbsp cocoa and 1 tsp salt.",
   "Open the cans. Rinse the 4 cans of kidney beans (2 red, 2 white) together in one colander."
  ],
  fewerDishes: [
   "Brown the beef in the skillet while the chili slow cooks, then drain it in the colander you rinsed the beans in.",
   "Sprinkle the beef's seasoning straight into the skillet."
  ],
  saveTime: [
   "Frozen chopped onions and peppers skip the chopping.",
   "Brown the beef the day before and refrigerate it."
  ]
 },
 "chicken-apple-sausage-bean-chili": {
  prep: [
   "Slice 4 links of chicken apple sausage and chop 1 large onion.",
   "Open the cans. Drain the 1 can of kidney beans and 2 cans of cannellini beans together in one colander.",
   "Mix 2 tbsp ancho chile powder, 1½ tsp cumin and 1½ tsp smoked paprika in one small bowl, or measure them right over the pot."
  ],
  fewerDishes: [
   "Optional: browning the sausage adds flavor, but it's already cooked, so you can skip it to save a skillet.",
   "Bake the sweet potatoes on a foil-lined tray."
  ],
  saveTime: [
   "Put the sweet potatoes in the oven when you vent the chili lid. They finish about when the chili is thick."
  ]
 },
 "thanksgiving-stuffing-three-ways": {
  prep: [
   "The day before: dry the bread, roast the garlic, and cook the meats and vegetables. Refrigerate the fillings.",
   "Chop all the onion and celery at once (about 4½ cups sweet onion and 2¾ cups celery for all three pans), then split it: 2 cups onion and 1 cup celery for the mild pan, 1½ cups and 1 cup for the apple pan, 1 cup and ¾ cup for the spicy pan.",
   "On the day, just before you mix each pan, whisk 2 eggs into its warm broth (start with about 1½ cups for each big pan and 1 cup for the spicy pan)."
  ],
  fewerDishes: [
   "Roast all three garlic heads in one foil packet.",
   "Cook the meats one after another in one big skillet: bacon first (keep the fat), then the pork sausage, then the Italian sausage, then brown the chicken apple sausage.",
   "Mix all three pans in the same big bowl, one at a time. Do the mild pan first and the spicy pan last.",
   "Whisk the eggs and broth in a large measuring cup and pour from it."
  ],
  saveTime: [
   "Roast the garlic in the toaster oven at 400°F while the big oven dries the bread at 275°F."
  ]
 },
 "gluten-free-apple-sausage-stuffing": {
  fewerDishes: [
   "Make this pan first. When it's done, the same board, knife and bowl can go straight on to the regular stuffing. Never the other way around."
  ]
 },
 "cajun-griddle-rice-sausage-shrimp": {
  prep: [
   "The day before: cook and cool the rice.",
   "Cut 1 head cauliflower and 4 heads broccoli into small florets, and slice 5 onions.",
   "Mince 6 garlic cloves.",
   "Pat 2 lbs of peeled shrimp dry."
  ],
  fewerDishes: [
   "Toss the broccoli and cauliflower with their oil and seasoning in a big zip-top bag.",
   "Season the shrimp in their own bag and keep it in the fridge until it's time.",
   "Everything cooks on the griddle. Slice the sausage on one board at the end."
  ],
  saveTime: [
   "Bagged pre-cut florets skip most of the cutting."
  ]
 },
 "smoky-roasted-cauliflower": {
  prep: [
   "Turn the oven on to 425°F.",
   "Cut 1 head of cauliflower into florets, rinse, and pat them dry."
  ]
 },
 "quinoa-stuffed-peppers": {
  prep: [
   "Turn the oven on to 425°F.",
   "Halve 3 bell peppers lengthwise and take out the seeds and ribs.",
   "Rinse 1½ cups quinoa.",
   "Mix the filling spices in one small bowl, since they go in together: ¾ tsp garlic powder, 1½ tsp smoked paprika, ¾ tsp cumin, a heaping ¼ tsp salt and ⅓ tsp black pepper.",
   "Shred 1 cup of cheese.",
   "Stir together the yogurt sauce (1 cup Greek yogurt, ½ tsp dried minced garlic soaked 5 minutes in 1 tsp lemon juice, ¼ tsp salt, a pinch of cumin) and put it in the fridge."
  ]
 },
 "cauliflower-broccoli-cheese-soup": {
  prep: [
   "Dice 1 onion, 1 green bell pepper and 1 red bell pepper. They go in together, so keep them in one bowl.",
   "Cut 1 head of cauliflower into florets and chop the core small.",
   "Put 2 tsp dried minced garlic, 1¼ tsp salt and ¼ tsp black pepper together in one small bowl, since they go in at the same time.",
   "Shred 1 cup of cheese."
  ]
 }
};
const R = window.RECIPES || [], misses = [];
Object.keys(TIPS).forEach(slug => {
  const r = R.find(x => x.slug === slug);
  if (!r) { misses.push(slug); return; }
  const t = TIPS[slug];
  if (t.prep) r.prep = t.prep;
  if (t.fewerDishes) r.fewerDishes = (r.fewerDishes || []).concat(t.fewerDishes.filter(x => !(r.fewerDishes || []).includes(x)));
  if (t.saveTime) r.saveTime = t.saveTime;
});
window.TIP_MISSES = misses;
})();
