/* Fuller client previews (loaded by kit.js before fx.js). Adds, per industry: a sticky section menu, our-work gallery with a
   before/after slider, sample reviews, FAQ and a closing call to action, and reorders sections so the page reads:
   services > quote tool > book > trust > prices > work > reviews > how it works > FAQ > area
   (the quote tool and booking sit high so a ready buyer never has to scroll for them).
   Photos are stock and reviews are samples, and both are labeled as such on the page. */
(function () {
  var d = document, kit = d.querySelector('script[src$="/_kit/kit.js"]'), ind = kit ? kit.dataset.industry : 'other';
  var og = d.querySelector('meta[property="og:title"]'), name = og ? og.content : d.title.split('|')[0].trim();
  var tel = d.querySelector('a[href^="tel:"]:not(.demo a)'), telHref = tel ? tel.getAttribute('href') : '';
  var phone = tel ? tel.textContent.trim() : '';
  var I = '../_kit/img/';
  var C = {
    detailing: { noun: 'detail', type: 'detailing',
      ba: [I + 'det-before.webp', I + 'det-after.webp', 'Interior before', 'After a full interior detail'],
      g: [['det-g1', 'Foam pre-wash'], ['det-g2', 'Paint polishing'], ['det-g3', 'Wheels and tires'], ['det-g4', 'Interior detailing']],
      r: [['Showed up on time, worked right in my driveway, and my SUV looks better than the day I bought it. The dog hair is completely gone.', 'Marcus T.', 'Full detail'],
          ['Booked online in two minutes and got a text the night before. The interior smells brand new.', 'Danielle R.', 'Interior detail'],
          ['Did my work truck. Great communication, fair price, and they got out stains I had given up on.', 'Chris W.', 'Interior + exterior']],
      f: [['How long does a detail take?', 'Most details take 2 to 4 hours depending on the size and condition of the vehicle. You get a time estimate when you book.'],
          ['Do I need to be home?', 'Usually not. As long as we can get to the vehicle and get the keys, you can go about your day.'],
          ['Do you need my water or power?', 'Tell us when you book and we will confirm what we need for your location.'],
          ['How do I pay?', 'You pay when the job is done and you are happy with it. Ask about the payment options we take.'],
          ['What about bad weather?', 'If the weather turns, we will reach out to move your appointment to the next good day.']] },
    mechanic: { noun: 'repair', type: 'mechanic',
      g: [['mobile-g1', 'We come to you'], ['mech-g1', 'Diagnostics'], ['mech-g2', 'Engine work'], ['mech-g4', 'Repairs done right']],
      r: [['Car would not start in my driveway. They came out the same day, found the problem fast and explained everything.', 'Angela M.', 'No-start diagnosis'],
          ['Honest about what needed fixing now and what could wait. Saved me a tow and a shop bill.', 'Robert J.', 'Brakes'],
          ['Texted a description of the noise, got a clear quote back, and they fixed it at my job.', 'Keisha L.', 'Battery and starter']],
      f: [['Do you come to me?', 'Yes, we work at your home, job or wherever the car is, as long as it is safe to work on.'],
          ['How do I get a quote?', 'Use the symptom checker above or call. Tell us the year, make, model and what it is doing.'],
          ['Is there a trip or diagnostic fee?', 'Ask when you call. We tell you any fee before we come out.'],
          ['What can you not fix on site?', 'Some big jobs need a lift or a shop. If that is the case we will tell you up front.']] },
    tire: { noun: 'service', type: 'mechanic',
      g: [['tire-g1', 'Mount and balance'], ['tire-g2', 'New and used in stock'], ['tire-g3', 'Done while you wait']],
      r: [['Called with my tire size and they had a set ready when I got there. In and out fast.', 'Darnell T.', 'New tires'],
          ['Fair price on good used tires. They showed me the tread before mounting them.', 'Maria G.', 'Used tires'],
          ['Picked up a nail on the way to work. Patched in fifteen minutes.', 'Steve R.', 'Flat repair']],
      f: [['Do I need an appointment?', 'Walk-ins are welcome. Calling ahead with your size means we can have your tires ready.'],
          ['Where do I find my tire size?', 'On the side of the tire, like 225/65R17, or on the sticker inside the driver door.'],
          ['Do you sell used tires?', 'Yes. Used tires are checked for tread and damage before we mount them.'],
          ['How long does it take?', 'Most tire jobs take 30 to 60 minutes.']] },
    body: { noun: 'estimate', type: 'mechanic',
      g: [['body-g1', 'Paint and refinish'], ['body-g2', 'Dent and panel repair'], ['body-g3', 'Factory-match finish']],
      r: [['They handled everything with my insurance and the car looks like it never got hit.', 'Tasha B.', 'Collision repair'],
          ['My bumper was cracked and scuffed. The paint match is perfect.', 'Luis M.', 'Bumper repair'],
          ['Got a written estimate the same day and the final bill matched it.', 'Kevin D.', 'Dent repair']],
      f: [['Do you work with insurance?', 'Yes. We can work with your adjuster and help with the claim.'],
          ['Can I get an estimate from photos?', 'Yes. Send photos of the damage for a starting estimate, then we confirm in person.'],
          ['Do I have to use the shop my insurer picks?', 'Ask your insurer. Many policies let you choose your own shop, and we can help with the call.'],
          ['How long will it take?', 'It depends on the damage and the parts. You get a time estimate with your written estimate.']] },
    coatings: { noun: 'estimate', type: 'home',
      g: [['coat-g1', 'Flake garage floors'], ['coat-g2', 'Metallic finishes'], ['concrete-g1', 'Prep and repair']],
      r: [['Our garage floor looks like a showroom now. Oil wipes right off.', 'Brian H.', 'Garage floor'],
          ['They fixed the cracks first, then coated. Clean work and on time.', 'Amy S.', 'Basement floor'],
          ['Our shop floor finally holds up to the forklift.', 'Tony V.', 'Commercial floor']],
      f: [['How soon can I use the floor?', 'You can usually walk on it the next day and park on it after a few days. We give you the exact times.'],
          ['Will it hide cracks?', 'We repair cracks and grind the surface before coating, so it bonds well and looks smooth.'],
          ['Is it slippery?', 'We can add grip to the top coat. Ask about it at your estimate.'],
          ['How long does it last?', 'A well-prepped coating lasts for years. We explain the options at your estimate.']] },
    shop: { noun: 'repair', type: 'mechanic',
      g: [['mech-g2', 'Engine work'], ['mech-g1', 'Diagnostics'], ['tire-g3', 'Tires and brakes'], ['mech-g4', 'Repairs done right']],
      r: [['Told me exactly what was wrong and what it would cost before touching the car. Done the same day.', 'Angela M.', 'Check engine light'],
          ['Honest about what needed fixing now and what could wait. Fair price.', 'Robert J.', 'Brakes'],
          ['Dropped it off in the morning and had it back by the afternoon. Bill matched the estimate.', 'Keisha L.', 'Tune-up']],
      f: [['Do I need an appointment?', 'Booking online gets you a set time. Call ahead if you want to wait while we work.'],
          ['Do you charge to diagnose?', 'Ask when you book. We tell you any fee before we start, and you approve repairs first.'],
          ['Can I bring my own parts?', 'Ask us first. We will tell you if we can install them.'],
          ['How long will my car be here?', 'Most repairs are done the same or next day. We call you with a time once we know the problem.']] },
    heavy: { noun: 'repair', type: 'mechanic',
      g: [['heavy-g1', 'Truck repair'], ['heavy-g2', 'Trailer and axle work'], ['mech-g2', 'Engine and diagnostics']],
      r: [['Air leak on my trailer before a load. They found it fast and had me back on the road the same day.', 'Ray D.', 'Air brakes'],
          ['Came out to the yard for a no-start. Fair price and they explained everything.', 'Mike S.', 'Roadside'],
          ['Straight answers and they keep my two trucks running. Easy to reach.', 'Carla P.', 'Fleet service']],
      f: [['Do you do roadside calls?', 'Ask when you call. Tell us where the truck is and what it is doing.'],
          ['What do you work on?', 'Semi trucks, box trucks and trailers: brakes, air systems, electrical, lights and more.'],
          ['Do you do DOT inspections?', 'Ask us about inspections when you call.'],
          ['How fast can you get me back on the road?', 'We tell you a time once we see the problem. Down trucks come first.']] },
    concrete: { noun: 'estimate', type: 'home',
      g: [['concrete-g2', 'Driveways'], ['concrete-g1', 'Patios and walks'], ['coat-g1', 'Garage floors']],
      r: [['New driveway looks great and they cleaned up every bit of mess.', 'Doug R.', 'Driveway'],
          ['Fair estimate, showed up when they said, and the patio came out level and smooth.', 'Nina P.', 'Patio'],
          ['Replaced our cracked sidewalk in a day. Good communication the whole way.', 'Sam K.', 'Sidewalk']],
      f: [['Do you give free estimates?', 'Yes. Tell us the project and size and we set up a time to measure.'],
          ['How soon can I drive on new concrete?', 'Usually about a week. We tell you the exact time for your pour.'],
          ['Can you fix cracked concrete instead of replacing it?', 'Sometimes. We tell you honestly whether repair or replacement makes sense.'],
          ['Do you pull permits?', 'Ask us. We tell you what your project needs.']] },
    junk: { noun: 'pickup', type: 'home',
      g: [['junk-g2', 'Furniture and mattresses'], ['junk-g1', 'Cleanouts']],
      r: [['Cleared out a whole garage in an hour. Fair price and they swept up after.', 'Tasha W.', 'Garage cleanout'],
          ['Took an old couch and a fridge the same day I called.', 'Brian M.', 'Furniture + appliance'],
          ['Gave me the price on site before loading. No surprises.', 'Linda S.', 'Basement cleanout']],
      f: [['How is the price set?', 'By how much of the truck your stuff fills. You get the price before we load anything.'],
          ['What do you not take?', 'Some items like paint and chemicals need special handling. Ask us when you book.'],
          ['Do I need to carry things out?', 'No. We do the lifting from wherever it is.'],
          ['Can you come today?', 'Often, yes. Call or book and we will give you the first open time.']] },
    carpet: { noun: 'cleaning', type: 'cleaning',
      g: [['carpet-g1', 'Deep carpet cleaning'], ['carpet-g2', 'Upholstery'], ['carpet-g3', 'Truck-mounted power']],
      r: [['Pet stains I thought were permanent are gone. The carpet looks years younger.', 'Megan T.', 'Pet stain + odor'],
          ['Priced by the room, no upsell at the door. Dry by dinner.', 'James R.', '4 rooms + hall'],
          ['Cleaned our sectional and two rugs. Smells fresh and looks great.', 'Patrice L.', 'Upholstery']],
      f: [['How long does carpet take to dry?', 'Most carpets dry in a few hours. Opening windows or running the AC speeds it up.'],
          ['How is the price set?', 'By the room, plus any stairs or add-ons. Use the price builder for a sample estimate.'],
          ['Can you get pet urine out?', 'We treat the stain and the odor at the source. Old stains may lighten rather than vanish, and we tell you up front.'],
          ['Do I need to move furniture?', 'Move small items and anything fragile. We work around large furniture or move it for you.']] },
    lawn: { noun: 'quote', type: 'lawn',
      ba: [I + 'lawn-before.webp', I + 'lawn-after.webp', 'Overgrown yard before', 'After cleanup and mowing'],
      g: [['lawn-g1', 'Weekly mowing'], ['lawn-g2', 'Trimming and edging'], ['lawn-g3', 'Clean, even cuts']],
      r: [['They cleaned up a yard I was embarrassed by. Looked like a different house by the afternoon.', 'Tanya B.', 'Spring cleanup'],
          ['Same day every week, the edges are crisp and they text before they come.', 'Greg H.', 'Weekly mowing'],
          ['Easy quote from a couple of photos, fair price, and they actually showed up when they said.', 'Lisa P.', 'Mulch and beds']],
      f: [['How do I get a quote?', 'Send your address and a few photos with the quote tool above, or call. Most quotes come back the same day.'],
          ['Do you offer weekly service?', 'Yes. Ask about weekly or every-other-week plans for the season.'],
          ['Do I need to be home?', 'No. Just make sure gates are unlocked and pets are inside.'],
          ['What if it rains on my day?', 'We move to the next dry day and let you know.']] },
    appliance: { noun: 'repair', type: 'home',
      g: [['app-g1', 'Washers and dryers'], ['app-g2', 'Refrigerators'], ['app-g3', 'Kitchen appliances']],
      r: [['Fridge stopped cooling on a Friday. They had it running again the next morning.', 'Paula S.', 'Refrigerator repair'],
          ['Explained what was wrong and what it would cost before starting. No surprises.', 'Derek N.', 'Dryer repair'],
          ['Fixed my washer instead of telling me to buy a new one. Would call again.', 'Monique F.', 'Washer repair']],
      f: [['Which brands do you work on?', 'Use the appliance and brand picker above. If yours is not listed, call and ask.'],
          ['Is there a service call fee?', 'Ask when you book. We tell you any fee before we come out.'],
          ['Should I repair or replace?', 'We will tell you honestly if a repair makes sense for the age of your appliance.'],
          ['How soon can you come?', 'Call or book online and we will give you the first open time.']] },
    tax: { noun: 'appointment', type: 'tax',
      g: [['tax-g1', 'Individual returns'], ['tax-g2', 'Forms and documents'], ['tax-g3', 'Business bookkeeping']],
      r: [['Walked me through every form and got my return done fast. Explained things in plain English.', 'Andre K.', 'Individual return'],
          ['Helped me sort out a letter from the IRS that had me stressed for weeks.', 'Brenda C.', 'IRS notice'],
          ['Organized, on time and easy to reach. They handle my small business taxes every year now.', 'Victor E.', 'Business return']],
      f: [['What should I bring?', 'Use the checklist above. It builds a list for your situation that you can text to yourself.'],
          ['Can I do everything remotely?', 'Ask when you book. Many clients drop off or send documents and sign electronically.'],
          ['How much does it cost?', 'It depends on your forms. We tell you the price before we start.'],
          ['What if I get a letter from the IRS?', 'Bring or send it in and we will explain what it means and what to do next.']] },
    wtint: { noun: 'tint', type: 'detailing',
      g: [['tint-g1', 'Window tint'], ['tint-g2', 'Careful installs']],
      r: [['Tinted all my windows in about two hours. No bubbles, clean edges, and they explained the legal shades first.', 'Jasmine P.', 'Full tint'],
          ['Went ceramic on my truck and the cab stays a lot cooler. Fair price and done the same day.', 'Marcus B.', 'Ceramic tint'],
          ['Took off old purple tint and put on new film. Looks factory.', 'Renee W.', 'Removal + new tint']],
      f: [['How long does tint take?', 'Most cars take 2 to 3 hours. You can wait or drop it off.'],
          ['Is dark tint legal in Indiana?', 'Indiana limits how dark front windows can be. We show you the legal shades for your vehicle before we start.'],
          ['What is ceramic tint?', 'Ceramic film blocks more heat than standard film without having to go darker.'],
          ['When can I roll my windows down?', 'Give the film 3 to 5 days to cure before you roll the windows down.'],
          ['Is there a warranty?', 'Ask about the film warranty when you get your quote.']] },
    audio: { noun: 'install', type: 'detailing',
      g: [['audio-g1', 'Custom trunk builds'], ['audio-g2', 'Lit enclosures'], ['audio-g3', 'Subwoofer boxes']],
      r: [['Put in a new head unit with CarPlay and a backup camera. The wiring is clean and my steering wheel buttons still work.', 'Derek H.', 'Head unit + camera'],
          ['Built a sub box for my truck and tuned it. Hits hard with no rattles, and the price was fair.', 'Luis C.', 'Amp + subwoofer'],
          ['Remote start installed in an afternoon. They showed me how everything works before I left.', 'Tasha M.', 'Remote start']],
      f: [['How long does an install take?', 'A stereo or speakers usually take 1 to 3 hours. Custom sub boxes can take a day or more.'],
          ['Can you install parts I bought online?', 'Usually, yes. Tell us what you have when you ask for a quote.'],
          ['Will I lose my steering wheel controls or factory screen?', 'We use the right adapters to keep factory features working whenever your car allows it.'],
          ['Will a big system drain my battery?', 'We size the wiring and power for your system and tell you if you need a battery or alternator upgrade.'],
          ['Is there a warranty?', 'Ask about the parts and install warranty when you get your quote.']] },
    tint: { noun: 'install', type: 'detailing',
      g: [['tint-g1', 'Window tint'], ['audio-g1', 'Custom audio builds'], ['tint-g2', 'Careful installs'], ['audio-g2', 'Subwoofer enclosures']],
      r: [['Tinted all my windows in about two hours. No bubbles, clean edges, and they explained the legal shades first.', 'Jasmine P.', 'Full tint'],
          ['Put in a new head unit with CarPlay and a backup camera. The wiring is clean and everything works.', 'Derek H.', 'Head unit + camera'],
          ['Built a sub box for my truck and tuned it. Hits hard with no rattles, and the price was fair.', 'Luis C.', 'Amp + subwoofer']],
      f: [['How long does tint take?', 'Most cars take 2 to 3 hours. You can wait or drop it off.'],
          ['Is dark tint legal in Indiana?', 'Indiana limits how dark front windows can be. We show you the legal shades for your vehicle before we start.'],
          ['When can I roll my windows down?', 'Give the film 3 to 5 days to cure before you roll the windows down.'],
          ['Is there a warranty?', 'Ask about the warranty on the film and the install when you get your quote.'],
          ['Can you install parts I bought online?', 'Usually, yes. Tell us what you have when you ask for a quote.']] },
    handyman: { noun: 'job', type: 'home',
      g: [['handy-g2', 'Drywall and paint'], ['handy-g3', 'Doors and trim'], ['handy-g1', 'Repairs around the house']],
      r: [['Fixed three things on my list in one visit and cleaned up after. Easy to schedule too.', 'Pam R.', 'Repairs'],
          ['Hung shelves, patched drywall and replaced a door. Fair price and showed up on time.', 'Tony G.', 'Drywall and doors'],
          ['Got a clear quote from a text. No surprises when the job was done.', 'Alicia M.', 'Home repairs']],
      f: [['What kinds of jobs do you take?', 'Use the quote tool above to list your jobs. Small repairs, installs and punch lists are all fine.'],
          ['Do you charge by the hour or by the job?', 'Ask when you book. We give you a price or an hourly estimate before we start.'],
          ['Are you insured?', 'Ask us for proof of insurance. We can send it before the visit.'],
          ['Can you bring materials?', 'Yes, or you can supply your own. We will tell you which is cheaper.']] },
    tree: { noun: 'estimate', type: 'lawn',
      g: [['tree-g1', 'Climbing and trimming'], ['tree-g3', 'Bucket truck work'], ['tree-g2', 'Stump grinding']],
      r: [['A big limb came down in a storm and they were out the same day. Cleaned up everything.', 'Walt D.', 'Storm cleanup'],
          ['Fair estimate, and they took down two trees close to the house without a scratch.', 'Renee S.', 'Tree removal'],
          ['Trimmed everything back and hauled it all away. Yard looks great.', 'Carl B.', 'Trimming']],
      f: [['Do you give free estimates?', 'Yes. Use the tool above or call, and send photos if you can.'],
          ['Do you handle storm damage?', 'Yes. Mark it as an emergency and we will get back to you as soon as we can.'],
          ['Do you haul away the debris?', 'Ask when you book. We tell you up front whether cleanup is included.'],
          ['Are you insured?', 'Ask us for proof of insurance before any work starts.']] },
    roofing: { noun: 'inspection', type: 'home',
      g: [['roof-g2', 'New roofs'], ['roof-g3', 'Inspections and repairs'], ['roof-g1', 'Shingle work']],
      r: [['Found the leak fast and fixed it the same week. Explained what it needed and what it did not.', 'Dale H.', 'Leak repair'],
          ['Gave me an honest answer on repair versus replace and helped with the insurance paperwork.', 'Marsha T.', 'Storm damage'],
          ['Clean crew, fair price, and the roof looks great.', 'Eric L.', 'Roof replacement']],
      f: [['Do you give free inspections?', 'Use the tool above or call to set one up. Ask whether there is a fee.'],
          ['Do you work with insurance claims?', 'Ask us. We can document damage and walk you through what to send your insurer.'],
          ['How long does a replacement take?', 'Most homes take one to three days, weather permitting.'],
          ['Is there a warranty?', 'Ask about workmanship and manufacturer warranties on your quote.']] },
    cleaning: { noun: 'cleaning', type: 'cleaning',
      g: [['clean-g1', 'Kitchens'], ['clean-g2', 'Living spaces'], ['clean-g3', 'Bathrooms']],
      r: [['They were thorough and careful with my things. The house smelled amazing.', 'Jenna K.', 'Deep clean'],
          ['Move-out clean got my full deposit back. Booked in two minutes.', 'Marcus P.', 'Move-out clean'],
          ['Same crew every other week, always on time. Worth every penny.', 'Dina W.', 'Recurring clean']],
      f: [['Do I need to be home?', 'No. Many clients leave a key or code. We confirm the plan with you first.'],
          ['Do you bring supplies?', 'Yes, we bring our own supplies and equipment. Tell us if you prefer certain products.'],
          ['How is the price set?', 'By the size of the space and the type of clean. You get a price before we start.'],
          ['What if something is missed?', 'Tell us within a day and we will come back and fix it.']] }
  };

  // Food previews: one entry per kind of shop (data-sub on the kit script). The order-ahead menu itself is food.js.
  var sub = kit ? (kit.dataset.sub || 'taqueria') : 'taqueria';
  var FOOD = {
    taqueria: { noun: 'order', type: 'other',
      g: [['food-tacos.svg', 'Tacos al pastor'], ['food-salsa.svg', 'Fresh salsas'], ['food-aguas.svg', 'Aguas frescas']],
      r: [['Best al pastor on this side of town. I order ahead on my lunch break and it is ready when I walk in.', 'Luis M.', 'Tacos al pastor'],
          ['The birria tacos with consomé are the real deal. Big portions, fair prices.', 'Jasmine R.', 'Birria plate'],
          ['Ordered three dozen tacos for a birthday party. Ready on time and everyone loved them.', 'Carlos D.', 'Party order']],
      f: [['Can I order ahead?', 'Yes. Pick your food, choose a pickup time and it will be ready when you get here.'],
          ['Do you cater or do party trays?', 'Yes. Call a day ahead for big orders so we can have everything fresh.'],
          ['How do I pay?', 'Pay online when you order. We start on it once it is paid.'],
          ['Do you have vegetarian options?', 'Yes. Ask about bean, cheese and veggie tacos and burritos.']] },
    bakery: { noun: 'order', type: 'other',
      g: [['food-pan.svg', 'Pan dulce, fresh every morning'], ['food-cake.svg', 'Tres leches cakes'], ['food-aguas.svg', 'Café de olla and champurrado']],
      r: [['The conchas are still warm in the morning. I grab a dozen for the office every Friday.', 'Ana P.', 'Pan dulce'],
          ['Ordered a tres leches cake for my daughter\'s quinceañera. Beautiful and delicious.', 'Rosa V.', 'Whole cake'],
          ['Great prices and everything is fresh. The orejas are my favorite.', 'Mike S.', 'Pastries']],
      f: [['Can I order a cake ahead?', 'Yes. Whole cakes need one day. Order here or call us.'],
          ['When is the bread freshest?', 'Pan dulce comes out of the oven every morning.'],
          ['Do you take big orders for parties?', 'Yes. Trays of pan dulce and cakes for birthdays, quinceañeras and holidays.'],
          ['How do I pay?', 'Pay online when you order. We start on it once it is paid.']] },
    icecream: { noun: 'order', type: 'other',
      g: [['food-paletas.svg', 'Paletas, fruit and cream'], ['food-icecream.svg', 'Ice cream by the scoop'], ['food-aguas.svg', 'Aguas frescas']],
      r: [['The mangonada is the best I have had. My kids ask to come here every weekend.', 'Daniela F.', 'Mangonada'],
          ['So many paleta flavors. The strawberries and cream is my go-to.', 'Tony B.', 'Paletas'],
          ['Ordered ahead for a birthday party and picked up two dozen paletas. Easy.', 'Gabriela S.', 'Party order']],
      f: [['Can I order ahead?', 'Yes. Pick what you want, choose a pickup time and skip the line.'],
          ['Do you do party orders?', 'Yes. Paletas and ice cream for birthdays and events. Call a day ahead for big orders.'],
          ['Are the paletas made here?', 'Ask us about our flavors of the day.'],
          ['How do I pay?', 'Pay online when you order. We start on it once it is paid.']] }
  };
  if (ind === 'food') C.food = FOOD[sub] || FOOD.taqueria;
  var food = ind === 'food';
  var kind = kit ? (kit.dataset.kind || ind) : ind, fam = (d.body && d.body.className.match(/fam-(\w+)/) || [])[1] || '';
  var c = C[kind] || C[ind]; if (!c) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (x) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]; }); }
  var css = d.createElement('style');
  css.textContent =
    '.sx-menu{position:sticky;top:0;z-index:30;background:color-mix(in srgb,var(--bg) 92%,transparent);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-bottom:1px solid color-mix(in srgb,var(--text) 10%,transparent)}' +
    '.sx-menu .wrap{display:flex;align-items:center;gap:6px;height:56px;overflow-x:auto;scrollbar-width:none}.sx-menu .wrap::-webkit-scrollbar{display:none}' +
    '.sx-menu a{flex:none;padding:8px 14px;border-radius:999px;text-decoration:none;font-size:15px;font-weight:600;color:var(--muted)}.sx-menu a:hover,.sx-menu a.on{color:var(--text);background:var(--surface)}' +
    '.sx-menu .sx-book{margin-left:auto;background:var(--accent);color:var(--on-accent)}.sx-menu .sx-book:hover{background:var(--accent);color:var(--on-accent);filter:brightness(1.08)}' +
    '.sx-tag{display:inline-block;font-size:12px;font-weight:600;letter-spacing:.04em;padding:5px 10px;border-radius:999px;background:var(--surface);color:var(--muted);border:1px dashed color-mix(in srgb,var(--text) 25%,transparent);margin:-18px 0 22px}' +
    '.sx-ba{position:relative;aspect-ratio:16/9;max-height:560px;width:100%;border-radius:20px;overflow:hidden;background:var(--surface);user-select:none;--pos:50%;margin-bottom:16px}' +
    '.sx-ba img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.sx-ba .after{clip-path:inset(0 0 0 var(--pos))}' +
    '.sx-ba .ln{position:absolute;top:0;bottom:0;left:var(--pos);width:3px;margin-left:-1.5px;background:#fff;box-shadow:0 0 12px rgba(0,0,0,.4);pointer-events:none}' +
    '.sx-ba .ln::after{content:"\\2194";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:46px;height:46px;border-radius:50%;background:#fff;color:#111;display:grid;place-items:center;font-size:22px;box-shadow:0 6px 20px rgba(0,0,0,.35)}' +
    '.sx-ba input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:ew-resize;margin:0}' +
    '.sx-ba b{position:absolute;top:14px;padding:6px 12px;border-radius:999px;background:rgba(0,0,0,.6);color:#fff;font-size:13px;pointer-events:none}.sx-ba b.l{left:14px}.sx-ba b.r{right:14px}' +
    '.sx-gal{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}' +
    '.sx-gal figure{margin:0;position:relative;border-radius:16px;overflow:hidden;aspect-ratio:4/3;background:var(--surface)}.sx-gal img{width:100%;height:100%;object-fit:cover;transition:transform .6s ease}.sx-gal figure:hover img{transform:scale(1.05)}' +
    '.sx-gal figcaption{position:absolute;left:10px;bottom:10px;padding:5px 10px;border-radius:10px;background:rgba(0,0,0,.6);color:#fff;font-size:13px;font-weight:600}' +
    '.sx-rate{display:flex;flex-wrap:wrap;align-items:center;gap:14px;margin:0 0 26px}.sx-rate .big{font-family:var(--display);font-size:52px;font-weight:800;line-height:1}.sx-rate .stars{color:#f5b301;font-size:22px;letter-spacing:3px}.sx-rate a{color:var(--muted);font-size:15px}' +
    '.sx-revs{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.sx-rev{margin:0;padding:24px;border-radius:18px;background:var(--bg);border:1px solid color-mix(in srgb,var(--text) 10%,transparent);display:flex;flex-direction:column;gap:12px}' +
    '.alt .sx-rev{background:var(--bg)}.sx-rev .stars{color:#f5b301;letter-spacing:2px}.sx-rev p{margin:0;font-size:16px}.sx-rev footer{margin-top:auto;padding:0;font-size:14px;color:var(--muted)}.sx-rev footer b{color:var(--text)}' +
    '.sx-faq details{border-bottom:1px solid color-mix(in srgb,var(--text) 12%,transparent);padding:18px 0}.sx-faq summary{cursor:pointer;font-weight:700;font-size:18px;list-style:none;display:flex;justify-content:space-between;gap:16px}' +
    '.sx-faq summary::after{content:"+";color:var(--accent);font-size:24px;line-height:1}.sx-faq details[open] summary::after{content:"\\2212"}.sx-faq p{margin:10px 0 0;color:var(--muted)}' +
    '.sx-cta{text-align:center;background:linear-gradient(135deg,color-mix(in srgb,var(--accent) 22%,var(--bg)),var(--bg))}.sx-cta h2{margin-bottom:12px}.sx-cta p{color:var(--muted);margin:0 0 26px}.sx-cta .actions{justify-content:center}' +
    '.demo .sx-c{margin-left:6px;padding:2px 10px;border-radius:999px;background:var(--bg);color:var(--text)!important;text-decoration:none}' +
    '.sx-ptab{border:1px solid color-mix(in srgb,var(--text) 12%,transparent);border-radius:18px;overflow:hidden}' +
    '.sx-pr{display:grid;grid-template-columns:2fr repeat(3,1fr);align-items:center;border-top:1px solid color-mix(in srgb,var(--text) 10%,transparent)}.sx-pr:first-child{border-top:0}' +
    '.sx-pr span{padding:16px 18px}.sx-pr span+span{text-align:center;font-family:var(--display);font-size:22px;font-weight:700}.sx-pr small{display:block;color:var(--muted);font-size:14px;font-weight:400}' +
    '.sx-ph{background:var(--surface)}.sx-ph span,.sx-ph span+span{font:600 13px var(--body);text-transform:uppercase;letter-spacing:.08em;color:var(--muted)}' +
    '.sx-xh{margin:26px 0 10px;font-size:18px}.sx-x{display:flex;flex-wrap:wrap;gap:8px}.sx-x span{padding:10px 14px;border-radius:999px;background:var(--surface);font-size:15px;color:var(--muted)}.sx-x b{color:var(--text)}' +
    '.sx-plist{display:grid;gap:10px}.sx-pi{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:18px 20px;border-radius:16px;background:var(--surface);border:1px solid color-mix(in srgb,var(--text) 8%,transparent)}' +
    '.sx-pi small{display:block;color:var(--muted);font-size:14px}.sx-pi em{font-style:normal;font-family:var(--display);font-weight:700;font-size:19px;white-space:nowrap;color:var(--accent)}' +
    '.alt .sx-pi{background:var(--bg)}.sx-pn{color:var(--muted);font-size:15px;margin:16px 0 20px}' +
    '.sx-own{margin:22px auto 0;max-width:1080px;padding:0 20px;font-size:14px;color:var(--muted)}.sx-own a{color:var(--accent)}' +
    '@media (max-width:640px){.sx-ph{display:none}.sx-pr{grid-template-columns:repeat(3,1fr)}.sx-pr span:first-child{grid-column:1/-1;padding-bottom:4px}.sx-pr span+span{font-size:18px;padding-top:4px}.sx-pr span+span::before{content:attr(data-l);display:block;font:600 11px var(--body);text-transform:uppercase;letter-spacing:.06em;color:var(--muted)}.sx-pi{flex-direction:column;align-items:flex-start}}' +
    'section[id]{scroll-margin-top:64px}' +
    '.sx-tr{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}.sx-ti{display:flex;flex-direction:column;gap:6px;padding:22px;border-radius:18px;background:var(--surface);border:1px solid color-mix(in srgb,var(--text) 10%,transparent)}.alt .sx-ti{background:var(--bg)}' +
    '.sx-ck{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:color-mix(in srgb,var(--accent) 18%,transparent);color:var(--accent);font-weight:800;margin-bottom:6px}.sx-ti b{font-size:17px}.sx-ti small{color:var(--muted);font-size:14px;line-height:1.45}' +
    '.sx-offer{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:6px 12px;padding:10px 16px;background:var(--accent);color:var(--on-accent);text-decoration:none;font-weight:600;font-size:15px;text-align:center}' +
    '.sx-offer i{font-style:normal;font-size:11px;font-weight:600;letter-spacing:.04em;padding:2px 8px;border-radius:999px;border:1px dashed currentColor;opacity:.75}.sx-offer b{white-space:nowrap}' +
    '.sx-areas{margin-top:26px}.sx-areas h3{font-size:18px;margin:0 0 10px}.sx-areas div{display:flex;flex-wrap:wrap;gap:8px}.sx-areas span{padding:7px 12px;border-radius:999px;background:var(--surface);border:1px solid color-mix(in srgb,var(--text) 10%,transparent);font-size:14px}.alt .sx-areas span{background:var(--bg)}.sx-areas small{display:block;margin-top:10px;color:var(--muted);font-size:13px}' +
    '@media (max-width:900px){.sx-tr{grid-template-columns:repeat(2,1fr)}}@media (max-width:480px){.sx-tr{grid-template-columns:1fr}.sx-ti{flex-direction:row;flex-wrap:wrap;align-items:center;column-gap:12px;padding:16px}.sx-ti .sx-ck{margin:0}.sx-ti small{flex-basis:100%}}' +
    '@media (max-width:760px){.sx-revs{grid-template-columns:1fr}.sx-menu .sx-book{display:none}.sx-rate .big{font-size:42px}}';
  d.head.appendChild(css);

  function sec(id, cls, inner) { var s = d.createElement('section'); s.id = id; if (cls) s.className = cls; s.innerHTML = '<div class="wrap">' + inner + '</div>'; return s; }
  var main = d.querySelector('main'); if (!main) return;
  var services = d.getElementById('services'), tool = d.getElementById('tool'), book = d.getElementById('book'), how = d.getElementById('how'), visit = d.getElementById('visit');

  // Our work: before/after + gallery
  var work = food ? '<h2 class="rv">From our kitchen</h2><span class="sx-tag">Sample images · your real food photos go here</span>' : '<h2 class="rv">Our work</h2><span class="sx-tag">Sample photos · your real work goes here</span>';
  if (c.ba) work += '<div class="sx-ba rv"><img src="' + c.ba[0] + '" alt="' + esc(c.ba[2]) + '" loading="lazy"><img class="after" src="' + c.ba[1] + '" alt="' + esc(c.ba[3]) + '" loading="lazy"><span class="ln"></span><b class="l">Before</b><b class="r">After</b><input type="range" min="0" max="100" value="50" aria-label="Drag to compare before and after"></div>';
  work += '<div class="sx-gal">' + c.g.map(function (g) { return '<figure class="rv"><img src="' + I + (g[0].indexOf('.') > 0 ? g[0] : g[0] + '.webp') + '" alt="' + esc(g[1]) + '" loading="lazy"><figcaption>' + esc(g[1]) + '</figcaption></figure>'; }).join('') + '</div>';
  var workEl = sec('work', '', work);

  // Reviews: real rating link from the page + labeled samples
  function stars(v) { var n = Math.round(parseFloat(v) || 0); n = Math.max(0, Math.min(5, n)); return '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n); }
  var rating = d.querySelector('a.rating'), rv = '<h2 class="rv">What customers say</h2><span class="sx-tag">Sample reviews · your real Google reviews show here</span>';
  if (rating) {
    var num = rating.querySelector('b'), cnt = rating.querySelectorAll('span')[1];
    rv += '<div class="sx-rate rv"><span class="big">' + esc(num ? num.textContent : '') + '</span><span><span class="stars" aria-hidden="true">' + stars(num ? num.textContent : '') + '</span><br><a href="' + esc(rating.href) + '" target="_blank" rel="noopener">' + esc(cnt ? cnt.textContent : 'Google reviews') + (/yelp\./i.test(rating.href) ? '' : ' · read them on Google') + '</a></span></div>';
  }
  rv += '<div class="sx-revs">' + c.r.map(function (r, i) { return '<figure class="sx-rev rv" style="transition-delay:' + i * 80 + 'ms"><span class="stars" aria-label="5 stars">★★★★★</span><p>' + esc(r[0]) + '</p><footer><b>' + esc(r[1]) + '</b> · ' + esc(r[2]) + '</footer></figure>'; }).join('') + '</div>';
  var revEl = sec('reviews', 'alt', rv);

  var faqEl = sec('faq', 'sx-faq', '<h2 class="rv">Questions</h2><span class="sx-tag">Sample answers · we write these with you</span>' + c.f.map(function (f) { return '<details class="rv"><summary>' + esc(f[0]) + '</summary><p>' + esc(f[1]) + '</p></details>'; }).join(''));
  var ctaEl = sec('cta', 'sx-cta', (food ? '<h2 class="rv">Hungry?</h2><p class="rv">Order ahead for pickup or call ' + esc(phone) + '.</p><div class="actions rv"><a class="btn" href="#tool">Order ahead</a>' : '<h2 class="rv">Ready to book your ' + c.noun + '?</h2><p class="rv">Pick a time online or call ' + esc(phone) + '.</p><div class="actions rv"><a class="btn" href="#book">Book online</a>') + (telHref ? '<a class="btn ghost" href="' + esc(telHref) + '">Call ' + esc(phone) + '</a>' : '') + '</div>');


  // Sample pricing per trade, laid out the way the best sites in each trade do it (docs/COMPETITOR-RESEARCH-2026-12-01.md).
  var PR = {
    detailing: { h: 'Packages & prices', note: 'Prices depend on size and condition. Final price confirmed before we start.',
      grid: { cols: ['Car', 'SUV', 'Truck / van'], rows: [['Exterior wash & wax', 'Hand wash, wheels, tires, spray sealant', 80, 100, 120], ['Interior deep clean', 'Vacuum, shampoo, steam, leather and plastics', 150, 175, 200], ['Full detail', 'Inside and out, top to bottom', 200, 240, 280]] },
      extras: [['Pet hair removal', 'from $40'], ['Engine bay', 'from $50'], ['Headlight restore', 'from $60'], ['Odor removal', 'from $50'], ['Ceramic coating', 'from $800']] },
    mechanic: { h: 'Common jobs & prices', note: 'Parts vary by vehicle. You approve the price before any work starts.',
      list: [['Diagnostic visit', 'Find the problem, explain it plainly', 'from $89'], ['Oil change', 'At your home or work', '$70 – $110'], ['Brake pads', 'Per axle, parts included', 'from $180'], ['Battery install', 'Plus the battery', 'from $50'], ['Jump start / roadside', 'Get you moving again', 'from $60']] },
    tire: { h: 'Common jobs & prices', note: 'Prices depend on tire size and brand. You get the exact price before we start.',
      list: [['New tires', 'Name brands, mounted and balanced', 'from $89 / tire'], ['Used tires', 'Checked for tread and damage', 'from $35 / tire'], ['Flat repair', 'Plug or patch', 'from $20'], ['Mount & balance', 'Per tire', 'from $20'], ['Alignment', 'Front or all four wheels', 'from $89']] },
    body: { h: 'Common repairs & prices', note: 'Every repair is different. You get a written estimate before any work, and we can work with your insurance.',
      list: [['Estimate', 'Written, with photos of the damage', 'free'], ['Paintless dent repair', 'Small dents and dings', 'from $125'], ['Bumper repair & refinish', 'Cracks, scuffs, paint match', 'from $350'], ['Scratch & paint repair', 'Per panel', 'from $250'], ['Collision repair', 'Insurance claims welcome', 'quoted']] },
    coatings: { h: 'Floors & prices', note: 'Prices depend on size and the condition of the concrete. You get a written estimate after we measure.',
      list: [['Estimate', 'Measured on site', 'free'], ['1-car garage', 'Flake epoxy system', 'from $1,200'], ['2-car garage', 'Flake epoxy system', 'from $2,000'], ['Basement or patio', 'Priced by square foot', 'quoted'], ['Crack repair', 'Filled before coating', 'included']] },
    shop: { h: 'Common jobs & prices', note: 'Parts vary by vehicle. You approve the price before any work starts.',
      list: [['Diagnostic', 'Find the problem, explain it plainly', 'from $89'], ['Oil change', 'Conventional or synthetic', '$45 – $95'], ['Brake pads', 'Per axle, parts included', 'from $180'], ['Check engine light', 'Scan and diagnosis', 'from $89'], ['Tune-up', 'Plugs, filters, inspection', 'from $150']] },
    heavy: { h: 'Common jobs & prices', note: 'Every truck is different. You approve the price before any work starts.',
      list: [['Diagnostic', 'Shop or roadside', 'from $150'], ['Air brake repair', 'Leaks, chambers, valves', 'quoted'], ['Trailer lights & wiring', 'Find and fix shorts', 'from $125 / hr'], ['Roadside service call', 'Plus labor and parts', 'from $175'], ['PM service', 'Oil, filters, grease, inspection', 'quoted']] },
    concrete: { h: 'Common projects & prices', note: 'Prices depend on size, access and finish. You get a written estimate after we measure.',
      list: [['Estimate', 'Measured on site', 'free'], ['Driveway', 'Tear-out and new pour', 'from $8 / sq ft'], ['Patio', 'Broom or stamped finish', 'from $9 / sq ft'], ['Sidewalk', 'Replace cracked sections', 'quoted'], ['Crack repair & sealing', 'Extend the life of your slab', 'from $250']] },
    junk: { h: 'Priced by the load', note: 'You pay for the space your stuff takes in the truck. You get the price before we load.',
      list: [['Single item', 'Couch, mattress or appliance', 'from $79'], ['1/4 truck', 'A few big items', 'from $150'], ['1/2 truck', 'Small room cleanout', 'from $275'], ['3/4 truck', 'Garage or basement', 'from $400'], ['Full truck', 'Whole-home cleanout', 'from $525']] },
    carpet: { h: 'Priced by the room', note: 'A room is up to about 250 sq ft. Bigger rooms count as two. You approve the price before we start.',
      list: [['Carpet cleaning', 'Per room, hot water extraction', 'from $45 / room'], ['Stairs', 'Per flight', 'from $40'], ['Pet stain & odor', 'Per room, treated at the source', 'add $20'], ['Carpet protector', 'Per room', 'add $15'], ['Sofa or sectional', 'Upholstery cleaning', 'from $99']] },
    lawn: { h: 'Plans & prices', note: 'Starting prices for a typical city lot. Bigger yards are quoted from photos.',
      list: [['Weekly mowing', 'Mow, trim, edge and blow', 'from $40 / visit'], ['Every-other-week mowing', 'Same service, every two weeks', 'from $50 / visit'], ['Spring or fall cleanup', 'Leaves, beds, branches, haul-away', 'from $150'], ['Mulch install', 'Delivered and spread', 'from $75 / yard'], ['Hedge trimming', 'Shaped and cleaned up', 'from $60']] },
    appliance: { h: 'Service call & common repairs', note: 'The service call fee is waived when you go ahead with the repair. Parts extra.',
      list: [['Service call / diagnosis', 'We find the problem and quote the fix', '$89'], ['Washer repair', 'Leaks, drains, spin, door locks', 'from $150'], ['Dryer repair', 'No heat, noise, belts', 'from $130'], ['Refrigerator repair', 'Not cooling, ice maker, leaks', 'from $180'], ['Dishwasher repair', 'Not draining or cleaning', 'from $140']] },
    tax: { h: 'Services & starting prices', note: 'Price depends on your forms. You get the exact price before we start.',
      list: [['Individual return', 'W-2, standard deduction', 'from $150'], ['Individual + 1099 or itemized', 'Side income, home, deductions', 'from $250'], ['Small business return', 'Schedule C, LLC or S-corp', 'from $500'], ['Monthly bookkeeping', 'Books kept up all year', 'from $200 / mo'], ['IRS letter review', 'What it means and what to do', 'from $75']] },
    wtint: { h: 'Popular tint jobs & prices', note: 'Prices depend on your vehicle and film. You get the exact price before we start.',
      list: [['Full tint, car', 'Sides and back glass', 'from $199'], ['Front two windows', 'Match your factory rear tint', 'from $99'], ['Windshield strip', 'Cuts sun glare', 'from $40'], ['Ceramic tint upgrade', 'Blocks more heat', 'add $100+'], ['Tint removal', 'Old film and glue removed', 'from $75']] },
    audio: { h: 'Popular installs & prices', note: 'Labor prices. Parts depend on what you pick. You get the exact price before we start.',
      list: [['Head unit install', 'CarPlay / Android Auto', 'from $99'], ['Speaker install', 'Per pair', 'from $60'], ['Amp + subwoofer install', 'Wiring kit extra', 'from $150'], ['Backup camera', 'Installed and wired', 'from $149'], ['Remote start', 'Installed', 'from $299']] },
    tint: { h: 'Popular installs & prices', note: 'Prices depend on your vehicle and film. You get the exact price before we start.',
      list: [['Full tint, car', 'Sides and back glass', 'from $199'], ['Front two windows', 'Match your factory rear tint', 'from $99'], ['Ceramic tint upgrade', 'Blocks more heat', 'add $100+'], ['Head unit install', 'CarPlay / Android Auto, labor', 'from $99'], ['Amp + subwoofer install', 'Wiring kit extra', 'from $150']] },
    handyman: { h: 'Common jobs & prices', note: 'Bigger projects are quoted after a visit or from photos. Materials extra unless noted.',
      list: [['Hourly handyman rate', 'Two-hour minimum', 'from $75 / hr'], ['TV or shelf mounting', 'Hardware included', 'from $90'], ['Drywall patch and paint', 'Small repairs, per patch', 'from $150'], ['Interior door install', 'Per door, trim included', 'from $175'], ['Faucet or fixture swap', 'You supply the fixture', 'from $120']] },
    tree: { h: 'Common jobs & prices', note: 'Every tree is different. We give you a written price after seeing it or your photos.',
      list: [['Tree trimming', 'Shape, clear lines and roofs', 'from $250'], ['Tree removal', 'Small to medium trees', 'from $450'], ['Stump grinding', 'Per stump, by diameter', 'from $120'], ['Storm cleanup', 'Limbs down, hauled off', 'quoted'], ['Brush and debris haul-away', 'Per truck load', 'from $150']] },
    roofing: { h: 'Services & starting prices', note: 'Roof prices depend on size, pitch and materials. You get a written estimate after the inspection.',
      list: [['Roof inspection', 'Photos and a written report', 'from $0 – $150'], ['Leak repair', 'Find it and fix it', 'from $300'], ['Gutter repair or cleaning', 'Per home', 'from $120'], ['Full roof replacement', 'Priced by square foot', 'quoted'], ['Storm damage assessment', 'Documented for your insurer', 'quoted']] },
    cleaning: { h: 'Plans & prices', note: 'Prices depend on size and condition. You approve the price before the first clean.',
      list: [['Standard clean', 'Kitchens, baths, floors, dusting', 'from $120'], ['Deep clean', 'Top to bottom, inside appliances', 'from $220'], ['Move-in / move-out', 'Empty home, deposit-ready', 'from $260'], ['Recurring service', 'Weekly or every other week', 'from $100 / visit'], ['Airbnb turnover', 'Quick reset between guests', 'from $90']] }
  };
  var pr = PR[kind] || PR[ind], prEl = null;
  if (pr) {
    var ph = '<h2 class="rv">' + esc(pr.h) + '</h2><span class="sx-tag">Sample prices · you set yours at the consultation</span>';
    if (pr.grid) {
      ph += '<div class="sx-ptab rv" role="table"><div class="sx-pr sx-ph" role="row"><span role="columnheader">Package</span>' + pr.grid.cols.map(function (c) { return '<span role="columnheader">' + esc(c) + '</span>'; }).join('') + '</div>' +
        pr.grid.rows.map(function (r) { return '<div class="sx-pr" role="row"><span role="cell"><b>' + esc(r[0]) + '</b><small>' + esc(r[1]) + '</small></span>' + r.slice(2).map(function (v, i) { return '<span role="cell" data-l="' + esc(pr.grid.cols[i]) + '">$' + v + '</span>'; }).join('') + '</div>'; }).join('') + '</div>';
      ph += '<h3 class="sx-xh rv">Add-ons</h3><div class="sx-x rv">' + pr.extras.map(function (x) { return '<span><b>' + esc(x[0]) + '</b> ' + esc(x[1]) + '</span>'; }).join('') + '</div>';
    } else {
      ph += '<div class="sx-plist">' + pr.list.map(function (r) { return '<div class="sx-pi rv"><span><b>' + esc(r[0]) + '</b><small>' + esc(r[1]) + '</small></span><em>' + esc(r[2]) + '</em></div>'; }).join('') + '</div>';
    }
    ph += '<p class="sx-pn rv">' + esc(pr.note) + '</p><div class="actions rv"><a class="btn" href="#book">Book now</a>' + (tool ? '<a class="btn ghost" href="#tool">Get an exact quote</a>' : '') + '</div>';
    prEl = sec('pricing', '', ph);
  }
  // Trust row (2026-12-08): the promises customers look for before booking, as competitors show them. Labeled sample.
  var TR = {
    detailing: [['We come to you', 'Your driveway, office or apartment lot'], ['Satisfaction guarantee', 'Not happy? We come back and make it right'], ['Fully insured', 'Your vehicle is covered while we work'], ['Easy payment', 'Card, cash or Zelle when the job is done']],
    mechanic: [['Upfront pricing', 'You approve the price before any work'], ['Repair warranty', 'Parts and labor backed'], ['Fully insured', 'Covered while we work on your car'], ['Easy payment', 'Card, cash or Zelle']],
    appliance: [['Upfront pricing', 'You approve the price before any work'], ['Repair warranty', 'Parts and labor backed'], ['All major brands', 'Washers to wall ovens'], ['Easy payment', 'Card, cash or Zelle']],
    tax: [['Year-round help', 'Not just in April'], ['E-file + direct deposit', 'The fastest way to your refund'], ['IRS letter support', 'We help if the IRS writes'], ['Clear pricing', 'Your price before we start']],
    wtint: [['Clean edges', 'No bubbles, no peeling'], ['Legal shades', 'We explain Indiana limits'], ['Wait or drop off', 'Most tints done same day'], ['Upfront prices', 'Your price before we start']],
    audio: [['Clean wiring', 'Done right, no rattles'], ['Factory features kept', 'Wheel controls and cameras'], ['Tuned before you leave', 'We set it up with you'], ['Upfront prices', 'Your price before we start']],
    tint: [['Clean installs', 'No bubbles, tidy wiring'], ['Legal shades', 'We explain Indiana limits'], ['Wait or drop off', 'Most tints done same day'], ['Upfront prices', 'Your price before we start']],
    handyman: [['Upfront quotes', 'A price before we start'], ['Fully insured', 'Covered while we work in your home'], ['Clean-up included', 'We leave it tidy'], ['Easy payment', 'Card, cash or Zelle']],
    tree: [['Free estimates', 'Written price before any cutting'], ['Fully insured', 'Covered for work near your home'], ['Clean-up + haul-away', 'Nothing left behind'], ['Storm response', 'Fast help when limbs come down']],
    roofing: [['Free inspections', 'Photos of what we find'], ['Insurance claim help', 'We document the damage'], ['Workmanship warranty', 'Our work is backed'], ['Fully insured', 'Licensed crews, covered work']],
    cleaning: [['Bonded + insured', 'Peace of mind in your home'], ['Supplies included', 'We bring everything'], ['Happiness guarantee', 'Missed a spot? We come back'], ['Easy payment', 'Card, cash or Zelle']],
    tire: [['Upfront prices', 'Your price before we start'], ['New and used', 'Options for every budget'], ['Quick service', 'Most jobs done while you wait'], ['Easy payment', 'Card or cash']],
    body: [['Free estimates', 'Written, before any work'], ['Insurance help', 'We work with your adjuster'], ['Paint matched', 'Blends with your factory color'], ['Repair warranty', 'Our work is backed']],
    coatings: [['Free estimates', 'Written price before any work'], ['Surface prep', 'Ground and repaired first'], ['Fully insured', 'Covered on your property'], ['Easy payment', 'Card, cash or Zelle']],
    shop: [['Free estimates', 'Before any work starts'], ['No work without your OK', 'You approve every repair'], ['Repair warranty', 'Parts and labor backed'], ['Easy payment', 'Card or cash']],
    heavy: [['Shop or roadside', 'We come to the truck'], ['Upfront pricing', 'You approve before work'], ['Fleet friendly', 'Keep your trucks moving'], ['Easy payment', 'Card, cash or account']],
    concrete: [['Free estimates', 'Measured, written price'], ['Fully insured', 'Covered on your property'], ['Clean job site', 'We haul it all away'], ['Built to last', 'Proper base and reinforcement']],
    junk: [['Price before we load', 'No surprises'], ['We do the lifting', 'From anywhere on the property'], ['Same-day pickup', 'When we have openings'], ['Donate and recycle', 'Less goes to the landfill']],
    carpet: [['Priced by the room', 'Know the cost up front'], ['Dry in hours', 'Not days'], ['Pet-safe products', 'Kids and pets welcome back'], ['Easy payment', 'Card, cash or Zelle']],
    lawn: [['Free quotes', 'From a few photos'], ['Same day every week', 'You always know when'], ['Fully insured', 'Covered on your property'], ['Easy payment', 'Card, cash or Zelle']]
  };
  TR.food = [['Order ahead', 'Ready when you walk in'], ['Made fresh', 'Every day'], ['Party orders', 'Call a day ahead'], ['Easy payment', 'Pay securely online']];
  var tr = TR[kind] || TR[ind], trEl = null;
  if (tr) trEl = sec('trust', 'sx-trust', '<h2 class="rv">Why ' + esc(name) + '</h2><span class="sx-tag">Sample promises · we confirm yours at the consultation</span><div class="sx-tr">' +
    tr.map(function (t, i) { return '<div class="sx-ti rv" style="transition-delay:' + i * 70 + 'ms"><span class="sx-ck" aria-hidden="true">&#10003;</span><b>' + esc(t[0]) + '</b><small>' + esc(t[1]) + '</small></div>'; }).join('') + '</div>');

  // Seasonal offer ribbon under the header (competitors run holiday gift cards, tax-season pushes, storm offers)
  var mo = new Date().getMonth() + 1, OF = null;
  if (ind === 'tax' && (mo >= 11 || mo <= 4)) OF = mo >= 11 ? 'Tax season opens soon. Book early and get the time you want.' : 'Tax season is here. Book your appointment before the rush.';
  else if ((mo === 11 || mo === 12) && /detailing|cleaning|carpet|handyman|lawn/.test(ind)) OF = 'Holiday gift cards available. The easiest gift on the list.';
  else if ((mo >= 11 || mo <= 2) && ind === 'tire') OF = 'Winter ready: tire checks and swaps, most done while you wait.';
  else if ((mo >= 11 || mo <= 2) && ind === 'mechanic') OF = kind === 'mobile' ? 'Winter ready: battery, brake and tire checks at your door.' : 'Winter ready: battery, brake and tire checks while you wait.';
  else if ((mo === 11 || mo === 12) && ind === 'appliance') OF = 'Hosting for the holidays? Oven and fridge repairs, fast.';
  else if (ind === 'roofing' || ind === 'tree') OF = 'Storm damage? Ask about a free inspection.';
  else if (food) OF = { taqueria: 'Feeding a crowd? Taco trays for parties, order a day ahead.', bakery: 'Holiday orders: whole cakes and pan dulce trays, order a day ahead.', icecream: 'Party coming up? Paletas by the dozen, order a day ahead.' }[sub] || null;
  if (OF) { var rib = d.createElement('a'); rib.className = 'sx-offer'; rib.href = food ? '#tool' : '#book'; rib.innerHTML = '<span>' + esc(OF) + '</span><i>Sample offer</i><b>' + (food ? 'Order' : 'Book') + ' &rarr;</b>'; var hdr = d.querySelector('header.top'); hdr = hdr ? hdr.closest('.wrap') || hdr : null; if (hdr && hdr.parentNode) hdr.parentNode.insertBefore(rib, hdr); }

  // Areas we serve, like the suburb lists that help competitors show up in Google
  if (visit) {
    var AR = ['Indianapolis', 'Carmel', 'Fishers', 'Noblesville', 'Westfield', 'Zionsville', 'Lawrence', 'Greenwood', 'Avon', 'Brownsburg', 'Plainfield', 'Speedway', 'Beech Grove', 'Castleton'];
    var ab = visit.querySelector('.rv') || visit.querySelector('.wrap');
    if (ab) { var ad = d.createElement('div'); ad.className = 'sx-areas'; ad.innerHTML = '<h3>Areas we serve</h3><div>' + AR.map(function (a) { return '<span>' + a + '</span>'; }).join('') + '</div><small>Sample list · we set your real service area together</small>'; ab.appendChild(ad); }
  }


  // Signature tools per trade (overhaul 2026-12-17): the one interactive piece the best sites in each trade offer.
  var sigEl = null;
  if (kind === 'tire') {
    var opt = function (a, sel) { return a.map(function (v) { return '<option' + (v == sel ? ' selected' : '') + '>' + v + '</option>'; }).join(''); };
    var W = [], A = [], R = []; for (var w = 175; w <= 315; w += 10) W.push(w); for (var a = 35; a <= 80; a += 5) A.push(a); for (var r = 14; r <= 22; r++) R.push(r);
    sigEl = sec('size', 'sx-sig', '<h2 class="rv">Read your tire size</h2><p class="sx-pn rv" style="margin-top:-18px">It is printed on the side of your tire. Pick the three numbers and send them to us.</p>' +
      '<div class="sx-size rv"><div class="sx-sz-row"><label><span>Width</span><select data-w>' + opt(W, 225) + '</select></label><b>/</b><label><span>Ratio</span><select data-a>' + opt(A, 65) + '</select></label><b>R</b><label><span>Rim</span><select data-r>' + opt(R, 17) + '</select></label></div>' +
      '<div class="sx-sz-out"><div class="sx-sz-code" data-code>225/65R17</div><ul data-ex></ul><a class="btn" data-sms href="#">Text this size to ' + esc(name) + '</a></div></div>');
    var szUpd = function () { var w = sigEl.querySelector('[data-w]').value, a = sigEl.querySelector('[data-a]').value, r = sigEl.querySelector('[data-r]').value, code = w + '/' + a + 'R' + r;
      sigEl.querySelector('[data-code]').textContent = code;
      sigEl.querySelector('[data-ex]').innerHTML = '<li><b>' + w + '</b> is the tire width in millimeters.</li><li><b>' + a + '</b> means the sidewall is ' + a + '% as tall as the tire is wide.</li><li><b>R' + r + '</b> means it fits a ' + r + '-inch wheel.</li>';
      var sm = sigEl.querySelector('[data-sms]'); if (telHref) sm.href = 'sms:' + telHref.replace('tel:', '') + '?&body=' + encodeURIComponent('Hi ' + name + ', do you have ' + code + ' tires? I need them for my car.'); };
    sigEl.addEventListener('change', szUpd); szUpd();
  } else if (kind === 'body') {
    sigEl = sec('claim', 'sx-sig', '<h2 class="rv">Insurance claim? We make it simple.</h2><span class="sx-tag">Sample process · we set yours at the consultation</span>' +
      '<ol class="sx-steps4">' + [['Send photos', 'Snap the damage from a few angles and send them to us.'], ['Get your estimate', 'A written estimate you can give your insurer.'], ['We talk to your adjuster', 'We handle the back and forth on the repair.'], ['Drive away fixed', 'Paint matched and checked before you pick it up.']].map(function (x, i) { return '<li class="rv"><i>' + (i + 1) + '</i><b>' + esc(x[0]) + '</b><small>' + esc(x[1]) + '</small></li>'; }).join('') + '</ol>' +
      '<div class="sx-up rv"><label class="btn"><span>Add photos of the damage</span><input type="file" accept="image/*" multiple data-up></label><p data-upm>Preview only: photos stay on your phone. On the live site they go straight to the shop with your estimate request.</p></div>');
    sigEl.querySelector('[data-up]').addEventListener('change', function () { var n = this.files.length; if (n) sigEl.querySelector('[data-upm]').textContent = 'Preview only: ' + n + (n === 1 ? ' photo was' : ' photos were') + ' picked and nothing was sent. On the live site they go straight to the shop.'; });
  } else if (kind === 'tint' || kind === 'wtint') {
    sigEl = sec('shade', 'sx-sig', '<h2 class="rv">See the shade before you pick</h2><p class="sx-pn rv" style="margin-top:-18px">Tap a shade. The lower the number, the darker the tint.</p>' +
      '<div class="sx-tint rv"><div class="sx-tw" data-tw><div class="sx-tw-glass" data-glass></div><span class="sx-tw-lbl" data-lbl>35%</span></div><div class="sx-tbtn">' +
      [70, 50, 35, 20, 5].map(function (v) { return '<button type="button" data-v="' + v + '"' + (v === 35 ? ' aria-pressed="true"' : ' aria-pressed="false"') + '>' + v + '%</button>'; }).join('') + '</div>' +
      '<p class="sx-tnote" data-tnote></p></div>');
    var NOTE = { 70: 'Light. Cuts heat and glare and barely changes the look.', 50: 'Medium-light. A clean factory look.', 35: 'Medium. The most popular choice.', 20: 'Dark. More privacy. Check Indiana limits for front windows.', 5: 'Limo. Very dark. Usually only allowed on some rear windows.' };
    var tset = function (v) { sigEl.querySelector('[data-glass]').style.opacity = ((100 - v) / 100 * 0.92).toFixed(2); sigEl.querySelector('[data-lbl]').textContent = v + '%'; sigEl.querySelector('[data-tnote]').textContent = NOTE[v] + ' We show you the legal shades for your vehicle before we start.'; [].forEach.call(sigEl.querySelectorAll('[data-v]'), function (b) { b.setAttribute('aria-pressed', b.dataset.v == v); }); };
    sigEl.querySelector('.sx-tbtn').addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (b) tset(+b.dataset.v); }); tset(35);
  }
  if (sigEl) {
    var sc = d.createElement('style');
    sc.textContent = '.sx-size{display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:center;padding:24px;border-radius:20px;background:var(--surface);border:1px solid color-mix(in srgb,var(--text) 10%,transparent)}' +
      '.sx-sz-row{display:flex;align-items:flex-end;gap:10px;flex-wrap:wrap}.sx-sz-row label{display:grid;gap:6px;font-size:13px;font-weight:600;color:var(--muted)}.sx-sz-row select{font:700 26px var(--display);padding:10px 12px;border-radius:12px;border:2px solid color-mix(in srgb,var(--text) 18%,transparent);background:var(--bg);color:var(--text)}.sx-sz-row b{font:700 26px var(--display);padding-bottom:12px}' +
      '.sx-sz-code{font:800 clamp(34px,5vw,48px) var(--display);color:var(--accent)}.sx-sz-out ul{margin:10px 0 18px;padding-left:18px;color:var(--muted)}.sx-sz-out li{margin:4px 0}' +
      '.sx-steps4{list-style:none;padding:0;margin:0 0 20px;display:grid;grid-template-columns:repeat(4,1fr);gap:14px}.sx-steps4 li{padding:20px;border-radius:18px;background:var(--surface);border:1px solid color-mix(in srgb,var(--text) 10%,transparent);display:grid;gap:6px}.alt .sx-steps4 li{background:var(--bg)}' +
      '.sx-steps4 i{font-style:normal;width:34px;height:34px;border-radius:50%;background:var(--accent);color:var(--on-accent);display:grid;place-items:center;font-weight:800}.sx-steps4 small{color:var(--muted);font-size:14px}' +
      '.sx-up{display:flex;flex-wrap:wrap;align-items:center;gap:14px;padding:18px;border-radius:18px;border:1.5px dashed color-mix(in srgb,var(--text) 30%,transparent)}.sx-up input{position:absolute;opacity:0;width:1px;height:1px}.sx-up p{margin:0;flex:1;min-width:220px;color:var(--muted);font-size:14px}' +
      '.sx-tint{display:grid;gap:16px;max-width:760px}.sx-tw{position:relative;aspect-ratio:16/7;border-radius:40px 120px 18px 18px;overflow:hidden;background:url(' + I + 'tint-g1.webp) center/cover;border:6px solid #111;box-shadow:0 20px 50px rgba(0,0,0,.35)}' +
      '.sx-tw-glass{position:absolute;inset:0;background:#05070a;transition:opacity .35s}.sx-tw-lbl{position:absolute;right:16px;bottom:12px;font:800 28px var(--display);color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.6)}' +
      '.sx-tbtn{display:flex;flex-wrap:wrap;gap:8px}.sx-tbtn button{font:700 16px var(--body);padding:10px 18px;border-radius:999px;border:2px solid color-mix(in srgb,var(--text) 20%,transparent);background:transparent;color:var(--text);cursor:pointer}.sx-tbtn button[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}.sx-tnote{margin:0;color:var(--muted)}' +
      '.sx-size>*{min-width:0}.sx-sz-out .btn{white-space:normal;text-align:center}@media (max-width:760px){.sx-size{grid-template-columns:1fr;padding:18px}.sx-steps4{grid-template-columns:1fr 1fr}}@media (max-width:460px){.sx-steps4{grid-template-columns:1fr}.sx-sz-row{gap:6px}.sx-sz-row select{font-size:19px;padding:8px 6px}.sx-sz-row b{font-size:20px;padding-bottom:10px}}';
    d.head.appendChild(sc);
  }
  // Order depends on the layout family; default: services > tool > book > trust > pricing > work > reviews > how > faq > visit > cta
  function after(ref, el) { if (ref && ref.parentNode) ref.parentNode.insertBefore(el, ref.nextSibling); else main.appendChild(el); return el; }
  var ORDER = {
    garage: [services, tool, sigEl, prEl, trEl, book, workEl, revEl, how, faqEl, visit, ctaEl],
    studio: [services, sigEl, workEl, prEl, tool, book, revEl, trEl, how, faqEl, visit, ctaEl],
    home: [tool, book, services, trEl, workEl, prEl, revEl, how, faqEl, visit, ctaEl],
    office: [services, prEl, tool, book, trEl, revEl, how, workEl, faqEl, visit, ctaEl]
  }[fam] || [services, tool, book, trEl, prEl, workEl, revEl, how, faqEl, visit, ctaEl];
  var anchor = services && services.previousElementSibling;
  ORDER.filter(Boolean).forEach(function (el, i) { if (i === 0 && !anchor) { main.insertBefore(el, main.firstChild); anchor = el; } else anchor = after(anchor, el); });
  // Alternate backgrounds so neighbours never match
  [].forEach.call(main.querySelectorAll(':scope > section'), function (s, i) { s.classList.toggle('alt', i % 2 === 0); });


  // Owner note: every booking lands in the business's private back office
  if (book) { var own = d.createElement('p'); own.className = 'sx-own rv'; own.innerHTML = 'For the owner: every booking here lands in your private back office, where you confirm jobs, block days off and set your hours. <a href="/backoffice.html">See the back office &rarr;</a>'; book.appendChild(own); }
  // Section menu under the header
  var links = [['services', food ? 'Menu' : 'Services'], ['size', 'Tire size'], ['claim', 'Insurance'], ['shade', 'Tint shades'], ['pricing', 'Prices'], ['work', food ? 'Photos' : 'Our work'], ['reviews', 'Reviews'], ['faq', 'FAQ'], ['visit', 'Area & hours']].filter(function (l) { return d.getElementById(l[0]); });
  var menu = d.createElement('nav'); menu.className = 'sx-menu'; menu.setAttribute('aria-label', 'Sections');
  menu.innerHTML = '<div class="wrap">' + links.map(function (l) { return '<a href="#' + l[0] + '">' + l[1] + '</a>'; }).join('') + (book ? '<a class="sx-book" href="#book">Book now</a>' : food && tool ? '<a class="sx-book" href="#tool">Order ahead</a>' : '') + '</div>';
  var top = d.querySelector('header.top'); top = top ? top.closest('.wrap') || top : null;
  if (top && top.parentNode) top.parentNode.insertBefore(menu, top.nextSibling); else main.parentNode.insertBefore(menu, main);
  if ('IntersectionObserver' in window) {
    var as = menu.querySelectorAll('a[href^="#"]:not(.sx-book)');
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) [].forEach.call(as, function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); }); }); }, { rootMargin: '-40% 0px -55% 0px' });
    links.forEach(function (l) { io.observe(d.getElementById(l[0])); });
  }

  // Before/after drag
  var ba = workEl.querySelector('.sx-ba');
  if (ba) ba.querySelector('input').addEventListener('input', function (e) { ba.style.setProperty('--pos', e.target.value + '%'); });

  // Demo banner: link the owner to the consultation for their trade
  var demo = d.querySelector('.demo');
  if (demo) { var a = d.createElement('a'); a.className = 'sx-c'; a.href = 'https://maceliteconsulting.com/consult.html?type=' + c.type + '&business=' + encodeURIComponent(name); a.textContent = 'Start your free consultation →'; demo.appendChild(d.createTextNode(' ')); demo.appendChild(a); }

  // New sections join the page's reveal-on-scroll
  var nr = [].slice.call(d.querySelectorAll('#trust .rv,#pricing .rv,#work .rv,#reviews .rv,#faq .rv,#cta .rv,.sx-sig .rv,.sx-own'));
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) nr.forEach(function (e) { e.classList.add('in'); });
  else { var ro = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } }); }, { threshold: 0.12 }); nr.forEach(function (e) { ro.observe(e); }); }
})();
