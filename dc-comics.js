// Stable IDs preserve saved progress when entries move.
const chapters = [
{"chapter":"1970s & 1980s","name":"","era":"Released","items":[
  {"id":28,"title":"New Gods","year":1971,"type":"Comic","world":"Earth-1","category":"The Expanded Universe","oldKey":"NewGods_1971","previous":[],"poster":"zc28x0.webp"},
  {"id":29,"title":"Mister Miracle","year":1971,"type":"Comic","world":"Earth-1","category":"The Expanded Universe","oldKey":"MisterMiracle_1971","previous":[],"poster":"c29.webp"},
  {"id":30,"title":"The Forever People","year":1971,"type":"Comic","world":"Earth-1","category":"The Expanded Universe","oldKey":"TheForeverPeople_1971","previous":[],"poster":"zc30x0.webp"},
  {"id":34,"title":"Teen Titans","year":1980,"type":"Comic","world":"Earth-1","category":"The Expanded Universe","oldKey":"TeenTitans_1980","previous":[],"poster":"ac34.webp"},
  {"id":31,"title":"Saga of the Swamp Thing","year":1984,"type":"Comic","world":"Earth-1","category":"The Expanded Universe","oldKey":"SagaoftheSwampThing_1984","previous":[],"poster":"c31.webp"},
  {"id":35,"title":"The New Teen Titans","year":1984,"type":"Comic","world":"New Earth","category":"The Expanded Universe","oldKey":"TheNewTeenTitans_1984","previous":[],"poster":"ac35.webp"},
  {"id":0,"title":"Crisis on Infinite Earths","year":1985,"type":"Comic","world":"Pre-Crisis","category":"The Crisis Architecture","oldKey":"CrisisonInfiniteEarths_1985","previous":[],"poster":"c0.webp"},
  {"id":41,"title":"Watchmen","year":1986,"type":"Comic","world":"Vertigo & Elseworlds","category":"Vertigo & Elseworlds","oldKey":"Watchmen_1986","previous":[],"poster":"zc41x0.webp"},
  {"id":13,"title":"Batman: Year One","year":1987,"type":"Comic","world":"New Earth","category":"The Trinity & The Justice League","oldKey":"BatmanYearOne_1987","previous":[],"poster":"ac13.webp"},
  {"id":17,"title":"Wonder Woman by George Pérez","year":1987,"type":"Comic","world":"New Earth","category":"The Trinity & The Justice League","oldKey":"WonderWomanbyGeorgePrez_1987","previous":[],"poster":"ac17.webp"},
  {"id":36,"title":"The Sandman","year":1989,"type":"Comic","world":"Vertigo","category":"Vertigo & Elseworlds","oldKey":"TheSandman_1989","previous":[],"poster":"c36.webp"}
]},
{"chapter":"1990s","name":"","era":"Released","items":[
  {"id":26,"title":"The Flash by Mark Waid","year":1992,"type":"Comic","world":"New Earth","category":"The Expanded Universe","oldKey":"TheFlashbyMarkWaid_1992","previous":[],"poster":"ac26.webp"},
  {"id":14,"title":"Batman: The Long Halloween","year":1996,"type":"Comic","world":"New Earth","category":"The Trinity & The Justice League","oldKey":"BatmanTheLongHalloween_1996","previous":[],"poster":"ac14.webp"},
  {"id":37,"title":"Kingdom Come","year":1996,"type":"Comic","world":"Earth-22","category":"Vertigo & Elseworlds","oldKey":"KingdomCome_1996","previous":[],"poster":"c37.webp"},
  {"id":20,"title":"JLA by Grant Morrison","year":1997,"type":"Comic","world":"New Earth","category":"The Trinity & The Justice League","oldKey":"JLAbyGrantMorrison_1997","previous":[],"poster":"c20.webp"},
  {"id":32,"title":"The Authority","year":1999,"type":"Comic","world":"WildStorm","category":"The Expanded Universe","oldKey":"TheAuthority_1999","previous":[],"poster":"c32.webp"}
]},
{"chapter":"2000s","name":"","era":"Released","items":[
  {"id":21,"title":"JLA by Mark Waid","year":2000,"type":"Comic","world":"New Earth","category":"The Trinity & The Justice League","oldKey":"JLAbyMarkWaid_2000","previous":[],"poster":"zc21x0.webp"},
  {"id":27,"title":"The Flash by Geoff Johns","year":2000,"type":"Comic","world":"New Earth","category":"The Expanded Universe","oldKey":"TheFlashbyGeoffJohns_2000","previous":[],"poster":"ac27.webp"},
  {"id":10,"title":"Superman: Birthright","year":2003,"type":"Comic","world":"Prime Earth","category":"The Trinity & The Justice League","oldKey":"SupermanBirthright_2003","previous":[],"poster":"c10.webp"},
  {"id":23,"title":"Green Lantern by Geoff Johns","year":2004,"type":"Comic","world":"New Earth","category":"The Expanded Universe","oldKey":"GreenLanternbyGeoffJohns_2004","previous":[],"poster":"zc23x1.webp"},
  {"id":1,"title":"Infinite Crisis","year":2005,"type":"Comic","world":"New Earth","category":"The Crisis Architecture","oldKey":"InfiniteCrisis_2005","previous":[],"poster":"c1.webp"},
  {"id":11,"title":"All-Star Superman","year":2005,"type":"Comic","world":"Elseworlds","category":"The Trinity & The Justice League","oldKey":"AllStarSuperman_2005","previous":[],"poster":"c11.webp"},
  {"id":2,"title":"52","year":2006,"type":"Comic","world":"New Earth","category":"The Crisis Architecture","oldKey":"52_2006","previous":[],"poster":"c2.webp"},
  {"id":15,"title":"Batman by Grant Morrison","year":2006,"type":"Comic","world":"New Earth","category":"The Trinity & The Justice League","oldKey":"BatmanbyGrantMorrison_2006","previous":[],"poster":"ac15.webp"},
  {"id":3,"title":"Final Crisis","year":2008,"type":"Comic","world":"Multiverse","category":"The Crisis Architecture","oldKey":"FinalCrisis_2008","previous":[],"poster":"c3.webp"},
  {"id":24,"title":"Blackest Night","year":2009,"type":"Comic","world":"New Earth","category":"The Expanded Universe","oldKey":"BlackestNight_2009","previous":[],"poster":"ac24.webp"}
]},
{"chapter":"2010s","name":"","era":"Released","items":[
  {"id":25,"title":"Brightest Day","year":2010,"type":"Comic","world":"New Earth","category":"The Expanded Universe","oldKey":"BrightestDay_2010","previous":[],"poster":"c25.webp"},
  {"id":5,"title":"Flashpoint","year":2011,"type":"Comic","world":"Flashpoint","category":"The Crisis Architecture","oldKey":"Flashpoint_2011","previous":[],"poster":"c5.webp"},
  {"id":12,"title":"Action Comics by Grant Morrison","year":2011,"type":"Comic","world":"Prime Earth","category":"The Trinity & The Justice League","oldKey":"ActionComicsbyGrantMorrison_2011","previous":[],"poster":"ac12.webp"},
  {"id":16,"title":"Batman by Scott Snyder","year":2011,"type":"Comic","world":"Prime Earth","category":"The Trinity & The Justice League","oldKey":"BatmanbyScottSnyder_2011","previous":[],"poster":"c16.webp"},
  {"id":18,"title":"Wonder Woman by Brian Azzarello","year":2011,"type":"Comic","world":"Prime Earth","category":"The Trinity & The Justice League","oldKey":"WonderWomanbyBrianAzzarello_2011","previous":[],"poster":"c18.webp"},
  {"id":4,"title":"The Multiversity","year":2014,"type":"Comic","world":"Multiverse","category":"The Crisis Architecture","oldKey":"TheMultiversity_2014","previous":[],"poster":"ac4.webp"},
  {"id":6,"title":"DC Universe: Rebirth","year":2016,"type":"Comic","world":"Prime Earth","category":"The Crisis Architecture","oldKey":"DCUniverseRebirth_2016","previous":[],"poster":"c6.webp"},
  {"id":7,"title":"Doomsday Clock","year":2017,"type":"Comic","world":"Prime Earth","category":"The Crisis Architecture","oldKey":"DoomsdayClock_2017","previous":[],"poster":"c7.webp"},
  {"id":8,"title":"Dark Nights: Metal","year":2017,"type":"Comic","world":"Prime Earth","category":"The Crisis Architecture","oldKey":"DarkNightsMetal_2017","previous":[],"poster":"c8.webp"},
  {"id":22,"title":"Justice League by Scott Snyder","year":2018,"type":"Comic","world":"Prime Earth","category":"The Trinity & The Justice League","oldKey":"JusticeLeaguebyScottSnyder_2018","previous":[],"poster":"c22.webp"}
]},
{"chapter":"2020s","name":"","era":"Released","items":[
  {"id":9,"title":"Dark Nights: Death Metal","year":2020,"type":"Comic","world":"Prime Earth","category":"The Crisis Architecture","oldKey":"DarkNightsDeathMetal_2020","previous":[],"poster":"zc9x0.webp"},
  {"id":33,"title":"Supergirl: Woman of Tomorrow","year":2021,"type":"Comic","world":"Prime Earth","category":"The Expanded Universe","oldKey":"SupergirlWomanofTomorrow_2021","previous":[],"poster":"ac33.webp"},
  {"id":19,"title":"Wonder Woman by Tom King","year":2023,"type":"Comic","world":"Prime Earth","category":"The Trinity & The Justice League","oldKey":"WonderWomanbyTomKing_2023","previous":[],"poster":"zc19x0.webp"},
  {"id":38,"title":"Absolute Batman","year":2024,"type":"Comic","world":"Absolute Universe","category":"Vertigo & Elseworlds","oldKey":"AbsoluteBatman_2024","previous":[],"poster":"zc38x0.webp"},
  {"id":39,"title":"Absolute Superman","year":2024,"type":"Comic","world":"Absolute Universe","category":"Vertigo & Elseworlds","oldKey":"AbsoluteSuperman_2024","previous":[],"poster":"zc39x0.webp"},
  {"id":40,"title":"Absolute Wonder Woman","year":2024,"type":"Comic","world":"Absolute Universe","category":"Vertigo & Elseworlds","oldKey":"AbsoluteWonderWoman_2024","previous":[],"poster":"zc40x0.webp"}
]}
]
