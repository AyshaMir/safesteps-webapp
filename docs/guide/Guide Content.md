# SafeSteps: Guide Content for All 8 Emergencies



How to use the 8 guides below:

- Each guide has a slug, category, picker label and one-line summary first. These are the other fields in the record.
- **Step numbers start at 1 here.** In the seed file, steps are counted from 0, so "YES goes to 6" here is index 5 in the data. "End" means null, which goes to the What now screen.
- **Only questions jump.** An instruction's Next button always goes to the row below it, which is why the rows are in this order.
- The Guide page "Start step-by-step" button opens that guide's Emergency Mode steps. The What now screen links back to the Learn guide.
- Everything is written in plain words from Red Cross, NDMA / Rescue 1122 and Mayo Clinic guidance. Don't paste whole published guides into the app. Keep it in your own words and credit the sources at the bottom of each Guide page.
- Add one line on the Guide page: "First-aid guidance only. It doesn't replace training or a doctor."

The **Don't** items go in the amber warning style on the Guide page. Numbers: 1122 Rescue, 15 Police, 16 Fire, 115 Edhi (from `emergencyNumbers.js`).

## 1. Earthquake

Slug: `earthquake` · Category: natural · Picker label: Earthquake · Summary: Drop, cover and hold on when the ground shakes, then get out safely.

### Learn guide

**Before**

- Pick a safe spot in every room: under a sturdy table or desk, or against an inside wall away from windows, shelves and tall furniture.
- Practice Drop, Cover and Hold On with everyone at home, so it becomes automatic.
- Fix heavy furniture, shelves, TVs and mirrors to the wall. Keep heavy items on low shelves.
- Keep an emergency kit where you can reach it: water, food, torch, first-aid items, power bank, medicines and copies of key documents. Plan for at least 3 days.
- Agree on a family meeting place and one contact person outside your area.
- Ask your building management whether the building has been checked for earthquake safety.

**During**

- Indoors: Drop to your hands and knees, Cover your head and neck, and Hold On to something sturdy. Move no more than a few steps.
- If there is no table, crouch against an inside wall and cover your head and neck with your arms.
- In bed: stay there, face down, and protect your head with a pillow.
- Outdoors: move away from buildings, trees, streetlights and power lines, then Drop, Cover and Hold On.
- Keep still until the shaking stops. Most injuries happen when people run or move around while the ground is moving.

**After**

- Expect aftershocks. Each time you feel one, Drop, Cover and Hold On again.
- Check yourself and others for injuries and give first aid. Call 1122 for serious injuries.
- Leave damaged buildings by the stairs and do not go back inside.
- Watch for fires and gas leaks. If you smell gas, leave at once.
- If you are near the coast and the shaking was strong or long, move to higher ground straight away in case of a tsunami.
- Send a message to tell family you are safe, and keep phone lines free for emergencies.

**Do Not**

- Do not run outside while the ground is shaking.
- Do not stand in a doorway. Doorways are no stronger than the rest of the building.
- Do not stand near windows, glass, heavy furniture or hanging objects.
- Do not use lifts after an earthquake.
- Do not light matches or flip switches if you smell gas.
- Do not re-enter a damaged building.

### Emergency Mode steps

| # | Type | Text on screen | YES goes to | NO goes to |
| --- | --- | --- | --- | --- |
| 1 | Instruction | Drop to the ground now. |  |  |
| 2 | Instruction | Cover your head and neck. |  |  |
| 3 | Instruction | Sturdy table nearby? Get under it. |  |  |
| 4 | Instruction | Hold on until shaking stops. |  |  |
| 5 | Instruction | Outside? Stay away from buildings. |  |  |
| 6 | Question | Has the shaking stopped? | 7 | 4 |
| 7 | Instruction | Check yourself and others for injuries. |  |  |
| 8 | Instruction | Leave damaged buildings by the stairs. |  |  |
| 9 | Instruction | Expect aftershocks. Drop, cover, hold on. |  |  |

## 2. Fire

Slug: `fire` · Category: natural · Picker label: Fire · Summary: Get out fast, stay low under smoke, and never go back inside.

