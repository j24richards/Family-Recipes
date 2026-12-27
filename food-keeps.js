// How long food keeps: a reference page (#/keeps) built from USDA's FoodKeeper data.
// Times come straight from FoodKeeper (USDA FSIS, public domain). Only spelling was tidied.
// The page code and the Ask page helper (keepsAsk) live here too. To remove: delete this file,
// its script tag, the 'keeps' line in route(), the More tile and the keepsAsk line in askAnswer.
(function(){
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CATS = ["Leftovers, deli & salads", "Meat", "Bacon, ham & sausage", "Chicken & turkey", "Fish & seafood", "Dairy & eggs", "Vegetables & herbs", "Fruit", "Bread & baked goods", "Grains, beans & pasta", "Condiments & sauces", "Pantry & snacks", "Baking & spices", "Frozen foods", "Drinks", "Tofu & vegetarian", "Baby food"];
// Each row: [category, name, detail, pantry, pantry from purchase, pantry after opening,
//            fridge, fridge from purchase, fridge after opening, fridge after thawing,
//            freezer, freezer from purchase, tips]
const D = [[5,"Butter","","","","","","1-2m","","","","6-9m","May be left at room temperature for 1 to 2 days."],
[5,"Buttermilk","","","","","","1-2w","","","","3m"],
[5,"Cheese","hard such as cheddar, swiss, block parmesan","","","","","6m","3-4w","","","6m"],
[5,"Cheese","parmesan; shredded or grated","","","","","12m","","","N",""],
[5,"Cheese","shredded; cheddar, mozzarella, etc.","","","","","1m","","","","3-4m"],
[5,"Cheese","processed slices","","","","","3-4w","","","N",""],
[5,"Cheese","soft such as brie, bel paese, goat","","","","","1-2w","","","","6m"],
[5,"Coffee creamer","liquid refrigerated","","","","","3w","","","",""],
[5,"Cottage cheese","","","","","","2w","1w","","N",""],
[5,"Cream cheese","","","","","","2w","","","N",""],
[5,"Cream","whipping, ultrapasteurized","","","","","1m","1w","","N",""],
[5,"Cream","whipped, sweetened","","","","1d","","","","1-2m",""],
[5,"Cream","half and half","","","","","3-4d","","","","4m"],
[5,"Cream","heavy","","","","","10d","","","","3-4m"],
[5,"Cream","light","","","","","1w","","","","3-4m","Use for cooking."],
[5,"Dips","sour cream based","","","","","2w","","","N",""],
[5,"Egg substitutes","liquid","","","","","7d","3d","","N",""],
[5,"Eggnog","commercial","","","","","3-5d","","","","6m"],
[5,"Eggs","in shell","","","","","3-5w","","","N",""],
[5,"Eggs","raw whites, yolks","","","","2-4d","","","","12m",""],
[5,"Eggs","hard boiled cooked","","","","1w","","","","N",""],
[5,"Egg dishes","","","","","3-4d","","","","2-3m","","Freezing guidance applies to egg dishes after baking."],
[5,"Kefir","fermented milk","","","","","1w","1-2d","","N",""],
[5,"Margarine","","","","","","6m","","","","12m"],
[5,"Milk","plain or flavored","","","","U","","","","","3m"],
[5,"Pudding","","","","","U","","2d","","N",""],
[5,"Sour cream","","","","","U","","","","N",""],
[5,"Whipped cream","aerosol can","","","","","3-4w","","","N",""],
[5,"Whipped topping","aerosol can","","","","","3m","","","N",""],
[5,"Whipped topping","tub","","","","","2w","","","14m",""],
[5,"Yogurt","","","","","","1-2w","","","1-2m",""],
[1,"Beef","rib roast, bone-in","","","","","3-5d","","","","4-12m"],
[1,"Beef","rib roast; boneless, rolled","","","","","3-5d","","","","4-12m"],
[1,"Beef","round or rump roast","","","","","3-5d","","","","4-12m"],
[1,"Beef","tenderloin, whole","","","","","3-5d","","","","4-12m"],
[1,"Beef","tenderloin, half","","","","","3-5d","","","","4-12m"],
[1,"Beef","chuck roast, brisket","","","","","3-5d","","","","4-12m"],
[1,"Beef","steaks","","","","","3-5d","","","","4-12m"],
[1,"Beef","stew, cubes","","","","","3-5d","","","","4-12m"],
[1,"Beef","short ribs","","","","","3-5d","","","","4-12m"],
[1,"Beef","ground","","","","","1-2d","","","","3-4m"],
[1,"Lamb","leg, bone-in - small","","","","","3-5d","","","","4-12m"],
[1,"Lamb","leg, bone-in - large","","","","","3-5d","","","","4-12m"],
[1,"Lamb","leg; boneless, rolled","","","","","3-5d","","","","4-12m"],
[1,"Lamb","crown roast","","","","","3-5d","","","","4-12m"],
[1,"Lamb","shoulder roast or shank leg half","","","","","3-5d","","","","4-12m"],
[1,"Lamb","cubes for kabobs","","","","","3-5d","","","","4-12m"],
[1,"Lamb","ground","","","","","1-2d","","","","3-4m"],
[1,"Lamb","chops, ribs, or loin","","","","","3-5d","","","","4-12m"],
[1,"Lamb","leg steaks","","","","","3-5d","","","","4-12m"],
[1,"Lamb","stew meat, pieces","","","","","3-5d","","","","4-12m"],
[1,"Lamb","shanks","","","","","3-5d","","","","4-12m"],
[1,"Lamb","breast, rolled","","","","","3-5d","","","","4-12m"],
[1,"Veal","shoulder roast, boneless","","","","","3-5d","","","","4-12m"],
[1,"Veal","leg rump or round roast, boneless","","","","","3-5d","","","","4-12m"],
[1,"Veal","loin roast, bone-in","","","","","3-5d","","","","4-12m"],
[1,"Veal","ground","","","","","1-2d","","","","3-4m"],
[1,"Pork","loin roast, bone-in","","","","","3-5d","","","","4-12m"],
[1,"Pork","loin roast, boneless","","","","","3-5d","","","","4-12m"],
[1,"Pork","loin chops, bone-in","","","","","3-5d","","","","4-12m"],
[1,"Pork","loin chops, boneless","","","","","3-5d","","","","4-12m"],
[1,"Pork","crown roast - small","","","","","3-5d","","","","4-12m"],
[1,"Pork","crown roast - large","","","","","3-5d","","","","4-12m"],
[1,"Pork","tenderloin","","","","","3-5d","","","","4-12m"],
[1,"Pork","tenderloin medallions or loin cubes","","","","","3-5d","","","","4-12m"],
[1,"Goat","tender whole cuts (legs, ribs, shoulder, loin)","","","","","3-5d","","","","4-12m"],
[1,"Goat","less tender whole cuts (stew meat, riblets, shanks)","","","","","3-5d","","","","4-12m"],
[1,"Pork","ribs","","","","","3-5d","","","","4-12m"],
[1,"Pork","ground","","","","","1-2d","","","","3-4m"],
[1,"Pork","shoulder","","","","","3-5d","","","","4-12m"],
[1,"Pork","loin, cubes","","","","","3-5d","","","","4-12m"],
[1,"Venison","round, rump, loin, or rib roast","","","","","3-5d","","","","4-12m"],
[1,"Variety meats","liver, tongue, chitterlings, etc.","","","","","1-2d","","","","3-4m"],
[1,"Goat","ground","","","","","1-2d","","","","3-4m"],
[2,"Bacon","","","","","","1w","1w","","","1m"],
[2,"Corned beef","in pouch with pickling juices","","","","","5-7d","","","","1m"],
[2,"Ham","canned (“keep refrigerated” label)","","","","","6-9m","","","N",""],
[2,"Ham","fully cooked, bone-in, whole","","","","","1w","","","","1-2m"],
[2,"Ham","fully cooked, bone-in, half","","","","","1w","","","","1-2m"],
[2,"Ham","fully cooked, slices, half, or spiral cut","","","","","3-4d","","","","1-2m"],
[2,"Ham","fully cooked, arm picnic shoulder, boneless","","","","","1w","","","","1-2m"],
[2,"Ham","fully cooked, canned, boneless (refrigerated)","","","","","6-9m","3-5d","","","1-2m"],
[2,"Ham","fully cooked, vacuum packed, boneless","","","","","2w","","","","1-2m"],
[2,"Ham","fresh, cook-before-eating, bone-in, whole","","","","","1w","","","","1-2m"],
[2,"Ham","fresh, cook-before-eating, bone-in, half","","","","","1w","","","","1-2m"],
[2,"Ham","fresh, cook-before-eating, shank or butt portion, bone-in","","","","","1w","","","","1-2m"],
[2,"Ham","fresh, cook-before-eating, arm picnic shoulder, boneless","","","","","1w","","","","1-2m"],
[2,"Ham","fresh, cook-before-eating, shoulder roll (butt), boneless","","","","","1w","","","","1-2m"],
[2,"Ham","fresh, uncooked, whole leg, bone-in","","","","","1w","","","","1-2m"],
[2,"Ham","fresh, uncooked, whole leg, boneless","","","","","1w","","","","1-2m"],
[2,"Ham","fresh, uncooked, half leg, bone-in","","","","","1w","","","","1-2m"],
[2,"Ham","country ham (whole or half)","","","","","1w","","","","1-2m"],
[2,"Hot dogs","","","","","","2w","1w","","","1-2m"],
[2,"Sausage","raw bulk type or patties","","","","","1-2d","","","","1-2m"],
[2,"Sausage","fully cooked smoked links, kielbasa","","","","","1w","","","","1-2m"],
[2,"Sausage","hard, dry (pepperoni), sliced","","","","","2-3w","","","","1-2m"],
[1,"Stuffed, raw pork chops","","","","","","1-2d","","","","9m"],
[1,"Raw kabobs with vegetables","","","","","","1-2d","","","","3-4m"],
[1,"Bacon","fully cooked","","6m","","","","5-14d","","",""],
[1,"Ham","shelf-stable cans","","6-9m","","","","5-14d","","",""],
[1,"Jerky","commercially dried","","12m","","","","2-3m","","",""],
[1,"Jerky","homemade","1-2m","","","1-2m","","","","",""],
[1,"Meat products","canned","","5y","","","","3-4d","","",""],
[1,"Retort pouches or boxes","","","","","","","3-4d","","",""],
[3,"Chicken","whole","","","","","1-2d","","","","12m"],
[3,"Turkey","whole","","","","","1-2d","","","","12m"],
[3,"Ground turkey or chicken","","","","","","1-2d","","","","3-4m"],
[3,"Chicken parts","breast halves, bone-in","","","","","1-2d","","","","9m"],
[3,"Chicken parts","breast halves, boneless","","","","","1-2d","","","","9m"],
[3,"Chicken parts","legs or thighs","","","","","1-2d","","","","9m"],
[3,"Turkey parts","breast halves, bone-in","","","","","1-2d","","","","9m"],
[3,"Turkey parts","breast halves, boneless","","","","","1-2d","","","","9m"],
[3,"Turkey parts","legs or thighs","","","","","1-2d","","","","9m"],
[3,"Duckling","domestic or wild, whole","","","","","1-2d","","","","6m"],
[3,"Goose","domestic or wild, whole","","","","","1-2d","","","","6m"],
[3,"Pheasant","young, whole","","","","","1-2d","","","","6m"],
[3,"Quail","whole","","","","","1-2d","","","","6m"],
[3,"Capon","whole","","","","","1-2d","","","","12m"],
[3,"Cornish Hens","whole","","","","","1-2d","","","","12m"],
[3,"Giblets","","","","","","1-2d","","","","3-4m"],
[3,"Stuffed, raw chicken breasts","","","","","1-2d","","","","9m",""],
[3,"Raw kabobs with vegetables","","","","","1-2d","","","","3-4m",""],
[3,"Turducken","","","","","N","","","","","9m"],
[3,"Chicken nuggets, patties","","","","","","","","1-2d","","1-3m"],
[3,"Cooked poultry dishes","","","","","3-4d","","","","4-6m",""],
[3,"Fried chicken","","","","","3-4d","","","","4m",""],
[0,"Poultry pieces","covered with gravy or broth","","","","3-4d","","","","1-2m",""],
[3,"Rotisserie chicken","","","","","","3-4d","","","","4m"],
[3,"Canned chicken","","","5y","","","","3-4d","","",""],
[3,"Retort pouches or boxes","","","","","","","3-4d","","",""],
[4,"Lean fish","cod, flounder, haddock, halibut, sole, etc.","","","","","1-2d","","","","6-8m"],
[4,"Lean fish","pollock, ocean perch, rockfish, sea trout.","","","","","1-2d","","","","4-8m"],
[4,"Fatty fish","bluefish, catfish, mackerel, mullet, salmon, tuna, etc.","","","","","1-2d","","","","2-3m"],
[4,"Caviar","fresh, in jar","","","","","1-4w","2d","","N",""],
[4,"Cooked fish","all","","","","3-4d","","","","1-2m",""],
[4,"Surimi seafood","","","","","U","","","","","9m"],
[4,"Scallops","","","","","","1-3d","","","","6-18m"],
[4,"Shrimp, crayfish","","","","","","1-3d","","","","6-18m"],
[4,"Squid","","","","","","1-3d","","","","6-18m"],
[4,"Shucked clams, mussels, and oysters","","","","","","3-10d","","","","3-4m"],
[4,"Crab meat","fresh","","","","1-3d","","","","2-4m",""],
[4,"Crab meat","pasteurized","","","","","10-12m","3-5d","","","4-10m"],
[4,"Crab legs","king, dungeness, snow","","","","","2-4d","","","","9-12m"],
[4,"Live clams, mussels, crab, and oysters","","","","","","1-2d","","","","2-3m"],
[4,"Fresh whole lobster","live","","","","","1d","","","N","","It is not safe to cook and eat a whole lobster if it is dead at the time of preparation."],
[4,"Fresh lobster tails","cooked","","","","","2-3d","","","","2-4w"],
[4,"Fresh clams, mussels, oysters","","","","","","5-10d","","","N",""],
[4,"Fresh whole lobster","frozen","","","","","1-2d","","","","2-4w"],
[4,"Cooked shellfish","all","","","","3-4d","","","","","1-3m"],
[4,"Herring","glass packed, in wine sauce","","","","","4-6m","","","N",""],
[4,"Fish","hot smoked, air pack","","","","","14-45d","","","","9-12m"],
[4,"Fish","hot smoked, vacuum pack","","","","","14-45d","","","","6-12m"],
[4,"Fish","cold smoked, air pack","","","","","14-30d","","","","9-12m"],
[4,"Fish","cold smoked, vacuum pack","","","","","21-30d","","","","9-12m"],
[15,"Tofu","","","","","","1w","","","","5m"],
[15,"Miso","","","","","","1y","","","N",""],
[15,"Soy flour","full-fat","","2m","","","6m","","","",""],
[15,"Textured soy protein","TSP","","2y","3-4m","","","","","",""],
[15,"Re-hydrated textured soy protein","TSP","","3-4m","","3-4d","","","","","","Refrigeration time applies to prepared product."],
[0,"Leftovers","with meat, fish, poultry, or egg","","","","3-4d","","","","2-3m",""],
[0,"Leftovers","without meat, fish, poultry, or egg (such as cooked vegetables, rice, or potatoes)","","","","3-4d","","","","1-2m",""],
[0,"Leftovers","pizza","","","","3-4d","","","","1-2m",""],
[0,"Commercial brand vacuum-packed dinners","with USDA seal","","","","","2w","","","N",""],
[0,"Cooked pasta","","","","","3-5d","","","","1-2m",""],
[0,"Cooked rice","","","","","4-6d","","","","6m",""],
[0,"Fruit, cut","","","","","U","","4d","","N",""],
[0,"Guacamole","","","","","3-4d","","","","3-4m",""],
[0,"Hummus","commercial (pasteurized, with preservatives)","","","","","3m","7d","","N",""],
[0,"Hummus","traditional (no preservatives, not pasteurized)","","","","7d","","","","N",""],
[0,"Luncheon meat or poultry","store-sliced","","","","","3-5d","","","1-2m",""],
[0,"Main dishes or meals","hot or refrigerated","","","","","3-4d","","","2-3m",""],
[0,"Meats","covered with gravy or broth","","","","3-4d","","","","6m",""],
[0,"Olives","from olive bar","","","","","2w","","","N",""],
[0,"Pate","","","","","","1-2d","","","1-2m",""],
[0,"Luncheon meat or poultry","pre-packaged","","","","","2w","3-5d","","","1-2m"],
[0,"Soup, stews","","","","","3-4d","","","","2-3m",""],
[0,"Casseroles","","","","","3-4d","","","","",""],
[8,"Commercial bread products","including pan breads, flat breads, rolls, and buns","","14-18d","","","","2-3w","","","3-5m"],
[9,"Tortillas","flour","","3m","","","","3m","","","6m"],
[8,"Commercial cakes and muffins","","","3-7d","","","","7-10d","","","6m"],
[8,"Cheesecake","","","","","","","5-7d","","","3-6m"],
[8,"Cookies","soft","","2-3m","","","","","","","8-12m"],
[8,"Cookies","crispy","","4-6m","","","","","","","8-12m"],
[8,"Dairy filled eclairs","","","","","","","2-3d","","","3m"],
[8,"Doughnuts","","","1-2d","","","","2d","","N",""],
[8,"Fruit cake","","","6m","","","","12m","","","12m"],
[8,"Pastries, danish","","","5-10d","","","","14m","","N",""],
[8,"Cream pies","banana cream, coconut cream, butterscotch","","","","","","3-4d","","N",""],
[8,"Chiffon pies","chocolate, lemon","","","","","","1-2d","","N",""],
[8,"Fruit pies","apple, peach, blueberry, apricot, cherry, blackberry","1-2d","","","","","1w","","8m",""],
[8,"Pies","mincemeat","2h","","","","","1w","","8m",""],
[8,"Pies","pecan","2h","","","","","3-4d","","1-2m",""],
[8,"Pies","pumpkin","2h","","","","","3-4d","","1-2m",""],
[8,"Quiche","","2h","","","","","3-5d","","2-3m",""],
[12,"Baking powder","","","6-18m","3-6m","","","","","",""],
[12,"Baking soda","","","2-3y","6m","","","","","",""],
[12,"Biscuit or pancake mix","","","9m","","","","","","",""],
[12,"Cake, brownie, bread mixes","","","12-18m","","","","","","",""],
[12,"Chocolate","unsweetened and semi-sweet, solid","","1-2y","1y","","","","","",""],
[12,"Cocoa and cocoa mixes","","","I","1y","","","","","",""],
[12,"Cornmeal","regular, degerminated","","6-12m","2y","","","1y","","",""],
[12,"Cornmeal","stone ground or blue","","1m","N","","","2-4m","","",""],
[12,"Cornstarch","","","18-24m","18m","","","","","",""],
[12,"Flour","white","","6-12m","6-8m","","","1y","","",""],
[12,"Flour","whole wheat","","3-6m","","","","6-8m","","",""],
[12,"Frosting or icing","","","10-12m","","","","2-3w","","",""],
[12,"Gelatin","flavored","","10-12m","3-4m","","","","","",""],
[12,"Gelatin","unflavored","","3y","N","","","","","",""],
[12,"Oils","olive or vegetable","","6-12m","3-5m","","","4m","","",""],
[12,"Nut oils","","","6-12m","3-8m","","","6-8m","","",""],
[12,"Vegetable oil sprays","","","2y","1y","","","","","",""],
[12,"Shortening","solid","","1-2y","6-12m","","","","","",""],
[12,"Tamarind paste","","","6-12m","6m","","","2-3m","","",""],
[12,"Chili powder","","","2y","2y","","","","","",""],
[12,"Seasoning blends","","","1-2y","1-2y","","","","","",""],
[12,"Flavored or herb mixes","","","6m","","","","","","",""],
[12,"Garlic","chopped, commercial jars","","8-12m","","","","","","",""],
[12,"Herbs","dried","","1-2y","1-2y","","","","","",""],
[12,"Spice/spices","whole","","3-4y","3-4y","","","","","",""],
[12,"Spice/spices","ground","","2-3y","2-3y","","","","","",""],
[12,"Sugar","brown","I","","18-24m","","","","","","","Sugar never spoils, but for best quality use within 2 years of opening."],
[12,"Sugar","granulated","I","","18-24m","","","","","","","Sugar never spoils, but for best quality use within 2 years of opening."],
[12,"Sugar","confectioners","I","","18-24m","","","","","","","Sugar never spoils, but for best quality use within 2 years of opening."],
[12,"Sugar substitutes","","","2y","I","","","","","",""],
[12,"Tapiocas","","","12m","12m","","","","","",""],
[8,"Tube cans","of biscuits, rolls, pizza dough, etc.","","","","U","","","","N",""],
[8,"Ready-to-bake pie crust","","","","","U","","","","","2m"],
[8,"Cookie dough","","","","","U","","","","","2m"],
[7,"Apples","","","3w","","","4-6w","","","8m","","Freezing guidance applies to cooked product."],
[7,"Apricots","","R","","","2-5d","","","","N","","Ripe is when this item is tender, fully developed and ready to eat. Timeline for refrigerator applies to ripe fruit."],
[7,"Avocados","","R","","","3-4d","","","","N","","Ripe is when this item is tender, fully developed and ready to eat. Timeline for refrigerator applies to ripe fruit."],
[7,"Bananas","","R","","","3d","","","","2-3m","","Ripe is when this item is tender, fully developed and ready to eat. Timeline for refrigerator applies to ripe fruit; skin will blacken."],
[7,"Berries","cherries, goose berries, lychee","","","","","7d","","","12m",""],
[7,"Berries","blackberries, boysenberries, currant","","","","","3-6d","","","12m",""],
[7,"Blueberries","","","","","","1-2w","","","8-12m",""],
[7,"Cherimoya","","R","","","4d","","","","10-12m","","Ripe is when this item is tender, fully developed and ready to eat. Timeline for refrigerator applies to ripe fruit."],
[7,"Citrus fruit","lemon, lime, orange, grapefruit, tangerines, clementines","","10d","","","10-21d","","","N",""],
[7,"Coconut","shredded","","1y","","","","8m","","1y","","Applies to unopened coconut."],
[7,"Coconuts","fresh","","1w","","","2-3w","","","N",""],
[7,"Cranberries","","","","","","2m","","","12m",""],
[7,"Dates","","","2m","","","12m","","","1-2y",""],
[7,"Grapes","","","1d","","","1w","","","1m","","Freezing guidance applies to whole grapes."],
[7,"Guava","","R","","","2-4d","","","","N","","Timeline for refrigerator applies to ripe fruit. Note, these spoil quickly."],
[7,"Kiwi fruit","","R","","","3-6d","","","","N","","Ripe is when this item is tender, fully developed and ready to eat. Timeline for refrigerator applies to ripe fruit."],
[7,"Melons","","R","","","","2w","2-4d","","1m","","Until ripe, then 7 days. Freezing guidance applies to balled melon."],
[7,"Papaya, mango, feijoa, passionfruit, casaba melon","","","3-5d","","","1w","","","6-8m",""],
[7,"Peaches, nectarines, plums, pears, sapote","","R","","","3-5d","","","","2m","","Timeline for refrigerator applies to ripe fruit. Until ripe, then 1 to 2 days. Freezing guidance applies to product when sliced, with lemon juice and sugar."],
[7,"Pineapple","","R","","","5-7d","","","","10-12m","","Timeline for refrigerator applies to ripe fruit. Until ripe, then 1 to 2 days."],
[7,"Plantains","","R","","","3-5d","","","","10-12m","","Timeline for refrigerator applies to ripe fruit. Until ripe, then 1 to 2 days."],
[7,"Pomegranate","","","2-5d","","","1-3m","","","10-12m",""],
[6,"Artichokes, whole","","","1-2d","","","1-2w","","","N",""],
[6,"Asparagus","","","","","","3-4d","","","","5m"],
[6,"Bamboo shoots","","","","","","2w","5d","","",""],
[6,"Beans and peas","green, fava, lima, soybean, wax, snow, sugar snap","","","","","3-5d","","","","8m"],
[6,"Beets","","","1d","","","1-2w","","","","6-8m"],
[6,"Bok choy","","","","","","2-3d","","","","10-12m"],
[6,"Broccoli and broccoli raab (rapini)","","","","","","3-5d","","","","10-12m"],
[6,"Brussels sprouts","","","","","","3-5d","","","","10-12m"],
[6,"Cabbage","","","","","","1-2w","","","","10-12m"],
[6,"Carrots, parsnips","","","","","","2-3w","","","","10-12m"],
[6,"Cauliflower","","","","","","3-5d","","","","10-12m"],
[6,"Celery","","","","","","1-2w","","","","10-12m"],
[6,"Corn on the cob","","","","","","1-2d","","","","8m"],
[6,"Cucumbers","","","","","","4-6d","","","N",""],
[6,"Eggplant","","","1d","","","4-7d","","","","6-8m"],
[6,"Garlic","","","1m","","","3-14d","","","","1m","Store unbroken bulbs in pantry. Store individual cloves in refrigerator."],
[6,"Ginger root","","","2-5d","","","2-3w","","","","6m"],
[6,"Greens","","","","","","1-4d","","","","10-12m"],
[6,"Herbs","","","","","","7-10d","","","","1-2m"],
[6,"Leeks","","","","","","1-2w","","","","10-12m"],
[6,"Lettuce","iceberg, romaine","","","","","1-2w","","","N",""],
[6,"Lettuce","leaf, spinach","","","","","3-7d","","","N",""],
[6,"Mushrooms","","","","","","3-7d","","","","10-12m"],
[6,"Okra","","","1d","","","2-3d","","","","10-12m","Highly perishable when stored in the pantry."],
[6,"Onions","yellow, white, red, etc.","","1m","","","2m","","","","10-12m"],
[6,"Onions","spring or green","","1m","","","1w","","","","10-12m"],
[6,"Peppers","","","","","","4-14d","","","","6-8m"],
[6,"Potatoes","","","1-2m","","","1-2w","","","10-12m","","This is the recommended storage method for whole potatoes. The United States Potato Board notes refrigeration can cause potatoes to darken during cooking and to develop an unpleasantly sweet taste. Freezer timeline applies to cooked and mashed potatoes."],
[6,"Pumpkins","","","2-3m","","","3-5m","","","",""],
[6,"Radishes","","","","","","10-14d","","","N",""],
[6,"Rhubarb","","","","","","3-7d","","","",""],
[6,"Rutabagas","","","1w","","","2-3w","","","","8-10m"],
[6,"Squash","summer and zucchini","","1-5d","","","4-5d","","","","10-12m"],
[6,"Squash","winter","","2-6w","","","1-3m","","","","10-12m"],
[6,"Tamarind","","","1-3w","","","6m","","","1y","","Refrigeration guidelines apply to just the pulp. Freezing guidelines apply to just the pulp."],
[6,"Taro","","","7d","","","2-3d","","","","","Refrigeration not recommended."],
[6,"Tomatoes","","R","","","","","","","","2m","Until ripe, then 7 days. Refrigeration may affect flavor; USDA recommends pantry storage."],
[6,"Turnips","","","","","","2w","","","","8-10m"],
[6,"Yuca/cassava","","","7d","","","3d","","","","1-2m"],
[13,"Dough","commercial (bread or cookie)","","","","3-4d","","","","","12m","Recommendation is for storage after cooking. Keep frozen. For safety, cook as directed."],
[13,"Egg substitutes","","","","","3-4d","","","","","12m","Recommendation is for storage after cooking. Keep frozen. For safety, cook as directed."],
[13,"Fish","breaded","","","","N","","","","","18m","Keep frozen. For safety, cook as directed. Not recommended to refrigerate after cooking due to decreased quality."],
[13,"Fish","raw but headed and gutted","","","","3-4d","","","","","6m","Recommendation is for storage after cooking. Keep frozen. For safety, cook as directed."],
[13,"Frozen potato products","fries, hashbrowns, tater tots","","","","N","","","","","12m","Keep frozen. For safety, cook as directed. Not recommended to refrigerate after cooking due to decreased quality."],
[13,"Frozen pretzels","","","","","3-4d","","","","","9m","Recommendation is for storage after cooking. Keep frozen. For safety, cook as directed."],
[13,"Fruits","such as berries, melons","","","","","","","","","10-18m","Thawing in the refrigerator is not recommended."],
[13,"Ice cream","","","","","","","","","","6m"],
[13,"Ice pops","","","","","","","","","","9m"],
[13,"Juice concentrates","","","","","","","","","","2y"],
[13,"Lobster tails","","","","","3-4d","","","","","8m","Recommendation is for storage after cooking. Keep frozen. For safety, cook as directed."],
[13,"Pancakes, waffles","","","","","N","","","","","3m","Keep frozen. For safety, cook as directed. Not recommended to refrigerate after cooking due to decreased quality."],
[13,"Sausages","uncooked","","","","3-4d","","","","","1-2m","Recommendation is for storage after cooking. Keep frozen. For safety, cook as directed."],
[13,"Sausages","precooked","","","","3-4d","","","","","1-2m","Recommendation is for storage after cooking. Keep frozen. For safety, cook as directed."],
[13,"Sherbet, sorbet","","","","","N","","","","","9m","Not recommended to refrigerate after cooking due to decreased quality."],
[13,"Shrimp, shellfish","","","","","3-4d","","","","","12-18m","Recommendation is for storage after cooking. Keep frozen. For safety, cook as directed."],
[13,"Soy crumbles and hot dogs","","","","","3-4d","","","","","1-2m","Recommendation is for storage after cooking. Keep frozen. For safety, cook as directed."],
[13,"Soy meat substitutes","","","","","3-4d","","","","","12-18m","Recommendation is for storage after cooking. Keep frozen. For safety, cook as directed."],
[13,"Tempeh","","","","","3-4d","","","","","6m","Recommendation is for storage after cooking. Keep frozen. For safety, cook as directed."],
[13,"Frozen entrees","prepared meals","","","","N","","","","","12m","Keep frozen. For safety, cook as directed. Not recommended to refrigerate after cooking due to decreased quality."],
[13,"Vegetables","","","","","3-4d","","","","","10-18m","Recommendation is for storage after cooking. Keep frozen. For safety, cook as directed."],
[9,"Fresh pasta","","","","","1-2d","","","","2m",""],
[9,"Beans","dried","","1-2y","1y","","","","","",""],
[9,"Lentils","dried","","1y","1y","","","","","",""],
[9,"Pasta","dry, without eggs","","2y","1y","","","","","",""],
[9,"Dry egg noodles","","","2y","1-2m","","","","","",""],
[9,"Peas","dried split","","1y","1y","","","","","",""],
[9,"Rice","white or wild","","2y","1y","","","6m","","",""],
[9,"Rice","brown","","1y","1y","","","6m","","",""],
[10,"Barbecue sauce","bottled","","1y","","","","4m","","","","Shelf-stable commercial barbecue sauce is safe at room temperature after opening. Refrigerating keeps quality longer; the label's advice is about quality, not safety."],
[10,"Chutney","","","1y","","","","1-2m","","",""],
[10,"Cream sauces, milk solids","","","6-12m","","","","","","",""],
[10,"Dry gravy mixes","","","2y","","1-2d","","","","","","Refrigeration time applies to prepared product."],
[10,"Gravy","jars and cans","","2-5y","","","","1-2d","","",""],
[10,"Honey","","","2y","","","","","","",""],
[10,"Horseradish","in jar","","","","","12m","3-4m","","",""],
[10,"Jams, jellies, and preserves","","","6-18m","","","","6-12m","","",""],
[10,"Ketchup, cocktail, or chili sauce","","","1y","","","","6m","","","","Shelf-stable commercial ketchup, cocktail sauce, and chili sauce are safe at room temperature after opening. Refrigerating keeps quality longer; the label's advice is about quality, not safety."],
[10,"Marinades","","","1y","","","","6m","","",""],
[10,"Mayonnaise","commercial","","3-6m","","","","2m","","","","Shelf-stable commercial mayonnaise is safe at room temperature after opening. Refrigerating keeps quality longer; the label's advice is about quality, not safety."],
[10,"Mustard","","","1-2y","","","","1y","","","","Shelf-stable commercial mustard is safe at room temperature after opening. Refrigerating keeps quality longer; the label's advice is about quality, not safety."],
[10,"Olives","black and green","","12-18m","","","","2w","","",""],
[10,"Pickles","","","1y","","","","1-3m","","",""],
[10,"Pesto","jarred","","","","","6m","3d","","1m",""],
[10,"Salad dressings","commercial, bottled","","10-12m","","","","1-3m","","","","Shelf-stable commercial salad dressing is safe at room temperature after opening. Refrigerating keeps quality longer; the label's advice is about quality, not safety."],
[10,"Salsa","picante and taco sauces","","1y","","","","1m","","","","Shelf-stable commercial salsa is safe at room temperature after opening. Refrigerating keeps quality longer; the label's advice is about quality, not safety."],
[10,"Sauce mixes","nondairy (spaghetti, taco, etc.)","","2y","","","","","","",""],
[10,"Spaghetti sauce","in jars","","18m","","","","4d","","",""],
[10,"Soy sauce or teriyaki sauce","","","3y","","","","1m","","","","Shelf-stable commercial soy sauce and teriyaki sauce are safe at room temperature after opening. Refrigerating keeps quality longer; the label's advice is about quality, not safety."],
[10,"Vinegar","","","2y","","","","","","",""],
[10,"Worcestershire sauce","","","1y","","","","","","","","Shelf-stable commercial Worcestershire sauce is safe at room temperature after opening. Refrigerating keeps quality longer; the label's advice is about quality, not safety."],
[16,"Jars or pouches","","","","","","","2-3d","","","","Should be discarded after use-by date."],
[16,"Fruit","","","","","","","3d","","","","Should be discarded after use-by date."],
[16,"Vegetables","","","","","","","2d","","","","Should be discarded after use-by date."],
[16,"Dinners","","","","","","","2d","","","","Should be discarded after use-by date."],
[16,"Cereal, dry mixes","","","","1m","","","","","","","Should be discarded after use-by date."],
[16,"Formula","prepared","","","1h","","","1d","","","","Should be discarded after use-by date."],
[16,"Liquid concentrate or ready-to-feed formula","","","","","","","2d","","","","Should be discarded after use-by date."],
[11,"Applesauce","commercial","","12-18m","N","","","7-10d","","",""],
[11,"Bacon bits","imitation","","1y","","","","U","","",""],
[11,"Canned goods","low acid (such as meat, poultry, fish, gravy, stew, soups, beans, carrots, corn, pasta, peas, potatoes, spinach)","","2-5y","N","","","3-4d","","","","Canned items will be safe to eat well past the use-by or best-by date as long as the can shows no dents, rust, or swelling."],
[11,"Canned goods","high acid (such as juices, fruit, pickles, sauerkraut, tomato soup, and foods in vinegar-based sauce)","","12-18m","N","","","5-7d","","","","Canned items will be safe to eat well past the use-by or best-by date as long as the can shows no dents, rust, or swelling."],
[11,"Cereal","ready-to-eat","","6-12m","2-3m","","","","","",""],
[11,"Cereal","cook before eating (oatmeal, etc.)","","12m","6-12m","","","","","",""],
[11,"Chocolate syrup","","","2y","N","","","6m","","",""],
[11,"Crackers","","","8m","1m","","","3-4m","","3-4m",""],
[11,"Graham cracker/animal cracker","","","6-9m","","","","","","",""],
[11,"Fruits, dried","raisins, apricots, mangoes, cranberries, etc.","","6m","1m","","","6m","","",""],
[11,"Gummy (fruit) snacks","","","6-9m","","","","","","",""],
[11,"Marshmallows","","","1y","1m","","","","","",""],
[11,"Marshmallow crème","","","2-5m","1m","","","","","",""],
[11,"Milk","canned evaporated or condensed","","12m","","","","4-5d","","",""],
[11,"Molasses","","","1-2y","6m","","","","","",""],
[11,"Mushrooms","dried","","1-2y","3m","","","","","",""],
[11,"Nuts","jars or cans","","1y","2-9m","","","4-6m","","6-12m",""],
[11,"Peanut butter","commercial","","6-24m","2-3m","","","","","",""],
[11,"Pectin","","U","","1m","","","","","",""],
[11,"Popcorn","dry kernels in jar","","2y","1y","","","","","",""],
[11,"Popcorn","commercially popped in bags","","2-3m","1-2w","","","","","",""],
[11,"Popcorn","microwave packets","","6-12m","1-2d","","","","","","","After opening time applies to prepared product."],
[11,"Potato chips","","U","2m","1-2w","","","","","",""],
[11,"Potatoes","instant","","10-15m","6-12m","","","","","",""],
[11,"Pretzels","","","4-9m","3w","","","","","",""],
[11,"Pudding mixes","","","1y","3-4m","","","","","",""],
[11,"Soup mixes","dry bouillon","","1y","1y","","","","","",""],
[11,"Sun dried tomatoes","jar","","1y","3-6m","","","3-6m","","",""],
[11,"Syrup","","","1y","","","","6m","","",""],
[11,"Toaster pastries","","","6-12m","1-2w","","","","","",""],
[14,"Coffee","whole beans","","3-5m","3-5m","","","3-4m","","",""],
[14,"Coffee","home ground, non-vacuum","","3-5m","3-5w","","","","","1-2y",""],
[14,"Coffee","instant","","1y","2-3m","","","","","",""],
[14,"Diet powder mixes and drink mixes","","","18-24m","1-3m","","","","","",""],
[14,"Fruit Juice in cartons, fruit drinks, punch","","","3w","7-12d","","","8-12d","","",""],
[14,"Juice, boxes","","U","","","","","8-12d","","",""],
[14,"Nectar","papaya, mango, guava, or guanabana","","12-18m","","","","","","",""],
[14,"Soda","carbonated cola drinks, mixers, diet sodas; bottles or cans","","","","","","2-3d","","",""],
[14,"Soy or rice beverage","","","","","","","7-10d","","",""],
[14,"Tea","bags","","18-36m","6-12m","","","","","",""],
[14,"Tea","instant","","2-3y","6-12m","","","","","",""],
[14,"Tea","loose","","2y","6-12m","","","","","","","Matcha tea is the only tea that can be frozen after opening."],
[14,"Water","commercially bottled","I","","","","","","","","","Water will store indefinitely, though the taste may be affected by sunlight, items stored around it and the containers used."],
[7,"Kumquats","","R","","","3w","","","","N","","Ripe is when this item is tender, fully developed and ready to eat. Timeline for refrigerator applies to ripe fruit."],
[6,"Bagged greens","leaf, spinach, lettuce, etc.","","","","3-5d","","2d","","N","","Unopened product will last 3 to 5 days after date on bag; after opening it will last 2 days."],
[10,"Tahini","","","1y","","","","3w","","",""],
[0,"Egg salad","","","","","3-4d","","","","N",""],
[0,"Potato salad","","","","","3-5d","","","","N",""],
[0,"Seafood salads","tuna salad, shrimp salad, salmon salad, mixed seafood salad, etc.","","","","3-4d","","","","N",""],
[0,"Chicken salad","","","","","3-4d","","","","N",""],
[0,"Ham salad","","","","","3-4d","","","","N",""],
[0,"Pasta salad","","","","","3-5d","","","","N",""],
[5,"Soy milk","","","","","U","","7-10d","","","","Keep refrigerated."],
[6,"Yams/sweet potatoes","","","2-3w","","","","","","",""],
[6,"Kale","","","","","","3-5d","","","","8-12m"],
[9,"Quinoa","uncooked","","2-3y","","","","","","",""],
[9,"Quinoa","cooked","","","","6-7d","","","","6-12m",""],
[5,"Almond milk","","","","","U","","7-10d","","","","Keep refrigerated."],
[5,"Rice milk","","","","","U","","7-10d","","","","Keep refrigerated."],
[5,"Coconut milk","","","","","U","","7-10d","","","","Keep refrigerated."],
[5,"Coffee creamer","powdered","","2y","2-3m","","","","","","","Store in a dry, cool environment."],
[3,"Turkey bacon","","","","","","2w","7d","","","2-4m","Unopened. Or until best-by date."],
[11,"Fruit cocktail","canned","-18m","","","","","","","",""],
[10,"Black bean sauce","","","18-24m","","","","3-6m","","",""],
[10,"Oyster sauce","","","18-24m","","","","3-6m","","",""],
[10,"Hoisin sauce","","","18-24m","","","","3-6m","","",""],
[2,"Pork roll","","","","","U","","7d","","","","Keep refrigerated."],
[11,"Almonds","shell","","6m","","","16m","","","","20m"],
[11,"Almonds","no shell","","4m","","","8m","","","","10m"],
[11,"Cashews","no shell","","2-4w","","","6m","","","","12m"],
[11,"Macadamias","no shell","","2-4w","","","12m","","","","24m"],
[11,"Peanuts","shell","","4m","","","12m","","","","24m"],
[11,"Peanuts","no shell","","4w","","","12m","","","","24m"],
[11,"Pecans","shell","","2-4w","","","12m","","","","24m"],
[11,"Pecans","no shell","","2-4w","","","9m","","","","24m"],
[11,"Pistachios","shell or no shell","","3w","","","12m","","","","24m","Refrigerating or freezing this item provides no benefit."],
[11,"Walnuts","shell or no shell","","2-4w","","","9-12m","","","","24m"],
[14,"Lime juice","","","12-18m","","","","2m","","",""],
[14,"Lemon juice","","","12-18m","","","","2m","","",""],
[8,"Bagel","fresh baked","1-2d","","","","","","","3m","","Refrigeration not recommended: bagel will quickly dry out and become stale."],
[8,"Bagel","commercially frozen","","","","","","","","3m",""],
[8,"Muffin","homemade - including bran, blueberry, banana, corn, chocolate chip","3-7d","","","","","","","2-3m","","Refrigeration not recommended: muffin will quickly dry out and become stale."],
[8,"Muffin","commercially packaged","3-7d","","","","","","","3m","","Refrigeration not recommended: muffin will quickly dry out and become stale."],
[8,"Muffin","mix, dry, commercially packaged","9m","","","","","","","",""],
[11,"Coconut oil","","3y","","","","","","","","","Refrigerating or freezing not recommended: makes it difficult to use."],
[14,"Orange juice","commercially packaged carton","","","","","","7-10d","","","8-12m","Good for 1 week after date on package."],
[14,"Orange juice","commercially frozen concentrate","","","","","","","","","12m","After prepared for drinking, good for up to 1 week."],
[14,"Orange juice","freshly squeezed","","","","2-3d","","","","2-3w",""],
[11,"Roasted red peppers","jar","","","","4-6m","","","","",""],
[12,"Whole wheat flour","","12m","","","2y","","","","2y",""],
[9,"Whole wheat bread","homemade","3-5d","","","","","","","3m","","May have shorter shelf life due to lack of preservatives. Refrigeration not recommended: bread will quickly dry out and become stale."],
[9,"Whole wheat bread","commercially baked & pre-sliced","3-5d","","","","","","","3m","","Refrigeration not recommended: bread will quickly dry out and become stale."],
[14,"Red wine","","3-5y","","","","","1-3d","","","","Dark, away from direct heat or sunlight. Depending on conditions."],
[14,"White wine","","1-2y","","","","","1-3d","","","","Dark, away from direct heat or sunlight. Depending on conditions."],
[11,"Dry stuffing mix","commercially packaged","9-12m","","","","","","","","","Do not refrigerate."],
[5,"Powdered milk","","3-5y","","3m","","","","","","","3 to 5 year timetable based on cool, dark storage. May spoil as quickly as 3 months in hot temperatures."],
[11,"Almond butter","","1y","","","","","","","","","In the pantry, almond butter may harden and the oil may separate and float to the top; this is normal. Stir it back in."],
[11,"Cashew butter","","3m","","","","","","","","","Does not need to be refrigerated."],
[11,"Salt","table, plain, or iodized","I","","","","","","","",""],
[11,"Black pepper","ground, dried, commercially bottled or purchased in bulk","","2y","","","","","","",""],
[11,"Black pepper","cracked, dried, commercially bottled or purchased in bulk","","2-3y","","","","","","",""],
[11,"Cajun seasoning blend","ground, dried, commercially bottled or purchased in bulk","","1-2y","","","","","","",""],
[11,"Cinnamon","ground, dried, commercially bottled or purchased in bulk","","3-4y","","","","","","",""],
[11,"Cumin","ground, dried, commercially bottled or purchased in bulk, opened or unopened","","3-4y","","","","","","",""],
[11,"Garlic powder","dried, commercially bottled or purchased in bulk","","3-4y","","","","","","",""],
[11,"Onion powder","dried, commercially bottled or purchased in bulk","","3-4y","","","","","","",""],
[11,"Nutmeg","ground, dried, commercially bottled or purchased in bulk","","3-4y","","","","","","",""],
[5,"Nacho cheese","store bought","","2y","","","","2w","","","3m","Freezing not recommended: may hurt the texture."],
[7,"Star fruit","","1w","","","","1-2w","","","10-12m","","Or until ripe."],
[7,"Prickly pear","","2-5d","","","","1-2w","","","10-12m","","Or until ripe."],
[7,"Pitaya/dragon fruit","","2-5d","","","","2-3w","","","10-12m","","Or until ripe."],
[7,"Strawberries","","","","","","2-3d","","","8-12m",""],
[7,"Raspberries","","","","","","2-3d","","","8-12m",""],
[7,"Cherries","","","","","","2-3d","","","8-12m",""],
[10,"Broth","homemade","","","","3-4d","","","","2-3m",""],
[10,"Beef broth/stock/consommé","commercially produced","U","","","7d","","3-4d","","2-3m","","Bouillon cubes keep their best quality 1 year. The reconstituted broth lasts 3 to 4 days in the refrigerator."],
[10,"Chicken broth/stock/consommé","commercially produced","U","","","7d","","3-4d","","2-3m","","Bouillon cubes keep their best quality 1 year. The reconstituted broth lasts 3 to 4 days in the refrigerator."],
[10,"Vegetable stock/broth","commercially produced","U","","","7d","","3-4d","","2-3m","","Bouillon cubes keep their best quality 1 year. The reconstituted broth lasts 3 to 4 days in the refrigerator."],
[11,"Peanut butter","commercially produced, containing hydrogenated fat or other stabilizers","","6-9m","2-3m","","12m","3-4m","","",""],
[11,"Peanut butter","natural","","","","","12m","3-4m","","","","Or package use-by date, whichever comes first."],
[5,"Ricotta","","","","","","2w","1w","","N",""],
[6,"Baby carrots","","","4d","","","4w","","","3m","","Pantry below 75°F. Blanch before freezing."],
[6,"Jicama","fresh","","4m","","","2-3w","","","","","1 to 2 weeks if handled poorly. Keep free from moisture; chilling injury can cause decay, discoloration or loss of texture."],
[6,"Kimchi","","","","","","6-12m","","","",""],
[6,"Kohlrabi","","","","","","1w","","","8-12m",""],
[7,"Watermelon","","","1-2d","","","3-4d","","","12m","","Or until ripe."],
[7,"Cantaloupe","","","2-4d","","","5-15d","","","12m","","Or until ripe."],
[7,"Honeydew","","","2-7d","","","3-4d","","","12m",""],
[9,"Peanuts","boiled, shelled","","3y","","","","7d","","I",""],
[9,"Refried beans","","","3y","","","","2-3d","","",""],
[10,"Relish","","","30m","","","9m","","","","","Freezing not recommended."],
[11,"Tomato paste","","","27m","","","","5d","","2-3m",""],
[11,"Tapenade","","","9m","","","9m","","","","","Refrigerating is not necessary, but flavor will improve."],
[11,"Flaxseed","whole seed","","2y","","","","","","","","Refrigerating or freezing not necessary."],
[11,"Flaxseed","ground","","","","","12m","","","12m",""],
[6,"Lemongrass","","","","","","7-9d","","","","6m"],
[6,"Cilantro","","1-2w","","","2-3w","","","","","","Freeze damage will appear."],
[6,"Mint","","1-2w","","","2-3w","","","","","","Freeze damage will appear."],
[6,"Basil","dried","12m","","","","","","","",""],
[6,"Basil","fresh","5d","","","10d","","","","","","Keep stems in water. Will start to discolor."],
[6,"Oregano","","1-2w","","","2-3w","","","","","","Freeze damage will appear."],
[6,"Rosemary","","1-2w","","","2-3w","","","","","","Freeze damage will appear."],
[6,"Chives","","1-2w","","","2-3w","","","","","","Freeze damage will appear."],
[6,"Thyme","","1-2w","","","2-3w","","","","",""],
[0,"Turkey","pre-packaged, luncheon/deli meat","","","","","2w","3-5d","","","1-2m"],
[0,"Ham","pre-packaged, luncheon/deli meat","","","","","2w","3-5d","","","1-2m"],
[0,"Salami","pre-packaged, luncheon/deli meat","","","","","2w","3-5d","","","1-2m"],
[0,"Chicken","pre-packaged, luncheon/deli meat","","","","","2w","3-5d","","","1-2m"],
[0,"Canadian bacon","whole","","","","2w","","","","2m",""],
[0,"Canadian bacon","sliced","","","","10d","80d","","","12m",""],
[11,"Canola oil","","","1y","","","","","","",""],
[11,"Almond oil","","","1y","","","2y","","","",""],
[11,"Sunflower oil","","","1y","","","","","","",""],
[11,"Grapeseed oil","","","1y","","","","","","",""],
[10,"Duck fat","","","","","30d","","","","",""],
[10,"Bacon grease","","","","","6m","","","","12m",""],
[10,"Frying oil","re-used","","","","1m","","","","6-9m",""],
[12,"Almond extract","","2y","","12m","","","","","",""],
[12,"Cinnamon extract","","2y","","12m","","","","","",""],
[12,"Lemon extract","","2y","","12m","","","","","",""],
[12,"Pure vanilla extract","","2y","","12m","","","","","",""],
[12,"Butter flavor","","2y","","12m","","","","","",""],
[12,"Coconut flavor","","2y","","12m","","","","","",""],
[11,"Maple syrup (pure)","unopened, glass","4y","","","I","","","","",""],
[11,"Maple syrup (pure)","unopened, plastic","2y","","","18-24m","","","","",""],
[14,"Lemon juice","fresh squeezed","","","","6d","","","","12m",""],
[14,"Apple juice","fresh squeezed","","","","6d","","","","12m",""],
[14,"Carrot juice","fresh squeezed","","","","6d","","","","12m",""],
[14,"Hard liquors","","I","","","","","","","",""],
[14,"Cream liquors","unopened","6-8m","","","","","","","",""],
[14,"Coffee","commercial ground, non-vacuum","","2y","2w","","","1m","","6-12m","","Critical to be stored in an airtight container. Do not return to freezer once taken out."],
[8,"Macaroons","french","1-2d","","","","","","","3m","","Store in refrigerator if not eaten right away."],
[5,"Milk","lactose-free","","","","","","1w","","N",""],
[5,"String Cheese","","","","","","5m","","","",""],
[5,"Vegan Cheddar Cheese","","","","","","4m","3-7d","","",""],
[5,"Quark","fresh cheese","","","","7-10d","","","","",""],
[6,"Zucchini","fresh, whole","","","","1w","","","","10m",""],
[6,"Hot peppers","","","","","","1w","","","9m","","Fresh whole peppers will last longer if kept dry. Peppers lose their crispness when frozen and thawed."],
[6,"Bean sprouts","","","","","","5-10d","","","",""],
[6,"Swiss chard","","","","","","1-2w","","","","","Keep them in a plastic bag to retain moisture."],
[8,"Puff pastry","","","","","","","","","12m",""],
[8,"Biscuits","refrigerated","","","","U","","","","N",""],
[9,"Tortillas","corn","","25-45d","","","60-90d","","","",""],
[8,"Pie crust","refrigerated","","","","U","","","","2m",""],
[11,"Granola","","6-9m","","","","","","","",""],
[11,"Pork rinds","","4m","","","","","","","","","From date of manufacture."],
[10,"Apple cider vinegar","","I","","","","","","","",""],
[14,"Nutrition supplement drinks","canned","","2-5y","","","","2d","","",""],
[10,"Hot sauce","","6m","","","","","","","","","Will stay fresher longer if refrigerated."],
[10,"Thai red curry paste","","","2y","","","","5d","","",""],
[12,"Yeast","packaged","","2y","","","","4m","","6m","","Store in a cool, dry place. Must be refrigerated or frozen once opened."],
[7,"Applesauce","homemade","","","","3w","","","","8-12m",""],
[2,"Pate","meat","","","","7d","","","","","","Wrap leftover pâté in plastic film."],
[3,"Pate","poultry","","","","7d","","","","","","Wrap leftover pâté in plastic film."],
[10,"Cranberry sauce","canned","","2y","","","","1-2w","","","","Freezing cranberry sauce is not recommended; it may become too watery after thawing."],
[10,"Cranberry sauce","homemade","","","","7-10d","","","","","","Freezing cranberry sauce is not recommended; it may become too watery after thawing."],
[14,"Vegetable juice","shelf-stable","","18m","","","","","","",""],
[14,"Vegetable juice","commercial, sold refrigerated","","","","1m","U","","","",""],
[14,"Vegetable juice","homemade","","","","","","3-5d","","",""],
[6,"Marinated vegetables","in oil","","","","3-4d","","","","",""],
[13,"Pizza","frozen","","","","3-4d","","","","12m","","Recommendation is for storage after cooking. Keep frozen. For safety, cook as directed."],
[0,"Salsa","fresh","","","","4-7d","","","","",""],
[11,"Chia seeds","","18m","","","","","","","",""],
[8,"Bread","homemade","3-5d","","","2-3m","","","","","","May have shorter shelf life due to lack of preservatives."],
[9,"Amaranth","whole grain","4m","","","","","","","8m",""],
[12,"Amaranth","flour, meal","2m","","","","","","","4m",""],
[9,"Barley","whole grain","6m","","","","","","","12m",""],
[12,"Barley","flour, meal","3m","","","","","","","6m",""],
[9,"Buckwheat","whole grain","2m","","","","","","","4m",""],
[12,"Buckwheat","flour, meal","1m","","","","","","","2m",""],
[9,"Farro","whole grain","6m","","","","","","","12m","","Benefits from being stored in airtight containers and out of direct light."],
[12,"Farro","flour, meal","3m","","","","","","","6m",""],
[9,"Millet","whole grain","2m","","","","","","","4m",""],
[12,"Millet","flour, meal","1m","","","","","","","2m",""],
[9,"Oats","whole grain","4m","","","","","","","8m",""],
[12,"Oats","flour, meal","2m","","","","","","","4m",""],
[9,"Rye","whole grain","6m","","","","","","","12m",""],
[12,"Rye","flour, meal","3m","","","","","","","6m",""],
[9,"Sorghum","whole grain","4m","","","","","","","8m",""],
[12,"Sorghum","flour, meal","2m","","","","","","","4m",""],
[9,"Spelt","whole grain","6m","","","","","","","12m",""],
[12,"Spelt","flour, meal","3m","","","","","","","6m",""],
[9,"Teff","whole grain","4m","","","","","","","8m",""],
[12,"Teff","flour, meal","2m","","","","","","","4m",""],
[1,"Rabbit","whole, fresh","","","","2d","","","","9m",""],
[6,"Spaghetti squash","whole","2m","","","1-2w","","","","","","Storage below 50°F (as in a refrigerator) will cause the squash to spoil more rapidly."],
[6,"Spaghetti squash","cut","","","","4-5d","","","","",""],
[12,"Garam masala","","1y","","","","","","","",""],
[10,"Tomato sauce","spaghetti, pizza","U","","","","","3-5d","","","","Refrigerating unopened jars will not lengthen shelf life."],
[6,"Cherry tomatoes","","10d","","","5d","","","","",""],
[11,"Coconut cream","canned","","2-5y","","","","4d","","3m",""],
[11,"Coconut milk","canned","","2-5y","","","","4d","","3m",""],
[0,"Coleslaw","homemade, prepared","","","","3-5d","","","","",""],
[11,"Pumpkin seeds","raw, no shell","6m","","","6m","","","","",""],
[11,"Pumpkin seeds","raw, in-shell","6m","","","N","","","","",""],
[11,"Pumpkin seeds","roasted, no-shell","6m","","","","","","","","","Refrigeration not necessary for unsalted pumpkin seeds."],
[11,"Pumpkin seeds","roasted, in-shell","6m","","","","","","","",""],
[11,"Sunflower seeds","raw, unsalted, no shell","12m","","","","","","","",""],
[11,"Sunflower seeds","roasted, no shell","","12m","3-4m","","","7-8m","","","","Roasted seeds will turn rancid if kept at room temperature for long periods."],
[11,"Sunflower seeds","roasted, salted, in shell","","U","","","","","","","","Roasted seeds will turn rancid if kept at room temperature for long periods."],
[6,"Parsley","fresh","","","","2-3d","","","","3-4m",""],
[11,"Sesame oil","","","2y","6m","","","","","",""],
[11,"Sesame seeds","","5y","","","","","","","",""],
[11,"Capers","in jar","U","","","","","","","",""],
[11,"Chocolate hazelnut spread","","U","","","","","","","","","For best quality, do not refrigerate or microwave."],
[11,"Roasted nuts (peanuts, cashews, almonds)","","","U","1-2w","","","4w","","",""],
[11,"Tuna","packet","","18m","","","","3-4d","","",""],
[11,"Tuna","canned","3y","","","","","","","",""],
[11,"Seafood","canned","1y","","","","","1-2d","","",""],
[5,"Pimento cheese","packaged","","","","","U","4w","","",""],
[1,"Bison","whole","","","","3-5d","","","","6-9m",""],
[1,"Bison","ground","","","","1-2d","","","","3-4m",""],
[10,"Salad dressing","creamy","","6m","","","","3-4w","","","","Freezing not recommended."],
[10,"Salad dressing","vinaigrette,homemade","","","","2-3w","","","","",""],
[10,"Salad dressing","vinaigrette","","6m","","","","4w","","","","Freezing not recommended."],
[10,"Salad dressing","dry,packaged","U","","","","","4w","","","","Freezing not recommended."],
[11,"Grits","boxed","","12m","","","","","","",""],
[5,"Cheese Curds","fresh, unaged","","","","2w","","","","4m",""],
[0,"Vegetable soup","homemade","","","","3-4d","","","","3m",""],
[1,"Chorizo","fresh","","","","1-2d","","","","1-2m",""],
[2,"Chorizo","smoked and processed, uncooked","","","","1w","","","","1-2m",""],
[2,"Chorizo","smoked and processed, cooked","1y","","","","","1m","","6m",""],
[11,"Beets","pickled","1y","","","","","1-2m","","","","Refrigerate after opening."],
[8,"Cinnamon rolls","unbaked, tube","","","","U","","","","",""],
[12,"Cinnamon rolls","baked","1-3d","","","","","","","3m",""],
[10,"Cooking wine","","U","","","U","","","","",""],
[9,"Bulgur","","6-12m","","","","","","","",""],
[1,"Bratwurst","fresh","","","","2-3d","","","","2-3m",""],
[2,"Bratwurst","smoked and processed","","","","5-7d","","","","2-3m",""],
[6,"Edamame","fresh","","","","4-5d","","","","",""],
[13,"Edamame","frozen","","","","","","","1w","","2y"],
[11,"Edamame","salted, dry roasted, out of pod","12m","","","6m","","","","",""],
[11,"Breadcrumbs","commercial","6m","","","","","","","",""],
[11,"Milk","shelf-stable","","6-12m","","","","5-7d","","",""],
[0,"Salsa","homemade, fresh","","","","5-7d","","","","12m",""],
[10,"Salsa","homemade, canned","9-12m","","","","","","","",""],
[10,"Tomato Sauce","homemade, canned","9-12m","","","","","","","",""],
[10,"Barbecue Sauce","homemade, canned","9-12m","","","","","","","",""],
[5,"Ghee","","6-8m","","","1-2y","","","","",""],
[11,"Corn syrup","","3y","","","","","","","","","Keep tightly covered; refrigerate to extend storage life."],
[11,"Nutrition supplement drinks","bottled","U","","","","","","","",""],
[11,"Instant breakfast drinks","bottled","6m","","","","","","","",""],
[11,"Pine nuts","","2-3w","","","3m","","","","9m","","Store in a plastic bag within an airtight container."],
[12,"Coconut flour","","","","","9-12m","","","","9-12m","","Store in an airtight container."],
[11,"Pecans","chopped","","","","12m","","","","2y",""],
[11,"Polenta","shelf-stable","U","","","","","5-7d","","N",""],
[13,"Polenta","frozen","","","","","","","5d","12m",""],
[11,"Cereal or granola bars","","6-12m","","","","","","","",""],
[11,"Milk","ultra-pasteurized","","","","1-3m","","7-10d","","",""],
[14,"Coconut water","","","12m","","","","1-2d","","",""],
[6,"Celery root","","","","","1w","","","","",""],
[14,"Apple cider","fresh","2-3d","","","2-3w","","","","I",""],
[14,"Yuzu juice","","","4-6m","","","9-12m","3-4m","","1-2y",""],
[14,"Yuzu","fruit, fresh","","","","5-7d","","","","I","","Store fresh yuzu wrapped in plastic in the refrigerator. For long-term storage, freeze the juice and zest."],
[2,"Pastrami","","","","","40d","","","","",""],
[13,"Kugel","commercial","","","","","","","","1y",""],
[0,"Kugel","homemade","","","","3-4d","","","","1m",""],
[11,"Avocado Oil","","","2y","6m","","","","","",""],
[10,"Balsamic vinegar","","","3-5y","","","","18m","","",""],
[10,"Aioli","homemade","","","","3-4d","","","","",""],
[10,"Salad dressing","homemade","","","","","","2w","","",""],
[11,"Base","beef, vegetable","U","","","","","","","","","Refrigerate after opening."],
[10,"Anchovies","canned","5y","","","","","3-4d","","2m","","Remove from can before freezing."],
[6,"Radicchio","","","","","2-3w","","","","",""],
[2,"Prosciutto","","","","","2-3m","","","","1m",""],
[2,"Ham","uncured, fresh, cooked","","","","3-4d","","","","3-4m",""],
[1,"Ham","uncured, fresh, uncooked","","","","3-5d","","","","6m",""],
[6,"Arugula","","","","","3-7d","","","","",""],
[9,"Mung bean","sprouts","","","","4-6w","","","","","","Never refrigerate wet sprouts. Transfer to a plastic bag or a glass or plastic container."],
[9,"Mung bean","dry, food-grade bags","1y","","","1y","","","","1y","","Keep the beans in an airtight container; they must stay dry."],
[9,"Mung bean","dry, vacuum-sealed","8-10y","","","","","","","",""],
[11,"Croutons","","5-6m","","","5-6m","","","","11-12m",""],
[2,"Bacon","uncured","","","","4-7d","","","","3-4w",""],
[11,"Mustard","dried, ground","6m","","","","","","","1-2y",""]];

const COLS = [
  ['Pantry', ''], ['Pantry', 'from purchase'], ['Pantry', 'after opening'],
  ['Fridge', ''], ['Fridge', 'from purchase'], ['Fridge', 'after opening'], ['Fridge', 'after thawing'],
  ['Freezer', ''], ['Freezer', 'from purchase']
];
const ICON = {Pantry:'🥫', Fridge:'🧊', Freezer:'❄️'};
const UNIT = {h:['hour','hours'], d:['day','days'], w:['week','weeks'], m:['month','months'], y:['year','years']};
function span(v){
  if (WORD[v]) return WORD[v];
  const m = /^(\d*)(?:-(\d+))?([hdwmy])$/.exec(v); if (!m) return v;
  const u = UNIT[m[3]];
  if (!m[1] && m[2]) return 'Up to ' + m[2] + ' ' + u[1];
  if (m[2]) return m[1] + ' to ' + m[2] + ' ' + u[1];
  return m[1] + ' ' + (m[1] === '1' ? u[0] : u[1]);
}
// Where USDA's FoodSafety.gov cold storage chart gives a SHORTER time than FoodKeeper, the item shows it too.
// Checked Dec 27, 2026 against https://www.foodsafety.gov/food-safety-charts/cold-food-storage-charts
const CK = 'FoodSafety.gov’s chart: ';
const CHART = {
  'Ham|shelf-stable cans': CK + 'once opened, 3 to 4 days in the fridge or 1 to 2 months frozen.',
  'Ham|fresh, uncooked, whole leg, bone-in': CK + 'fresh, uncured, uncooked ham 3 to 5 days in the fridge.',
  'Ham|fresh, uncooked, whole leg, boneless': CK + 'fresh, uncured, uncooked ham 3 to 5 days in the fridge.',
  'Ham|fresh, uncooked, half leg, bone-in': CK + 'fresh, uncured, uncooked ham 3 to 5 days in the fridge.',
  'Ham|country ham (whole or half)': CK + 'cooked country ham 1 week in the fridge, 1 month frozen.',
  'Live clams, mussels, crab, and oysters|': CK + 'live crab or lobster 1 day; live clams, mussels and oysters 5 to 10 days.',
  'Pasta salad|': CK + 'macaroni salad 3 to 4 days.'
};
['bone-in, whole','bone-in, half','shank or butt portion, bone-in','arm picnic shoulder, boneless','shoulder roll (butt), boneless'].forEach(x =>
  CHART['Ham|fresh, cook-before-eating, ' + x] = CK + 'cured, cook-before-eating ham 5 to 7 days (or the use-by date) in the fridge; fresh, uncured, uncooked ham 3 to 5 days.');
// Two FoodKeeper values look like typos. They are left off, with a note saying so.
const SUSPECT = {
  'Pastries, danish|': [5, 'USDA’s file also lists 14 months in the fridge here, which looks like a typo, so it’s left off.'],
  'Bread|homemade': [3, 'USDA’s file also lists 2 to 3 months in the fridge here, which looks like a typo (its other bread entries say the fridge dries bread out), so it’s left off.']
};
const WORD = {N:'Not recommended', U:'Use by the package date', I:'Keeps indefinitely', R:'Until ripe'};

const BAKED = CATS.indexOf('Bread & baked goods');
const items = D.map((r, idx) => {
  const it = {idx, cat:r[0], n:r[1], s:r[2], v:r.slice(3,12), t:r[12]||''};
  const sus = SUSPECT[it.n + '|' + it.s];
  if (sus) { it.v = it.v.slice(); it.v[sus[0]] = ''; it.t = (it.t ? it.t + ' ' : '') + sus[1]; }
  // FoodKeeper files pie, cheesecake and eclair fridge times under "after opening"; for baked goods show them as plain fridge times.
  if (it.cat === BAKED && it.v[5] && !it.v[3] && !it.v[4]) { it.v = it.v.slice(); it.v[3] = it.v[5]; it.v[5] = ''; }
  it.chart = CHART[it.n + '|' + it.s] || '';
  it.hay = norm(it.n + ' ' + it.s);
  return it;
});
window.FOOD_KEEPS = items;

const SYN = [
  [/\bhamburg(er)?s?\b/g, 'beef ground'], [/\bground beef\b/g, 'beef ground'], [/\byoghurt\b/g, 'yogurt'], [/\bgreek yogurt\b/g, 'yogurt'],
  [/\b(deli|cold cuts?|lunch ?meats?|lunchmeat|sandwich meat)\b/g, 'luncheon'], [/\bleftover\b/g, 'leftovers'],
  [/\bscallions?\b/g, 'onions spring'], [/\bgreen onions?\b/g, 'onions spring'], [/\bsweet potato(es)?\b/g, 'yams'],
  [/\bstock\b/g, 'broth'], [/\bspaghetti\b/g, 'pasta spaghetti'], [/\bmac(aroni)?\b/g, 'pasta macaroni'],
  [/\bchicken breasts?\b/g, 'chicken breast'], [/\bhot ?dogs?\b/g, 'hot dogs'], [/\bfranks?\b/g, 'hot dogs'],
  [/\bfrank(furter)?s?\b/g, 'hot dogs'], [/\bspuds?\b/g, 'potatoes'], [/\bcatsup\b/g, 'ketchup'], [/\bmayo\b/g, 'mayonnaise'],
  [/\bpb\b/g, 'peanut butter'], [/\bturkey dinner\b/g, 'cooked poultry'], [/\bchowder\b/g, 'soup'], [/\bchili\b/g, 'soup stews chili'],
  [/\bcasserole\b/g, 'casseroles'], [/\bpizzas?\b/g, 'pizza'], [/\bspiral(ized)?\b/g, 'spiral'], [/\bkielbasa\b/g, 'kielbasa sausage'],
  [/\bsoda pop\b|\bpop\b/g, 'soda'], [/\bevoo\b/g, 'olive oil']
];
function norm(s){
  return String(s).toLowerCase().replace(/half (and|&|n) half/g, 'halfandhalf').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’'"]/g,'').replace(/[^a-z0-9 ]+/g,' ')
    .split(/\s+/).filter(Boolean).map(stem).join(' ');
}
function stem(w){
  if (w === 'canned' || w === 'cans') return 'canx';
  if (w.length > 4 && /ies$/.test(w)) return w.slice(0,-3) + 'y';
  if (w.length > 4 && /(oes|ches|shes|sses)$/.test(w)) return w.slice(0,-2);
  if (w.length > 3 && /s$/.test(w) && !/ss$/.test(w)) return w.slice(0,-1);
  return w;
}
const STOP = new Set('how long does do can i a an the of in it is are keep keeps kept last lasts good for to be will my store stored storing fridge refrigerator freezer frozen pantry after before opened open unopened still safe eat bad go goes gone until past date day days week weeks month months what with and or on opening once sealed left out room temperature counter much time'.split(' ').map(stem));
function query(raw){
  let q = String(raw||'').toLowerCase();
  if (!/frozen|freezer/.test(q)) q = q.replace(/\bpizzas?\b/g, ' leftovers pizza ');
  SYN.forEach(([re, to]) => { q = q.replace(re, ' ' + to + ' '); });
  return norm(q).split(' ').filter(w => w && !STOP.has(w));
}
function search(raw, cat){
  const toks = query(raw);
  let list = items.filter(it => cat == null || it.cat === cat);
  if (!toks.length) return cat == null ? [] : list;
  const words = it => it.hay.split(' ');
  const hit = it => toks.every(t => words(it).some(w => w === t || (t.length > 2 && w.startsWith(t))));
  let res = list.filter(hit);
  if (!res.length && toks.length > 1) {          // fall back to most words matched
    const sc = it => toks.filter(t => words(it).some(w => w === t || (t.length > 2 && w.startsWith(t)))).length;
    const best = Math.max(0, ...list.map(sc));
    if (best) res = list.filter(it => sc(it) === best);
  }
  const exactHit = it => toks.includes(norm(it.n));
  const nameHit = it => toks.some(t => norm(it.n).split(' ').some(w => w === t));
  return res.sort((a,b) => (exactHit(b) - exactHit(a)) || (nameHit(b) - nameHit(a)) || (a.idx - b.idx));
}

const EVERYDAY = [
  ['Leftovers','with meat'], ['Leftovers','without meat'], ['Soup, stews',''], ['Casseroles',''],
  ['Cooked rice',''], ['Cooked pasta',''], ['Ham','fully cooked, bone-in, whole'], ['Ham','spiral cut'],
  ['Rotisserie chicken',''], ['Cooked poultry dishes',''], ['Beef','ground'], ['Chicken','whole'], ['Bacon',''], ['Hot dogs',''], ['Luncheon meat or poultry','store-sliced'], ['Eggs','in shell'], ['Eggs','hard boiled'],
  ['Butter',''], ['Cheese','hard'], ['Cheese','cheddar, mozzarella'], ['Yogurt',''], ['Potatoes',''], ['Broccoli and broccoli raab (rapini)',''], ['Brussels sprouts',''], ['Peppers',''],
  ['Chicken broth/stock/consommé','commercially produced'], ['Mayonnaise','commercial']
].map(([n,s]) => items.find(it => it.n === n && (!s || it.s.includes(s)))).filter(Boolean);

function itemHtml(it){
  const lines = it.v.map((v,i) => v ? [COLS[i], v] : null).filter(Boolean);
  return `<li class="fk-item"><div class="fk-name"><strong>${esc(it.n)}</strong>${it.s ? ` <span class="muted">· ${esc(it.s)}</span>` : ''}</div>
    ${lines.length ? `<ul class="fk-times">${lines.map(([[where, when], v]) => `<li><span class="fk-where">${ICON[where]} ${where}${when ? ` <span class="muted">${when}</span>` : ''}</span><span class="fk-val">${esc(span(v))}</span></li>`).join('')}</ul>` : ''}
    ${it.t ? `<p class="fk-tip">${esc(it.t)}</p>` : ''}${it.chart ? `<p class="fk-tip fk-chart">${esc(it.chart)} Go with the shorter time.</p>` : ''}</li>`;
}

const RULES = [
  ['Keep it cold', 'Fridge at 40°F or colder, freezer at 0°F or colder.'],
  ['The 2-hour rule', 'Get leftovers into the fridge within 2 hours of cooking (1 hour if it’s over 90°F, like a summer cookout). Throw out perishable food that sat out longer.'],
  ['Leftovers', 'Most cooked leftovers keep 3 to 4 days in the fridge. Freeze what you won’t get to by then.'],
  ['Freezer times are for quality', 'Food kept at 0°F stays safe indefinitely. The freezer times below are how long it tastes its best.'],
  ['Reheating', 'Reheat leftovers to 165°F. You can reheat from frozen; it just takes longer.'],
  ['Thawing', 'Thaw in the fridge, or in cold water in a sealed bag. Food thawed in the fridge can be used within 3 to 4 days or refrozen. Cook food thawed in cold water before refreezing it.'],
  ['Dates on the package', '“Best if used by”, “sell-by”, “use-by” and “freeze-by” are about quality, not safety. Most food is still safe after the date if it was kept cold. The one exception is baby formula: don’t use it after its use-by date.'],
  ['Spoiled?', 'An off smell, taste or texture means toss it. Color alone isn’t a reliable sign on meat or poultry. When in doubt, throw it out.']
];
const SOURCES = [
  ['USDA FoodKeeper data (FSIS)', 'https://catalog.data.gov/dataset/fsis-foodkeeper-data', 'Every item time on this page, copied as USDA wrote it (data version 128, the current version USDA publishes). Two values that look like typos are left off, and the item says so. Public domain.'],
  ['Cold Food Storage Chart (FoodSafety.gov)', 'https://www.foodsafety.gov/food-safety-charts/cold-food-storage-charts', 'Fridge and freezer temperatures. Where this chart gives a shorter time than FoodKeeper (a few hams, live crab, macaroni salad), the item shows both. Go with the shorter one.'],
  ['Leftovers and Food Safety (USDA FSIS)', 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/leftovers-and-food-safety', 'The 2-hour rule, reheating and thawing.'],
  ['Food Product Dating (USDA FSIS)', 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/food-product-dating', 'What the dates on packages mean.']
];

if (typeof document !== 'undefined') {
const css = document.createElement('style');
css.textContent = `.fk-list{list-style:none;margin:0;padding:0}.fk-item{padding:12px 0;border-bottom:1px dashed var(--line)}.fk-item:last-child{border-bottom:0}
.fk-name{margin-bottom:6px}.fk-times{list-style:none;margin:0;padding:0;display:grid;gap:4px}.fk-times li{display:flex;justify-content:space-between;gap:12px;font-size:.95rem}
.fk-val{font-weight:600;white-space:nowrap}.fk-tip{font-size:.88rem;color:var(--muted);margin:6px 0 0}.fk-chart{color:var(--ink)}.fk-rules summary{cursor:pointer;font-size:1.05rem}
.fk-rules dl{margin:10px 0 0}.fk-rules dt{font-weight:600;margin-top:10px}.fk-rules dd{margin:2px 0 0}.fk-src{margin:0;padding-left:18px}.fk-src li{margin-bottom:8px}
@media (max-width:760px){#fkChips{flex-wrap:nowrap;overflow-x:auto;padding-bottom:4px;scrollbar-width:none}#fkChips .chip{white-space:nowrap;flex:none}}`;
document.head.appendChild(css);
}

let lastCat = null;
window.keepsPage = function(arg, setNav){
  const app = document.getElementById('app');
  if (setNav) setNav(''); document.title = 'How long food keeps · Family Recipes';
  let q = '', cat = null;
  if (arg && /^cat-\d+$/.test(arg)) cat = +arg.slice(4); else if (arg) q = arg;
  app.innerHTML = `<a class="back" href="#/more">← More</a>
    <div class="r-head"><h1>🧊 How long food keeps</h1><p class="summary">Pantry, fridge and freezer times for ${items.length} foods, from USDA’s FoodKeeper. Search for a food or pick a group.</p></div>
    <form id="fkForm" role="search" style="margin:4px 0 10px"><input id="fkQ" type="search" autocomplete="off" placeholder="Try ham, yogurt, rice, soup…" aria-label="Search foods" value="${esc(q)}" style="width:100%;font-size:1.05rem;padding:12px 14px;border:1px solid var(--line);border-radius:12px;background:var(--paper);color:var(--ink)"></form>
    <div class="chips" role="group" aria-label="Food group" id="fkChips" style="margin-bottom:14px">${CATS.map((c,i)=>`<button class="chip" type="button" data-c="${i}" aria-pressed="${cat===i}">${esc(c)}</button>`).join('')}</div>
    <details class="panel fk-rules" style="margin:0 0 14px"><summary><strong>The basics: 2-hour rule, leftovers, dates on packages</strong></summary>
      <dl>${RULES.map(([h,t])=>`<dt>${esc(h)}</dt><dd>${esc(t)}</dd>`).join('')}</dl></details>
    <div id="fkOut" style="margin-bottom:14px"></div>
    <div class="panel" style="margin:0 0 48px"><h2>Where these numbers come from</h2><ul class="fk-src">${SOURCES.map(([t,u,n])=>`<li><a href="${u}" target="_blank" rel="noopener">${esc(t)}</a><br><span class="muted">${esc(n)}</span></li>`).join('')}</ul>
      <p class="muted" style="margin:10px 0 0">Times assume food was handled safely and kept at the right temperature. They are guidelines, not guarantees.</p></div>`;
  const out = document.getElementById('fkOut'), inp = document.getElementById('fkQ');
  const draw = () => {
    const qq = inp.value.trim(), c = lastCat;
    const res = search(qq, c);
    let h;
    if (!qq && c == null) h = `<div class="panel"><h2>Everyday foods</h2><ul class="fk-list">${EVERYDAY.map(itemHtml).join('')}</ul></div>`;
    else if (!res.length) h = `<div class="panel"><p style="margin:0">Nothing matched “${esc(qq)}”. Try one word, like the main ingredient.</p></div>`;
    else h = `<div class="panel"><h2>${c!=null && !qq ? esc(CATS[c]) : res.length + (res.length===1?' match':' matches')}</h2><ul class="fk-list">${res.slice(0,150).map(itemHtml).join('')}</ul>${res.length>150?'<p class="muted">Showing the first 150. Add another word to narrow it down.</p>':''}</div>`;
    out.innerHTML = h;
  };
  lastCat = cat;
  let tmr;
  inp.oninput = () => { clearTimeout(tmr); tmr = setTimeout(() => { history.replaceState(null, '', '#/keeps' + (inp.value.trim() ? '/' + encodeURIComponent(inp.value.trim()) : (lastCat!=null ? '/cat-' + lastCat : ''))); draw(); }, 130); };
  document.getElementById('fkForm').onsubmit = e => { e.preventDefault(); inp.blur(); draw(); };
  document.querySelectorAll('#fkChips .chip').forEach(b => b.onclick = () => {
    const i = +b.dataset.c; lastCat = lastCat === i ? null : i;
    document.querySelectorAll('#fkChips .chip').forEach(x => x.setAttribute('aria-pressed', String(+x.dataset.c === lastCat)));
    if (lastCat != null) inp.value = '';
    history.replaceState(null, '', '#/keeps' + (lastCat!=null ? '/cat-' + lastCat : ''));
    draw();
  });
  draw(); window.scrollTo(0,0);
};

// For the Ask page: "how long does yogurt last" gets the FoodKeeper answer.
const BROAD = new Set(['chicken','turkey','beef','pork','ham','fish','meat','poultry','lamb','seafood','food','cooked'].map(stem));
window.keepsAsk = function(q){
  const toks = query(q);
  if (!toks.length) return null;
  const own = it => norm(it.n + ' ' + it.s).split(' ');
  const strict = tk => items.filter(it => tk.every(t => own(it).some(w => w === t || (t.length > 2 && w.startsWith(t)))));
  let res = strict(toks), rawQ = false;
  const soft = toks.some(t => t === 'raw' || t === 'uncooked') ? ['raw','uncooked'] : (!res.length && toks.includes('fresh')) ? ['fresh'] : null;
  if (soft) {
    const keep = toks.filter(t => !soft.includes(t));
    const r2 = keep.length ? strict(keep).filter(it => (it.cat !== 0 && it.cat !== CATS.indexOf('Frozen foods') && !/cooked|smoked|canned|stuffed|nugget|rotisserie|fried|salad|pate|deli/i.test(it.n + ' ' + it.s)) || /uncooked/i.test(it.s)) : [];
    if (r2.length) { rawQ = true; res = r2; toks.splice(0, toks.length, ...keep); }
  }
  if (!rawQ && toks.every(t => BROAD.has(t))) return null;   // "how long does turkey keep": leave it to the cooked-food answer
  const exact = res.filter(it => toks.includes(norm(it.n)));
  const named = res.filter(it => toks.some(t => norm(it.n).split(' ').includes(t)));
  if (exact.length && !rawQ) res = exact; else if (named.length) res = [...exact, ...named.filter(x => !exact.includes(x))];
  if (!res.length || (res.length > 6 && !exact.length && !named.length)) return null;
  if (res.length > 12) return null;
  const top = res.slice(0, 3);
  const html = top.map(it => {
    const lines = it.v.map((v,i)=> v ? `${COLS[i][0]}${COLS[i][1] ? ' (' + COLS[i][1] + ')' : ''}: ${span(v).toLowerCase()}` : null).filter(Boolean);
    const extra = [it.t, it.chart ? it.chart + ' Go with the shorter time.' : ''].filter(Boolean).join(' ');
    return `<strong>${esc(it.n)}${it.s ? ' · ' + esc(it.s) : ''}</strong>: ${esc(lines.length ? lines.join('; ') + '.' : '')}${extra ? ' ' + esc(extra) : ''}`;
  }).join('<br>');
  const more = res.length > 3 ? ` (${res.length - 3} more)` : '';
  return {h:'How long it keeps', t: html + `<br><a href="#/keeps/${encodeURIComponent(toks.join(' '))}">See all${more} on How long food keeps →</a> <span class="muted">Source: USDA FoodKeeper</span>`, raw:true};
};
})();
