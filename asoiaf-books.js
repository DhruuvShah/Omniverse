// Stable IDs preserve saved progress when entries move.
const chapters = [
{"chapter":"The main novels","name":"A Song of Ice and Fire","era":"Released","items":[
  {"id":2,"title":"A Game of Thrones","year":1996,"type":"Novel","world":"House Stark","category":"The main novels","oldKey":"AGameofThrones_1996","previous":[],"poster":"b2.webp"},
  {"id":3,"title":"A Clash of Kings","year":1998,"type":"Novel","world":"House Baratheon","category":"The main novels","oldKey":"AClashofKings_1998","previous":[],"poster":"b3.webp"},
  {"id":4,"title":"A Storm of Swords","year":2000,"type":"Novel","world":"House Lannister","category":"The main novels","oldKey":"AStormofSwords_2000","previous":[],"poster":"b4.webp"},
  {"id":5,"title":"A Feast for Crows","year":2005,"type":"Novel","world":"House Martell","category":"The main novels","oldKey":"AFeastforCrows_2005","previous":[],"poster":"b5.webp"},
  {"id":6,"title":"A Dance with Dragons","year":2011,"type":"Novel","world":"House Targaryen","category":"The main novels","oldKey":"ADancewithDragons_2011","previous":[],"poster":"b6.webp"}
]},
{"chapter":"Dunk & Egg","name":"Novellas and adaptations","era":"Released","items":[
  {"id":1,"title":"A Knight of the Seven Kingdoms","year":2015,"type":"Novella Anthology","world":"House Targaryen","category":"Dunk & Egg","oldKey":"AKnightoftheSevenKingdoms_2015","previous":[],"note":"Read The Hedge Knight, The Sworn Sword and The Mystery Knight in that order.","poster":"b1.webp"},
  {"id":19,"title":"The Hedge Knight","year":2010,"type":"Graphic Novel","world":"House Targaryen","category":"Dunk & Egg","oldKey":"TheHedgeKnight_2010","previous":[],"poster":"zb19x0.webp"},
  {"id":20,"title":"The Sworn Sword","year":2015,"type":"Graphic Novel","world":"House Targaryen","category":"Dunk & Egg","oldKey":"TheSwornSword_2015","previous":[],"poster":"zb20x0.webp"},
  {"id":21,"title":"The Mystery Knight","year":2019,"type":"Graphic Novel","world":"House Targaryen","category":"Dunk & Egg","oldKey":"TheMysteryKnight_2019","previous":[],"poster":"b21.webp"}
]},
{"chapter":"Histories and maps","name":"","era":"Released","items":[
  {"id":0,"title":"Fire & Blood","year":2018,"type":"History","world":"House Targaryen","category":"Histories and maps","oldKey":"FireBlood_2018","previous":[],"poster":"b0.webp"},
  {"id":10,"title":"The Rise of the Dragon","year":2022,"type":"Illustrated Companion","world":"House Targaryen","category":"Histories and maps","oldKey":"TheRiseoftheDragon_2022","previous":[],"poster":"b10.webp"},
  {"id":9,"title":"The World of Ice & Fire","year":2014,"type":"Encyclopedia","world":"Known World","category":"Histories and maps","oldKey":"TheWorldofIceFire_2014","previous":[],"poster":"b9.webp"},
  {"id":15,"title":"The Lands of Ice and Fire","year":2012,"type":"Reference / Maps","world":"Known World","category":"Histories and maps","oldKey":"TheLandsofIceandFire_2012","previous":[],"poster":"b15.webp"}
]},
{"chapter":"Companions","name":"","era":"Released","items":[
  {"id":12,"title":"Blood of the Dragon","year":1996,"type":"Novella","world":"House Targaryen","category":"Companions","oldKey":"BloodoftheDragon_1996","previous":[],"note":"An excerpt from the main novels. Skip it if you have already read those chapters.","poster":"b2.webp"},
  {"id":13,"title":"Path of the Dragon","year":2000,"type":"Novella","world":"House Targaryen","category":"Companions","oldKey":"PathoftheDragon_2000","previous":[],"note":"An excerpt from the main novels. Skip it if you have already read those chapters.","poster":"b4.webp"},
  {"id":14,"title":"Arms of the Kraken","year":2002,"type":"Novella","world":"House Greyjoy","category":"Companions","oldKey":"ArmsoftheKraken_2002","previous":[],"note":"An excerpt from the main novels. Skip it if you have already read those chapters.","poster":"b5.webp"},
  {"id":16,"title":"The Wit & Wisdom of Tyrion Lannister","year":2013,"type":"Quote Collection","world":"House Lannister","category":"Companions","oldKey":"TheWitWisdomofTyrionLannister_2013","previous":[],"poster":"b16.webp"},
  {"id":17,"title":"A Game of Thrones: The Graphic Novel","year":2012,"type":"Graphic Novel","world":"House Stark","category":"Companions","oldKey":"AGameofThronesTheGraphicNovel_2012","previous":[],"poster":"b17.webp"},
  {"id":18,"title":"A Clash of Kings: The Graphic Novel","year":2017,"type":"Graphic Novel","world":"House Baratheon","category":"Companions","oldKey":"AClashofKingsTheGraphicNovel_2017","previous":[],"poster":"zb18x0.webp"}
]},
{"chapter":"Unpublished","name":"","era":"Upcoming","items":[
  {"id":7,"title":"The Winds of Winter","year":"TBA","type":"Upcoming Novel","world":"House Stark","category":"Unpublished","oldKey":"TheWindsofWinter_Unannounced","previous":[]},
  {"id":8,"title":"A Dream of Spring","year":"TBA","type":"Upcoming Novel","world":"House Stark","category":"Unpublished","oldKey":"ADreamofSpring_Unannounced","previous":[]},
  {"id":11,"title":"Fire & Blood Volume 2","year":"TBA","type":"Announced Novel","world":"House Targaryen","category":"Unpublished","oldKey":"FireBloodVolume2_Unannounced","previous":[]},
  {"id":22,"title":"The She-Wolves of Winterfell","year":"TBA","type":"Announced Novella","world":"House Stark","category":"Unpublished","oldKey":"TheSheWolvesofWinterfell_Unannounced","previous":[]}
]}
]