### Learn guide

**Before**

- Fit smoke alarms and test them every month. A fire can become life-threatening in about two minutes, and the alarm is your early warning.
- Plan two ways out of every room, and make sure windows and doors open easily.
- Choose a meeting spot outside, and make sure everyone knows it.
- Practice your escape plan twice a year, including crawling low and meeting outside.
- Everyone should know the fire number (16) and Rescue 1122, and how to Stop, Drop and Roll.
- Prevent fires: do not overload sockets, replace damaged wires, and never leave cooking or open flames unattended. Faulty wiring is a major cause of fires in hot weather.
- If you keep a fire extinguisher, learn how to use it: pull the pin, aim at the base of the fire, squeeze the lever slowly, and sweep from side to side.

**During**

- Get out, stay out and call for help. Warn everyone in the building as you leave.
- Smoke and poisonous gases kill more people than flames. Stay low and crawl under the smoke.
- Before opening a door, feel it with the back of your hand. If it is hot, do not open it.
- If the door is hot or the way out is blocked: stay in the room, shut the door, block the gaps with wet cloth, and go to a window. Wave a light-coloured cloth or shine a torch to signal, and call 1122.
- If your clothes catch fire: Stop, Drop, cover your face with your hands and Roll until the flames are out.
- Once you are out, call 16 or 1122 and tell them your address.

**After**

- Stay outside and do not go back in until the fire service says it is safe.
- Get burns and smoke exposure checked by a doctor, even if you feel fine.
- Contact your family to say you are safe.
- Do not use anything that was close to the fire (electrics, gas) until a professional has checked it.

**Do Not**

- Do not stop to collect belongings. Never go back inside for anything or anyone. Tell the firefighters instead.
- Do not use lifts.
- Do not open a door that feels hot.
- Do not hide under a bed or in a cupboard.
- Do not throw water on an oil fire or an electrical fire.
- Do not run if your clothes are on fire. Running feeds the flames.

### Emergency Mode steps

| # | Type | Text on screen | YES goes to | NO goes to |
| --- | --- | --- | --- | --- |
| 1 | Instruction | Get out now. Leave everything. |  |  |
| 2 | Instruction | Stay low. Crawl under the smoke. |  |  |
| 3 | Instruction | Clothes on fire? Stop, drop, roll. |  |  |
| 4 | Question | Is the door hot? Use back of hand. | 7 | 5 |
| 5 | Instruction | Open slowly. Use stairs, never lifts. |  |  |
| 6 | Question | Are you out of the building? | 9 | 5 |
| 7 | Instruction | Keep the door shut. Block gaps with cloth. |  |  |
| 8 | Instruction | Go to a window. Wave a cloth. |  |  |
| 9 | Instruction | Call 1122 or 16. Give your address. |  |  |

## 3. Heavy Rainfall

Slug: `heavy-rainfall` · Category: natural · Picker label: Heavy rain / flood · Summary: Move to higher ground and never walk or drive through floodwater.

### Learn guide

**Before**

- Check weather forecasts and alerts when heavy rain is expected, and listen to local authorities (PMD, NDMA, PDMA).
- Know which roads and areas near you flood, and where the nearest higher ground or shelter is. Plan two ways to get there.
- Agree on a family plan and a meeting place, and keep your emergency kit and phone charged.
- Move valuables, documents and electrical items off the floor.
- Keep important papers, cash and medicines in a waterproof bag you can grab quickly.
- Do not park or camp near rivers, streams or drains. They can flood fast and with little warning.

**During**

- If a flood warning is issued or water is rising, head to higher ground and stay there.
- Turn around, don't drown. Do not walk, swim or drive through floodwater. It is often deeper and faster than it looks.
- Just 6 inches (15 cm) of moving water can knock you off your feet, and about 12 inches (30 cm) can carry a car away.
- Stay away from electric poles, loose wires and anything electrical that is wet. Floods cause electrocutions.
- If your car is caught in rising water, get out and move to higher ground, but only if you can do so safely.
- If you are trapped by moving water, climb to the highest point you can reach and call 1122.

**After**

