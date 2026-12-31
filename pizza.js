// Pizza night: doughs, sauces, pizzas and a crust guide, written for Jordan (Dec 30, 2026). Cookbook Shelf. Not test-cooked yet.
// Loads after chinese.js. Bread maker dough is written for the Cuisinart CBK-100 (program 8, Dough).
(function(){
const DOUGH = "1 ball pizza dough (half a batch of Same-Day, Overnight or Bread Maker Pizza Dough), at room temperature";
const BAKE_PREP = [
 "Put your pizza stone on the lowest oven rack (no stone? an upside-down rimmed baking sheet works). Turn the oven to 500°F and let it heat a full 45 to 60 minutes. A fully hot stone is what crisps the bottom.",
 "Take the dough ball out of the fridge 1 to 2 hours ahead so it's at room temperature. Cold dough fights back when you stretch it."
];
const STRETCH = "Cut a 14-inch square of parchment and dust it with 1 tbsp flour. Press the dough ball flat with your fingertips, leaving a ½-inch rim. Lift it and stretch it over the backs of your hands, turning it, into a 12-inch round. If it shrinks back, stop: cover it and wait 10 minutes, then try again. Lay it on the parchment and do all the topping there.";
const SLIDE = "Slide the parchment and pizza together onto the hot stone, using a peel, the back of a sheet pan or a flat cutting board. You never move raw dough by itself. After 5 minutes, pull the parchment out from under it with tongs.";
const FINISH = "Let it rest 2 minutes on a cutting board before slicing, so the cheese sets.";
function pizza(o){
  return Object.assign({
    section: "found", category: "Sandwiches & Pizza",
    serves: "2 to 3 (one 12-inch pizza)", time: "About 25 minutes, plus heating the oven",
    fewerDishes: ["Build the pizza right on the parchment, so there's nothing to flour or scrape.", "Bake on an upside-down sheet pan you already own instead of buying a stone."],
    saveTime: ["Make the dough and sauce on Saturday. On Sunday it's just stretching, topping and baking."]
  }, o, { tags: ["pizza", "game day"].concat(o.tags || []) });
}
window.RECIPES = (window.RECIPES || []).concat([
 {
  "slug": "pizza-crust-troubleshooting",
  "section": "found",
  "title": "Getting Pizza Crust Right",
  "subtitle": "Fixes for Soggy, Pale, Tough or Shrinking Crust",
  "category": "Kitchen Tips",
  "tags": ["pizza", "dough", "tips", "bread maker", "game day"],
  "serves": "Tips",
  "time": "A quick read",
  "summary": "The common home pizza crust problems and how to fix each one. Most come down to oven heat, dough temperature, too much topping, or flour and water amounts.",
  "ingredients": [
   {"name": "Good to have", "items": [
    "Bread flour (higher protein makes a chewier crust)",
    "Instant or bread machine yeast",
    "Parchment paper",
    "An instant-read thermometer for the water (optional)",
    "A kitchen scale (optional, but the most reliable way to measure flour)"
   ]}
  ],
  "prep": [
   "Read the problem that sounds like yours below, then try one fix at a time so you know what worked."
  ],
  "steps": [
   "**Soggy or pale bottom:** the stone isn't hot enough. Heat it on the lowest rack at 500°F for a full 45 to 60 minutes (an upside-down sheet pan works if you don't have a stone). The oven beeping \"preheated\" isn't enough: the stone takes much longer than the air.",
   "**Soggy middle:** too much sauce or wet toppings. Use ⅓ to ½ cup sauce on a 12-inch pizza, cook watery toppings like mushrooms and peppers first, and pat fresh mozzarella dry.",
   "**Dough shrinks back when you stretch it:** the gluten is tight or the dough is cold. Let the dough ball sit covered at room temperature 1 to 2 hours. If it fights you, stop, cover it and walk away 10 minutes, then try again. Press it out with your fingertips and stretch over the backs of your hands instead of rolling it, which tightens it.",
   "**Tough or dense crust:** too much flour, not enough rise, or too much kneading on the counter. Measure flour by spooning it into the cup and leveling it off (or weigh it: 125 g per cup), and let the dough double.",
   "**Bland crust:** not enough salt or time. Use the full salt amount, and try the Overnight Pizza Dough: 1 to 3 days in the fridge gives it real pizzeria flavor.",
   "**Sticks, or it's awkward getting it onto the stone:** stop moving raw dough. Stretch it, lay it on a square of floured parchment, top it right there, and slide the parchment and pizza onto the stone together using a peel or the back of a sheet pan. Have all the toppings ready before you stretch, so wet sauce doesn't sit and soak in.",
   "**Holes or tears:** the dough is thin in spots. Stretch with your knuckles, not a rolling pin, and patch tears by pinching them closed.",
   "**Burnt bottom, raw top:** the rack is too low for your oven or the pan is too dark. Move up one rack position, or finish 1 to 2 minutes under the broiler.",
   "**Sticks to the peel:** use parchment under the pizza. Most parchment is rated to about 425 to 450°F, so at 500°F trim it close to the dough and pull it out after 5 minutes. The crust is set by then, and the bottom gets crispier.",
   "**Bread maker dough too sticky or too dry:** check it 5 minutes into the Dough program. It should be a smooth ball that's slightly tacky. Add 1 tbsp flour if it's sticking to the sides, or 1 tbsp water if it looks shaggy or the machine is straining."
  ],
  "notes": [
   "**Shred your own mozzarella** from a block of low-moisture whole-milk mozzarella. Pre-shredded bags have anti-caking powder that melts greasy and stiff.",
   "**Heat for this oven:** your Cuisinart air fryer toaster oven fits an average frozen pizza, so it works for personal pizzas, but the big oven is better for a 12-inch pie."
  ]
 },
 {
  "slug": "same-day-pizza-dough",
  "section": "found",
  "title": "Same-Day Pizza Dough",
  "subtitle": "Ready in About 2 Hours",
  "category": "Breads & Muffins",
  "tags": ["pizza", "dough", "yeast", "game day", "freezer"],
  "serves": "2 dough balls (two 12-inch pizzas)",
  "time": "About 2 hours, mostly rising",
  "summary": "A chewy, easy pizza dough with bread flour, olive oil and a little sugar for browning. Makes two 12-inch pizzas.",
  "ingredients": [
   {"items": [
    "1 cup plus 1 tbsp warm water (100 to 110°F)",
    "2¼ tsp (1 packet) instant or active dry yeast",
    "1 tsp sugar",
    "3 cups bread flour (375 g), spooned and leveled, plus more for dusting",
    "1½ tsp fine salt",
    "1 tbsp olive oil, plus 1 tsp for the bowl"
   ]}
  ],
  "prep": [
   "Measure the water warm to the touch, like a baby's bottle (100 to 110°F). Too hot kills the yeast.",
   "Lightly oil a large bowl with 1 tsp olive oil for the rise."
  ],
  "steps": [
   "Stir 2¼ tsp yeast and 1 tsp sugar into the warm water in a large mixing bowl. Let it sit 5 minutes, until foamy. (Instant yeast can skip the wait.)",
   "Add 3 cups bread flour, 1½ tsp salt and 1 tbsp olive oil. Stir with a wooden spoon until a shaggy dough forms.",
   "Knead on a lightly floured counter 8 to 10 minutes, until smooth and springy. It should feel slightly tacky but not stick to your hands. Add flour 1 tbsp at a time only if it's truly sticky. A stand mixer with a dough hook takes 6 to 8 minutes on low.",
   "Put the dough in the oiled bowl, turn it to coat, cover with plastic wrap, and let it rise in a warm spot 1 to 1½ hours, until doubled.",
   "Press it down, cut it in half, and shape each half into a tight ball by tucking the edges underneath.",
   "Cover the balls and rest them 20 minutes before stretching. This rest is what keeps them from shrinking back.",
   "Use right away, refrigerate up to 2 days, or freeze."
  ],
  "fewerDishes": [
   "Mix and rise in the same bowl: knead on the counter, wipe the bowl, oil it, and put the dough back."
  ],
  "saveTime": [
   "**To freeze:** oil each ball, put it in its own zip-top bag, and freeze up to 3 months. Thaw in the fridge overnight, then 1 to 2 hours on the counter."
  ],
  "notes": [
   "**Bread flour** makes a chewier, browner crust. All-purpose works but is softer.",
   "**Need it faster?** Put it in the oven with just the light on to rise."
  ]
 },
 {
  "slug": "overnight-cold-rise-pizza-dough",
  "section": "found",
  "title": "Overnight Cold-Rise Pizza Dough",
  "subtitle": "Best Flavor and Chew, Made 1 to 3 Days Ahead",
  "category": "Breads & Muffins",
  "tags": ["pizza", "dough", "yeast", "make-ahead", "game day", "freezer"],
  "serves": "2 dough balls (two 12-inch pizzas)",
  "time": "15 minutes of work, 1 to 3 days in the fridge",
  "summary": "A small amount of yeast and a slow rise in the fridge give the crust a pizzeria flavor, big bubbles and a crisp, chewy bite. The easiest dough to stretch.",
  "ingredients": [
   {"items": [
    "1 cup plus 1 tbsp cool water (about 70°F)",
    "½ tsp instant yeast",
    "3 cups bread flour (375 g), spooned and leveled",
    "1½ tsp fine salt",
    "1 tbsp olive oil, plus more for the containers"
   ]}
  ],
  "prep": [
   "Oil 2 quart-size containers with lids or 2 zip-top bags."
  ],
  "steps": [
   "Stir ½ tsp instant yeast into the cool water in a large bowl.",
   "Add 3 cups bread flour, 1½ tsp salt and 1 tbsp olive oil. Stir until no dry flour is left. It will be shaggy.",
   "Cover and rest 20 minutes. The flour soaks up the water and the dough gets easier to knead.",
   "Knead on the counter 3 to 5 minutes, until mostly smooth.",
   "Cut in half, shape each half into a ball, and put each in an oiled container. Refrigerate at least 24 hours and up to 72.",
   "On pizza day, take the dough out 2 hours before baking. Leave it covered on the counter until soft and slightly puffy."
  ],
  "fewerDishes": [
   "The rest step means a short knead, so there's less flour on the counter to clean."
  ],
  "saveTime": [
   "Make it Thursday or Friday night for Sunday football."
  ],
  "notes": [
   "**Day 2 or 3 tastes best.** The flavor deepens the longer it sits.",
   "**Freezes well** after its first day in the fridge."
  ]
 },
 {
  "slug": "bread-maker-pizza-dough",
  "section": "found",
  "title": "Bread Maker Pizza Dough",
  "subtitle": "Nearly Hands-Off, on the Dough Cycle",
  "category": "Breads & Muffins",
  "tags": ["pizza", "dough", "bread maker", "yeast", "game day", "freezer"],
  "serves": "2 dough balls (two 12-inch pizzas)",
  "time": "About 2 hours, mostly in the machine",
  "summary": "The machine mixes, kneads and rises the dough. Written for the Cuisinart CBK-100 (program 8, Dough), with a 5-minute check that fixes most crust problems.",
  "ingredients": [
   {"items": [
    "1 cup plus 2 tbsp water, at about 80°F",
    "2 tbsp olive oil",
    "3 cups bread flour (375 g), spooned and leveled",
    "1 tsp sugar",
    "1½ tsp fine salt",
    "1½ tsp instant or bread machine yeast"
   ]}
  ],
  "prep": [
   "Measure the water just warm, about 80°F. The CBK-100 manual says ingredients should be 75 to 90°F."
  ],
  "steps": [
   "Put the ingredients in the bread pan in this order, as the manual says: water and 2 tbsp olive oil first, then 3 cups bread flour. Put 1 tsp sugar in one corner and 1½ tsp salt in another.",
   "Make a small hollow in the top of the flour with your finger and pour 1½ tsp yeast into it. The yeast shouldn't touch the water or the salt.",
   "Lock the pan in, close the lid, press Menu until it shows 8 (Dough), and press Start/Stop. Delay Start isn't for dough.",
   "**Check it after 5 minutes of kneading.** Open the lid and look. It should be one smooth ball that's slightly tacky and cleans the sides of the pan. If it's sticking to the sides, add 1 tbsp flour. If it's dry, shaggy or the machine sounds like it's straining, add 1 tbsp water. Wait 1 minute and check again.",
   "When the cycle ends and beeps, take the dough out onto a lightly floured counter. The booklet doesn't list the program time, so go by the beep.",
   "Cut it in half, shape each half into a tight ball, cover, and rest 20 minutes before stretching.",
   "For better flavor, oil the balls and refrigerate them in zip-top bags overnight or up to 2 days. Take them out 1 to 2 hours before baking."
  ],
  "fewerDishes": [
   "The bread pan does all the mixing and kneading. Only the pan and paddle to wash (top rack of the dishwasher is fine for both)."
  ],
  "saveTime": [
   "**To freeze:** oil each ball, bag it, and freeze up to 3 months. Thaw in the fridge overnight."
  ],
  "notes": [
   "**The 5-minute check matters most.** Flour and humidity vary, and the machine can't adjust on its own.",
   "**Don't bake on the Dough program.** It only mixes and rises. Shape and bake the pizza in the oven.",
   "**No metal utensils** in the nonstick pan. Use a silicone spatula to free the dough."
  ]
 },
 {
  "slug": "grandma-sheet-pan-pizza-dough",
  "section": "found",
  "title": "Grandma Sheet Pan Pizza Dough",
  "subtitle": "Thick, Crispy Bottom, No Stretching",
  "category": "Breads & Muffins",
  "tags": ["pizza", "dough", "sheet pan", "yeast", "game day", "feeds a crowd"],
  "serves": "1 half-sheet pizza (about 12 squares)",
  "time": "About 2½ hours, mostly rising",
  "summary": "A forgiving dough that gets pressed into an oiled sheet pan and rises right there. It fries in the oil as it bakes for a crisp, golden bottom. Use it for Grandma Pizza.",
  "ingredients": [
   {"items": [
    "1½ cups warm water (100 to 110°F)",
    "2¼ tsp (1 packet) instant yeast",
    "1 tsp sugar",
    "4 cups bread flour (500 g), spooned and leveled",
    "2 tsp fine salt",
    "4 tbsp olive oil, divided"
   ]}
  ],
  "prep": [
   "Get out a half-sheet pan (about 13 x 18 inches)."
  ],
  "steps": [
   "Stir 2¼ tsp yeast and 1 tsp sugar into the warm water in a large bowl. Add 4 cups bread flour, 2 tsp salt and 1 tbsp olive oil, and stir until no dry flour is left.",
   "Knead in the bowl or on the counter 5 minutes, until smooth. It will be soft.",
   "Cover and rise 1 hour, until doubled.",
   "Pour the other 3 tbsp olive oil into the sheet pan and spread it to the corners. Put the dough in and turn it once to coat.",
   "Press it out toward the corners with your fingertips. It will shrink back. Leave it 15 minutes, then press again. Repeat until it fills the pan.",
   "Cover and let it rise in the pan 30 to 45 minutes, until puffy. Then top and bake as in Grandma Pizza."
  ],
  "fewerDishes": [
   "It rises, gets topped and bakes all in the same pan."
  ],
  "saveTime": [
   "Make the dough in your bread maker on the Dough program instead (same amounts), then press it into the oiled pan."
  ],
  "notes": [
   "**Don't skip the oil.** It's what makes the bottom crisp, almost fried.",
   "**Don't force it into the corners.** Resting between presses does the work."
  ]
 },
 {
  "slug": "whole-wheat-pizza-dough",
  "section": "found",
  "title": "Whole Wheat Pizza Dough",
  "subtitle": "Half Whole Wheat, Still Chewy",
  "category": "Breads & Muffins",
  "healthy": true,
  "tags": ["pizza", "dough", "whole wheat", "yeast", "bread maker", "freezer"],
  "serves": "2 dough balls (two 12-inch pizzas)",
  "time": "About 2 hours, mostly rising",
  "summary": "Half whole wheat and half bread flour, with a touch of honey and a little extra water. Nutty and hearty but still easy to stretch.",
  "ingredients": [
   {"items": [
    "1¼ cups warm water (100 to 110°F)",
    "2¼ tsp (1 packet) instant yeast",
    "1 tbsp honey",
    "1½ cups whole wheat flour (180 g)",
    "1½ cups bread flour (190 g)",
    "1½ tsp fine salt",
    "2 tbsp olive oil, plus 1 tsp for the bowl"
   ]}
  ],
  "prep": [
   "Lightly oil a large bowl with 1 tsp olive oil."
  ],
  "steps": [
   "Stir 2¼ tsp yeast and 1 tbsp honey into the warm water in a large bowl.",
   "Add 1½ cups whole wheat flour, 1½ cups bread flour, 1½ tsp salt and 2 tbsp olive oil. Stir until shaggy, then rest 10 minutes so the whole wheat soaks up the water.",
   "Knead 8 minutes, until smooth and slightly tacky.",
   "Rise in the oiled bowl, covered, 1 to 1½ hours, until doubled.",
   "Cut in half, shape into balls, and rest 20 minutes before stretching."
  ],
  "fewerDishes": [
   "Rise it in the same bowl you mixed it in."
  ],
  "saveTime": [
   "**Bread maker:** same amounts, water and oil and honey first, flours, salt in a corner, yeast in a hollow, on program 8 (Dough)."
  ],
  "notes": [
   "**Whole wheat drinks more water.** If it's stiff, knead in 1 tbsp water at a time."
  ]
 },
 {
  "slug": "no-cook-new-york-pizza-sauce",
  "section": "found",
  "title": "No-Cook New York-Style Pizza Sauce",
  "subtitle": "The Pizzeria Way, in 5 Minutes",
  "category": "Sauces & Gravies",
  "tags": ["pizza", "sauce", "tomato", "garlic", "quick", "freezer", "game day"],
  "serves": "about 3 cups (enough for 6 to 8 pizzas)",
  "time": "5 minutes",
  "summary": "Bright, fresh tomato sauce that cooks on the pizza in the oven. Crushed tomatoes, olive oil, garlic, oregano and a pinch of sugar, stirred together.",
  "ingredients": [
   {"items": [
    "1 can (28 oz) crushed tomatoes",
    "2 tbsp olive oil",
    "2 garlic cloves, grated (or 1 tsp garlic powder)",
    "1 tsp dried oregano",
    "1 tsp fine salt",
    "½ tsp sugar",
    "¼ tsp red pepper flakes (optional)",
    "4 fresh basil leaves, torn (optional)"
   ]}
  ],
  "prep": [
   "Grate 2 garlic cloves."
  ],
  "steps": [
   "Stir everything together in a bowl or a quart jar: 1 can crushed tomatoes, 2 tbsp olive oil, the garlic, 1 tsp oregano, 1 tsp salt, ½ tsp sugar, ¼ tsp red pepper flakes and the basil.",
   "Taste and add a pinch more salt if it's flat.",
   "Use ⅓ to ½ cup per 12-inch pizza, spread thin with the back of a spoon."
  ],
  "fewerDishes": [
   "Mix it right in a quart jar with a lid. That's also how it's stored."
  ],
  "saveTime": [
   "Keeps 1 week in the fridge. Freeze extra in ½-cup portions, one per pizza."
  ],
  "notes": [
   "**Why no-cook?** It cooks on the pizza, and stays fresher and brighter than a long-simmered sauce.",
   "**Brand matters.** If your crushed tomatoes taste tinny, try whole peeled tomatoes crushed by hand."
  ]
 },
 {
  "slug": "slow-cooked-garlic-pizza-sauce",
  "section": "found",
  "title": "Slow-Simmered Garlic Pizza Sauce",
  "subtitle": "Thick, Sweet and Garlicky",
  "category": "Sauces & Gravies",
  "tags": ["pizza", "sauce", "tomato", "garlic", "onion", "stovetop", "freezer"],
  "serves": "about 2½ cups (5 to 6 pizzas)",
  "time": "About 40 minutes",
  "summary": "Garlic and onion cooked soft in olive oil, then simmered with tomatoes and herbs until thick and rich. For when you want a deeper, sweeter sauce.",
  "ingredients": [
   {"items": [
    "3 tbsp olive oil",
    "6 garlic cloves, minced",
    "½ onion, finely diced",
    "1 can (28 oz) crushed tomatoes",
    "1 tsp dried oregano",
    "1 tsp dried basil",
    "1 tsp sugar",
    "¾ tsp fine salt",
    "¼ tsp black pepper"
   ]}
  ],
  "prep": [
   "Mince 6 garlic cloves and finely dice ½ onion together.",
   "Mix 1 tsp oregano, 1 tsp basil, 1 tsp sugar, ¾ tsp salt and ¼ tsp pepper in a small bowl."
  ],
  "steps": [
   "Heat 3 tbsp olive oil in a medium saucepan over medium-low. Cook the garlic and onion 5 minutes, stirring, until soft and fragrant but not browned.",
   "Add 1 can crushed tomatoes and the herb bowl. Bring to a gentle bubble.",
   "Simmer uncovered on low 25 to 30 minutes, stirring now and then, until thick enough that a spoon dragged through it leaves a trail.",
   "Taste for salt. Cool before spreading on pizza."
  ],
  "fewerDishes": [
   "One saucepan. Cool and store it in a jar."
  ],
  "saveTime": [
   "Make a double batch and freeze it in ½-cup portions."
  ],
  "notes": [
   "**Thicker sauce, crisper pizza.** Simmering out the water keeps the crust from getting soggy."
  ]
 },
 {
  "slug": "spicy-arrabbiata-pizza-sauce",
  "section": "found",
  "title": "Spicy Arrabbiata Pizza Sauce",
  "subtitle": "Garlic and Red Pepper Heat",
  "category": "Sauces & Gravies",
  "tags": ["pizza", "sauce", "tomato", "garlic", "spicy", "stovetop", "freezer"],
  "serves": "about 2½ cups (5 to 6 pizzas)",
  "time": "About 25 minutes",
  "summary": "A fiery pizza sauce made by sizzling garlic and red pepper flakes in olive oil before the tomatoes go in. Heat: medium-hot.",
  "ingredients": [
   {"items": [
    "3 tbsp olive oil",
    "6 garlic cloves, thinly sliced",
    "1 to 2 tsp red pepper flakes",
    "1 can (28 oz) crushed tomatoes",
    "1 tsp dried oregano",
    "1 tsp fine salt",
    "½ tsp sugar",
    "1 tbsp chopped Calabrian chilies or hot cherry peppers (optional, for more heat)"
   ]}
  ],
  "prep": [
   "Slice 6 garlic cloves thin."
  ],
  "steps": [
   "Heat 3 tbsp olive oil in a medium saucepan over medium-low. Add the garlic and 1 to 2 tsp red pepper flakes and stir 1 to 2 minutes, until the garlic is pale golden. Don't let it brown dark.",
   "Add 1 can crushed tomatoes, 1 tsp oregano, 1 tsp salt and ½ tsp sugar. Simmer uncovered on low 15 minutes, until slightly thickened.",
   "Stir in the Calabrian chilies if using. Cool before using."
  ],
  "fewerDishes": [
   "One saucepan."
  ],
  "saveTime": [
   "Freezes in ½-cup portions for about 3 months."
  ],
  "notes": [
   "**Heat:** 1 tsp flakes is medium, 2 is hot. Calabrian chilies add a fruity, serious kick."
  ]
 },
 {
  "slug": "garlic-ricotta-white-pizza-sauce",
  "section": "found",
  "title": "Garlic Ricotta White Pizza Spread",
  "subtitle": "No-Cook White Sauce",
  "category": "Sauces & Gravies",
  "tags": ["pizza", "sauce", "white pizza", "garlic", "cheese", "quick"],
  "serves": "about 1¼ cups (2 pizzas)",
  "time": "5 minutes",
  "summary": "Ricotta whipped with lots of garlic, Parmesan, olive oil and oregano. Spread it on dough in place of red sauce for a white pizza.",
  "ingredients": [
   {"items": [
    "1 cup whole-milk ricotta",
    "4 garlic cloves, grated",
    "¼ cup grated Parmesan",
    "1 tbsp olive oil",
    "1 tsp dried oregano",
    "½ tsp fine salt",
    "¼ tsp black pepper",
    "Pinch of red pepper flakes"
   ]}
  ],
  "prep": [
   "Grate 4 garlic cloves."
  ],
  "steps": [
   "Stir everything together in a bowl until smooth: 1 cup ricotta, the garlic, ¼ cup Parmesan, 1 tbsp olive oil, 1 tsp oregano, ½ tsp salt, ¼ tsp pepper and the pepper flakes.",
   "Spread about ½ cup thin on each 12-inch pizza, leaving a ½-inch border."
  ],
  "fewerDishes": [
   "Mix it in the ricotta container if there's room."
  ],
  "saveTime": [
   "Keeps 4 days in the fridge."
  ],
  "notes": [
   "**Lots of garlic is the point.** Use 6 cloves if you love it."
  ]
 },
 pizza({
  "slug": "margherita-pizza",
  "title": "Margherita Pizza",
  "subtitle": "Tomato, Fresh Mozzarella and Basil",
  "tags": ["vegetarian", "tomato", "italian"],
  "summary": "The classic: thin sauce, fresh mozzarella, basil and a drizzle of olive oil.",
  "ingredients": [{"items": [DOUGH, "⅓ cup No-Cook New York-Style Pizza Sauce", "6 oz fresh mozzarella, torn into pieces and patted dry", "1 tbsp grated Parmesan", "6 to 8 fresh basil leaves", "1 tbsp olive oil", "1 tbsp flour, for the parchment"]}],
  "prep": BAKE_PREP.concat(["Tear 6 oz fresh mozzarella into pieces and press them between paper towels to dry."]),
  "steps": [STRETCH, "Spread ⅓ cup sauce thin, leaving the rim bare. Scatter the mozzarella and sprinkle 1 tbsp Parmesan.", SLIDE, "Bake 10 to 13 minutes, until the crust is deep golden and the cheese is bubbling with a few brown spots.", "Top with the basil and drizzle with 1 tbsp olive oil. " + FINISH],
  "notes": ["**Fresh mozzarella is wet.** Drying it keeps the center from getting soggy."]
 }),
 pizza({
  "slug": "crispy-cup-pepperoni-pizza",
  "title": "Crispy Pepperoni Pizza",
  "subtitle": "Curled, Crispy Edges",
  "tags": ["pepperoni"],
  "summary": "Classic pepperoni with a mix of mozzarella and provolone, baked until the pepperoni curls into crispy cups.",
  "ingredients": [{"items": [DOUGH, "⅓ to ½ cup No-Cook New York-Style Pizza Sauce", "1¼ cups shredded low-moisture mozzarella (5 oz)", "¼ cup shredded provolone", "2 oz pepperoni (cup-and-char style curls best)", "1 tbsp grated Parmesan", "½ tsp dried oregano", "1 tbsp flour, for the parchment"]}],
  "prep": BAKE_PREP.concat(["Shred 1¼ cups mozzarella and ¼ cup provolone from blocks and mix them together."]),
  "steps": [STRETCH, "Spread ⅓ to ½ cup sauce, leaving the rim bare. Top with the cheese mix, then 2 oz pepperoni, ½ tsp oregano and 1 tbsp Parmesan.", SLIDE, "Bake 10 to 13 minutes, until the crust is deep golden and the pepperoni edges are crisp.", FINISH],
  "notes": ["**Hot honey** drizzled over the top after baking is a great sweet-spicy finish."]
 }),
 pizza({
  "slug": "garlic-white-pizza-spinach",
  "title": "Garlic White Pizza with Spinach",
  "subtitle": "Ricotta, Mozzarella and Lots of Garlic",
  "tags": ["white pizza", "garlic", "vegetarian", "spinach"],
  "summary": "No red sauce: garlic ricotta spread, mozzarella, spinach and a sprinkle of Parmesan, with garlic oil brushed on the crust.",
  "ingredients": [{"items": [DOUGH, "½ cup Garlic Ricotta White Pizza Spread", "1 cup shredded low-moisture mozzarella (4 oz)", "1 cup baby spinach", "1 tbsp olive oil mixed with 1 grated garlic clove", "2 tbsp grated Parmesan", "Pinch of red pepper flakes", "1 tbsp flour, for the parchment"]}],
  "prep": BAKE_PREP.concat(["Stir 1 tbsp olive oil with 1 grated garlic clove in a small cup."]),
  "steps": [STRETCH, "Brush the rim with the garlic oil. Spread ½ cup garlic ricotta over the middle.", "Scatter 1 cup spinach, then 1 cup mozzarella, 2 tbsp Parmesan and the pepper flakes.", SLIDE, "Bake 10 to 13 minutes, until golden and bubbling.", FINISH],
  "notes": ["**The spinach wilts** under the cheese, so a cup looks like a lot but isn't."]
 }),
 pizza({
  "slug": "hot-honey-soppressata-jalapeno-pizza",
  "title": "Hot Honey Soppressata Pizza with Jalapeño",
  "subtitle": "Sweet, Salty and Spicy",
  "tags": ["spicy", "jalapeño", "salami"],
  "summary": "Spicy soppressata and fresh jalapeño on red sauce and mozzarella, finished with a drizzle of hot honey. Heat: medium-hot.",
  "ingredients": [{"items": [DOUGH, "⅓ cup Spicy Arrabbiata Pizza Sauce or no-cook sauce", "1¼ cups shredded low-moisture mozzarella (5 oz)", "2 oz spicy soppressata or salami, thinly sliced", "1 jalapeño, thinly sliced", "1 tbsp grated Parmesan", "1 to 2 tbsp hot honey (or 2 tbsp honey warmed with ½ tsp red pepper flakes)", "1 tbsp flour, for the parchment"]}],
  "prep": BAKE_PREP.concat(["Slice 1 jalapeño thin. If you don't have hot honey, warm 2 tbsp honey with ½ tsp red pepper flakes for 20 seconds in a small pan."]),
  "steps": [STRETCH, "Spread ⅓ cup sauce, leaving the rim bare. Top with 1¼ cups mozzarella, the soppressata, jalapeño and 1 tbsp Parmesan.", SLIDE, "Bake 10 to 13 minutes, until the crust is deep golden and the soppressata is crisp at the edges.", "Drizzle with 1 to 2 tbsp hot honey. " + FINISH],
  "notes": ["**Seeds in the jalapeño** for more heat, out for less."]
 }),
 pizza({
  "slug": "sausage-peppers-onions-pizza",
  "title": "Sausage, Peppers and Onion Pizza",
  "subtitle": "With Garlic and Hot Italian Sausage",
  "tags": ["sausage", "peppers", "onion", "spicy option"],
  "summary": "Browned Italian sausage with sautéed peppers and onions over red sauce and mozzarella. Cooking the vegetables first keeps the crust crisp.",
  "ingredients": [{"items": [DOUGH, "½ lb hot or sweet Italian sausage, casings removed", "1 tsp olive oil", "1 bell pepper, thinly sliced", "½ onion, thinly sliced", "1 garlic clove, minced", "⅓ cup pizza sauce", "1¼ cups shredded low-moisture mozzarella (5 oz)", "1 tbsp grated Parmesan", "1 tbsp flour, for the parchment"]}],
  "prep": BAKE_PREP.concat(["Slice 1 bell pepper and ½ onion together, and mince 1 garlic clove."]),
  "steps": ["While the oven heats, brown ½ lb sausage in a skillet over medium-high, breaking it up, 6 to 8 minutes, until no pink is left (**160°F**). Scoop it onto a plate, leaving the fat.", "Add 1 tsp olive oil, the pepper and onion to the skillet and cook 5 minutes, until soft. Add the garlic for the last 30 seconds.", STRETCH, "Spread ⅓ cup sauce, leaving the rim bare. Top with 1¼ cups mozzarella, the sausage, peppers and onions, and 1 tbsp Parmesan.", SLIDE, "Bake 11 to 14 minutes, until deep golden and bubbling.", FINISH],
  "fewerDishes": ["Cook the sausage and vegetables in one skillet, one after the other.", "Build the pizza right on the parchment."],
  "notes": ["**Raw vegetables leak water** and make a soggy pizza. Always cook them first."]
 }),
 pizza({
  "slug": "buffalo-chicken-pizza",
  "title": "Buffalo Chicken Pizza",
  "subtitle": "With Blue Cheese and Celery",
  "tags": ["buffalo", "chicken", "spicy"],
  "summary": "Shredded chicken tossed in buffalo sauce over a buffalo-ranch base, mozzarella and blue cheese, finished with sliced celery and green onion. Heat: medium.",
  "ingredients": [{"items": [DOUGH, "1 cup shredded cooked chicken (rotisserie works)", "3 tbsp buffalo wing sauce, divided", "2 tbsp ranch dressing (or plain Greek yogurt)", "1¼ cups shredded low-moisture mozzarella (5 oz)", "2 tbsp crumbled blue cheese", "1 celery stalk, thinly sliced", "1 green onion, sliced", "1 tbsp flour, for the parchment"]}],
  "prep": BAKE_PREP.concat(["Toss 1 cup shredded chicken with 2 tbsp buffalo sauce.", "Stir 1 tbsp buffalo sauce into 2 tbsp ranch for the base.", "Slice 1 celery stalk and 1 green onion."]),
  "steps": [STRETCH, "Spread the buffalo ranch over the dough, leaving the rim bare. Top with 1¼ cups mozzarella, the buffalo chicken and 2 tbsp blue cheese.", SLIDE, "Bake 10 to 13 minutes, until golden and bubbling.", "Top with the celery and green onion. " + FINISH],
  "notes": ["**More heat:** drizzle extra buffalo sauce over the top after baking."]
 }),
 pizza({
  "slug": "chorizo-jalapeno-mexican-pizza",
  "title": "Chorizo Jalapeño Pizza",
  "subtitle": "Mexican-Style, with Lime Crema",
  "tags": ["mexican", "spicy", "chorizo", "jalapeño"],
  "summary": "Mexican chorizo, black beans, onion and jalapeño over salsa and Mexican-blend cheese, finished with cilantro and a lime Greek yogurt crema. Heat: medium-hot.",
  "ingredients": [{"items": [DOUGH, "6 oz raw Mexican chorizo, casings removed", "½ cup salsa (drained of extra liquid)", "1¼ cups shredded Mexican-blend cheese (5 oz)", "½ cup black beans, rinsed", "¼ red onion, thinly sliced", "1 jalapeño, thinly sliced", "¼ cup plain Greek yogurt mixed with 1 tsp lime juice and a pinch of salt", "2 tbsp chopped cilantro", "1 tbsp flour, for the parchment"]}],
  "prep": BAKE_PREP.concat(["Slice ¼ red onion and 1 jalapeño.", "Stir ¼ cup Greek yogurt with 1 tsp lime juice and a pinch of salt for the crema.", "Drain ½ cup salsa in a strainer so it doesn't make the crust soggy."]),
  "steps": ["While the oven heats, cook 6 oz chorizo in a skillet over medium-high, breaking it up, 5 to 6 minutes, until no pink is left (**160°F**). Drain on a paper towel.", STRETCH, "Spread ½ cup salsa, leaving the rim bare. Top with 1¼ cups cheese, the chorizo, ½ cup beans, onion and jalapeño.", SLIDE, "Bake 10 to 13 minutes, until golden and bubbling.", "Drizzle with the lime crema and top with 2 tbsp cilantro. " + FINISH]
 }),
 pizza({
  "slug": "new-england-greek-style-pan-pizza",
  "title": "New England Greek-Style Pan Pizza",
  "subtitle": "Like the Local Pizza House",
  "tags": ["new england", "pan pizza", "cheese"],
  "serves": "2 to 3 (one 12-inch pan pizza)",
  "time": "About 1½ hours, mostly rising in the pan",
  "summary": "The thick, chewy, oily-crisp pizza from New England's Greek pizza houses: dough rises in an oiled pan, a sweet oregano sauce, and a mozzarella-cheddar blend baked right to the edge.",
  "ingredients": [{"items": [DOUGH, "3 tbsp olive oil, for the pan", "½ cup Slow-Simmered Garlic Pizza Sauce, plus ½ tsp dried oregano", "1 cup shredded low-moisture mozzarella (4 oz)", "½ cup shredded mild cheddar (2 oz)", "Toppings you like (optional, kept light)"]}],
  "prep": ["Pour 3 tbsp olive oil into a 12-inch round cake pan, deep-dish pan or 12-inch cast iron skillet and spread it over the bottom and up the sides.", "Mix 1 cup mozzarella and ½ cup cheddar together.", "Stir ½ tsp extra oregano into ½ cup sauce."],
  "steps": ["Put the dough ball in the oiled pan, turn it once, and press it toward the edges. If it shrinks back, wait 10 minutes and press again until it fills the pan.", "Cover and let it rise in the pan 45 to 60 minutes, until puffy.", "Meanwhile, put a rack in the lower-middle position and heat the oven to 475°F (no stone needed).", "Spread the sauce all the way to the edge. Top with the cheese blend all the way to the edge, so it crisps against the pan, then any toppings.", "Bake 15 to 18 minutes, until the cheese is browned and the bottom is golden. Lift an edge with a spatula to check.", "Slide it out onto a cutting board right away so the bottom stays crisp. " + FINISH],
  "fewerDishes": ["It rises and bakes in the same pan. No parchment or peel."],
  "saveTime": ["Press the dough into the pan in the morning and refrigerate it covered. Take it out 1 hour before baking."],
  "notes": ["**The oil and cheese to the edge** are what make it taste like a pizza house pie.", "**Cast iron** gives the crispiest bottom of all."]
 }),
 pizza({
  "slug": "grandma-pizza",
  "title": "Grandma Pizza",
  "subtitle": "Sheet Pan, Crispy Bottom, Feeds a Crowd",
  "tags": ["sheet pan", "feeds a crowd", "garlic"],
  "serves": "4 to 6 (about 12 squares)",
  "time": "About 30 minutes after the dough rises",
  "summary": "A thin-ish square pizza from Long Island: mozzarella goes on first, then spoonfuls of garlicky tomato sauce on top, Parmesan and a drizzle of oil. Great for a football crowd.",
  "ingredients": [{"items": ["1 batch Grandma Sheet Pan Pizza Dough, risen in its oiled pan", "2 cups shredded low-moisture mozzarella (8 oz)", "1½ cups No-Cook New York-Style Pizza Sauce", "2 garlic cloves, thinly sliced", "¼ cup grated Parmesan", "1 tbsp olive oil", "1 tsp dried oregano", "Fresh basil (optional)"]}],
  "prep": ["Put a rack in the lowest position and heat the oven to 475°F.", "Slice 2 garlic cloves thin and stir them into 1½ cups sauce."],
  "steps": ["Scatter 2 cups mozzarella over the risen dough all the way to the edges.", "Spoon the sauce over the cheese in big dollops or stripes, so some cheese still shows.", "Sprinkle ¼ cup Parmesan and 1 tsp oregano, and drizzle 1 tbsp olive oil over the top.", "Bake on the lowest rack 18 to 22 minutes, until the edges are deep golden and the bottom is crisp. Lift a corner to check.", "Slide it onto a cutting board, top with basil, and cut into squares."],
  "fewerDishes": ["Dough, toppings and baking all happen in one sheet pan."],
  "notes": ["**Cheese first, sauce on top** keeps the dough from getting soggy and lets the sauce caramelize."]
 }),
 pizza({
  "slug": "cast-iron-skillet-pizza",
  "title": "Cast Iron Skillet Pizza",
  "subtitle": "The Most Forgiving Crispy Crust",
  "tags": ["cast iron", "pan pizza", "skillet"],
  "summary": "Dough pressed into a hot, oiled cast iron skillet, started on the stovetop to crisp the bottom, then finished in the oven. The easiest way to a crisp, golden crust at home.",
  "ingredients": [{"items": [DOUGH, "2 tbsp olive oil", "⅓ cup pizza sauce", "1¼ cups shredded low-moisture mozzarella (5 oz)", "Toppings you like, kept light (cook watery vegetables first)", "1 tbsp grated Parmesan"]}],
  "prep": ["Put a rack in the upper-middle position and heat the oven to 500°F.", "Shred 1¼ cups mozzarella and get your toppings ready, since the skillet moves fast."],
  "steps": ["Pour 2 tbsp olive oil into a cold 12-inch cast iron skillet. Press the dough into it, up to the edges. Rest 10 minutes and press again if it shrinks.", "Top with ⅓ cup sauce, then the mozzarella, toppings and Parmesan.", "Set the skillet on the stovetop over medium-high for 3 to 4 minutes, until you hear sizzling and the bottom is golden when you lift an edge with a spatula.", "Move it to the oven with an oven mitt and bake 10 to 12 minutes, until the cheese is browned.", "Slide the pizza out onto a board right away. The handle is extremely hot. " + FINISH],
  "fewerDishes": ["One skillet, no parchment, no peel."],
  "notes": ["**Best for crust trouble.** The stovetop step guarantees a crisp bottom even if your oven runs cool."]
 }),
 pizza({
  "slug": "calzones",
  "title": "Calzones",
  "subtitle": "Ricotta, Mozzarella and Your Fillings",
  "category": "Sandwiches & Pizza",
  "tags": ["calzone", "cheese", "freezer"],
  "serves": "4 calzones",
  "time": "About 40 minutes, plus heating the oven",
  "summary": "Pizza dough folded around a garlicky ricotta and mozzarella filling with pepperoni, sausage or vegetables, baked golden, with sauce on the side for dipping.",
  "ingredients": [{"items": ["1 batch pizza dough (2 dough balls), at room temperature", "1 cup whole-milk ricotta", "1½ cups shredded low-moisture mozzarella (6 oz)", "¼ cup grated Parmesan", "1 tsp garlic powder", "½ tsp dried oregano", "1½ cups fillings, such as pepperoni, cooked sausage, or sautéed peppers and onions", "1 egg, beaten, for brushing", "1 cup pizza sauce, warmed, for dipping", "Flour, for the counter"]}],
  "prep": ["Put a rack in the middle and heat the oven to 475°F. Line a baking sheet with parchment.", "Mix the filling in a bowl: 1 cup ricotta, 1½ cups mozzarella, ¼ cup Parmesan, 1 tsp garlic powder, ½ tsp oregano and 1½ cups fillings.", "Beat 1 egg in a small cup."],
  "steps": ["Cut each dough ball in half to make 4 pieces. On a floured counter, stretch or roll each into an 8-inch round.", "Spoon a quarter of the filling onto one half of each round, leaving a 1-inch border.", "Fold the other half over and press the edges. Roll and crimp them with a fork so they're sealed tight.", "Set them on the parchment, brush with the egg, and cut 2 small slits in each top so steam can escape.", "Bake 15 to 18 minutes, until deep golden brown.", "Rest 5 minutes, since the filling is very hot. Serve with warm sauce for dipping."],
  "fewerDishes": ["Mix the filling in the ricotta container if it fits, or one bowl."],
  "saveTime": ["Freeze baked, cooled calzones wrapped in foil. Reheat from frozen at 375°F for 25 to 30 minutes."],
  "notes": ["**Sauce goes on the side,** not inside, or the calzones leak and get soggy.", "**Cook all meats and wet vegetables** before filling."]
 }),
 pizza({
  "slug": "air-fryer-personal-pizzas",
  "title": "Air Fryer Personal Pizzas",
  "subtitle": "In the Cuisinart Air Fryer Toaster Oven",
  "tags": ["air fryer", "quick", "kids"],
  "serves": "4 personal pizzas",
  "time": "About 30 minutes",
  "summary": "Small pizzas made from one dough ball cut in two, par-cooked for a crisp bottom, then topped and air fried. Easy for a quick game-day bite.",
  "ingredients": [{"items": ["2 dough balls (1 batch), each cut in half", "1 tbsp olive oil", "¾ cup pizza sauce", "2 cups shredded low-moisture mozzarella (8 oz)", "Toppings you like (pepperoni, cooked sausage, peppers)", "Flour, for the counter"]}],
  "prep": ["Cut each dough ball in half to make 4 small balls.", "Shred 2 cups mozzarella and get the toppings ready."],
  "steps": ["Stretch one piece into a 7-inch round that fits your air fryer basket.", "Brush the top lightly with olive oil. Air fry at 400°F for 3 to 4 minutes, until the dough is set and just starting to color.", "Flip it over so the cooked side is up. Spread 3 tbsp sauce and top with ½ cup mozzarella and toppings.", "Air fry at 375°F for 4 to 6 minutes, until the cheese melts and the bottom is golden.", "Repeat with the rest."],
  "fewerDishes": ["No pans: everything cooks in the air fryer basket."],
  "saveTime": ["Par-cook all 4 crusts ahead, cool and freeze them. Top and air fry from frozen."],
  "notes": ["**Par-cooking the crust first** is what keeps small air fryer pizzas from being raw in the middle.", "**Check your basket size.** The TOA-55WM fits about an average frozen pizza."]
 })
]);
})();
