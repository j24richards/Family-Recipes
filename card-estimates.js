// Estimates for blanks on 26 recipe cards. The card files are not changed; this adds to them when the page loads.
// Everything added carries a dagger. To undo, delete this file and its script tag.
// ing: [exact card line, line to show]   steps: [step number from 0, text to add after it]   gap: what the reader is told
(function(){
const E = {
'ginger-snaps-kathryn-drown':{ing:[['Flour, enough to roll','Flour, enough to roll (about 3 cups, plus up to ¼ cup more if sticky †)']],
 steps:[[1,'Roll thin and bake at 350° for 8 to 10 minutes, watching closely because molasses burns fast. †']],
 gap:'The flour amount, oven temperature and time. They come from a matching gingersnap card in Box A.'},
'gingerbread-kathryn-drown':{edit:[[2,'at 350° about 30 minutes','at 350° for 30 to 35 minutes']],
 gap:'The directions, pan and baking time. Two other gingerbread cards in the collection use the same pan, temperature and time.'},
'peanut-butter-scotchies':{ing:[['Chocolate bits','Chocolate bits (1 cup †)'],['Butterscotch bits','Butterscotch bits (1 cup †)']],
 steps:[[2,'A 9-inch square pan is about right. †']],
 gap:'The amount of chocolate and butterscotch, and the pan size. Worked out from Chocolate Scotcheroo Bars in Box 3. For a thinner top, use ¾ cup of each.'},
'danvers-chocolate-cake-kathryn-drown':{steps:[[2,'Use a greased 8-inch square pan and start checking at 30 minutes. †']],
 gap:'The pan size. Similar small cakes in Box A use an 8-inch square.'},
'greek-macaroni-barbara-richards':{ing:[['Salt, plenty','Salt, plenty (about 2 tsp †)'],['Cinnamon','Cinnamon (1 to 1½ tsp †)'],['Grated cheese','Grated cheese (about 12 oz Italian cheese †)']],
 gap:'The amounts of salt, cinnamon and cheese. The cheese is double what the smaller Greek Macaroni card in Box 3 uses.'},
'holiday-nuggets-mom-g':{steps:[[3,'Roll in confectioners’ sugar after baking, while still warm. Balls this small may be done sooner, so check at 12 to 15 minutes. †']],serves:'about 8 dozen small cookies',
 gap:'When the sugar goes on, and how many it makes. Similar recipes add the sugar after baking.'},
'dads-creamed-onions':{ing:[['Peeled whole onions','Peeled whole onions (about 2 dozen small white ones †)'],['Evap. milk (for white sauce)','Evap. milk, for white sauce (1½ cups †)'],['Extra sharp cheddar, grated, to taste','Extra sharp cheddar, grated, to taste (½ to 1 cup †)']],add:['¼ cup butter and ¼ cup flour, for the white sauce †'],
 steps:[[1,'For the sauce, melt the butter, stir in the flour, then slowly add the milk and about ½ cup of the saved onion juice, stirring until thick. †']],
 gap:'The amounts, and how to make the white sauce.'},
'parker-house-rolls-kathryn-drown':{steps:[[4,'Try 400° for 12 to 15 minutes, checking at 10. †']],
 gap:'The oven temperature and time. The card says only “quick oven.” Modern versions of the classic recipe use 400°.'},
'shells-ham-casserole':{newSteps:['Cook the shells until just tender, then drain. †','Soften the onion in the butter. Stir in the flour, salt, mustard and pepper, then slowly add the milk and stir until it thickens. †','Mix in the shells and ham. Pour into a greased 2½-quart dish and top with the cheddar. †','Bake at 350° for 25 to 30 minutes, until bubbly. †'],
 gap:'All of the directions. The card has ingredients only.'},
'blueberry-cake-mom':{steps:[[1,'Add to the batter. Toss the berries with a spoonful of the flour and fold them in last. †'],[2,'Use a greased 9-inch square pan, and check with a toothpick from 30 minutes on. †']],
 gap:'When to add the berries, and the pan size. A similar blueberry cake in Box A uses this pan.'},
'gram-gouchers-bread-pudding':{ing:[['Salt','Salt (¼ tsp †)'],['Vanilla','Vanilla (½ to 1 tsp †)']],
 steps:[[3,'Use a buttered 1½-quart dish. The middle should reach 160°. †']],
 gap:'The salt, the vanilla and the dish size. Raisin Bread Pudding in Box 2 was the guide.'},
'moms-potato-salad':{serves:'10 to 12',ing:[['About 1 cup mayonnaise †','1½ to 2 cups mayonnaise (start with 1½) †'],['1 medium onion †','1 large onion †'],['2 stalks celery †','4 stalks celery †']],
 gap:'The mayonnaise, onion and celery, plus the directions. Worked out from Classic Potato Salad in Box 3, doubled to fit 10 potatoes.'},
'three-grain-bread':{ing:[['2 handfuls salt','2 handfuls salt (about 2 tbsp †)']],
 gap:'How much “2 handfuls” of salt is. Other bread cards in Box A use about this much per loaf. For less salt, use 4 tsp.',keep:[/honey and molasses/]},
'grandmothers-composition-cake-kathryn-drown':{steps:[[2,'Use a greased 8-inch square pan, or a 13x9 if you double it. †']],
 gap:'The pan size. An apple cake in Box A with the same flour and sugar uses an 8-inch square.'},
'hamburg-soup':{ing:[['Hamburg','Hamburg (1 lb †)'],['Potatoes','Potatoes (3 †)'],['Carrots','Carrots (4 †)'],['Onion','Onion (1 †)'],['Celery','Celery (2 stalks †)'],['Turnip','Turnip (1 cup, diced †)'],['Can of whole tomatoes','Can of whole tomatoes (28 oz †)']],
 steps:[[1,'That takes about 6 cups. Add 1 tsp salt, then more to taste. †']],
 gap:'All of the amounts.'},
'italian-cookies-mbm-r':{ing:[['Icing: confectioners’ sugar, milk and extract','Icing: confectioners’ sugar (2 cups †), milk (3 tbsp †) and extract (¼ tsp †)']],
 gap:'The icing amounts. Make a second batch if you run out.'},
'light-fruit-cake-gram-goucher':{steps:[[1,'Toss the fruit and nuts with a spoonful of the flour and stir them in here. †'],[3,'Use a greased, paper-lined 9x5 loaf pan. †']],
 gap:'When to add the fruit and nuts, and the pan size.'},
'indian-tapioca-pudding-gram-drown':{ing:[['Salt','Salt (¼ tsp †)']],
 steps:[[1,'Bake the first hour at 325°, then lower to 275° for up to 2 more hours. Start checking after the second hour. †']],
 gap:'The oven temperature and full baking time. The card suggests 275° for 3 hours with a question mark.'},
'nana-cranberry-cake':{steps:[[1,'Use a greased 8-inch square pan. At 350° it will probably need longer, so check from 35 minutes on. †']],
 gap:'The pan size. The time on the card also looks short for 350°. A nearly identical cake bakes 25 minutes at 425°.'},
'aunt-debbies-spaghetti':{ing:[['Onion','Onion (1 medium †)'],['Chicken breasts, wings and legs','Chicken breasts, wings and legs (about 2½ lb †)'],['Pork','Pork (1 to 1½ lb, bone-in †)'],['2 large cans Italian tomatoes','2 large cans Italian tomatoes (28 oz each †)'],['1 can tomato paste','1 can tomato paste (6 oz †)'],['Oregano, mace, thyme, bay leaf, parsley, rosemary and salt','Oregano (1 tsp †), mace (⅛ tsp †), thyme (½ tsp †), bay leaf (1 †), parsley (¼ cup fresh †), rosemary (½ tsp †) and salt (1½ tsp †)']],
 gap:'The amounts for the meats, onion, cans and herbs. This one is mostly judgment, so taste as you go.'},
'chocolate-chip-blond-brownies':{ing:[['⅓ pkg. (item not named on the card — chocolate chips?)','⅓ pkg. chocolate chips (not named on this card †)']],newSteps:['Sift the flour, baking powder, soda and salt together. Mix in the nuts. †','Melt the shortening. Off the heat, mix in the brown sugar. Cool, then add the egg and vanilla. †','Add the flour mixture a little at a time, mixing well. †','Spread in a greased 9-inch square pan and sprinkle the chocolate chips on top. Bake at 350° for 20 to 25 minutes. Cool in the pan. †'],
 gap:'The directions, and what the “⅓ pkg.” is. Both come from a second card for the same recipe in Box A.'},
'carob-chip-cookies':{steps:[[0,'Cream the margarine with the sugars and wheat germ. Beat in the egg, vanilla and water, then the dry ingredients. Stir in the carob chips. Drop on greased sheets and bake at 375° for 10 to 12 minutes. †']],
 gap:'The rest of the directions, which were on the back. They come from a second card for the same recipe in Box A.'},
'play-dough-alum':{newSteps:['Mix the flour, salt and alum in a big bowl. †','An adult should do this part: bring the water to a boil, take it off the heat, and stir in the oil and food coloring. †','Pour the hot water into the flour and stir with a spoon. When it is cool enough to touch, knead until smooth, adding a little flour if it is sticky. †','Store in an airtight container. †'],
 gap:'The directions. Common play dough recipes with these same amounts, cut in half, are made this way.'},
'citrus-cranberry-punch':{newSteps:['Stir the juices and sugar in a pitcher until the sugar dissolves. Chill. †','Just before serving, add the lime slices, mint and sparkling cider. Serve over ice. †'],
 gap:'The directions and serving size.'},
'citrus-punch-ronda':{newSteps:['Steep the tea bags in the boiling water for about 10 minutes, then take them out. Stir in the honey while it is hot. †','Add the cold water, orange juice and grapefruit juice. Chill. †','Just before serving, add the ice and the lemon-lime soda. †'],
 gap:'The directions.'},
'knorr-vegetable-dip':{newSteps:['Stir the soup mix, yogurt and sour cream together. †','Cover and chill at least 2 hours so the dried vegetables soften. Stir before serving. †'],
 gap:'The directions.'}
};
const miss=[];
(window.RECIPES||[]).forEach(r=>{const e=E[r.slug]; if(!e) return; e.used=1;
 (e.ing||[]).forEach(([a,b])=>{let ok=0; r.ingredients.forEach(g=>{const i=g.items.indexOf(a); if(i>=0&&!ok){g.items[i]=b; ok=1;}}); if(!ok) miss.push(r.slug+': '+a);});
 if(e.add) r.ingredients[0].items.push(...e.add);
 (e.edit||[]).forEach(([i,a,b])=>{ if(r.steps[i]&&r.steps[i].includes(a)) r.steps[i]=r.steps[i].replace(a,b); else miss.push(r.slug+' step '+i); });
 (e.steps||[]).forEach(([i,t])=>{ if(r.steps[i]!=null) r.steps[i]+=' **† Added:** '+t.replace(/ †$/,''); else miss.push(r.slug+' step '+i); });
 if(e.newSteps&&!(r.steps||[]).length) r.steps=e.newSteps;
 if(e.serves) r.serves=e.serves;
 r.gaps=['**Estimated, marked †.** '+e.gap+' Suggestions welcome.'].concat((r.gaps||[]).filter(g=>(e.keep||[]).some(k=>k.test(g))));
});
Object.keys(E).forEach(k=>{if(!E[k].used) miss.push('no recipe '+k);});
window.CARD_ESTIMATE_MISSES=miss;
})();
