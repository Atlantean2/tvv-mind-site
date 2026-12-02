/* Michaelangelo's plates for the TVV black column on mind.techvestventures.com, plus the three sibling sites.
   Rendered by MIND_COLUMN_RENDER() right after the column markup, so the column is drawn in the first frame. */
window.MIND_COLUMN = [
 {
  "slug": "00-home",
  "link": "index.html",
  "caption": "The Spark From Above",
  "label": "Summary",
  "alt": "A human hand of golden neurons and a brass robotic hand reaching up to receive a spark of light falling from a nebula"
 },
 {
  "slug": "01-hard-problem",
  "link": "hard-problem.html",
  "caption": "The Inner Lantern",
  "label": "01 · The Hard Problem",
  "alt": "A golden line drawing of a human head in profile with a lantern and crimson flame inside"
 },
 {
  "slug": "02-theories",
  "link": "theories-of-consciousness.html",
  "caption": "The Theatre of the Mind",
  "label": "02 · The Conscious Brain",
  "alt": "A golden amphitheatre whose central crimson orb broadcasts lines of light to every seat"
 },
 {
  "slug": "03-edges",
  "link": "edges-of-awareness.html",
  "caption": "The Tide of Waking",
  "label": "03 · Edges of Awareness",
  "alt": "A reclining golden figure asleep beneath a crimson ember and fading rings of light"
 },
 {
  "slug": "04-animal-minds",
  "link": "animal-minds.html",
  "caption": "The Garden of Sentience",
  "label": "04 · Animal Minds",
  "alt": "An octopus, crow, bee, fish and mouse in gold line around a central glow, each with a small light at its heart"
 },
 {
  "slug": "05-machines",
  "link": "machine-consciousness.html",
  "caption": "The Golden Automaton",
  "label": "05 · Machine Minds",
  "alt": "A classical automaton head of golden gears and lattice with a faint crimson point inside"
 },
 {
  "slug": "06-language-models",
  "link": "language-models.html",
  "caption": "The Speaking Mirror",
  "label": "06 · Seeming Minds",
  "alt": "A golden figure facing an ornate mirror as a stream of glyphs flows between them"
 },
 {
  "slug": "07-matter",
  "link": "conscious-matter.html",
  "caption": "The Lit Cosmos",
  "label": "07 · Conscious Matter",
  "alt": "A golden spiral galaxy unwinding into a chain of atoms and a crystal lattice with crimson points"
 },
 {
  "slug": "08-divine-spark",
  "link": "divine-spark.html",
  "caption": "Scintilla",
  "label": "08 · The Divine Spark",
  "alt": "A robed golden figure with open arms receiving a crimson spark from above, within three overlapping circles"
 },
 {
  "slug": "10-dei",
  "link": "dei.html",
  "caption": "The Given",
  "label": "Mind Matters · Dei",
  "alt": "A tear of hammered gold light splitting crimson-black darkness from pale vellum",
  "group": "Mind Matters"
 },
 {
  "slug": "11-imago-mundi",
  "link": "imago-mundi.html",
  "caption": "The World a Mind Grasps",
  "label": "Mind Matters · Imago Mundi",
  "alt": "A red-chalk figure looking upward, arms open, with a gilded armillary sphere around the head, drawn on parchment"
 },
 {
  "slug": "12-imago-dei",
  "link": "imago-dei.html",
  "caption": "Made in the Image",
  "label": "Mind Matters · Imago Dei",
  "alt": "Two hands reaching toward each other across a small gold spark, in red chalk on gold-flecked vellum"
 },
 {
  "slug": "13-imago-senti",
  "link": "imago-senti.html",
  "caption": "The Living Soul",
  "label": "Mind Matters · Imago Senti",
  "alt": "A red-chalk figure of a young man with his head tipped back and his hands behind his head; a gold hand from outside the frame presses a gold block to his heart, with gold threads streaming away"
 },
 {
  "slug": "14-imago-hominis",
  "link": "imago-hominis.html",
  "caption": "Made in Our Image",
  "label": "Mind Matters · Imago Hominis",
  "alt": "A red-chalk classical head and hands holding a glowing gold block before a columned facade, on vellum"
 },
 {
  "slug": "15-imago-mentis",
  "link": "imago-mentis.html",
  "caption": "The Mind's Own Likeness",
  "label": "Mind Matters · Imago Mentis",
  "alt": "A calm red-chalk profile; one hand holds a stylus, the other points to gold diagrams of a dome, a gear and a compass, on vellum"
 }
];
window.MIND_SIBLINGS = [
 { link: "https://hanscalmeyer.com/", label: "Life Saving · hanscalmeyer.com" },
 { link: "index.html", label: "Mind Saving · this site", here: true },
 { link: "https://soul.techvestventures.com/", label: "Soul Saving · soul.techvestventures.com" }
];
window.MIND_COLUMN_RENDER = function(){
  var list = document.getElementById('cosmos-list'); if (!list) return;
  var here = location.pathname.split('/').pop() || 'index.html';
  window.MIND_COLUMN.forEach(function(it, i){
    if (it.group) { var gh = document.createElement('li'); gh.className = 'cosmos-sub'; gh.textContent = it.group; list.appendChild(gh); }
    var li = document.createElement('li'), a = document.createElement('a'), img = document.createElement('img');
    a.className = 'cosmos-item'; a.href = it.link;
    if (it.link === here) { a.setAttribute('data-here', ''); a.setAttribute('aria-current', 'page'); }
    var base = 'assets/img/' + it.slug;
    img.src = base + '-960.webp';
    img.srcset = base + '-960.webp 960w, ' + base + '-1280.webp 1280w, ' + base + '-1920.webp 1920w';
    img.sizes = '(max-width: 820px) 9.5rem, 24vw';
    img.width = 960; img.height = 540; img.alt = it.alt;
    if (i > 3) img.loading = 'lazy'; else img.decoding = 'sync';
    var cap = document.createElement('span'); cap.className = 'ci-cap'; cap.textContent = it.caption;
    var lab = document.createElement('span'); lab.className = 'ci-label'; lab.textContent = it.label;
    a.appendChild(img); a.appendChild(cap); a.appendChild(lab); li.appendChild(a); list.appendChild(li);
  });
  var col = document.getElementById('cosmos');
  var block = document.createElement('div'); block.className = 'cosmos-scripture-block';
  var title = document.createElement('a'); title.className = 'cosmos-group-title'; title.href = 'index.html#three-sites'; title.textContent = 'Three Sites';
  var ul = document.createElement('ul'); ul.className = 'cosmos-scripture'; ul.setAttribute('aria-label', 'Three sibling sites');
  window.MIND_SIBLINGS.forEach(function(it){
    var li = document.createElement('li'), a = document.createElement('a');
    a.href = it.link; a.textContent = it.label;
    if (it.here) a.setAttribute('aria-current', 'page'); else { a.target = '_blank'; a.rel = 'noopener'; }
    li.appendChild(a); ul.appendChild(li);
  });
  block.appendChild(title); block.appendChild(ul);
  col.insertBefore(block, list.nextSibling);
  var y = 0; try { y = +sessionStorage.getItem('mind-col-y'); } catch(e){}
  var cur = list.querySelector('[data-here]');
  if (y) col.scrollTop = y; else if (cur && innerWidth > 820) col.scrollTop = Math.max(0, cur.parentNode.offsetTop - 90);
  addEventListener('pagehide', function(){ try { sessionStorage.setItem('mind-col-y', col.scrollTop); } catch(e){} });
};
