// Food safety notes shown at the top of the directions. The card text itself is not changed.
// To undo, delete this file and its script tag. To add one, put the recipe's slug under the right heading.
(function(){
const CAN = 'This is an old card, and its canning steps haven’t been checked against today’s safety testing. The safe choice is to keep it in the fridge or freezer. For jars on a shelf, use a tested recipe from the [National Center for Home Food Preservation](https://nchfp.uga.edu/).';
const N = {
 'fresh-herb-infused-oil-bon-appetit': 'Don’t store this at room temperature the way the card says. Fresh herbs in oil can grow botulism, which you can’t see, smell or taste. Keep it in the fridge and use it within 4 days, or freeze it. For oil that keeps longer, follow [Penn State’s tested method](https://extension.psu.edu/how-to-safely-make-infused-oils).'
};
['piccalilli-bruce-richards','nanas-relish-margaret-lefave','dill-pickles-kathy-richards','rhubarb-strawberry-jam-mary-jo-hewitt'].forEach(s => N[s] = CAN);
const left = new Set(Object.keys(N));
(window.RECIPES||[]).forEach(r => { if (N[r.slug]) { r.safety = N[r.slug]; left.delete(r.slug); } });
window.SAFETY_MISSES = [...left];
})();