- Stay out of floodwater. It can hide open drains, sharp objects and live wires, and it is often contaminated.
- Roads can stay flooded long after the rain stops. Wait for official word that it is safe to travel or go home.
- Do not use electrical appliances that have been in water until an electrician has checked them.
- When cleaning up, wear boots and gloves, and wash your hands well afterwards.
- Check on neighbours, especially older people and children.

**Do Not**

- Do not walk, swim or drive through floodwater, even if it looks shallow.
- Do not ride a bike or motorbike through flowing water.
- Do not touch electric poles, wires or switches with wet hands or while standing in water.
- Do not stay near rivers, streams or drains during heavy rain.
- Do not ignore evacuation warnings.

### Emergency Mode steps

| # | Type | Text on screen | YES goes to | NO goes to |
| --- | --- | --- | --- | --- |
| 1 | Instruction | Move to higher ground now. |  |  |
| 2 | Instruction | Never walk or drive through floodwater. |  |  |
| 3 | Question | Are you trapped by moving water? | 6 | 4 |
| 4 | Instruction | Stay away from rivers, drains, power lines. |  |  |
| 5 | Question | Is everyone on high, dry ground? | End | 1 |
| 6 | Instruction | Go to the highest point. Stay there. |  |  |
| 7 | Instruction | Call 1122. Do not enter the water. |  |  |

## 4. Heatwave

Slug: `heatwave` · Category: natural · Picker label: Extreme heat · Summary: Stay cool and hydrated, and know the signs of heat exhaustion and heat stroke.

### Learn guide

**Before**

- Check PMD / NDMA heatwave alerts and forecasts, and plan your day around them.
- Keep drinking water and ORS at home. Plan where you can cool down if the power goes out.
- Choose light, loose, light-coloured clothing and a hat or umbrella.
- Know who is at higher risk: babies and children, older people, people who work outdoors, and people with heart disease or other long-term illness. Check on them.
- Make sure wiring and sockets are in good condition. Overloaded wiring causes many fires in hot weather.

**During**

- Slow down, stay hydrated and spend as much time as you can indoors or in shade.
- Avoid direct sunlight between 11 am and 4 pm, when it is hottest.
- Drink water regularly, even before you feel thirsty.
- Take cool showers, use wet cloths, and keep fans or cooling on if you can.
- If the power is out, go somewhere cool such as a relative's home, a mall, a library or a cooling centre.
- Know the warning signs:
  - Heat cramps: heavy sweating and muscle pain.
  - Heat exhaustion: cool, pale, clammy skin; fast or weak pulse; headache, dizziness, nausea or vomiting; tiredness or weakness.
  - Heat stroke (an emergency): high body temperature; hot, red skin that may be dry or damp; fast strong pulse; confusion; passing out.
- Heat exhaustion first aid: move them somewhere cool, loosen or remove tight clothing, cool them with wet cloths or water spray, and give small sips of cool water if they are awake.
- Heat stroke first aid: call 1122 straight away, then keep cooling them while you wait.

**After**

- Keep drinking fluids and rest, even if you feel better. Your body needs time to recover.
- Watch yourself and others for headache, tiredness or dizziness over the next day.
- Check on neighbours and relatives who live alone.

**Do Not**

- Do not stay out in the sun between 11 am and 4 pm.
- Do not leave children, older people or pets in a parked car, even for a minute.
- Do not do heavy exercise or hard physical work in the heat.
- Do not give drinks to someone who is confused, vomiting or unconscious.
- Do not ignore signs of heat exhaustion. It can turn into heat stroke.

### Emergency Mode steps

| # | Type | Text on screen | YES goes to | NO goes to |
| --- | --- | --- | --- | --- |
| 1 | Instruction | Move to a cool, shaded place. |  |  |
| 2 | Question | Confused, or hard to wake? | 6 | 3 |
| 3 | Instruction | Loosen clothes. Cool with wet cloths. |  |  |
| 4 | Instruction | Give small sips of water. |  |  |
| 5 | Question | Are they getting better? | End | 6 |
| 6 | Instruction | Call 1122 now. Stay with them. |  |  |
| 7 | Instruction | Keep cooling: wet cloths, water spray, fan. |  |  |

