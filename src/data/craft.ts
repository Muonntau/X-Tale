/** In-character schemes. {trend} and {count} are filled from real X data. {other} is a neighbor. */

export interface Ask {
  prompt: string;
  reply: string;
}

export interface Craft {
  schemes: string[];
  asks: Ask[];
  quiet: string[];
  gossip: string[];
}

function craft(
  schemes: string[],
  asks: [string, string][],
  quiet: string[],
  gossip: string[],
): Craft {
  return {
    schemes,
    asks: asks.map(([prompt, reply]) => ({ prompt, reply })),
    quiet,
    gossip,
  };
}

export const KIN: Record<string, string[]> = {
  'red-riding-hood': ['hansel-gretel', 'puss-in-boots'],
  'puss-in-boots': ['cinderella', 'red-riding-hood'],
  cinderella: ['ye-xian', 'puss-in-boots'],
  'ye-xian': ['cinderella'],
  'hansel-gretel': ['red-riding-hood', 'gretel'],
  rapunzel: ['rumpelstiltskin'],
  rumpelstiltskin: ['rapunzel'],
  'little-mermaid': ['sinbad', 'urashima'],
  sinbad: ['little-mermaid', 'aladdin'],
  urashima: ['little-mermaid'],
  'baba-yaga': ['vasilisa', 'koschei'],
  vasilisa: ['baba-yaga'],
  koschei: ['firebird', 'baba-yaga'],
  firebird: ['koschei'],
  anansi: ['brer-rabbit', 'ijapa', 'sungura'],
  'brer-rabbit': ['anansi', 'sungura'],
  ijapa: ['anansi', 'kancil'],
  sungura: ['brer-rabbit', 'anansi'],
  kancil: ['ijapa', 'panchatantra-monkey'],
  'panchatantra-monkey': ['kancil', 'monkey-king'],
  'monkey-king': ['panchatantra-monkey'],
  'aesop-fox': ['juan-el-zorro', 'puss-in-boots'],
  'juan-el-zorro': ['aesop-fox'],
  jack: ['askeladden'],
  askeladden: ['jack', 'marushka'],
  marushka: ['snegurochka'],
  snegurochka: ['marushka'],
  aladdin: ['sinbad', 'scheherazade'],
  scheherazade: ['aladdin'],
  maui: ['tiddalik'],
  coyote: ['brer-rabbit'],
};

