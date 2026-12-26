// Stable IDs preserve saved progress when entries move.
const chapters = [
{"chapter":"1970s & 1980s","name":"","era":"Released","items":[
  {"id":19,"title":"Tomb of Dracula","year":1972,"type":"Comic","world":"Earth-616","category":"Street-Level & Supernatural","oldKey":"TombofDracula_1972","previous":[],"poster":"zm19x0.webp"},
  {"id":8,"title":"Shang-Chi: Master of Kung Fu","year":1973,"type":"Comic","world":"Earth-616","category":"The New Champions","oldKey":"ShangChiMasterofKungFu_1973","previous":[],"poster":"zm8x0.webp"},
  {"id":21,"title":"The Dark Phoenix Saga","year":1980,"type":"Comic","world":"Earth-616","category":"Mutants: X-Men Saga","oldKey":"TheDarkPhoenixSaga_1980","previous":[],"poster":"m21.webp"},
  {"id":22,"title":"Days of Future Past","year":1981,"type":"Comic","world":"Earth-616","category":"Mutants: X-Men Saga","oldKey":"DaysofFuturePast_1981","previous":[],"poster":"am22.webp"},
  {"id":18,"title":"Daredevil: Born Again","year":1986,"type":"Comic","world":"Earth-616","category":"Street-Level & Supernatural","oldKey":"DaredevilBornAgain_1986","previous":[],"poster":"m18.webp"}
]},
{"chapter":"1990s","name":"","era":"Released","items":[
  {"id":9,"title":"The Infinity Gauntlet","year":1991,"type":"Comic","world":"Earth-616","category":"Cosmic & Multiverse","oldKey":"TheInfinityGauntlet_1991","previous":[],"poster":"m9.webp"},
  {"id":17,"title":"Venom: Lethal Protector","year":1993,"type":"Comic","world":"Earth-616","category":"Spider-Man & Web of Life","oldKey":"VenomLethalProtector_1993","previous":[],"poster":"zm17x1.webp"}
]},
{"chapter":"2000s","name":"","era":"Released","items":[
  {"id":15,"title":"Ultimate Spider-Man","year":2000,"type":"Comic","world":"Earth-1610","category":"Spider-Man & Web of Life","oldKey":"UltimateSpiderMan_2000","previous":[],"poster":"am15.webp"},
  {"id":20,"title":"The Punisher: Welcome Back, Frank","year":2000,"type":"Comic","world":"Earth-616","category":"Street-Level & Supernatural","oldKey":"ThePunisherWelcomeBackFrank_2000","previous":[],"poster":"zm20x0.webp"},
  {"id":0,"title":"Iron Man: Extremis","year":2005,"type":"Comic","world":"Earth-616","category":"The Foundations","oldKey":"IronManExtremis_2005","previous":[],"poster":"m0.webp"},
  {"id":1,"title":"Captain America: The Winter Soldier","year":2005,"type":"Comic","world":"Earth-616","category":"The Foundations","oldKey":"CaptainAmericaTheWinterSoldier_2005","previous":[],"poster":"zm1x0.webp"},
  {"id":5,"title":"Planet Hulk","year":2006,"type":"Comic","world":"Earth-616","category":"The Foundations","oldKey":"PlanetHulkWorldWarHulk_2006","previous":[],"poster":"m5.webp"},
  {"id":10,"title":"Annihilation","year":2006,"type":"Comic","world":"Earth-616","category":"Cosmic & Multiverse","oldKey":"Annihilation_2006","previous":[],"poster":"am10.webp"},
  {"id":25,"title":"Civil War","year":2006,"type":"Comic","world":"Earth-616","category":"Major Crossover Events","oldKey":"CivilWar_2006","previous":[],"poster":"m25.webp"},
  {"id":31,"title":"World War Hulk","year":2007,"type":"Comic","world":"Major Crossover Events","category":"Major Crossover Events","oldKey":"PlanetHulkWorldWarHulk_2006","previous":[],"poster":"zm31x1.webp"},
  {"id":24,"title":"Secret Invasion","year":2008,"type":"Comic","world":"Earth-616","category":"Major Crossover Events","oldKey":"SecretInvasion_2008","previous":[],"poster":"m24.webp"},
  {"id":11,"title":"Fantastic Four by Jonathan Hickman","year":2009,"type":"Comic","world":"Earth-616","category":"Cosmic & Multiverse","oldKey":"FantasticFourbyJonathanHickman_2009","previous":[],"poster":"zm11x0.webp"}
]},
{"chapter":"2010s","name":"","era":"Released","items":[
  {"id":4,"title":"Black Widow: The Name of the Rose","year":2010,"type":"Comic","world":"Earth-616","category":"The Foundations","oldKey":"BlackWidowTheNameoftheRose_2010","previous":[],"poster":"zm4x1.webp"},
  {"id":2,"title":"Thor: The God Butcher","year":2012,"type":"Comic","world":"Earth-616","category":"The Foundations","oldKey":"ThorTheGodButcher_2012","previous":[],"poster":"am2.webp"},
  {"id":3,"title":"Hawkeye: My Life as a Weapon","year":2012,"type":"Comic","world":"Earth-616","category":"The Foundations","oldKey":"HawkeyeMyLifeasaWeapon_2012","previous":[],"poster":"m3.webp"},
  {"id":12,"title":"Avengers / New Avengers by Hickman","year":2012,"type":"Comic","world":"Earth-616","category":"Cosmic & Multiverse","oldKey":"AvengersNewAvengersbyHickman_2012","previous":[],"note":"Alternate Avengers and New Avengers by publication date through Infinity, then continue into Time Runs Out.","poster":"m12.webp"},
  {"id":27,"title":"Fury's Big Week","year":2012,"type":"Comic","world":"Earth-616","category":"MCU Tie-In Comics","oldKey":"FurysBigWeek_2012","previous":[],"poster":"m27.webp"},
  {"id":6,"title":"Ms. Marvel: No Normal","year":2014,"type":"Comic","world":"Earth-616","category":"The New Champions","oldKey":"MsMarvelNoNormal_2014","previous":[],"poster":"m6.webp"},
  {"id":7,"title":"Moon Knight: From the Dead","year":2014,"type":"Comic","world":"Earth-616","category":"The New Champions","oldKey":"MoonKnightFromtheDead_2014","previous":[],"poster":"m7.webp"},
  {"id":16,"title":"Spider-Verse","year":2014,"type":"Comic","world":"Earth-616","category":"Spider-Man & Web of Life","oldKey":"SpiderVerse_2014","previous":[],"poster":"m16.webp"},
  {"id":26,"title":"Time Runs Out","year":2014,"type":"Comic","world":"Earth-616","category":"Major Crossover Events","oldKey":"TimeRunsOut_2014","previous":[],"poster":"m26.webp"},
  {"id":13,"title":"Secret Wars (2015)","year":2015,"type":"Comic","world":"Earth-616","category":"Cosmic & Multiverse","oldKey":"SecretWars2015_2015","previous":[],"poster":"m13.webp"},
  {"id":28,"title":"Doctor Strange Prelude","year":2016,"type":"Comic","world":"Earth-616","category":"MCU Tie-In Comics","oldKey":"DoctorStrangePrelude_2016","previous":[],"poster":"am28.webp"},
  {"id":30,"title":"Infinity War Prelude","year":2018,"type":"Comic","world":"Earth-616","category":"MCU Tie-In Comics","oldKey":"InfinityWarPrelude_2018","previous":[],"poster":"am30.webp"},
  {"id":23,"title":"House of X / Powers of X","year":2019,"type":"Comic","world":"Earth-616","category":"Mutants: X-Men Saga","oldKey":"HouseofXPowersofX_2019","previous":[],"poster":"m23.webp"}
]},
{"chapter":"2020s","name":"","era":"Released","items":[
  {"id":29,"title":"Black Widow Prelude","year":2020,"type":"Comic","world":"Earth-616","category":"MCU Tie-In Comics","oldKey":"BlackWidowPrelude_2020","previous":[],"poster":"zm29x0.webp"},
  {"id":14,"title":"Kang the Conqueror","year":2021,"type":"Comic","world":"Earth-616","category":"Cosmic & Multiverse","oldKey":"KangtheConqueror_2021","previous":[],"poster":"m14.webp"}
]}
]
