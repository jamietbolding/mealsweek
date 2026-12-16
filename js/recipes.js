// Recipe library. All quantities are PER SERVING; cost is an estimated USD cost per serving.
// R(name, emoji, minutes, cost, kcal, protein, diet, allergens, tags, appliances, ingredients, steps)
//   protein:    chicken | beef | pork | fish | veg
//   diet:       'vegan' | 'veg' (vegetarian) | ''
//   allergens:  gluten dairy nuts egg shellfish sesame soy
//   tags:       speedy lowcal family comfort fakeaway gut protein
//   appliances: hob oven microwave airfryer slow   (all listed are required)
//   ingredients "name|qty|unit, ..."   steps "one|two|three"
// Oil, salt and pepper are assumed. Allergen tags must be checked against real
// product labels before this is relied on by anyone with an allergy.
(() => {
  const list = [];
  const R = (n, e, t, c, k, p, d, al, tg, ap, ing, st) => list.push({
    id: n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    n, e, t, c, k, p, d, al: al ? al.split(' ') : [], tg: tg.split(' '), ap: ap.split(' '),
    ing: ing.split(',').map(x => { const [name, q, u] = x.trim().split('|'); return { name, q: +q, u: u || '' }; }),
    st: st.split('|')
  });

  // ── Chicken ──
  R('Creamy Tuscan Chicken','🍗',30,3.4,520,'chicken','','dairy','comfort protein family','hob',
    'chicken breast|160|g,sun-dried tomatoes|30|g,spinach|50|g,garlic|1|clove,double cream|60|ml,parmesan|15|g,rice|75|g',
    'Cook the rice. Season the chicken and pan-fry 5–6 min a side until golden and cooked through, then set aside.|Soften garlic and sun-dried tomatoes in the same pan, pour in the cream and parmesan and simmer 2 min.|Wilt in the spinach, return the chicken to coat in the sauce and serve over rice.');
  R('Chicken Fajita Traybake','🌮',35,3.1,540,'chicken','','gluten','family fakeaway','oven',
    'chicken breast|150|g,bell pepper|1|,red onion|0.5|,fajita seasoning|1|tbsp,flour tortillas|2|,lime|0.5|,avocado|0.5|',
    'Heat the oven to 220°C. Slice chicken, peppers and onion, toss with oil and fajita seasoning on a tray.|Roast 20–25 min, turning once, until charred at the edges.|Warm the tortillas, pile in the filling and top with avocado and a squeeze of lime.');
  R('Air Fryer Chicken Katsu Curry','🍛',40,3.3,680,'chicken','','gluten egg soy','fakeaway family','airfryer hob',
    'chicken breast|150|g,panko breadcrumbs|30|g,egg|0.5|,plain flour|15|g,onion|0.5|,carrot|0.5|,curry powder|1|tbsp,soy sauce|1|tsp,chicken stock|150|ml,rice|75|g',
    'Flatten the chicken, coat in flour, beaten egg then panko. Spray with oil and air fry at 190°C for 12–14 min, turning once.|Soften onion and carrot, stir in curry powder and a spoon of flour, add stock and soy and simmer 10 min; blend smooth.|Cook the rice, slice the katsu and pour over the sauce.');
  R('Honey Garlic Chicken Stir-Fry','🥡',20,2.9,480,'chicken','','soy gluten','speedy protein fakeaway','hob',
    'chicken thigh|150|g,broccoli|80|g,bell pepper|0.5|,garlic|2|clove,honey|1|tbsp,soy sauce|1.5|tbsp,rice|75|g',
    'Cook the rice. Stir-fry sliced chicken over a high heat until browned, about 5 min.|Add broccoli and pepper with a splash of water and cook 3 min.|Stir in garlic, honey and soy, bubble until sticky and serve on the rice.');
  R('Lemon Herb Chicken & Roast Veg','🍋',45,3.2,430,'chicken','','','lowcal gut protein','oven',
    'chicken thigh|180|g,new potatoes|150|g,courgette|0.5|,red onion|0.5|,lemon|0.5|,garlic|1|clove,dried oregano|1|tsp',
    'Heat the oven to 200°C. Toss halved potatoes, courgette and onion with oil, oregano and garlic on a tray.|Nestle in the chicken, squeeze over the lemon and add the squeezed halves.|Roast 35 min until the chicken is golden and the potatoes are crisp.');
  R('Butter Chicken','🍛',40,3.2,610,'chicken','','dairy','fakeaway comfort family','hob',
    'chicken thigh|160|g,onion|0.5|,garlic|1|clove,ginger|5|g,garam masala|1|tbsp,chopped tomatoes|150|g,butter|15|g,double cream|40|ml,rice|75|g',
    'Brown the chicken in half the butter, then remove. Soften onion, garlic and ginger with the garam masala.|Add tomatoes, simmer 10 min and blend if you like it smooth.|Return the chicken, stir in cream and the rest of the butter, simmer 8 min and serve with rice.');
  R('Chicken Burrito Bowls','🥙',30,3.0,560,'chicken','','','protein family','hob',
    'chicken breast|150|g,rice|75|g,black beans|100|g,sweetcorn|50|g,avocado|0.5|,tomato|1|,lime|0.5|,smoked paprika|1|tsp,ground cumin|1|tsp',
    'Cook the rice. Rub the chicken with paprika and cumin and pan-fry 5–6 min a side, then slice.|Warm the beans and sweetcorn together. Dice the tomato and avocado with lime juice.|Build bowls with rice, beans, chicken and the salsa on top.');
  R('Greek Chicken Gyros','🥙',25,3.1,520,'chicken','','gluten dairy','fakeaway speedy','hob',
    'chicken thigh|150|g,pitta bread|1|,greek yogurt|50|g,cucumber|0.25|,tomato|1|,red onion|0.25|,dried oregano|1|tsp,lemon|0.5|,garlic|1|clove',
    'Toss sliced chicken with oregano, garlic, lemon and oil. Fry over a high heat for 8 min until charred.|Grate the cucumber into the yogurt with a pinch of salt for a quick tzatziki.|Warm the pittas and stuff with chicken, tomato, onion and tzatziki.');
  R('Cajun Chicken Jambalaya','🍲',40,2.7,540,'chicken','','','family comfort','hob',
    'chicken thigh|140|g,rice|80|g,bell pepper|0.5|,onion|0.5|,celery|1|stick,chopped tomatoes|100|g,cajun seasoning|1|tbsp,chicken stock|200|ml',
    'Brown the chicken with the Cajun seasoning in a deep pan.|Add onion, pepper and celery for 5 min, then stir in rice, tomatoes and stock.|Cover and simmer 20 min until the rice is tender and the liquid absorbed.');
  R('Peanut Chicken Noodles','🍜',20,2.8,590,'chicken','','nuts soy gluten','speedy fakeaway','hob',
    'chicken breast|140|g,rice noodles|70|g,peanut butter|1.5|tbsp,soy sauce|1|tbsp,lime|0.5|,carrot|0.5|,spring onions|2|,chilli flakes|0.25|tsp',
    'Soak or boil the noodles per the pack. Fry sliced chicken until golden.|Whisk peanut butter, soy, lime and a splash of hot water into a sauce.|Toss noodles, chicken, grated carrot and sauce together and top with spring onion and chilli.');
  R('Slow Cooker Chicken Tikka Masala','🍛',20,3.0,560,'chicken','','dairy','fakeaway family comfort','slow',
    'chicken thigh|170|g,onion|0.5|,tikka masala paste|1.5|tbsp,chopped tomatoes|150|g,greek yogurt|40|g,microwave rice pouch|0.5|,coriander|5|g',
    'Put chicken, sliced onion, paste and tomatoes in the slow cooker and stir.|Cook on low for 6 hours or high for 3.|Stir through the yogurt, scatter with coriander and serve with the rice.');
  R('Chicken Pesto Pasta','🍝',20,2.6,610,'chicken','','gluten dairy nuts','speedy family','hob',
    'chicken breast|130|g,penne pasta|90|g,basil pesto|2|tbsp,cherry tomatoes|80|g,spinach|40|g,parmesan|10|g',
    'Boil the pasta. Meanwhile fry diced chicken until golden and cooked through.|Add halved tomatoes for 2 min, then the spinach to wilt.|Toss in the drained pasta, pesto and a splash of pasta water; finish with parmesan.');
  R('Air Fryer Chicken Shawarma Bowls','🥗',25,3.1,410,'chicken','','dairy','protein lowcal fakeaway','airfryer',
    'chicken thigh|170|g,ground cumin|1|tsp,smoked paprika|1|tsp,garlic|1|clove,lettuce|0.25|,cucumber|0.25|,tomato|1|,greek yogurt|50|g,lemon|0.5|',
    'Coat the chicken in cumin, paprika, garlic, lemon and oil.|Air fry at 200°C for 14–16 min, turning halfway, then slice.|Serve over chopped lettuce, cucumber and tomato with lemony yogurt.');
  R('Chicken Noodle Soup','🍜',30,2.2,380,'chicken','','gluten egg','gut lowcal comfort','hob',
    'chicken breast|120|g,egg noodles|50|g,carrot|1|,celery|1|stick,onion|0.5|,garlic|1|clove,chicken stock|400|ml,parsley|5|g',
    'Soften diced onion, carrot, celery and garlic for 5 min.|Add the stock and whole chicken breast; simmer 15 min, then lift out and shred.|Cook the noodles in the broth for 4 min, return the chicken and finish with parsley.');
  R('Sticky Sesame Chicken','🍗',25,2.9,570,'chicken','','sesame soy gluten','fakeaway family','hob',
    'chicken thigh|160|g,cornflour|1|tbsp,honey|1|tbsp,soy sauce|1.5|tbsp,sesame oil|1|tsp,sesame seeds|1|tsp,garlic|1|clove,rice|75|g,green beans|70|g',
    'Cook the rice. Toss chicken pieces in cornflour and fry until crisp.|Add garlic, honey, soy and sesame oil and bubble until glossy.|Steam the beans, then serve everything scattered with sesame seeds.');

  // ── Beef ──
  R('Spaghetti Bolognese','🍝',40,2.7,640,'beef','','gluten','family comfort','hob',
    'beef mince|120|g,spaghetti|90|g,onion|0.5|,carrot|0.5|,garlic|1|clove,chopped tomatoes|200|g,tomato purée|1|tbsp,dried oregano|1|tsp',
    'Soften finely chopped onion, carrot and garlic, then brown the mince.|Stir in purée, tomatoes and oregano and simmer 25 min.|Boil the spaghetti and toss through the sauce.');
  R('Beef Chilli con Carne','🌶️',45,2.8,590,'beef','','','family protein comfort','hob',
    'beef mince|120|g,kidney beans|100|g,chopped tomatoes|200|g,onion|0.5|,garlic|1|clove,chilli powder|1|tsp,ground cumin|1|tsp,rice|75|g',
    'Brown the mince with onion and garlic, then stir in the spices.|Add tomatoes and beans and simmer 30 min until thick.|Serve over rice.');
  R('Smash Burger Tacos','🌮',20,3.0,620,'beef','','gluten dairy','fakeaway speedy','hob',
    'beef mince|120|g,flour tortillas|2|,cheddar|30|g,lettuce|0.25|,gherkins|20|g,tomato ketchup|1|tbsp,mustard|1|tsp',
    'Press a thin layer of seasoned mince onto each tortilla.|Fry mince-side down in a hot pan for 3 min, flip, top with cheese and cook 1 min.|Fill with lettuce, gherkins, ketchup and mustard and fold.');
  R('Beef & Broccoli Stir-Fry','🥦',20,3.6,510,'beef','','soy gluten','speedy protein fakeaway','hob',
    'beef steak strips|140|g,broccoli|120|g,garlic|2|clove,ginger|5|g,soy sauce|1.5|tbsp,cornflour|1|tsp,rice|75|g',
    'Cook the rice. Sear the beef in a very hot pan for 2 min and set aside.|Stir-fry broccoli with garlic, ginger and a splash of water for 4 min.|Return the beef with soy and cornflour mixed with water; toss until glossy.');
  R('Cottage Pie','🥧',60,2.9,580,'beef','','dairy','comfort family','hob oven',
    'beef mince|130|g,potatoes|250|g,onion|0.5|,carrot|1|,frozen peas|40|g,beef stock|120|ml,tomato purée|1|tbsp,butter|10|g,milk|30|ml',
    'Boil the potatoes and mash with butter and milk.|Brown mince with onion and carrot, add purée and stock, simmer 15 min, then stir in peas.|Top with mash and bake at 200°C for 20 min until golden.');
  R('Korean Beef Rice Bowls','🍚',20,2.9,580,'beef','','soy gluten sesame','speedy fakeaway protein','hob',
    'beef mince|130|g,rice|75|g,soy sauce|1.5|tbsp,brown sugar|1|tsp,garlic|1|clove,ginger|5|g,sesame oil|1|tsp,spring onions|2|,cucumber|0.25|',
    'Cook the rice. Brown the mince until crisp at the edges.|Stir in garlic, ginger, soy, sugar and sesame oil and cook 2 min.|Serve over rice with sliced cucumber and spring onion.');
  R('Slow Cooker Beef Stew','🍲',20,3.5,490,'beef','','','comfort family protein','slow',
    'stewing beef|170|g,potatoes|150|g,carrot|1|,onion|0.5|,celery|1|stick,beef stock|200|ml,tomato purée|1|tbsp,dried thyme|0.5|tsp',
    'Add everything to the slow cooker, season well and stir.|Cook on low for 8 hours or high for 4, until the beef falls apart.|Taste, season and serve in bowls.');
  R('Beef Kofta with Tzatziki & Rice','🍢',30,3.1,570,'beef','','dairy','protein family','hob',
    'beef mince|140|g,ground cumin|1|tsp,garlic|1|clove,parsley|5|g,greek yogurt|50|g,cucumber|0.25|,rice|75|g,tomato|1|',
    'Cook the rice. Mix mince with cumin, garlic, parsley and salt; shape into small sausages.|Fry for 10 min, turning, until browned all over.|Grate cucumber into the yogurt and serve with the kofta, rice and chopped tomato.');
  R('Classic Lasagne','🍝',70,3.2,690,'beef','','gluten dairy','family comfort','hob oven',
    'beef mince|120|g,lasagne sheets|60|g,chopped tomatoes|200|g,onion|0.5|,garlic|1|clove,milk|150|ml,butter|12|g,plain flour|12|g,cheddar|30|g',
    'Brown mince with onion and garlic, add tomatoes and simmer 20 min.|Melt butter, stir in flour, whisk in milk until thick for a white sauce.|Layer ragù, pasta and white sauce, top with cheese and bake at 190°C for 35 min.');
  R('Baked Meatballs & Spaghetti','🍝',40,2.9,650,'beef','','gluten egg','family protein','oven hob',
    'beef mince|130|g,breadcrumbs|15|g,egg|0.25|,garlic|1|clove,passata|200|g,spaghetti|85|g,dried basil|1|tsp',
    'Mix mince, breadcrumbs, egg and garlic; roll into balls and bake at 200°C for 12 min.|Pour over passata and basil and bake 10 min more.|Boil the spaghetti and serve with the meatballs and sauce.');

  // ── Pork ──
  R('Crispy Pork Noodles','🍜',20,2.6,600,'pork','','gluten egg soy','speedy fakeaway','hob',
    'pork mince|120|g,egg noodles|70|g,pak choi|1|,garlic|2|clove,ginger|5|g,soy sauce|1.5|tbsp,chilli flakes|0.25|tsp,spring onions|2|',
    'Fry the mince without stirring too much until deeply crisp.|Add garlic, ginger and chilli, then the soy. Boil the noodles and pak choi for 3 min.|Toss noodles and greens through the pork and top with spring onion.');
  R('Sausage & Bean Casserole','🍲',40,2.4,560,'pork','','gluten','comfort family','hob',
    'pork sausages|2|,cannellini beans|120|g,chopped tomatoes|200|g,onion|0.5|,garlic|1|clove,smoked paprika|1|tsp,spinach|40|g',
    'Brown the sausages all over, then remove and slice.|Soften onion and garlic with paprika, add tomatoes and beans and simmer 15 min.|Return the sausages, wilt in the spinach and serve.');
  R('Slow Cooker Pork Carnitas Tacos','🌮',20,2.9,570,'pork','','','fakeaway family','slow',
    'pork shoulder|180|g,orange|0.5|,garlic|1|clove,ground cumin|1|tsp,corn tortillas|3|,red onion|0.25|,lime|0.5|,coriander|5|g',
    'Rub the pork with cumin, garlic and salt; add to the slow cooker with the orange juice.|Cook on low for 8 hours, then shred with two forks.|Serve in warm corn tortillas with onion, coriander and lime.');
  R('Sweet & Sour Pork','🍍',30,2.9,560,'pork','','soy gluten','fakeaway family','hob',
    'pork loin|140|g,bell pepper|0.5|,pineapple chunks|80|g,onion|0.5|,tomato ketchup|1.5|tbsp,rice vinegar|1|tbsp,soy sauce|1|tbsp,cornflour|1|tbsp,rice|75|g',
    'Cook the rice. Toss diced pork in cornflour and fry until golden.|Add pepper and onion for 3 min, then the pineapple.|Stir in ketchup, vinegar and soy with a splash of water and bubble until sticky.');
  R('Creamy Sausage Pasta','🍝',25,2.5,680,'pork','','gluten dairy','speedy comfort family','hob',
    'pork sausages|2|,rigatoni pasta|90|g,garlic|1|clove,double cream|50|ml,spinach|50|g,parmesan|10|g,chilli flakes|0.25|tsp',
    'Boil the pasta. Squeeze the sausage meat from its skins and fry in chunks until browned.|Add garlic and chilli, then cream and a ladle of pasta water.|Toss in pasta and spinach and finish with parmesan.');
  R('Air Fryer Pork Chops & Apple Slaw','🍎',25,3.0,420,'pork','','','lowcal protein','airfryer',
    'pork chop|1|,smoked paprika|1|tsp,white cabbage|80|g,apple|0.5|,carrot|0.5|,lemon|0.5|,wholegrain mustard|1|tsp',
    'Rub the chop with oil, paprika, salt and pepper. Air fry at 200°C for 12–14 min, turning halfway.|Shred cabbage, carrot and apple; dress with lemon, mustard and olive oil.|Rest the chop 3 min and serve with the slaw.');
  R('Bacon & Pea Risotto','🥓',35,2.5,590,'pork','','dairy','comfort','hob',
    'smoked bacon|70|g,risotto rice|80|g,onion|0.5|,frozen peas|60|g,chicken stock|350|ml,parmesan|20|g,butter|10|g',
    'Fry chopped bacon and onion until golden, then stir in the rice.|Add hot stock a ladle at a time, stirring, for about 20 min.|Stir in peas, butter and parmesan and rest 2 min.');
  R('Pork Larb Lettuce Cups','🥬',20,2.6,360,'pork','','','lowcal speedy protein','hob',
    'pork mince|140|g,lettuce|0.5|,lime|1|,fish sauce|1|tbsp,red onion|0.25|,chilli flakes|0.5|tsp,mint|5|g,coriander|5|g',
    'Fry the mince over a high heat until browned and dry.|Off the heat, stir in lime juice, fish sauce, chilli, sliced onion and herbs.|Spoon into lettuce leaves.');
  R('Chorizo & Chickpea Stew','🥘',25,2.5,510,'pork','','','gut speedy','hob',
    'chorizo|60|g,chickpeas|120|g,chopped tomatoes|200|g,onion|0.5|,garlic|1|clove,spinach|60|g,smoked paprika|0.5|tsp',
    'Fry sliced chorizo until it releases its oil; add onion and garlic.|Tip in tomatoes, chickpeas and paprika and simmer 12 min.|Wilt in the spinach and serve.');

  // ── Fish & seafood ──
  R('Pan-Fried Teriyaki Salmon','🍣',20,4.4,560,'fish','','soy gluten sesame','speedy protein','hob',
    'salmon fillet|1|,soy sauce|1.5|tbsp,honey|1|tbsp,ginger|5|g,rice|75|g,tenderstem broccoli|80|g,sesame seeds|1|tsp',
    'Cook the rice. Fry the salmon skin-side down for 4 min, flip and cook 2 min.|Add soy, honey and ginger and spoon over the fish as it thickens.|Steam the broccoli and serve everything with sesame seeds.');
  R('Baked Cod with Lemon Potatoes','🐟',35,4.0,390,'fish','','','lowcal gut','oven',
    'cod fillet|1|,new potatoes|180|g,lemon|0.5|,garlic|1|clove,cherry tomatoes|80|g,green beans|70|g,parsley|5|g',
    'Roast halved potatoes with oil and garlic at 200°C for 15 min.|Add tomatoes, beans and the cod; top with lemon slices.|Roast 12–15 min more and finish with parsley.');
  R('Prawn Pad Thai','🍤',25,3.9,560,'fish','','shellfish nuts egg soy gluten','fakeaway speedy','hob',
    'raw prawns|110|g,rice noodles|70|g,egg|1|,beansprouts|50|g,spring onions|2|,soy sauce|1|tbsp,fish sauce|1|tsp,brown sugar|1|tsp,lime|0.5|,peanuts|15|g',
    'Soak the noodles. Fry the prawns until pink, push aside and scramble the egg.|Add noodles, soy, fish sauce, sugar and lime and toss for 2 min.|Fold in beansprouts and spring onion and top with crushed peanuts.');
  R('Fish Tacos with Lime Slaw','🌮',25,3.6,450,'fish','','dairy','speedy lowcal','hob',
    'white fish fillet|1|,corn tortillas|3|,red cabbage|70|g,lime|1|,greek yogurt|30|g,smoked paprika|1|tsp,avocado|0.5|',
    'Rub the fish with paprika and pan-fry 3 min a side, then flake.|Shred the cabbage and toss with lime and salt; stir more lime into the yogurt.|Load warm tortillas with fish, slaw, avocado and lime yogurt.');
  R('Garlic Butter Prawn Linguine','🍤',20,4.0,590,'fish','','shellfish gluten dairy','speedy','hob',
    'raw prawns|120|g,linguine|90|g,garlic|2|clove,butter|15|g,chilli flakes|0.25|tsp,lemon|0.5|,parsley|5|g',
    'Boil the linguine. Melt butter with garlic and chilli.|Add prawns and cook 3 min until pink.|Toss in the pasta, lemon juice, parsley and a splash of pasta water.');
  R('Tuna Pasta Bake','🧀',35,2.1,620,'fish','','gluten dairy','family comfort','hob oven',
    'tinned tuna|80|g,penne pasta|90|g,sweetcorn|50|g,chopped tomatoes|150|g,garlic|1|clove,cheddar|40|g',
    'Boil the pasta until just tender. Simmer garlic and tomatoes for 5 min.|Mix pasta, sauce, tuna and sweetcorn in a baking dish.|Top with cheese and bake at 200°C for 15 min.');
  R('Air Fryer Salmon & Greens','🥦',25,4.5,480,'fish','','','lowcal protein gut','airfryer',
    'salmon fillet|1|,new potatoes|150|g,tenderstem broccoli|100|g,lemon|0.5|,garlic|1|clove,dried dill|0.5|tsp',
    'Air fry halved, oiled potatoes at 200°C for 10 min.|Add the salmon and broccoli, season with garlic and dill.|Cook 9–10 min more and serve with lemon.');
  R('Thai Green Prawn Curry','🍛',25,3.9,540,'fish','','shellfish','fakeaway speedy','hob',
    'raw prawns|120|g,thai green curry paste|1.5|tbsp,coconut milk|150|ml,green beans|60|g,bell pepper|0.5|,rice|75|g,lime|0.5|,basil|5|g',
    'Cook the rice. Fry the paste for 1 min, then stir in the coconut milk.|Add beans and pepper and simmer 5 min; add prawns for 3 min until pink.|Finish with lime and basil and serve over rice.');
  R('Smoked Mackerel Kedgeree','🍳',30,2.8,560,'fish','','egg','protein gut','hob',
    'smoked mackerel|90|g,rice|75|g,egg|1|,onion|0.5|,curry powder|1|tsp,frozen peas|50|g,parsley|5|g,lemon|0.5|',
    'Boil the egg for 8 min. Soften onion with curry powder, add rice and double its volume of water; cover and cook 12 min.|Stir in peas and flaked mackerel to warm through.|Top with the quartered egg, parsley and lemon.');
  R('Mediterranean Salmon Traybake','🍅',30,4.5,500,'fish','','','lowcal gut protein','oven',
    'salmon fillet|1|,courgette|0.5|,bell pepper|0.5|,cherry tomatoes|100|g,red onion|0.5|,olives|25|g,dried oregano|1|tsp,lemon|0.5|',
    'Roast chopped courgette, pepper, onion and tomatoes with oil and oregano at 200°C for 15 min.|Add the salmon and olives on top.|Roast 12 min more and squeeze over lemon.');
  R('Microwave Salmon Rice Bowl','🍚',10,4.2,530,'fish','','soy gluten sesame','speedy lowcal protein','microwave',
    'salmon fillet|1|,microwave rice pouch|0.5|,soy sauce|1|tbsp,sesame oil|1|tsp,cucumber|0.25|,avocado|0.5|,spring onions|1|',
    'Put the salmon in a covered microwave dish with a splash of water; cook 3–4 min until it flakes.|Heat the rice pouch.|Flake the salmon over rice, dress with soy and sesame oil and top with cucumber, avocado and spring onion.');

  // ── Vegetarian ──
  R('Butter Bean Carbonara','🫘',20,1.9,540,'veg','veg','egg dairy gluten','protein speedy comfort','hob',
    'butter beans|120|g,spaghetti|80|g,egg|1|,parmesan|25|g,garlic|1|clove,black pepper|0.5|tsp,frozen peas|40|g',
    'Boil the spaghetti, adding peas for the last 2 min. Beat the egg with parmesan and lots of pepper.|Fry garlic and butter beans until lightly golden.|Off the heat, toss pasta with the beans and egg mix, loosening with pasta water until silky.');
  R('Halloumi Fajitas','🧀',25,2.9,590,'veg','veg','gluten dairy','speedy family','hob',
    'halloumi|90|g,bell pepper|1|,red onion|0.5|,fajita seasoning|1|tbsp,flour tortillas|2|,avocado|0.5|,lime|0.5|',
    'Fry sliced peppers and onion with the seasoning until soft and charred.|Fry halloumi strips until golden on both sides.|Pile into warm tortillas with avocado and lime.');
  R('Paneer Tikka Masala','🍛',35,2.8,620,'veg','veg','dairy','fakeaway protein','hob',
    'paneer|100|g,onion|0.5|,tikka masala paste|1.5|tbsp,chopped tomatoes|150|g,double cream|30|ml,spinach|40|g,rice|75|g',
    'Cook the rice. Fry cubed paneer until golden and set aside.|Soften onion, stir in paste, then tomatoes; simmer 10 min.|Add cream, spinach and paneer and warm through.');
  R('Spinach & Ricotta Stuffed Shells','🐚',45,2.6,580,'veg','veg','gluten dairy','comfort family','hob oven',
    'large pasta shells|80|g,ricotta|90|g,spinach|80|g,passata|150|g,garlic|1|clove,mozzarella|40|g,nutmeg|0.1|tsp',
    'Par-boil the shells. Wilt the spinach, squeeze dry and mix with ricotta and nutmeg.|Spread passata and garlic in a dish, fill the shells and sit them on top.|Scatter with mozzarella and bake at 190°C for 20 min.');
  R('Veggie Egg Fried Rice','🍚',20,1.7,480,'veg','veg','egg soy gluten','speedy fakeaway','hob',
    'microwave rice pouch|1|,egg|2|,frozen peas|50|g,carrot|0.5|,spring onions|2|,soy sauce|1.5|tbsp,garlic|1|clove',
    'Stir-fry diced carrot and garlic for 3 min, then add rice and peas.|Push to one side, scramble the eggs in the space, then mix through.|Season with soy and top with spring onion.');
  R('Shakshuka','🍳',25,1.9,340,'veg','veg','egg','lowcal gut speedy','hob',
    'egg|2|,chopped tomatoes|200|g,bell pepper|0.5|,onion|0.5|,garlic|1|clove,ground cumin|1|tsp,smoked paprika|1|tsp,parsley|5|g',
    'Soften onion and pepper, then add garlic and spices.|Pour in tomatoes and simmer 8 min until thick.|Make wells, crack in the eggs, cover and cook 5–6 min. Finish with parsley.');
  R('Mushroom Stroganoff','🍄',25,2.2,520,'veg','veg','dairy','comfort speedy','hob',
    'mushrooms|180|g,onion|0.5|,garlic|1|clove,smoked paprika|1|tsp,soured cream|50|g,vegetable stock|80|ml,rice|75|g,parsley|5|g',
    'Cook the rice. Fry the mushrooms hard until golden, then add onion and garlic.|Stir in paprika and stock and simmer 5 min.|Off the heat, stir in soured cream and parsley.');
  R('Broccoli Mac & Cheese','🧀',25,2.0,640,'veg','veg','gluten dairy','family comfort speedy','hob',
    'macaroni|90|g,broccoli|80|g,milk|150|ml,butter|12|g,plain flour|12|g,cheddar|50|g,mustard|0.5|tsp',
    'Boil the macaroni, adding broccoli for the last 3 min.|Melt butter, stir in flour, whisk in milk until thick; melt in cheese and mustard.|Fold the pasta and broccoli through the sauce.');
  R('Caprese Gnocchi Traybake','🍅',25,2.4,560,'veg','veg','gluten dairy','speedy family','oven',
    'gnocchi|200|g,cherry tomatoes|150|g,mozzarella|60|g,garlic|1|clove,basil|8|g,balsamic vinegar|1|tsp',
    'Toss gnocchi, tomatoes, garlic and oil on a tray. Roast at 220°C for 15 min.|Tear over the mozzarella and roast 5 min more.|Finish with basil and a drizzle of balsamic.');
  R('Greek Salad Grain Bowl','🥗',10,2.6,430,'veg','veg','dairy','lowcal gut speedy','microwave',
    'microwave quinoa pouch|0.5|,feta|50|g,cucumber|0.5|,cherry tomatoes|80|g,olives|25|g,red onion|0.25|,lemon|0.5|,dried oregano|0.5|tsp',
    'Heat the quinoa pouch.|Chop the cucumber, tomatoes and onion.|Toss everything with olives, lemon, oregano and olive oil and crumble over the feta.');
  R('Loaded Sweet Potato Jackets','🍠',20,1.9,470,'veg','veg','dairy','gut lowcal','microwave',
    'sweet potato|1|,black beans|100|g,sweetcorn|40|g,cheddar|25|g,greek yogurt|30|g,smoked paprika|0.5|tsp,spring onions|1|',
    'Prick the sweet potato and microwave 8–10 min, turning once, until soft.|Warm beans and sweetcorn with paprika for 2 min.|Split the potato, fill with beans and top with cheese, yogurt and spring onion.');
  R('Veggie Quesadillas','🫓',15,2.0,560,'veg','veg','gluten dairy','speedy family','hob',
    'flour tortillas|2|,cheddar|50|g,black beans|80|g,sweetcorn|40|g,bell pepper|0.5|,ground cumin|0.5|tsp',
    'Mash the beans lightly with cumin and mix with sweetcorn and diced pepper.|Spread over one tortilla, top with cheese and the second tortilla.|Fry 2–3 min a side until crisp and cut into wedges.');

  // ── Vegan ──
  R('Chickpea & Spinach Curry','🍛',25,1.6,460,'veg','vegan','','gut lowcal speedy','hob',
    'chickpeas|140|g,spinach|80|g,chopped tomatoes|150|g,coconut milk|80|ml,onion|0.5|,garlic|1|clove,curry powder|1|tbsp,rice|75|g',
    'Cook the rice. Soften onion and garlic, then stir in curry powder.|Add tomatoes, coconut milk and chickpeas and simmer 12 min.|Wilt in the spinach and serve over rice.');
  R('Lentil Bolognese','🍝',35,1.5,540,'veg','vegan','gluten','family gut comfort','hob',
    'dried red lentils|60|g,spaghetti|90|g,onion|0.5|,carrot|0.5|,garlic|1|clove,chopped tomatoes|200|g,vegetable stock|150|ml,dried oregano|1|tsp',
    'Soften onion, carrot and garlic.|Add lentils, tomatoes, stock and oregano; simmer 20 min until thick.|Boil the spaghetti and toss through.');
  R('Crispy Tofu Stir-Fry','🥡',25,2.2,500,'veg','vegan','soy gluten','protein speedy fakeaway','hob',
    'firm tofu|140|g,cornflour|1|tbsp,broccoli|80|g,bell pepper|0.5|,soy sauce|1.5|tbsp,garlic|1|clove,ginger|5|g,maple syrup|1|tsp,rice|75|g',
    'Cook the rice. Toss cubed tofu in cornflour and fry until crisp on all sides.|Stir-fry broccoli and pepper with garlic and ginger for 4 min.|Return the tofu with soy and maple and toss until coated.');
  R('Black Bean Chilli','🌶️',35,1.5,520,'veg','vegan','','protein gut family','hob',
    'black beans|150|g,kidney beans|80|g,chopped tomatoes|200|g,onion|0.5|,bell pepper|0.5|,garlic|1|clove,chilli powder|1|tsp,ground cumin|1|tsp,rice|75|g',
    'Soften onion, pepper and garlic, then add the spices.|Add tomatoes and beans and simmer 20 min.|Serve over rice.');
  R('Sweet Potato & Peanut Stew','🥜',35,1.7,540,'veg','vegan','nuts','comfort gut','hob',
    'sweet potato|1|,peanut butter|1.5|tbsp,chopped tomatoes|150|g,chickpeas|80|g,onion|0.5|,ginger|5|g,spinach|50|g,vegetable stock|200|ml',
    'Soften onion and ginger, then add cubed sweet potato, tomatoes and stock.|Simmer 15 min, then stir in peanut butter and chickpeas for 5 min.|Wilt in the spinach.');
  R('Roasted Veg & Hummus Traybake','🥙',35,2.0,450,'veg','vegan','sesame','lowcal gut','oven',
    'chickpeas|120|g,courgette|0.5|,bell pepper|1|,red onion|0.5|,cherry tomatoes|80|g,hummus|60|g,smoked paprika|1|tsp,lemon|0.5|',
    'Toss the veg and chickpeas with oil and paprika on a tray.|Roast at 210°C for 25 min, shaking halfway.|Spread hummus on plates, pile on the veg and squeeze over lemon.');
  R('Coconut Red Lentil Dal','🥥',30,1.3,480,'veg','vegan','','comfort gut lowcal','hob',
    'dried red lentils|70|g,coconut milk|100|ml,onion|0.5|,garlic|1|clove,ginger|5|g,ground turmeric|0.5|tsp,ground cumin|1|tsp,spinach|40|g,rice|60|g',
    'Soften onion, garlic and ginger with the spices.|Add lentils, coconut milk and 250ml water; simmer 20 min, stirring.|Wilt in the spinach and serve with rice.');
  R('Mushroom & Lentil Tacos','🌮',20,1.9,440,'veg','vegan','','speedy fakeaway','hob',
    'mushrooms|120|g,tinned green lentils|100|g,corn tortillas|3|,smoked paprika|1|tsp,ground cumin|1|tsp,avocado|0.5|,lime|0.5|,red onion|0.25|',
    'Fry finely chopped mushrooms until dry and browned.|Add lentils and spices and cook 3 min.|Serve in warm corn tortillas with avocado, onion and lime.');
  R('Slow Cooker Veg Tagine','🫕',15,1.8,430,'veg','vegan','','gut comfort','slow',
    'chickpeas|120|g,butternut squash|150|g,chopped tomatoes|150|g,onion|0.5|,dried apricots|20|g,ras el hanout|1|tbsp,vegetable stock|100|ml,coriander|5|g',
    'Add everything except the coriander to the slow cooker and stir.|Cook on low for 6 hours or high for 3.|Scatter with coriander to serve.');
  R('Miso Tofu Noodle Soup','🍜',15,2.1,390,'veg','vegan','soy gluten','lowcal gut speedy','hob',
    'firm tofu|100|g,wheat noodles|60|g,miso paste|1|tbsp,pak choi|1|,mushrooms|60|g,ginger|5|g,spring onions|2|,vegetable stock|400|ml',
    'Simmer stock with ginger and mushrooms for 5 min.|Add the noodles and pak choi for 3 min.|Off the heat, stir in miso and cubed tofu; top with spring onion.');
  R('Air Fryer Cauliflower Shawarma Bowls','🥗',25,1.9,410,'veg','vegan','sesame','lowcal fakeaway gut','airfryer',
    'cauliflower|0.33|,chickpeas|80|g,ground cumin|1|tsp,smoked paprika|1|tsp,tahini|1|tbsp,lemon|0.5|,cucumber|0.25|,tomato|1|,lettuce|0.25|',
    'Toss cauliflower florets and chickpeas with oil, cumin and paprika.|Air fry at 200°C for 14 min, shaking halfway.|Serve over salad with tahini thinned with lemon and water.');
  R('One-Pot Tomato & White Bean Orzo','🍅',20,1.6,520,'veg','vegan','gluten','speedy family protein','hob',
    'orzo|80|g,cannellini beans|100|g,cherry tomatoes|120|g,garlic|1|clove,spinach|50|g,vegetable stock|250|ml,basil|5|g',
    'Fry garlic and tomatoes until they burst.|Add orzo, beans and stock; simmer 10 min, stirring, until creamy.|Wilt in the spinach and top with basil.');
  R('Microwave Bean Burrito Bowl','🌯',10,1.8,510,'veg','vegan','','speedy protein','microwave',
    'microwave rice pouch|0.5|,black beans|120|g,sweetcorn|50|g,avocado|0.5|,tomato|1|,lime|0.5|,ground cumin|0.5|tsp',
    'Microwave the beans and sweetcorn with cumin for 2 min.|Heat the rice pouch.|Top rice with the beans, diced tomato, avocado and lime.');

  window.MW_RECIPES = list;
})();
