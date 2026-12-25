// Holiday tags added on top of the recipe data (the recipe files themselves are not changed).
// To undo, delete this file and its script tag. To add a recipe to a holiday, add its slug to the list.
(function(){
const H = {
 'fourth-of-july': [
  'scrum-delicious-burgers','spicy-blue-cheese-chicken-burgers','basil-stuffed-steak','teriyaki-shish-kabobs','italian-sausage-supper-herald','barbecue-sloppy-joes-jane',
  'barbecued-spareribs-onion-patch-bon-appetit','barbecued-spareribs-doris-smith','barbecued-spareribs-mary-lawless',
  'barbecued-chicken-patricia-nixon','barbequed-chicken-breasts-marinade','grilled-orange-chicken-strips','grilled-chicken-fajitas-tyson-rolls','grilled-chicken-and-tomato-sandwich','chicken-kebabs-pineapple','chicken-surabaja','grilled-turkey-saltimbocca',
  'chicken-marinade-weber','california-citrus-marinade-heinz','ginger-teriyaki-marinade-heartland','chinese-marinade-for-chicken-bill-berg','orange-beef-marinade-schwans','italian-marinade-for-beef','marinade-soy-ketchup-jane-smith','rib-ticklin-marinade-or-mop',
  'basic-barbecue-sauce-james-beard','barbecue-sauce-chili-sauce-onion','barbecue-sauce-mom-richards','barbecue-sauce-for-chicken-southern-living','lemon-barbecue-sauce-americas-best-recipes','quick-and-easy-grilling-sauce-right-today',
  'grilled-parmesan-corn-cob','herbed-corn-on-the-cob-kathys','campfire-potatoes',
  'grilled-swordfish','slow-cooker-pulled-pork','all-purpose-bbq-rub','mexican-street-corn'
 ],
 easter: [
  'marmalade-glazed-baked-ham-good-housekeeping','scalloped-potatoes-lowell-sun','pineapple-glaze-for-ham-sue-campbell',
  'sauce-for-ham-jelly-mustard','bevs-raisin-sauce-for-ham',
  'roasted-asparagus','buttered-baby-carrots','roasted-brussels-sprouts-walnuts'
 ],
 christmas: [
  'candy-cane-cookies','peppermint-snaps','sugar-cookies-junior-high','martha-stewarts-sugar-cookies-martha-moon',
  'old-fashioned-fudge-kathy-richards','fudge-cooked-light-cream','mamie-eisenhower-fudge-mom','marshmallow-cream-fudge-nestle',
  'microwave-fudge-kathy-richards','micro-fudge-chris-lewis','foolproof-dark-chocolate-fudge-eagle-brand','chocolate-mint-cookie-crunch-fudge',
  'cookies-and-creme-fudge','penuche-mom-g','toasted-almond-bark-globe','honeycomb-candy-americas-best-recipes','peanut-butter-balls-lowell-sun',
  'sour-cream-candy-mrs-henry-colbath','gingerbread-kathryn-drown','angel-gingerbread','gingerbread-mix-miriam-gravell','orange-sauce-for-gingerbread',
  'rangeley-fruitcake-francine-dench','holiday-cranberry-cake-mickie','cranberry-orange-nut-bread','cranberry-walnut-scones',
  'breakfast-wassail','citrus-cranberry-punch','cranberry-orange-relish-quick','cranberry-jelly-mom-g','chocolate-christmas-pudding-bon-appetit',
  'candied-brandied-fruit-mrs-ryan','baked-cranberry-pudding-ruth-mores'
 ],
 thanksgiving: [
  'cranberry-orange-relish-quick','cranberry-jelly-mom-g','grandmothers-corn-pudding','cranberry-orange-nut-bread'
 ]
};
const by = {}; (window.RECIPES||[]).forEach(r => by[r.slug] = r);
Object.keys(H).forEach(k => H[k].forEach(slug => { const r = by[slug]; if (!r) { console.warn('holiday-tags: missing', slug); return; } r.holidays = r.holidays || []; if (!r.holidays.includes(k)) r.holidays.push(k); }));
})();