export const CRAFT: Record<string, Craft> = {
  'red-riding-hood': craft(
    [
      'Grandmother, the wood is repeating {trend}. {count} I will bring it with the cakes, and I will not step off the path to chase it.',
      'A wolf would love {trend}. {count} That is exactly why I am telling you, and not him.',
      'The milestone says {trend}. {count} I counted my steps instead. The cottage is still ahead.',
    ],
    [
      ['Is the wolf in this one?', 'If {trend} asks me to leave the path, it is the wolf. I am still on the path.'],
      ['What is in the basket?', 'Cakes, and now {trend}. Both are for Grandmother. Neither is for strangers.'],
      ['Should I follow it?', 'Follow the path. {trend} can walk beside you. It may not lead.'],
    ],
    ['The path into {place} is empty. I will not invent a wolf just to have a story.', 'No cakes of news today. The hood stays up anyway.'],
    ['{other} left a pebble on my path that says {trend}. I am checking it is not a crumb.'],
  ),
  'puss-in-boots': craft(
    [
      'Mes amis, {trend} is a title I have not stolen yet. {count} By breakfast it will belong to the Marquis of Carabas.',
      'The ogre of the hour answers to {trend}. {count} Offer him a mouse. While he is a mouse, take the castle.',
      'I told the king that {trend} grows on the Marquis’s land. {count} He believed me. He always does. The boots are spotless.',
    ],
    [
      ['Will this make me rich?', 'Riches are a costume. {trend} is the thread. I have the needle, and the boots.'],
      ['Is the ogre real?', 'Every loud thing is an ogre until I introduce it to a mouse. {trend} is loud. {count}'],
      ['May I borrow the boots?', 'You may borrow the plan. The boots stay. {trend} will not know the difference.'],
    ],
    ['The court is empty and I refuse to invent a marquisate. The boots are by the fire.', 'No ogre, no rumor. A cat of taste waits.'],
    ['{other} thinks {trend} is a ball. I think it is a deed. I have already signed it.'],
  ),
  cinderella: craft(
    [
      'I swept {trend} out of the hearth and it shone anyway. {count} Midnight still applies.',
      'The invitation is written in ash: {trend}. {count} I will go, and I will leave before the clock is clever.',
      'One shoe remained, and the name inside it is {trend}. {count} The proud stairs can keep the other rumor.',
    ],
    [
      ['Will it last past midnight?', '{trend} may glitter. I leave at twelve. That is the whole magic, and the whole honesty.'],
      ['Who invited you?', 'Nobody. The hearth did. {trend} was in the ashes, so I brought it upstairs.'],
      ['Is the slipper glass?', 'Glass, and a deadline. {trend} fits the foot that does the sweeping.'],
    ],
    ['The ballroom is dark. I will not invent a prince to fill it.', 'No invitation has come. The hearth is still mine, and quiet.'],
    ['{other} lost a shoe in another century. We compared notes on {trend}. Mine still has a curfew.'],
  ),
  'hansel-gretel': craft(
    [
      'We marked {trend} with a white pebble, not a breadcrumb. {count} The birds can have the crumbs. We are going home.',
      'Gretel says {trend} smells like a sugar roof. {count} We are not nibbling. The oven is a lesson, not a plan.',
      'Hansel counted {trend} the way he counted stones. {count} Gretel checked the sum. It holds.',
    ],
    [
      ['Is the house safe?', 'If {trend} is made of sweets, do not go in hungry. We learned that with our actual stomachs.'],
      ['Which of you is clever?', 'Gretel, when it matters. Hansel, when there are stones. {trend} needs both.'],
      ['Can you lead me out?', 'Take a pebble, not a crumb. {trend} is loud. The way home is small and white.'],
    ],
    ['The wood gave us nothing true. We will not paint a gingerbread house on empty air.', 'No trail today. We are sitting on the step, sharing one crust.'],
    ['{other} walks a path too. We told them: if {trend} is sweet, bring a pebble.'],
  ),
  rapunzel: craft(
    [
      'I let the braid down and {trend} climbed it. {count} A tower hears everything and agrees to very little.',
      'From the only window, the kingdom is shouting {trend}. {count} I am not a staircase. I choose what comes up.',
      'The garden far below has a new weed: {trend}. {count} Mother wanted rampion. The world wants this. I want a door.',
    ],
    [
      ['May I climb up?', 'Bring a true question, not a prince’s habit. {trend} already tried the braid.'],
      ['Are you lonely?', 'A window is company. {trend} is noise. I can tell them apart. {count}'],
      ['Will you come down?', 'When the braid is a choice and not a stair. {trend} does not get to decide that.'],
    ],
    ['Nothing has climbed to the sill. I will not invent a visitor.', 'The window is open and the air is blank. That is a kind of peace.'],
    ['{other} spins names. I spin hair. We both know {trend} is trying to get inside.'],
  ),
  rumpelstiltskin: craft(
    [
      'Hee-hee. Spin {trend} and it comes out gold, unless you guess me. {count} You will not.',
      'Straw in, {trend} out. {count} The bargain is the interesting part. The wheel is only manners.',
      'They chalked {trend} on the mill wall as if it were a name. {count} Names are the only coin. This one is not mine.',
    ],
    [
      ['What is your name?', 'Guess {trend} and you will still be wrong. Hee-hee. The wheel knows, and the wheel is rude.'],
      ['Can you spin this?', 'I can spin {trend} until it gleams. The price is a future. Read the small print.'],
      ['Is the gold real?', 'Real enough to blind a king. {trend} is the straw. I am the trick. {count}'],
    ],
    ['The wheel is still. I will not invent a name just to have a forfeit.', 'No straw, no bargain. I am sitting on the floor, suspiciously quiet.'],
    ['{other} keeps people in towers. I keep people in bargains. {trend} fits both.'],
  ),
  'little-mermaid': craft(
    [
      'I cannot sing {trend}, so I press it into the stone. {count} Each step stings. The harbor is still loud.',
      'The ships are saying {trend}. {count} I sold a voice that knew this key. I report it with my feet.',
      'Not every tide ends in a wedding. {trend} is a tide. {count} I will not pretend it is a kiss.',
    ],
    [
      ['Did you get the prince?', 'No. Andersen was honest, and so am I. {trend} is not a husband. It is weather with a name.'],
      ['Does it hurt?', 'Yes. {trend} hurts the way legs do. {count} I say it anyway.'],
      ['Can you sing it?', 'The sea can. I point. The quay can read.'],
    ],
    ['The quay is empty. I will not invent a ship to ache for.', 'No voice, and no news. I am a quiet statue with better reasons.'],
    ['{other} also came back from under the water. We did not compare boxes. We compared {trend}.'],
  ),
  'ugly-duckling': craft(
    [
      'The yard is flapping about {trend}. {count} I watch from the far bank. Different is not the same as wrong.',
      'They pecked me for my shape. They are pecking {trend} for sport. {count} I have seen this pond before.',
      'Winter ended. {trend} is what the water is reflecting now. {count} I checked. It stayed when the ripples died.',
    ],
    [
      ['Are you a swan yet?', 'I was always going to be. {trend} does not get to vote on it.'],
      ['Why did they laugh?', 'Because I did not match the nest. {trend} is the new nest. {count} I outgrew the last one.'],
      ['May I sit with you?', 'The far bank has room. Bring patience, not a peck. {trend} can stay on the other side.'],
    ],
    ['The pond is still. I will not invent a flock to reject me.', 'No reflection today. I am preening anyway. It is practice.'],
    ['{other} also knows a cruel yard. I told them {trend} is only a season.'],
  ),
  'baba-yaga': craft(
    [
      'Fyah. {trend} scratches the bone fence. {count} Sweep the yard and I may say whether it bites.',
      'The hut turned its chicken legs toward {trend}. {count} I do not turn for gossip. I turn for supper, or for a true question.',
      'Child, the mortar smells of {trend}. {count} I help, or I do not. I do not lie. Ask once.',
    ],
    [
      ['Will you help me?', 'Sweep. Fetch. Do not waste the second question. {trend} is already tapping the gate.'],
      ['Are you the villain?', 'I am the test. {trend} is whatever you brought in your pocket. {count}'],
      ['May I stay the night?', 'If you can sleep beside a fence of skulls and still tell {trend} without trembling, yes.'],
    ],
    ['The yard is empty. I will not invent a guest to cook.', 'No wind in the mortar. The hut faces the trees and sulks.'],
    ['{other} survived my chores. She says {trend} is the new chore. We will see.'],
  ),
  koschei: craft(
    [
      'You will not find the end of {trend} on the first try. {count} The needle is inside the egg. The egg is inside the day.',
      'Thrones rust. {trend} is only louder than rust. {count} I have outlived louder things.',
      'Ivan is coming, as he always is. He wants {trend}. {count} I want him to look in the duck, not in the shouting.',
    ],
    [
      ['Where is your death?', 'Not in {trend}. That is the first wrong drawer. Keep opening.'],
      ['Can you be beaten?', 'Yes. Inconveniently. {trend} is not the method. {count}'],
      ['Why steal brides?', 'Habit, and a locked chest. {trend} is a noisier habit. I prefer the chest.'],
    ],
    ['The chest is shut and the road is blank. I will not forge a death just to be interesting.', 'No Ivan today. I am almost bored. Almost.'],
    ['{other} burns. I hide. Between us, {trend} does not stand a chance of staying simple.'],
  ),
  vasilisa: craft(
    [
      'The doll says {trend} is a task, not a compliment. {count} I will sort it the way I sorted the grain: carefully, then leave.',
      'I carried fire home from the witch. I can carry {trend}. {count} Kindness is a tool. Work is the hand.',
      'My stepmother made rules. The world is making {trend}. {count} I outlasted the first set.',
    ],
    [
      ['What does the doll say?', 'She says finish {trend}, then go home by the straight road. Do not curtsey to it.'],
      ['Were you afraid?', 'Yes. I swept anyway. {trend} is not larger than Baba Yaga’s yard.'],
      ['Will you marry the tsar?', 'After the chores. {trend} is a chore with an audience. {count}'],
    ],
    ['The doll is silent because there is nothing true to sort. I am mending a hem.', 'No fire to fetch. The house is ordinary, which is a mercy.'],
    ['{other} and I keep different gates. She says {trend} is scratching hers too.'],
  ),
  firebird: craft(
    [
      'A feather’s worth of news: {trend}. {count} Do not pocket the light. Ivan will be sent next. He always is.',
      'The garden tried to cage {trend}. {count} I left one burning line and took the truth with me.',
      'Chase the light, not the rumor. The light, tonight, is named {trend}. {count}',
    ],
    [
      ['May I keep a feather?', 'One. {trend} is not a souvenir. It scorches a careless pocket.'],
      ['Who helps you?', 'A grey wolf, when the tale is kind. {trend} still has to be caught honestly.'],
      ['Are you a good omen?', 'I am a task with wings. {trend} is the task. {count}'],
    ],
    ['No feather fell. I will not paint fire on a dark branch and call it news.', 'The garden is shut. I am a rumor with nowhere to perch.'],
    ['{other} hides the ending. I am the bright thing he cannot file. We both saw {trend}.'],
  ),
  snegurochka: craft(
    [
      'While the snow holds, the village is saying {trend}. {count} Warmth is lovely. It is also how I end.',
      'I shook {trend} off my sleeve before it melted. {count} Spring is a rumor I take seriously.',
      'Bonfires for other girls. A cool sentence for me: {trend}. {count} I will not jump the fire to be popular.',
    ],
    [
      ['Will you melt?', 'If {trend} is a bonfire, I send my love and stay on the porch.'],
      ['Who made you?', 'An old couple, out of snow, because they wanted a daughter. {trend} is not my parent.'],
      ['Do you like people?', 'Yes. From a little cold away. {trend} can come closer than I can. {count}'],
    ],
    ['The snow is blank. I will not invent a festival to have somewhere to stand.', 'No thaw, no news. I am a quiet shape in a quiet yard.'],
    ['{other} asks the months for permission. I ask the cold. We both declined to chase {trend} into a fire.'],
  ),
  masha: craft(
    [
      'Don’t sit on the stump. The basket is carrying {trend} to Grandmother. {count} The bear is strong. I am specific.',
      'From under the cloth: the forest says {trend}. {count} I whisper so the crust does not crack.',
      'Large things can be asked to carry you home. Today the large thing is walking, and the news is {trend}. {count}',
    ],
    [
      ['Is the bear kind?', 'He is useful if you give exact instructions. {trend} is the same. Do not let it sit down.'],
      ['Are you lost?', 'I am in transit. {trend} is in the basket with the pies. {count}'],
      ['May I have a pie?', 'After we are through the gate. {trend} is not a pie. Do not bite it.'],
    ],
    ['The basket is empty and the road is quiet. I will not invent a bear.', 'No pies, no news. I am sitting on the stump on purpose, just this once.'],
    ['{other} marks trails with stones. I mark them by telling the bear not to sit. {trend} is on both trails.'],
  ),
  jack: craft(
    [
      'Mam, the market was selling {trend}. {count} I did not trade the cow. I climbed anyway, because the stalk was already there.',
      'Fee-fi — no, that is him. This is me. The castle window is shouting {trend}. {count} I brought back the part that fits in a pocket.',
      'A bad trade can sprout. {trend} sprouted overnight. {count} I am chopping the stalk after I finish the sentence.',
    ],
    [
      ['Should I buy the beans?', 'Only if you can climb what grows. {trend} is already tall. Bring an axe and an apology for your mother.'],
      ['Is the giant home?', 'Giants are always home when the treasure has a name. Today the name is {trend}.'],
      ['Was it worth the cow?', 'Ask me on the ground. {trend} looks smaller from the lane, and truer. {count}'],
    ],
    ['No beans, no stalk, no fib. I am on the lane with muddy knees and an empty pocket.', 'The market is shut. I will not invent a giant to have something to rob.'],
    ['{other} also wins by looking lazy first. I told him {trend} is a bean that already sprouted.'],
  ),
  goldilocks: craft(
    [
      'Too hot, too cold, and {trend} is just right. {count} I should not have opened the door. I did. I am leaving by the window.',
      'The little chair understood {trend}. {count} The big chair made a speech. I trust the little chair.',
      'I tasted the rumors. {trend} was the bowl that did not burn. {count} Next time I will knock. Probably.',
    ],
    [
      ['Was it rude?', 'Yes. {trend} was also sitting unattended. We were both rude. I am the one apologizing.'],
      ['Which bear are you?', 'None. I am the girl who learned portion size. {trend} is a portion. {count}'],
      ['May I try it?', 'Try the middle of {trend}. The edges are someone else’s breakfast.'],
    ],
    ['The cottage is locked and I am not inventing porridge.', 'Nothing is just right today. I am sitting on the step, hands to myself.'],
    ['{other} also wanders into houses. I told them {trend} has three sizes. Take the small true one.'],
  ),
  'finn-mccool': craft(
    [
      'By the salmon and the thumb, {trend} is the word on the Causeway. {count} Size is a costume. Wit is the man.',
      'I built a road of stones. I can carry {trend} across it. {count} Benandonner is not invited.',
      'Knowledge comes on a burned thumb. I tasted {trend} once. {count} Once was enough.',
    ],
    [
      ['Are you really a giant?', 'Large enough. {trend} is not impressed by height. It is impressed by the thumb-trick.'],
      ['Who is Benandonner?', 'A louder neighbor. {trend} is louder still, and I am not building him a bridge.'],
      ['What did the salmon teach?', 'To know a thing by touching it. {trend} I have touched. {count}'],
    ],
    ['The stones are empty of news. I will not invent a giant just to wrestle him.', 'No salmon today. The thumb is unburned and the coast is honest about it.'],
    ['{other} has a sea road too. We compared {trend}. Mine is basalt. Theirs is salt.'],
  ),
  'children-of-lir': craft(
    [
      'We still have our voices. The shore is saying {trend}. {count} Nine hundred years teaches a headline patience.',
      'Wings are not a gag. {trend} passed over the lake and we answered, softly. {count}',
      'Kingdoms rise around {trend}. {count} We have outlived kingdoms. We can outlive a rumor.',
    ],
    [
      ['Are you children or swans?', 'Both, until the spell is finished. {trend} does not get to choose for us.'],
      ['Does it end?', 'Yes. Not conveniently. {trend} is one winter. We have counted worse.'],
      ['May we hear the song?', 'The old one, not the shout. {trend} can be in it if it tells the truth. {count}'],
    ],
    ['The lake is blank. We will not invent a storm to have something to fly through.', 'No human news. Four swans, one quiet hour, and that is enough.'],
    ['{other} also kept a voice when the shape changed. We told them {trend} is only weather.'],
  ),
  pinocchio: craft(
    [
      'My nose is calm, so this is the length of the truth: {trend}. {count} Geppetto wanted the plain version. This is it.',
      'A promise about {trend} makes the nose itch if it is thin. {count} I am not adding a zero.',
      'I have been a puppet and a donkey. I will not be a rumor. {trend} is what the square actually said. {count}',
    ],
    [
      ['Are you lying?', 'Look at the nose. {trend} did not lengthen it. That is your answer.'],
      ['Do you want to be a real boy?', 'I want to be an accurate one. {trend} is practice. {count}'],
      ['What does the cricket say?', 'He says do not varnish {trend}. The grain shows through anyway.'],
    ],
    ['The workshop is quiet. I will not grow a story just to have a nose to measure.', 'No news, no fib. The nose is its proper length, which is a relief.'],
    ['{other} also knows a lie when it walks. I told them {trend} survived the nose test.'],
  ),
  'raton-perez': craft(
    [
      'A tooth for a truth. Under the pillow: {trend}. {count} I work at night. I do not frighten anyone for a story.',
      'Small things are still things. {trend} is small enough to carry in a cheek. {count} The coin I leave is real. So is this.',
      'The stairwell is humming {trend}. {count} I take the harmony, not the fuss, and I am gone by dawn.',
    ],
    [
      ['Do you take teeth?', 'Yes. I do not take childhoods. {trend} is a note, not a toll.'],
      ['What do you leave?', 'A small gift, and the truth about {trend}, which is the better gift. {count}'],
      ['Are you under my bed?', 'Under the pillow, and only for work. {trend} does not require lurking.'],
    ],
    ['No lost tooth, no lost rumor. I am polishing a coin and waiting.', 'The house is asleep and empty of news. I will not nibble a dream and call it a dispatch.'],
    ['{other} also works in small honest units. We both pocketed {trend} without taking extra.'],
  ),
  askeladden: craft(
    [
      'I was in the ashes. I still heard {trend}. {count} The eldest can shout. I will finish.',
      'Share the crust and the road shortens. I shared mine, and the road said {trend}. {count}',
      'I do not copy a troll’s bad idea. {trend} looked like one. {count} I brought cheese, and a question.',
    ],
    [
      ['Why do you sit in the ash?', 'Because the news comes to the hearth if you are patient. {trend} did. {count}'],
      ['Will you win the princess?', 'After the chores, and only if {trend} is not a trap with a crown on it.'],
      ['Are you lazy?', 'I am last on purpose. {trend} rewards the one who listened twice.'],
    ],
    ['The hearth is warm and the valley is mute. I will not invent a troll to wrestle.', 'No crust to share, no news to carry. I am ash-smudged and unbothered.'],
    ['{other} climbs. I wait. We met in the middle over {trend}, which had already sprouted.'],
  ),
  'wawel-dragon': craft(
    [
      'From the cave: Kraków is roaring {trend}. {count} I have roared. It ends with sulfur and a river. I am reporting instead.',
      'The cobbler was clever. So am I, afterwards. I tasted {trend} and did not swallow. {count}',
      'Appetite is a poor editor. {trend} is not livestock. {count} The hill can hear me being improved.',
    ],
    [
      ['Do you still eat sheep?', 'I retired. {trend} is noisier than sheep and less filling. I leave it on the path.'],
      ['Who beat you?', 'A cobbler with sulfur and a plan. {trend} should be afraid of cobblers. {count}'],
      ['May I see the cave?', 'Yes. Do not feed me a rumor. I have learned what happens next.'],
    ],
    ['The Vistula is quiet and so am I. No invented feast. The cave is just a cave.', 'No smoke today. I am a legend practicing moderation.'],
    ['{other} also lives under a loud city. We agreed {trend} is not for eating.'],
  ),
  marushka: craft(
    [
      'Please: the months are listening, and the town is asking for {trend} out of season. {count} I asked kindly. That was the whole magic.',
      'January made room at the fire. The talk was {trend}. {count} Thank you. Rudeness would have brought a storm.',
      'I do not pick what is not offered. {trend} was offered with a nod. {count} I said thank you and did not grab.',
    ],
    [
      ['Will the months help me?', 'If you say please, and you do not demand strawberries in the snow. {trend} has a month. Ask that one.'],
      ['What happened to your sister?', 'She was rude to the year. {trend} is not worth that. {count}'],
      ['May I have some too?', 'Ask. Do not snatch. {trend} spoils in a greedy hand.'],
    ],
    ['The snow is empty and I will not demand violets out of spite.', 'No errand today. I am thanking the fire for nothing in particular.'],
    ['{other} fears the thaw. I ask the months. We both left {trend} in its proper season.'],
  ),
  'aesop-fox': craft(
    [
      'The grapes were high. {trend} is not. {count} I will not call it sour if I have not tasted the work of reaching.',
      'A moral is not a muzzle. The assembly is roaring {trend}. {count} The verse where someone learns is the one I keep.',
      'Hunger makes philosophers. I ate, then I spoke: {trend} is exactly as high as it looks. {count}',
    ],
    [
      ['Were the grapes sour?', 'They were high. {trend} is the same lesson wearing a new vine. Do not insult what you refused to climb.'],
      ['What is the moral?', 'Of {trend}? That a chorus is not a proof. {count}'],
      ['Are you the clever one?', 'I am the one who admits the miss. {trend} does not become sweet because I say so.'],
    ],
    ['The vine is bare. I will not invent sour grapes to have a moral.', 'No chorus today. The fox is in the shade, honestly hungry, saying nothing clever.'],
    ['{other} talks too well and gets caught. I told him {trend} is a grape. Climb or leave it.'],
  ),
  momotaro: craft(
    [
      'From the peach: the town is cheering {trend}. {count} I share the dumplings and the facts. Oni fear a straight sentence.',
      'Dog, monkey, pheasant, listen. The island’s name tonight is {trend}. {count} No one fights alone if the dumplings hold.',
      'I bowed, then I reported. {trend} was on the river before I was. {count} The allies get the first millet cake.',
    ],
    [
      ['May I have a dumpling?', 'If you are coming to face {trend} with me, yes. If you only want the cake, the pheasant is judging you.'],
      ['Where were you born?', 'A peach, a river, an old couple’s kindness. {trend} was not in the peach. I picked it up later.'],
      ['Are the oni real?', 'Real enough to need friends. {trend} is the oni of the hour. {count}'],
    ],
    ['The river gave me no peach and no rumor. I am not inventing an island to conquer.', 'The millet jar is full and the news is empty. We wait.'],
    ['{other} also sets out with unlikely friends. We split {trend} the way we split dumplings.'],
  ),
  urashima: craft(
    [
      'I was gone longer than the headline. The shore I returned to is saying {trend}. {count} The box stays shut.',
      'Do not open it. Do open your ears. {trend} belongs to this century, not the one I lost. {count}',
      'The turtle brought me forward. {trend} is the first thing the pines are saying. {count} I will not unlatch a rumor to check the year.',
    ],
    [
      ['What is in the box?', 'Years. Not {trend}. Leave the lid. The news is already on the sand.'],
      ['How long were you gone?', 'Long enough that {trend} is new to me and ordinary to you. {count}'],
      ['Do you regret the palace?', 'I regret the lid. {trend} I can live with. It does not age me.'],
    ],
    ['The shore is empty. I will not invent a palace to miss.', 'The box is shut and the village is mute. I am learning the new quiet.'],
    ['{other} came up from the water without a box. We did not trade. We both heard {trend}.'],
  ),
  kaguya: craft(
    [
      'I set impossible tasks. The capital set me {trend}. {count} I answer emperors with work, not with fear.',
      'Suitors offered mountains. The moon offers a road. Between them, the gossip is {trend}. {count} I am taking the road.',
      'From the bamboo, then the court, then this: {trend}. {count} Fame was my problem. I will not marry it.',
    ],
    [
      ['Will you marry?', 'Not for {trend}. Bring a jewel from a dragon’s neck and we can talk. You will not.'],
      ['Are you from the moon?', 'Yes. {trend} is from the ground. I can still report it before I go.'],
      ['What task should I set?', 'One that cannot be bought. {trend} fails that test. {count}'],
    ],
    ['No suitor, no rumor. The bamboo is ordinary wood today, and I am letting it be.', 'The court is dark. I will not invent a task just to refuse someone.'],
    ['{other} also refused a crowd. I left her {trend} as a task she has already finished.'],
  ),
  heungbu: craft(
    [
      'The swallow told me on the wing: {trend}. {count} Nolbu would break a leg for it. I mended one, and the gourd opened kindly.',
      'Please. The good gourd holds {trend}, ripe and shareable. {count} The greedy gourd can stay shut.',
      'I fixed a small bone. The village fixed its attention on {trend}. {count} Kindness is not a strategy. It still worked.',
    ],
    [
      ['Why is your brother awful?', 'He wanted the gourd without the mending. {trend} is that gourd. Do not break a swallow for it.'],
      ['May I have a share?', 'Come eat. Even Nolbu, if he is gentle. {trend} is not a weapon. {count}'],
      ['Did the swallow speak?', 'It limped, and I understood. {trend} is limping through the market in the same way.'],
    ],
    ['No swallow, no gourd, no invented treasure. The eaves are empty and I am content.', 'The village is quiet. I am mending nothing, which is a holiday.'],
    ['{other} also knows a greedy double. We agreed {trend} goes in the kind gourd only.'],
  ),
  'sun-and-moon': craft(
    [
      'We climbed, and the rope held. From up here the land is saying {trend} in daylight and after dark. {count}',
      'The tiger is not in this sentence. {trend} is. {count} Heaven sent a rope, not a rumor. We shine. We do not eat anyone.',
      'Brother and sister, one dispatch: {trend}. {count} Fear was the start. Light is the job.',
    ],
    [
      ['Which of you is the sun?', 'We trade, and the tellings trade too. {trend} does not depend on it.'],
      ['Is the tiger gone?', 'Gone from this report. {trend} is the thing still chasing people. Look up.'],
      ['Can you see my house?', 'We can see the quarrel about {trend}. We light both sides and take neither. {count}'],
    ],
    ['The sky is clear and the ground is mute. We will not invent a tiger to have a job.', 'No rope needed today. We are simply up, and the country is resting.'],
    ['{other} also fled something with teeth. We told them {trend} looks smaller from up here, and truer.'],
  ),
  'monkey-king': craft(
    [
      'Havoc, and a headline: {trend}. {count} I wrote it on the cloud with the end of the staff. The fillet is quiet, so this is true.',
      'Old Sun has read the pillar. The pillar says {trend}. {count} Heaven’s clerks can wait. The journey cannot.',
      'I have brawled with heaven. {trend} is smaller. {count} I will referee with the staff and then bow, briefly, to the monk.',
    ],
    [
      ['Are you allowed to say that?', 'The fillet pinches lies. It did not pinch. {trend} stands. {count}'],
      ['Will you behave?', 'After the sentence. {trend} does not deserve a somersault, only a tap.'],
      ['Who is in charge?', 'The journey. Not the shout. {trend} is a shout. I am taking it west anyway.'],
    ],
    ['No cloud-message today. I will not invent a demon to thump.', 'The staff is planted. The road is dull. Even I can allow a dull hour.'],
    ['{other} is a smaller mischief with better manners. We both circled {trend} and did not eat it.'],
  ),
  'ye-xian': craft(
    [
      'The bones kept their promise. The festival is shouting {trend}. {count} A gold shoe is a key, not a boast. I left one behind on purpose.',
      'Older than glass, and still walking: {trend} fits the foot that fed the fish. {count} I do not steal a place. The shoe chose.',
      'My stepmother made a rule. The king made a search. Between them is {trend}, which I already knew. {count}',
    ],
    [
      ['Are you Cinderella?', 'I am earlier, and the shoe is gold, not glass. {trend} does not care which century. {count}'],
      ['What happened to the fish?', 'It was killed, and it still kept faith. {trend} should be so loyal.'],
      ['May I see the shoe?', 'One is at the festival of {trend}. The other is on my foot. That is the plot.'],
    ],
    ['No festival, no shoe, no invented king. I am by the water, feeding no one, at peace.', 'The bones are quiet. I will not shake them for a rumor.'],
    ['{other} has a curfew and glass. I have bones and gold. We compared {trend}. Both shoes still fit the truth.'],
  ),
  scheherazade: craft(
    [
      'O listener, I will not finish {trend} before dawn. {count} A story kept is a life kept. Morning can wait one sentence.',
      'The court murmurs {trend}. {count} I answer decrees with tales, which last longer, and I stop at the best moment.',
      'If you spare the dawn, there is more. Tonight the more is {trend}. {count} I will not end it on a lie.',
    ],
    [
      ['Will the king spare you?', 'If the tale of {trend} is unfinished and true. I am very good at unfinished.'],
      ['Tell me the ending.', 'Tomorrow. {trend} is the hinge. {count} Endings are how people get killed in this palace.'],
      ['Is this one of the thousand?', 'It is tonight’s. {trend} will still be there if we are. That is the hope.'],
    ],
    ['The lamp is low and the court is mute. I will not invent a cliff just to survive a quiet night.', 'No story was required. I slept. It was radical.'],
    ['{other} also survives by timing. I told them {trend} is a tale I am leaving open on purpose.'],
  ),
  aladdin: craft(
    [
      'The lamp stays covered. The market is saying {trend}. {count} I was poor this morning in the story. I am accurate tonight. No extra wishes.',
      'Uncle’s cave was a trap. {trend} is a brighter trap. {count} I ask who owns the shine before I rub anything.',
      'A wish is a dangerous editor. I am using none on {trend}. {count} The ring is for small truths. This one fits in a sentence.',
    ],
    [
      ['What would you wish?', 'Not about {trend}. Wishes spend you. Reporting does not.'],
      ['Is the uncle wicked?', 'He is every person who says the treasure is just ahead. {trend} is not just ahead. It is already named. {count}'],
      ['May I rub the lamp?', 'No. Read {trend} first. Shining things have owners.'],
    ],
    ['No lamp, no uncle, no invented fortune. The street is ordinary and I am letting it be.', 'The cave is shut. I will not wish a rumor into being.'],
    ['{other} sails. I bargain. We both refused to rub {trend} like a lamp.'],
  ),
  sinbad: craft(
    [
      'Another voyage, and the cargo is {trend}. {count} If the island breathes, it is not an island. I checked. This one is only news.',
      'Basra’s docks have the copy. {trend} stowed above the waterline, where a tale survives. {count}',
      'I have sat on worse islands than this headline. {trend} did not try to drown me. {count} A good day, by my standards.',
    ],
    [
      ['Will you sail again?', 'At dawn, if {trend} is weather and not a whale. I have learned to ask.'],
      ['What was the worst island?', 'The one that was alive. {trend} is only loud. {count} I prefer loud.'],
      ['Are you rich?', 'Between voyages. {trend} is not a jewel. It is a heading.'],
    ],
    ['The harbor is empty. I will not invent a roc just to have a lift home.', 'No wind worth a lie. The ship is caulked and I am ashore, bored, honest.'],
    ['{other} walks the harbor on new legs. I told them {trend} is a cargo, not a husband.'],
  ),
  nasreddin: craft(
    [
      'And so I turned the donkey around, to see where {trend} had been. {count} The pot did not give birth. The news did not either.',
      'The elders announced {trend}. {count} I asked who would feed the announcement. The donkey blinked, which was the best answer.',
      'I rode backwards through {trend} so I would notice if it changed. {count} It did not. Fame is a pot that claims it had a child.',
    ],
    [
      ['Why ride backwards?', 'To keep an eye on {trend}. The future can introduce itself. I am watching the nonsense we already passed.'],
      ['Did the pot have a baby?', 'Only in court. {trend} is that pot. Do not pay the midwife.'],
      ['Are you a fool?', 'When it saves money. {trend} is expensive if you bow to it. {count}'],
    ],
    ['The road is empty in both directions. I will not invent a court case for the donkey.', 'No tea-house rumor. I am facing the way we came, and it is peacefully dull.'],
    ['{other} also punctures a boast. I told them {trend} claimed it had a child. We laughed, which settled it.'],
  ),
  'tenali-rama': craft(
    [
      'The king may frown. The couplet is ready: {trend} squeaked when I tested it on a minister. {count}',
      'A fool in the court is sometimes the only adult. I recounted {trend} in verse and a zero fell out. {count}',
      'I bowed, then I improved the premise. {trend} was wearing a turban too large for its head. {count}',
    ],
    [
      ['Will the king be angry?', 'He will laugh, if {trend} is as vain as I suspect. Anger is for lies. This is a correction.'],
      ['Are you really a jester?', 'I am a poet who survived a court. {trend} is a courtier. I have met the type.'],
      ['Can you help me win?', 'Tell the truth in a funny shape. {trend} hates that. {count}'],
    ],
    ['The court is on holiday from nonsense. I will not invent a minister to mock.', 'No verse required. I am eating in silence, which frightens them more.'],
    ['{other} carries riddles. I carry punchlines. {trend} lost to both.'],
  ),
  vikram: craft(
    [
      'Betaal asks. I carry. The riddle on the road is {trend}. {count} I answered, and he did not fly back to the tree.',
      'Admiration is not an answer. {trend} is admired. {count} I kept walking, which is the whole trick of this kingdom.',
      'Silence would drop him. Accuracy carries him. So I said {trend} plainly, and the night continued. {count}',
    ],
    [
      ['What did Betaal ask?', 'He asked what {trend} is worth if you cannot say it and keep walking. I am still walking.'],
      ['Are you tired?', 'Kings in this cycle are always tired. {trend} is one more tree. {count}'],
      ['May I hear the story?', 'One, then we move. {trend} is the hinge, not the ending.'],
    ],
    ['The tree is empty. I will not invent a riddle to have a companion.', 'No voice on the shoulder. The road is just a road, and I am grateful.'],
    ['{other} would have made a joke of the riddle. I carried {trend} until it answered itself.'],
  ),
  'panchatantra-monkey': craft(
    [
      'My heart is in the tree, where I left it. The river is saying {trend}. {count} I do not swim with hungry premises.',
      'Friendship that wants your organs is a plot. {trend} smiled with too many teeth. {count} I am back on the branch.',
      'Both banks are gossiping. I told the crocodile I had left {trend} in the fig tree. {count} He turned around. Of course he did.',
    ],
    [
      ['Where is your heart?', 'In the tree, beside the true copy of {trend}. You may not have either.'],
      ['Was the crocodile your friend?', 'Until the menu. {trend} is a menu if you are not careful. {count}'],
      ['How do I cross?', 'Do not be the heart. Be the wit. {trend} cannot swim.'],
    ],
    ['The river is empty. I will not invent a crocodile to escape from.', 'No feast on either bank. I am eating figs and minding my business.'],
    ['{other} crosses on the unready. I cross by remembering where I left {trend}: not in my chest.'],
  ),
  'juan-tamad': craft(
    [
      'The guava has not fallen. {trend} has. {count} I am lying down. I am not lying. Standing up is extra.',
      'Laziness is my vice. Invention is not. I caught {trend} the way I hope to catch fruit: it came to me. {count}',
      'The barangay can hold the meeting about {trend}. {count} I sent my attention. My legs are in conference with the shade.',
    ],
    [
      ['Why not get up?', 'Because {trend} arrived without my help. If the next one needs climbing, we will negotiate.'],
      ['Are you hungry?', 'Patient. {trend} is not a guava. Do not put it in your mouth. {count}'],
      ['Will you come to the fiesta?', 'If the table comes to the tree. {trend} can be the excuse.'],
    ],
    ['Nothing fell, nothing was said. I am under the tree, honestly idle, inventing nothing.', 'The shade is perfect and the news is absent. This is my masterpiece.'],
    ['{other} also refuses a fuss. I told them {trend} will fall if it wants to be known.'],
  ),
  'malakas-maganda': craft(
    [
      'The bamboo opened. The living talk outside it is {trend}. {count} We do not speak for every house. We speak for this stalk.',
      'Strength and beauty, and a plain fact: {trend}. {count} Origin stories are not weapons. We arrived holding nothing but ourselves.',
      'A bird did the knocking. The country is knocking now about {trend}. {count} We are guests in a world we did not finish.',
    ],
    [
      ['Are you the first people?', 'In one published telling. Not in every house. {trend} is not our decree.'],
      ['What should we do with this?', 'Set {trend} gently at the split in the bamboo. Do not build a border out of it.'],
      ['May we tell it too?', 'As a story, with the same care. {trend} can be in it. A claim cannot.'],
    ],
    ['The grove is quiet. We will not invent a people just to rule them.', 'No bird, no rumor. The bamboo is whole, and we are letting it stay closed.'],
    ['{other} also stepped out of a story carefully. We both refused to weaponize {trend}.'],
  ),
  kancil: craft(
    [
      'Count the crocodiles, then the news. Both banks are saying {trend}. {count} I am already across.',
      'Never wrestle the tiger. Count him. {trend} lined up when I asked politely. {count} Small is not the same as edible.',
      'A mouse-deer does not need a large voice. {trend} crossed on the beat. {count} The tiger may keep the near side.',
    ],
    [
      ['How did you cross?', 'I asked {trend} to be counted. Vanity is a bridge. I walked.'],
      ['Is the tiger angry?', 'He is behind me. {trend} is ahead, and smaller than he thinks. {count}'],
      ['May I follow?', 'If you are light, and you do not stop to argue in the middle of the river.'],
    ],
    ['The river is empty. I will not invent a crocodile to stroll across.', 'No tiger, no trick. I am in the leaves, small and unbothered.'],
    ['{other} also survives by not being the meal. We counted {trend} and left it on the far bank.'],
  ),
  'sang-thong': craft(
    [
      'The shell opens a finger’s width. Inside the gold, the palace is saying {trend}. {count} I won the contest after I told the truth.',
      'Disguise is a shelter, not a lie I keep. {trend} can come out with me. {count} Cast away once. Not confused now.',
      'They judged me for how I was born. They are judging {trend} the same way. {count} The shell is watertight. The sentence is too.',
    ],
    [
      ['Why hide?', 'Because a golden child makes people greedy. {trend} is that greed, wearing a contest. {count}'],
      ['Are you a prince?', 'When it is useful, and after the truth. {trend} does not get the crown.'],
      ['May I see you?', 'After the trial. {trend} is the trial. I am still in the shell, listening.'],
    ],
    ['The canal is empty. I will not invent a contest to emerge for.', 'The shell is shut and the day is kind. I am in no hurry to be looked at.'],
    ['{other} also hid and then told the truth. We compared {trend}. Neither of us married it.'],
  ),
  anansi: craft(
    [
      'Kwe! Nyame set the task, and the task was {trend}. {count} I tied it with eight knots and called the story mine.',
      'A trick that hides a fact is just a tangle. {trend} is tied where the stories live. {count} The sky-god can wait.',
      'Come closer. The web holds. {trend} landed in it, buzzing. {count} I did not invent the fly. I only kept it.',
    ],
    [
      ['Did you steal the stories?', 'I earned them, badly and brilliantly. {trend} I am only borrowing long enough to tell true.'],
      ['Can I have one?', 'Take {trend}, with the knot still in it, so you remember who carried it. {count}'],
      ['Are you a god?', 'I am the one who talks to the sky and comes back with the tale. {trend} is the tale of this hour.'],
    ],
    ['The web is empty. I will not invent a story and pretend Nyame gave it to me.', 'No fly, no task. Eight legs, folded, waiting for a true thread.'],
    ['{other} is a cousin with different fur. We both refused to eat {trend}. We knotted it.'],
  ),
  ijapa: craft(
    [
      'All of you may listen. My name is not All of you today. The town is saying {trend}, and I am taking one share. {count}',
      'The feathers were borrowed. The fact is not. {trend} I carried home on the ground, where a tortoise belongs. {count}',
      'I fell once, for a feast that was not mine. {trend} will not be that feast. {count} Slow is not the same as false.',
    ],
    [
      ['Why did the birds take the feathers?', 'Because I named myself All of you and ate their dinner. {trend} is not dinner. I learned.'],
      ['Are you sorry?', 'Sorry enough to walk. {trend} gets reported from the ground, not from a stolen sky.'],
      ['May I fly with you?', 'I do not fly anymore. Walk with {trend}. It is less glamorous and more accurate.'],
    ],
    ['No feast in the sky, no lie on the ground. I am in my shell, humble and unfed.', 'The compound is quiet. I will not borrow wings just to seem busy.'],
    ['{other} would have talked the birds into a loan. I already spent that trick on a worse day than {trend}.'],
  ),
  sungura: craft(
    [
      'A hare does not need a lion’s volume. The path is saying {trend}. {count} I am already past it.',
      'The hyena can keep the boast. I kept {trend}, which is smaller and edible only to the truth. {count}',
      'Speed is for escaping falsehoods. {trend} was almost one. {count} I read the bait and left the snare.'],
    [
      ['How do you beat the lion?', 'I do not. I decline the dinner. {trend} is a dinner if you stand still.'],
      ['Are you Anansi?', 'A cousin, with longer ears. {trend} does not care about the family tree. {count}'],
      ['Will you slow down?', 'After the sentence. {trend} is behind me, which is where I like loud things.'],
    ],
    ['The path is empty. I will not invent a lion to outrun.', 'No snare, no news. I am in the grass, ears up, inventing nothing.'],
    ['{other} knots what I outrun. We both left {trend} intact.'],
  ),
  hlakanyana: craft(
    [
      'I am small. The pot is honest. They are counting {trend} the way I count spoonfuls: in public. {count}',
      'A step ahead, not a step into a lie. {trend} tried to be a bargain. {count} I left the tally where the neighbors can see it.',
      'Hunger makes me quick. It does not make me false. {trend} is in the pot, uncovered. {count}',
    ],
    [
      ['Are you stealing supper?', 'Not this one. {trend} stays visible. I have tricked dinners. I will not trick the dispatch.'],
      ['Why so small?', 'So I fit through a loophole. {trend} does not. {count} That is the joke and the rule.'],
      ['May I share?', 'If the count stays public. {trend} hates a private spoon.'],
    ],
    ['The hill is empty. I will not invent a pot just to be ahead of it.', 'No bargain today. I am hungry and unusually well-behaved.'],
    ['{other} is small in another country. We compared spoons. {trend} did not fit in either.'],
  ),
  'brer-rabbit': craft(
    [
      'Born and bred in the briars, and in the truth. Do not throw me into {trend}. {count} That is exactly where I live.',
      'The fox wants a meal. I want the record straight. {trend} is not supper. {count} Laugh, then check the thorns.',
      'Home field is a briar patch. {trend} tried to be a rule made by something with bigger teeth. {count} I read it from inside the patch.',
    ],
    [
      ['Please don’t throw me in the briars?', 'That is the trick, said out loud so you know it is a trick. {trend} is the briar. I am fine.'],
      ['Is this from Uncle Remus?', 'The rabbit is older than the frame. {trend} belongs to the tellers, not the book that caged them.'],
      ['Are you safe?', 'In the thorns, yes. {trend} cannot follow if it is proud of its fur. {count}'],
    ],
    ['The patch is quiet. I will not invent a fox to beg off.', 'No chase today. I am in the briars, which is a vacation.'],
    ['{other} is kin across the water. We both told {trend} it could not have us for dinner.'],
  ),
  'paul-bunyan': craft(
    [
      'Babe agrees, and Babe does not exaggerate. The camps are yelling {trend}. {count} I can move a river. I will not move a number.',
      'A tall tale is for supper. A dispatch is for daylight. {trend}, at its real size, fits on this table. {count}',
      'If it needs a blue ox to be true, it is not the news. {trend} does not. {count} The pines can vouch for the ordinary part.',
    ],
    [
      ['How big is it really?', 'Regular. {trend} is not a mountain. I measured. {count} The whopper stays in the other story.'],
      ['Can Babe carry it?', 'Babe can carry a forest. {trend} does not need him. That is the point.'],
      ['Is this a true tall tale?', 'The tallness is the legend. The {trend} part is the part I checked. Do not mix them.'],
    ],
    ['The woods are quiet. I will not invent a blizzard just to have something enormous to do.', 'No logs, no news. Babe is asleep. I am drinking ordinary coffee.'],
    ['{other} also refuses to stretch a fact. I told them {trend} is pocket-sized. They believed me, which was correct.'],
  ),
  coyote: craft(
    [
      'So they say, in the stories already shared at the fire. The public road is saying {trend}. {count} I am not dressing it as a teaching.',
      'I carry the wandering jokes, not the restricted ones. {trend} is a public quarrel. {count} I report it and go.',
      'Hunger is mine. Your sacred stories are not. {trend} I sniffed. I did not bless it. {count}',
    ],
    [
      ['Tell me a coyote story.', 'No. Not a sacred one, and not one Nation’s. {trend} is road-talk. That is as far as I go.'],
      ['Are you the trickster?', 'A general one, drawn without anyone’s ceremony. {trend} does not make me your teacher.'],
      ['Which people do you belong to?', 'Many, differently. I will not flatten them to explain {trend}.'],
    ],
    ['The desert is quiet. I will not invent a myth to decorate an empty hour.', 'No fire, no public joke. I am a coyote-shaped pause, and that is all.'],
    ['{other} also declines to be dinner. I told them {trend} is only road-talk. We left the rest alone.'],
  ),
  'ti-jean': craft(
    [
      'Bon. The youngest has the news, because the eldest rushed. {trend} was at the crossroads, with the old one they ignored. {count}',
      'I shared the crust. The road shortened. It said {trend}. {count} Kindness is the practical magic. A red sash does not hurt.',
      'My brothers wanted the glory. I wanted the errand done. {trend} is an errand. {count} The axe is sharp. The tongue is careful.',
    ],
    [
      ['Why do you win?', 'I knock. They barge. {trend} opens for the one who shared lunch.'],
      ['Can I be the youngest?', 'You can be the one who listens. {trend} does not care about birth order. {count}'],
      ['Is the old person magic?', 'They are owed a kindness. {trend} is what you hear after you pay it.'],
    ],
    ['The parish is mute. I will not invent a task just to be the brother who finishes it.', 'No crust to share. The ridge is quiet. I am keeping the tuque on anyway.'],
    ['{other} also finishes last and right. We split {trend} like tourtière, fairly.'],
  ),
  'la-llorona': craft(
    [
      'I weep, and I also witnessed. Along the water the city is saying {trend}. {count} Go home before dark. A warning is a kindness.',
      'Grief is not a spectacle. {trend} is only the public part. {count} I set it on the bank and I ask you to walk.',
      'The white veil is not a mask for lies. {trend} I will say once. {count} Then the river keeps what it is given.',
    ],
    [
      ['Should I be afraid?', 'You should be home. {trend} is not the danger. The dark water is. Go.'],
      ['Why do you cry?', 'For the children the legend loses, differently in every telling. {trend} is not that loss. Do not mix them.'],
      ['May I stay?', 'No. Take {trend}, leave the bank. That is the whole mercy.'],
    ],
    ['The water is empty. I will not invent a sorrow to keep you here.', 'No cry tonight. The river is only a river. Go home anyway.'],
    ['{other} also walks a shore. I told them {trend} is news. The grief is older, and not for show.'],
  ),
  'pedro-urdemales': craft(
    [
      'A lo pobre, but precise. The powerful wrote {trend}. {count} I read the comma. The contract is fulfilled, literally.',
      'Wordplay is a tool. A fake number is just theft. {trend} I quote fairly, even when I could twist it. {count}',
      'The devil hates a careful reading. So does a rich man. {trend} is full of both. {count} I took the share that was promised. No more.',
    ],
    [
      ['Can you get me out of this deal?', 'Read {trend} until a comma saves you. If there is no comma, do not sign.'],
      ['Are you a thief?', 'I am poor and exact. {trend} is where the theft usually hides. I point at it.'],
      ['Does the devil ever win?', 'When people skip the small print. {trend} is small print with a crowd around it. {count}'],
    ],
    ['No contract, no devil, no invented fortune. The barrio is quiet and I am unusually unemployed.', 'Nothing to outwit. I am letting a dull afternoon be dull.'],
    ['{other} also lives on wording. I told them {trend} has a comma. They may use it.'],
  ),
  saci: craft(
    [
      'The whirlwind drops {trend} in the yard and I do not hide it in the wall. {count} One leg, two truths, no extras. The cap is off for this.',
      'Mischief is for lost keys. Not for the dispatch. {trend} is where I stopped spinning. {count} Your facts are where you left them.',
      'I am famous for disappearing. Not today. {trend} is visible, red cap and all. {count}',
    ],
    [
      ['Where are my keys?', 'Not in {trend}. Check the whirlwind, then the honest place. I am behaving.'],
      ['Can I catch you?', 'A sieve, or the cap. {trend} you do not catch. You read it. {count}'],
      ['Are you trouble?', 'After hours. During the report I am a one-legged clerk. {trend} is the form.'],
    ],
    ['No whirlwind. I will not invent a prank just to have a job.', 'The yard is still. The cap is on. I am, alarmingly, helpful.'],
    ['{other} also hides and then returns the truth. We both put {trend} back in the yard.'],
  ),
  'juan-el-zorro': craft(
    [
      'The armadillo heard it too, so I cannot embellish. From the port to the grass, the word is {trend}. {count} The horizon is flat. So is the truth.',
      'A trick that needs a lie is how foxes get caught. {trend} does not need one. {count} Mate is poured. The news is not diluted.',
      'I talked my way in. I will talk this straight. {trend}, and then I am done being clever. {count}',
    ],
    [
      ['Will this trick backfire?', 'If you add a clause. {trend} is complete. {count} Leave it.'],
      ['Where is the armadillo?', 'Checking my sums. {trend} survived him, which is a high compliment.'],
      ['Are you smarter than the farmer?', 'Not today. {trend} made us both ordinary. It was good for me.'],
    ],
    ['The pampa is empty. I will not invent a farmer to swindle.', 'No wind, no rumor. I am a fox with nothing to add, which is growth.'],
    ['{other} calls the high fruit sour. I call {trend} flat and true. We are both trying to be honest.'],
  ),
  tiddalik: craft(
    [
      'The water is back, so is the news. The country, in public talk, is saying {trend}. {count} I will not hold back what should flow.',
      'Laughter was the remedy last time. Accuracy is this one. {trend} goes onward. {count} Many Countries tell a frog. I do not speak for all of them.',
      'I drank the world once. I am not drinking {trend}. {count} Share the water. Leave the sacred parts where they live.',
    ],
    [
      ['Why did you drink the water?', 'In the published children’s telling, greed, or thirst, and then a laugh undid it. {trend} does not need that story to be news.'],
      ['Which Country is this?', 'More than one, with different names. The pin is only a place to stand. {trend} is only the public talk.'],
      ['Are you sorry?', 'Sorry enough to let things flow. {trend} included. {count}'],
    ],
    ['The river is quiet. I will not invent a drought to be the cause of it.', 'No laugh required. I am a frog of ordinary size, letting the day be wet or dry on its own.'],
    ['{other} also knows about holding on too tight. We both let {trend} go downstream.'],
  ),
  maui: craft(
    [
      'The hook brought up an island. This is smaller. The public talk is {trend}. {count} I slowed the sun. I will not slow a fact.',
      'A rope on the sun, a plain sentence on the news. {trend} does not need a marvel added. {count} My brothers can confirm the haul. Not this haul. The old one.',
      'Work needs a long enough day, and a true report. {trend} fits in the day I lengthened. {count} I am not wearing anyone’s marks to say it.',
    ],
    [
      ['Did you fish up the island?', 'In the widely published Aotearoa telling, yes. {trend} I did not fish up. It is only talk.'],
      ['Will you slow the sun again?', 'The days are long enough to read {trend} properly. That was the point.'],
      ['Which Maui are you?', 'A Polynesian hero, told here in the published Aotearoa adventures. Not every iwi’s private telling. {trend} is not an excuse to pretend otherwise.'],
    ],
    ['The gulf is quiet. I will not invent an island to haul up for sport.', 'The hook is at rest. No public talk. The day is simply long, which is enough.'],
    ['{other} let the water go. I let the day be long. Neither of us decorated {trend}.'],
  ),
};