## 5. Severe Bleeding

Slug: `severe-bleeding` · Category: medical · Picker label: Bad bleeding · Summary: Call for help and press hard on the wound until it stops.

### Learn guide

**Recognize**

- Blood is spurting, pooling on the ground, or soaking quickly through clothes or cloth.
- Bleeding does not slow down or stop when you press on it.
- The wound is deep, large, or on the head, neck, chest or belly.
- The person looks pale, cold, sweaty, weak, confused or drowsy. These are signs of shock from blood loss.
- Someone can die from severe blood loss in a few minutes, so act straight away.

**What to Do**

- Make sure the area is safe, then call 1122 or ask someone to call. Put the phone on speaker so your hands stay free.
- Use gloves if you have them, but do not wait to find any. Starting pressure fast matters most.
- Expose the wound and find where the blood is coming from.
- Cover it with a clean dressing or cloth, or use your hands or a folded piece of clothing, and press firmly and steadily straight onto the wound.
- Keep pressing without lifting to check. If blood soaks through, put more cloth on top and press harder. Do not remove the first layer.
- Keep pressing until the bleeding stops, help arrives, or you cannot continue.
- For life-threatening bleeding on an arm or leg that pressure does not control, use a proper tourniquet if one is available and you know how. Place it above the wound and tighten until the bleeding stops.
- When the bleeding stops, secure the dressing firmly with a bandage and check that the hand or foot below it is still warm and has feeling.
- Lay the person down and keep them warm. Watch their breathing and how alert they are until help arrives.
- If an object is stuck in the wound, leave it in. Press on both sides of it and pad around it.

**What Not to Do**

- Do not take off a cloth that is soaked with blood. Add more on top.
- Do not pull out an object that is stuck in the wound.
- Do not use a tourniquet on the head, neck, chest or belly. It is only for arms and legs.
- Do not waste time cleaning a deep wound or looking for perfect supplies.
- Do not give the person food or drink.
- Do not leave them alone.

**When to Seek Help**

- Call 1122 straight away for any bleeding that is heavy, spurting or does not stop with firm pressure.
- Call for any deep wound, or any wound to the head, neck, chest or belly.
- Call if the person is pale, cold, confused, very weak or fainting.
- Call if an object is stuck in the wound.
- If bleeding stops, a wound that is deep, dirty or gaping still needs a doctor.

### Emergency Mode steps

| # | Type | Text on screen | YES goes to | NO goes to |
| --- | --- | --- | --- | --- |
| 1 | Instruction | Call 1122. Put phone on speaker. |  |  |
| 2 | Instruction | Press hard on the wound with cloth. |  |  |
| 3 | Instruction | Keep pressing. Do not lift to check. |  |  |
| 4 | Question | Is blood soaking through the cloth? | 5 | 6 |
| 5 | Instruction | Add more cloth on top. Press harder. |  |  |
| 6 | Instruction | Keep pressing until help arrives. |  |  |
| 7 | Instruction | Lay them down. Keep them warm. |  |  |

## 6. Burns

Slug: `burns` · Category: medical · Picker label: A burn · Summary: Cool the burn under running water for 20 minutes, then cover it loosely.

### Learn guide

**Recognize**

- Superficial burn: red, painful skin with no blisters, like mild sunburn.
- Partial-thickness burn: blisters, very painful, red or wet-looking skin.
- Deep (full-thickness) burn: white, brown, leathery or charred skin. It may hurt less or feel numb because the nerves are damaged. Even a small deep burn is serious.
- Burns can come from hot liquids or steam (scalds), flames, hot objects, electricity and chemicals.

**What to Do**

