// Holiday tags added on top of the recipe data (the recipe files themselves are not changed).
// To undo, delete this file and its script tag. To add a recipe to a holiday, add its slug to the list.
(function(){
const H = {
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