- Move the person away from the source of the burn. If the cause is electrical, switch off the power first. Do not touch them until it is off.
- Cool the burn straight away under clean, cool or lukewarm running water for 20 minutes. The sooner you start, the better. Red Cross guidance ranges from 10 to 20 minutes, and 20 is the safe target.
- While cooling, gently remove rings, watches and tight clothing near the burn before it swells. Leave anything that is stuck to the skin.
- Keep the rest of the person warm, especially with large burns or children, so they do not get cold while you cool the burn.
- After cooling, cover the burn loosely with cling film or a clean, non-fluffy dressing. Lay the cling film along the burn rather than wrapping it tightly around.
- Chemical burns: brush off any dry powder, then rinse with plenty of running water for at least 20 minutes and remove clothing the chemical touched. Protect your own skin.
- If there is no running water, use a clean cool compress or cold drinks or milk until you can reach water.
- A painkiller such as paracetamol can help with the pain, if the person can take it safely.

**What Not to Do**

- Do not use ice, iced water or very cold water. It can damage the skin further.
- Do not put butter, oil, toothpaste, creams, ointments or home remedies on a fresh burn.
- Do not burst blisters.
- Do not use fluffy dressings like cotton wool, which stick to the burn.
- Do not pull off clothing that is stuck to the burn.
- Do not wrap the burn tightly.

**When to Seek Help**

- Call 1122 or go to hospital straight away if the burn is large (bigger than the person's hand), deep, white or charred, or very painful or numb.
- Go straight away if the burn is on the face, hands, feet, genitals or over a joint.
- Any electrical or chemical burn needs medical care.
- Seek help if the person breathed in smoke or has trouble breathing.
- Always seek medical advice for a burn on a baby or child.
- Get checked if the person feels unwell, or if the burn looks infected later (more pain, swelling, pus, fever).

### Emergency Mode steps

| # | Type | Text on screen | YES goes to | NO goes to |
| --- | --- | --- | --- | --- |
| 1 | Instruction | Move away from the heat source. |  |  |
| 2 | Instruction | Cool under running water, 20 minutes. |  |  |
| 3 | Instruction | While cooling, remove rings and tight items. |  |  |
| 4 | Question | Is it large, deep, or on face? | 5 | 6 |
| 5 | Instruction | Call 1122. Keep cooling until help comes. |  |  |
| 6 | Instruction | Cover loosely with cling film or clean cloth. |  |  |
| 7 | Instruction | Do not burst blisters or use creams. |  |  |

## 7. Choking

Slug: `choking` · Category: medical · Picker label: Someone is choking · Summary: If they cannot cough, talk or breathe, give 5 back blows then 5 abdominal thrusts.

This guide is for adults and children over 1 year. Babies under 1 need a different technique, so tell users to take a first-aid course for that.

### Learn guide

**Recognize**

- Mild choking: the person can still cough forcefully, speak or cry.
- Severe choking: they cannot speak, cry, cough or breathe, may make high-pitched noises, and clutch their throat.
- Skin may first look flushed, then turn pale or bluish as oxygen runs low.
- They may panic, and can pass out if the blockage is not cleared.
- Eating too fast, or talking or laughing with food in the mouth, raises the risk.

**What to Do**

- Ask "Are you choking?" If they can cough forcefully, let them keep coughing and stay with them. Coughing may clear it.
- If they cannot cough, speak or breathe: shout for someone to call 1122 while you start helping.
- Give 5 back blows. Stand to the side and slightly behind them, support their chest with one arm, and lean them forward. Strike firmly between the shoulder blades with the heel of your other hand, 5 times.
- Then give 5 abdominal thrusts. Stand behind them, place a fist just above the belly button, cover it with your other hand and pull sharply inward and upward, 5 times.
- Keep alternating 5 back blows and 5 abdominal thrusts until the object comes out, they can breathe or cough, or help arrives.
- If you are alone with them, give the blows and thrusts first, then call 1122.
- If the person is pregnant, or too large to wrap your arms around, give chest thrusts instead: hands at the base of the breastbone, and press hard and fast.
- If they stop responding: lay them on the floor, call 1122 and start CPR if you are trained. Each time you open the mouth, look inside and take out an object only if you can see it.
- If you are choking alone: call 1122, then give yourself abdominal thrusts. Make a fist above your belly button, grip it with your other hand and press hard inward and upward, or lean over a hard surface such as a chair back and push into it.
- Some courses teach only abdominal thrusts. If you have not been taught back blows, abdominal thrusts alone are acceptable.

**What Not to Do**

- Do not sweep a finger blindly in the mouth. Only remove an object you can see.
- Do not slap the back while they are coughing well. Let them cough.
- Do not give water or food while they are choking.
- Do not do abdominal thrusts on a baby under 1.
- Do not stop until the object is out or help takes over.
- Do not leave the person alone.

**When to Seek Help**

- Call 1122 straight away if they cannot cough, speak or breathe, are turning blue, or become unresponsive.
- Get medical care for anyone who needed abdominal thrusts, even if they seem fine now.
- See a doctor if they keep coughing, have pain or trouble swallowing or breathing after the object comes out.

### Emergency Mode steps

The first question matches your demo script. Compare this flow with the "Choking flow" mockup PDF and adjust the wording to match.

| # | Type | Text on screen | YES goes to | NO goes to |
| --- | --- | --- | --- | --- |
| 1 | Question | Can they cough, talk, or cry? | 2 | 3 |
| 2 | Question | Let them cough. Did it clear? | End | 3 |
| 3 | Instruction | Shout for someone to call 1122. |  |  |
| 4 | Instruction | Give 5 back blows between shoulder blades. |  |  |
| 5 | Instruction | Give 5 thrusts: fist above belly button. |  |  |
| 6 | Question | Did the object come out? | End | 7 |
| 7 | Question | Are they unresponsive? | 8 | 4 |
| 8 | Instruction | Lay them down. Start CPR if trained. |  |  |

## 8. Fainting

Slug: `fainting` · Category: medical · Picker label: Someone fainted · Summary: Lay them flat, raise their legs, and call 1122 if they do not wake up quickly.

### Learn guide

**Recognize**

- Fainting is a short loss of consciousness because not enough blood reaches the brain. Most people wake within a minute or so.
- Warning signs before it happens: dizziness or light-headedness, blurred vision, ringing in the ears, nausea, pale or clammy skin, and feeling hot or weak.
- Common triggers: standing for a long time, heat, crowded rooms, dehydration, skipped meals, pain, and strong emotion or fear.
- While they are out, the person is limp and does not respond. Their pulse may slow down, then pick up again as they recover.

**What to Do**

- If you feel faint yourself: sit or lie down straight away. Put your head level with your heart, cross your legs and tense your leg muscles.
- If someone faints: check they are safe and have no obvious injury, then lay them on their back.
- If they are breathing and not injured, raise their legs about 30 cm (12 inches) above the heart. Prop them on a bag or cushion.
- Loosen tight clothing such as a collar, belt or tie, and give them fresh air. Ask bystanders to step back.
- Check their breathing and stay with them. They should start waking within a minute or so.
- When they wake, reassure them and help them sit up slowly over a few minutes. If they feel faint again, lay them down again.
- Once they are fully awake, give small sips of water.
- If they stay unresponsive but are breathing, call 1122 and place them on their side in the recovery position. Keep checking their breathing.
- If they are not breathing, call 1122 and start CPR if you are trained.

**What Not to Do**

- Do not sit or stand them up quickly. They may faint again.
- Do not give food or drink until they are fully awake.
- Do not leave them alone.
- Do not move them if you suspect a head, neck or back injury from the fall. Call 1122 instead.
- Do not crowd around them.

**When to Seek Help**

- Call 1122 if they do not wake within about a minute, or are not breathing normally.
- Call if they hurt their head or were injured in the fall.
- Call if they have chest pain, a very fast or irregular heartbeat, trouble breathing or speaking, or a seizure.
- Call if they faint with no warning, faint again and again, or faint during exercise.
- Call if the person is pregnant, has diabetes or heart disease, or is older and fainted for no clear reason.
- Even after a quick recovery, see a doctor if you are not sure why it happened.

### Emergency Mode steps

| # | Type | Text on screen | YES goes to | NO goes to |
| --- | --- | --- | --- | --- |
| 1 | Question | Are they breathing? | 2 | 6 |
| 2 | Instruction | Lay them flat. Raise legs 30 cm. |  |  |
| 3 | Instruction | Loosen tight clothing. Give fresh air. |  |  |
| 4 | Question | Are they waking up? | 5 | 6 |
| 5 | Question | Sit up slowly. Feel better now? | End | 2 |
| 6 | Instruction | Call 1122 now. Stay with them. |  |  |
| 7 | Instruction | Not breathing? Start CPR if trained. |  |  |

## Sources and what to double-check

This content was written from the pages below, but I only read search excerpts of them, not each full page, so check every guide against its source before you publish. Medical content in particular should be reviewed once more before the demo.

**Double-check these**

- **WHO:** I did not pull WHO pages. The guides use Red Cross, Mayo Clinic, NDMA and Rescue 1122 material. If your instructor wants WHO cited, add it for heat and burns.
- **Burn cooling time:** the US Red Cross page says 5 to 20 minutes, while the British and Australian Red Cross say at least 20. The guide uses 20.
- **Tourniquet:** the Red Cross says to use one for severe limb bleeding if available. Some hospitals say only trained people should. It is in the Learn guide but left out of Emergency Mode. Decide as a team.
- **From general first-aid and fire-safety practice, not seen in the pages above:** lay down and keep warm for bleeding, no food or drink, seal door gaps with wet cloth, no water on oil or electrical fires, don't hide under beds, the recovery position, the 1-minute rule for fainting, flood-water contamination, and moving to high ground after a strong coastal quake. Verify each one.
- **Babies and young children:** choking and burns for under-1s are not covered. The choking guide says so.
- **Karachi numbers:** the plan lists 1122, 15, 16 and 115. Confirm these before launch.
- **Wording check:** every Emergency Mode step is 8 words or fewer. Compare the Choking steps with the team's Choking flow mockup.

**Sources**

- Bleeding: [American Red Cross, life-threatening bleeding](https://www.redcross.org/take-a-class/resources/learn-first-aid/bleeding-life-threatening-external) and [how to apply a tourniquet](https://www.redcross.org/take-a-class/resources/articles/how-to-apply-a-tourniquet)
- Burns: [American Red Cross](https://www.redcross.org/take-a-class/resources/learn-first-aid/burns), [British Red Cross](https://www.redcross.org.uk/first-aid/learn-first-aid/burns) and [NHS](https://www.nhs.uk/conditions/burns-and-scalds/treatment/)
- Choking: [American Red Cross](https://www.redcross.org/take-a-class/resources/learn-first-aid/adult-child-choking) and [Mayo Clinic](https://www.mayoclinic.org/first-aid/choking/ART-20056637)
- Fainting: [American Red Cross](https://redcross.org/take-a-class/resources/learn-first-aid/fainting), [Mayo Clinic](https://www.mayoclinic.org/first-aid/first-aid-dehydration/basics/art-20056606) and [St John Ambulance](https://www.sja.org.uk/first-aid-advice/fainting/)
- Earthquake: [American Red Cross checklist](https://www.redcross.org/content/dam/redcross/get-help/pdfs/earthquake/EN_Earthquake-Preparedness-Checklist.pdf) and [Canadian Red Cross](https://redcross.ca/how-we-help/emergencies-and-disasters-in-canada/earthquake-ready)
- Fire: [American Red Cross](https://www.redcross.org/get-help/how-to-prepare-for-emergencies/types-of-emergencies/fire.html) and [Ready.gov](https://www.ready.gov/home-fires)
- Heavy rainfall: [American Red Cross flood checklist](https://www.redcross.org/content/dam/redcross/get-help/pdfs/flood/EN_Flood-Preparedness-Checklist.pdf), [NOAA via US Commerce](https://www.commerce.gov/node/4290) and [Rescue 1122 Muzaffargarh monsoon advice](https://www.app.com.pk/?p=1031905)
- Heatwave: [American Red Cross](https://www.redcross.org/about-us/news-and-events/news/2025/dangerous-extreme-heat-on-the-way--follow-these-safety-steps.html), [NDMA heatwave advisory](<https://mocc.gov.pk/SiteImage/Misc/files/NDMA%20Heatwave%20Advisory%20(25%20April%202025)%20Final.pdf>) and [Rescue 1122 Rawalpindi](https://www.app.com.pk/?p=1236302)
