/* ============================================================
   FitPlan — app.js
   ============================================================
   📌 OPSÆTNING — ExerciseDB GIF-integration (valgfri)
   ──────────────────────────────────────────────────────────
   1. Gå til: https://rapidapi.com/justin-WFnsXH_t6/api/exercisedb
   2. Klik "Subscribe to Test" → vælg GRATIS plan (Basic)
   3. Kopiér værdien fra feltet "X-RapidAPI-Key"
   4. Indsæt nøglen nedenfor i stedet for 'DIN_API_NØGLE_HER'
   5. Gem filen og genindlæs siden i browseren

   ⚠️  Appen fungerer fuldt ud uden nøgle — emoji-placeholders
       vises i stedet for animerede GIFs.
   ============================================================ */

const RAPIDAPI_KEY  = 'DIN_API_NØGLE_HER';
const RAPIDAPI_HOST = 'exercisedb.p.rapidapi.com';

/* ============================================================
   ØVELSESDATABASE  (200 + øvelser)
   ============================================================ */
const EXERCISES = [

/* ── BRYST ──────────────────────────────────────────────── */
{id:'bench_bar',navn:'Bænkpres (vægtstang)',engelsk:'barbell bench press',kategori:'Bryst',primær:'Bryst',sekundære:['Triceps','Forreste skulder'],udstyr:'Vægtstang',sværhed:2,ikon:'🏋️',
beskrivelse:['Læg dig fladt på bænken. Grib stangen lidt bredere end skulderbredde.','Spænd kerne og skulderblad. Hold fødderne fladt i gulvet.','Sænk stangen kontrolleret til midten af brystet; albuer 45° fra kroppen.','Pres stangen eksplosivt op til startposition mens du puster ud.'],
tips:'Forestil dig at "bøje" stangen udad for bedre brystaktivering. Hold ryggen flad.',
fejl:'Undgå at løfte balderne fra bænken og lad ikke albuerne flare 90° ud.'},

{id:'bench_db',navn:'Bænkpres (håndvægt)',engelsk:'dumbbell bench press',kategori:'Bryst',primær:'Bryst',sekundære:['Triceps','Forreste skulder'],udstyr:'Håndvægt',sværhed:2,ikon:'💪',
beskrivelse:['Læg dig på bænk med en håndvægt i hver hånd ved skuldrene.','Pres håndvægtene op og lad dem mødes øverst uden at støde mod hinanden.','Sænk kontrolleret til brystniveau med let bøjede albuer.','Pres op igen og spænd brystet i toppen.'],
tips:'Håndvægte giver større bevægeudslag end vægtstang. Udnyt det.',
fejl:'Lad ikke håndvægtene dreje indad i bunden — hold neutrale håndled.'},

{id:'incline_bench',navn:'Incline bænkpres',engelsk:'incline barbell bench press',kategori:'Bryst',primær:'Bryst',sekundære:['Forreste skulder','Triceps'],udstyr:'Vægtstang',sværhed:2,ikon:'🏋️',
beskrivelse:['Sæt bænken til 30–45°. Grib stangen skulderbredde.','Sænk stangen til øverste del af brystet (nøglebenet).','Hold albuerne ~45° og pres stangen op.'],
tips:'30° hældning aktiverer øverste bryst uden at overbelaste skuldrene.',
fejl:'For stor hældning (>45°) skifter fokus til skulder.'},

{id:'decline_bench',navn:'Decline bænkpres',engelsk:'decline barbell bench press',kategori:'Bryst',primær:'Bryst',sekundære:['Triceps'],udstyr:'Vægtstang',sværhed:2,ikon:'🏋️',
beskrivelse:['Sæt bænken til −15°. Fastspænd benene i holderne.','Grib stangen lidt bredere end skulderbredde.','Sænk til nedre del af brystet og pres op.'],
tips:'Aktiverer nedre bryst effektivt. Brug spot ved tunge løft.',
fejl:'Undgå at dreje nakken; hold øjnene mod stangen.'},

{id:'pec_deck',navn:'Butterfly / Peck Deck',engelsk:'pec deck fly',kategori:'Bryst',primær:'Bryst',sekundære:[],udstyr:'Maskine',sværhed:1,ikon:'🦋',
beskrivelse:['Sid i maskinen, ryg flad mod pad. Justér sædet så albuerne er i skulderhøjde.','Bring armene fremad og klem brystet i slutpositionen.','Vend langsomt tilbage til startposition med kontrol.'],
tips:'Klem brystet aktivt i slutpositionen for 1 sekund.',
fejl:'Undgå at bruge momentum — langsomt og kontrolleret.'},

{id:'cable_crossover',navn:'Kabel crossover',engelsk:'cable crossover',kategori:'Bryst',primær:'Bryst',sekundære:['Forreste skulder'],udstyr:'Kabel',sværhed:2,ikon:'🔗',
beskrivelse:['Stå midt i kabelmaskinen. Sæt kabler i topposition.','Lean let fremover. Træk kablerne ned og frem i en bue.','Klem brystet i slutposition og vend kontrolleret tilbage.'],
tips:'Forestil dig at omfavne et stort træ — rund bevægelse.',
fejl:'Brug ikke for tung vægt — fokuser på stræk og kontraktion.'},

{id:'pushup',navn:'Push-ups',engelsk:'push up',kategori:'Bryst',primær:'Bryst',sekundære:['Triceps','Forreste skulder','Core'],udstyr:'Kropsvægt',sværhed:1,ikon:'🤸',
beskrivelse:['Start i plankeposition med hænder lidt bredere end skulderbredde.','Sænk kroppen kontrolleret til brystet næsten rammer gulvet.','Pres kroppen op til startposition. Hold kroppen strakt som et bræt.'],
tips:'Klem balderne og spænd maven under hele bevægelsen.',
fejl:'Undgå at lade hofterne hænge ned eller skyde op.'},

{id:'dips_chest',navn:'Dips (bryst)',engelsk:'chest dip',kategori:'Bryst',primær:'Bryst',sekundære:['Triceps','Forreste skulder'],udstyr:'Kropsvægt',sværhed:2,ikon:'💪',
beskrivelse:['Grib parallelle stænger og hold armene strakte.','Lean kroppen let fremover (~30°) for at aktivere brystet.','Sænk kroppen til albuer er 90°, pres op igen.'],
tips:'Jo mere du læner fremover, jo mere bryst. Oprejst = triceps.',
fejl:'Gå ikke for dybt hvis du har skulderskader.'},

{id:'chest_machine',navn:'Brystpres maskine',engelsk:'machine chest press',kategori:'Bryst',primær:'Bryst',sekundære:['Triceps'],udstyr:'Maskine',sværhed:1,ikon:'⚙️',
beskrivelse:['Juster sæde så håndtag er i brysthøjde.','Pres håndtagene fremad til armene næsten er strakte.','Vend kontrolleret tilbage til startposition.'],
tips:'God øvelse til begyndere og superstit/drop-sæt.',
fejl:'Hold ryggen mod ryglænet — bøj dig ikke fremover.'},

{id:'incline_fly',navn:'Incline håndvægt flyes',engelsk:'incline dumbbell fly',kategori:'Bryst',primær:'Bryst',sekundære:['Forreste skulder'],udstyr:'Håndvægt',sværhed:2,ikon:'💪',
beskrivelse:['Incline bænk 30–45°. Hold håndvægte over brystet, let bøjede albuer.','Sænk håndvægtene til siden i en bue til du mærker stræk.','Bring dem tilbage op i en omvendt bue — klem brystet.'],
tips:'Bøjede albuer er vigtige — aldrig strakte (skulderskade risiko).',
fejl:'Brug let vægt — dette er en isolation/stræk-øvelse.'},

{id:'svaeveflyes',navn:'Svæveflyes (kabel)',engelsk:'cable fly',kategori:'Bryst',primær:'Bryst',sekundære:[],udstyr:'Kabel',sværhed:2,ikon:'🔗',
beskrivelse:['Stå midt imellem to kabelmaskiner. Sæt kabler i midterposition.','Lean let fremover, bring kablerne fremad i en bue.','Klem brystet i slutposition.'],
tips:'Konstant spænding fra kabel hele vejen — bedre end håndvægt flyes.',
fejl:'Brug ikke skuldrene til at løfte — hold dem nede.'},

{id:'cable_fly_low',navn:'Kabel flyes (lav)',engelsk:'low cable fly',kategori:'Bryst',primær:'Bryst',sekundære:['Forreste skulder'],udstyr:'Kabel',sværhed:2,ikon:'🔗',
beskrivelse:['Sæt kabler i bundposition. Stå i midten.','Træk kablerne opad og fremad i en bue til skulderhøjde.','Klem øverste bryst i slutpositionen.'],
tips:'Aktiverer øvre bryst fantastisk — suppler med incline øvelser.',
fejl:'Kontrollér kablets bane — undgå ryk.'},

{id:'cable_fly_high',navn:'Kabel flyes (høj)',engelsk:'high cable fly',kategori:'Bryst',primær:'Bryst',sekundære:[],udstyr:'Kabel',sværhed:2,ikon:'🔗',
beskrivelse:['Sæt kabler i topposition.','Træk kablerne ned og fremad i en bue mod navlen.','Klem nedre bryst i slutpositionen.'],
tips:'Aktiverer nedre bryst. Brug som finisher.',
fejl:'Hold core spændt — bøj dig ikke bagoover.'},

{id:'wide_pushup',navn:'Brede push-ups',engelsk:'wide push up',kategori:'Bryst',primær:'Bryst',sekundære:['Forreste skulder'],udstyr:'Kropsvægt',sværhed:1,ikon:'🤸',
beskrivelse:['Tag hænderne bredere end skuldrene.','Sænk brystet mod gulvet kontrolleret.','Pres op. Klem brystet i toppen.'],
tips:'Bredt greb = mere bryst, smalt greb = mere triceps.',
fejl:'Hold kroppen strakt som bræt — ingen saggy hofter.'},

{id:'landmine_press',navn:'Landmine press',engelsk:'landmine press',kategori:'Bryst',primær:'Bryst',sekundære:['Forreste skulder','Triceps'],udstyr:'Vægtstang',sværhed:2,ikon:'🏋️',
beskrivelse:['Fastgør vægtstang i hjørnet (eller landmine). Stå knælende eller stående.','Hold enden af stangen med begge hænder ved brystet.','Pres stangen fremad og op langs dens naturlige bane. Vend tilbage.'],
tips:'Unik bane belaster øverste bryst og skulder skånsomt.',
fejl:'Hold ryggen neutral — bøj ikke fremover.'},

/* ── RYG ────────────────────────────────────────────────── */
{id:'deadlift',navn:'Dødløft',engelsk:'deadlift',kategori:'Ryg',primær:'Ryg',sekundære:['Balder','Lår (hamstrings)','Core'],udstyr:'Vægtstang',sværhed:3,ikon:'🏋️',
beskrivelse:['Stå med fødderne hoftebredde fra hinanden. Stangen over midtfoden.','Bøj dig ned og grib stangen lidt udenfor knæene. Ryg neutral, brystet frem.','Tag et dybt åndedrag og spænd maven. Pres gulvet væk med fødderne.','Hold stangen tæt på kroppen hele vejen op. Stå helt oprejst i toppen.','Sænk stangen kontrolleret tilbage til gulvet med samme teknik.'],
tips:'Forestil dig at lave leg press — du presser gulvet fra dig, ikke at du løfter stangen.',
fejl:'Aldrig runde ryggen. Stangen må ikke svinge ud fra kroppen.'},

{id:'seated_cable_row',navn:'Seated cable row',engelsk:'seated cable row',kategori:'Ryg',primær:'Ryg',sekundære:['Biceps','Bagreste skulder'],udstyr:'Kabel',sværhed:1,ikon:'🔗',
beskrivelse:['Sid på kabelmaskinen med let bøjede knæ. Grib håndtaget med begge hænder.','Læn let bagover med oprejst ryg. Træk håndtaget ind til maven.','Klem skulderbladsene sammen i slutpositionen.','Stræk armene kontrolleret tilbage til udgangspunkt.'],
tips:'Træk med albuerne — ikke hænderne. Hænderne er bare kroge.',
fejl:'Undgå at vippe kroppen bagover — isoler ryggen.'},

{id:'bb_row',navn:'Bent-over barbell row',engelsk:'barbell bent over row',kategori:'Ryg',primær:'Ryg',sekundære:['Biceps','Bagreste skulder'],udstyr:'Vægtstang',sværhed:3,ikon:'🏋️',
beskrivelse:['Stå med stangen, hoftebredde fodstilling. Lean fremover 45° med neutral ryg.','Grib stangen lidt bredere end skulderbredde.','Træk stangen til navlen/nedre bryst. Klem skulderbladsene.','Sænk kontrolleret tilbage til startposition.'],
tips:'Hold ryggen parallel med gulvet for maksimal rygaktivering.',
fejl:'Undgå at "cheat" med overkroppens svaj.'},

{id:'db_row',navn:'Bent-over dumbbell row',engelsk:'dumbbell bent over row',kategori:'Ryg',primær:'Ryg',sekundære:['Biceps'],udstyr:'Håndvægt',sværhed:2,ikon:'💪',
beskrivelse:['Stå med en håndvægt. Lean fremover 45° med neutral ryg.','Træk håndvægten op til hoften med albuen tæt på kroppen.','Klem ryggen i toppen og sænk kontrolleret.'],
tips:'Rotér håndvægten let udad ved toppen for bedre rygaktivering.',
fejl:'Brug ikke skulder til at løfte — træk med albuen.'},

{id:'lat_pulldown_wide',navn:'Lat pulldown (bred greb)',engelsk:'lat pulldown',kategori:'Ryg',primær:'Ryg',sekundære:['Biceps','Bagreste skulder'],udstyr:'Kabel',sværhed:1,ikon:'🔗',
beskrivelse:['Sid i maskinen. Lår under puden. Grib stangen bredere end skuldrene.','Lean let bagover (15°). Træk stangen til øverste bryst.','Klem skulderbladsene ned og ind i slutpositionen.','Stræk armene kontrolleret op igen.'],
tips:'Forestil dig at "knække" stangen — aktiverer latissimus bedre.',
fejl:'Brug ikke for meget bagover-lean — det er en rygøvelse, ikke biceps.'},

{id:'lat_pulldown_narrow',navn:'Lat pulldown (smalt greb)',engelsk:'close grip lat pulldown',kategori:'Ryg',primær:'Ryg',sekundære:['Biceps'],udstyr:'Kabel',sværhed:1,ikon:'🔗',
beskrivelse:['Brug V-bar eller smalt greb. Sid oprejst.','Træk håndtaget ned til brystet. Albuer peger nedad.','Hold skulderbladsene nede. Vend langsomt tilbage.'],
tips:'Smalt greb giver bedre stræk i toppen og fokuserer på nedre lat.',
fejl:'Undgå at sætte nakken frem mod stangen.'},

{id:'pullup',navn:'Pull-ups',engelsk:'pull up',kategori:'Ryg',primær:'Ryg',sekundære:['Biceps','Core'],udstyr:'Kropsvægt',sværhed:3,ikon:'🤸',
beskrivelse:['Hæng i stangen med proneret greb (håndrygge mod dig), lidt bredere end skuldrene.','Træk kroppen op til hagen er over stangen. Albuer mod gulvet.','Pause i toppen, sænk kontrolleret til fuldt udstrakt.'],
tips:'Påbegynd bevægelsen ved at trykke skulderbladsene ned — ikke med armkraften.',
fejl:'Undgå at svinges eller "kip". Kontrolleret hele vejen.'},

{id:'chinup',navn:'Chin-ups',engelsk:'chin up',kategori:'Ryg',primær:'Ryg',sekundære:['Biceps'],udstyr:'Kropsvægt',sværhed:2,ikon:'🤸',
beskrivelse:['Hæng med supineret greb (håndflader mod dig), skulderbredde.','Træk kroppen op til hagen rammer stangen. Albuer ind mod kroppen.','Sænk kontrolleret ned til fuldt udstrakt.'],
tips:'Supineret greb aktiverer biceps mere end pull-ups.',
fejl:'Kryd ikke benene — hold kroppen stabil.'},

{id:'tbar_row',navn:'T-bar row',engelsk:'t bar row',kategori:'Ryg',primær:'Ryg',sekundære:['Biceps','Bagreste skulder'],udstyr:'Vægtstang',sværhed:2,ikon:'🏋️',
beskrivelse:['Stå over T-bar med fødderne til siden af stangen. Lean 45°.','Grib håndtagene. Træk stangen op til brystet.','Klem skulderbladsene og sænk kontrolleret.'],
tips:'Tæt greb fokuserer på midtre ryg; bredt fokuserer på lat.',
fejl:'Hold ryggen neutral — undgå at runde under tungt arbejde.'},

{id:'onearm_row',navn:'One-arm dumbbell row',engelsk:'one arm dumbbell row',kategori:'Ryg',primær:'Ryg',sekundære:['Biceps'],udstyr:'Håndvægt',sværhed:1,ikon:'💪',
beskrivelse:['Støt den ene hånd og det ene knæ på en bænk. Ryggen parallel med gulvet.','Hold håndvægten med den frie hånd. Træk den op til hoften.','Klem ryggen i toppen. Sænk langsomt.'],
tips:'Lad albuen pege direkte mod loftet i toppen.',
fejl:'Undgå at rotere skulderen opad — hold hoften og skulder i niveau.'},

{id:'face_pull',navn:'Face pulls',engelsk:'face pull',kategori:'Ryg',primær:'Bagreste skulder',sekundære:['Ryg','Rotatormanchet'],udstyr:'Kabel',sværhed:1,ikon:'🔗',
beskrivelse:['Sæt kablet i øjenhøjde. Brug reb-attachment.','Træk rebet mod ansigtet med albuerne højt og ud til siden.','Rotér hænderne udad (tommelfingrene peger bagud) i slutpositionen.'],
tips:'Essentiel øvelse for skuldersundhed og holdning. Lav mange reps.',
fejl:'Undgå at trække med overkroppen — stå stabilt.'},

{id:'rack_pull',navn:'Rack pulls',engelsk:'rack pull',kategori:'Ryg',primær:'Ryg',sekundære:['Balder','Lår (hamstrings)'],udstyr:'Vægtstang',sværhed:3,ikon:'🏋️',
beskrivelse:['Sæt stangen i stativ i knæhøjde. Grib stangen som ved dødløft.','Løft stangen fra stanget til fuldt oprejst position.','Sænk kontrolleret tilbage til stanget.'],
tips:'Rack pulls giver dig mulighed for at løfte tungere end dødløft og fokusere på øvre ryg.',
fejl:'Hold ryggen neutral — samme teknik som dødløft.'},

{id:'good_morning',navn:'Good mornings',engelsk:'good morning',kategori:'Ryg',primær:'Ryg',sekundære:['Lår (hamstrings)','Balder'],udstyr:'Vægtstang',sværhed:3,ikon:'🏋️',
beskrivelse:['Placer stangen på øvre ryg som squat. Knæene let bøjede.','Hold ryggen neutral, lean fremover ved hoften til torso er parallelt med gulvet.','Pres hoften frem og stå oprejst igen.'],
tips:'Stærk øvelse til posterior chain. Start med lav vægt og fokus på teknik.',
fejl:'Rund aldrig ryggen under belastning.'},

{id:'back_extension',navn:'Back extensions',engelsk:'back extension',kategori:'Ryg',primær:'Ryg',sekundære:['Balder','Lår (hamstrings)'],udstyr:'Maskine',sværhed:1,ikon:'⚙️',
beskrivelse:['Læg dig i back extension-maskinen med hofter ved kanten af puden.','Kryds armene over brystet eller hold dem bag nakken.','Sænk overkroppen ned og løft tilbage til neutralt/let hyperekstenderet.'],
tips:'Tilføj vægtskive foran brystet for at øge sværhedsgraden.',
fejl:'Hyperekstendér ikke for meget — stop ved neutral/let bue.'},

{id:'hyperextension',navn:'Hyperextensions',engelsk:'hyperextension',kategori:'Ryg',primær:'Ryg',sekundære:['Balder'],udstyr:'Maskine',sværhed:1,ikon:'⚙️',
beskrivelse:['Lign back extension setup. Sænk overkroppen ned.','Løft overkroppen lidt over vandret plan (hyperekstension).','Hold 1 sekund i toppen, sænk langsomt.'],
tips:'Tilføj håndvægt mod brystet for progression.',
fejl:'For voldsom hyperekstension kan belaste diskerne.'},

{id:'meadows_row',navn:'Meadows row',engelsk:'meadows row',kategori:'Ryg',primær:'Ryg',sekundære:['Biceps','Bagreste skulder'],udstyr:'Vægtstang',sværhed:2,ikon:'🏋️',
beskrivelse:['Fastgør enden af stangen i landmine-position. Stå sidevænt.','Tag fat i stangen med hånd nærmest stangen. Lean 45°.','Træk stangen op og ud til siden — høj albue.','Sænk kontrolleret til fuldt stræk.'],
tips:'Tillader stor ROM og fokuserer på øvre ryg/lat fra ny vinkel.',
fejl:'Hold hofterne stabilt — undgå rotation.'},

{id:'pendlay_row',navn:'Pendlay row',engelsk:'pendlay row',kategori:'Ryg',primær:'Ryg',sekundære:['Biceps'],udstyr:'Vægtstang',sværhed:3,ikon:'🏋️',
beskrivelse:['Torso parallel med gulvet. Stangen på gulvet mellem reps.','Eksplosiv træk af stangen fra gulvet til nedre bryst.','Sæt stangen på gulvet igen (fuld stop) mellem hvert rep.'],
tips:'Eksplosivt pull træner kraft og power i ryggen.',
fejl:'Hold ryggen neutral — ikke rund ved hver rep fra gulvet.'},

{id:'straight_arm_pulldown',navn:'Straight-arm pulldown',engelsk:'straight arm pulldown',kategori:'Ryg',primær:'Ryg',sekundære:['Core'],udstyr:'Kabel',sværhed:1,ikon:'🔗',
beskrivelse:['Stå foran kabelmaskine. Sæt kablet højt. Grib bolden/stangen med strakte arme.','Træk kablet ned foran kroppen til hoften med strakte arme.','Vend langsomt tilbage til stræk.'],
tips:'Holder armene strakte isolerer latissimus perfekt.',
fejl:'Bøj ikke i albuerne — brug lats, ikke biceps.'},

{id:'chest_supported_row',navn:'Chest-supported row',engelsk:'chest supported row',kategori:'Ryg',primær:'Ryg',sekundære:['Biceps'],udstyr:'Håndvægt',sværhed:1,ikon:'💪',
beskrivelse:['Incline bænk 45°. Læn brystet mod puden med en håndvægt i hver hånd.','Træk håndvægtene op mod hoften. Klem skulderbladsene.','Sænk kontrolleret.'],
tips:'Brystet mod bænken eliminerer "cheat" — ren rygaktivering.',
fejl:'Lad ikke skuldrene trækkes fremad i bundsposition.'},

/* ── SKULDRE ─────────────────────────────────────────────── */
{id:'mil_press',navn:'Military press (vægtstang)',engelsk:'barbell overhead press',kategori:'Skuldre',primær:'Skuldre',sekundære:['Triceps','Øvre ryg','Core'],udstyr:'Vægtstang',sværhed:3,ikon:'🏋️',
beskrivelse:['Stå med stangen i front rack-position (foran halsen). Hoftebredde fodstilling.','Spænd core, sæt. Pres stangen direkte op over skuldrene.','I toppen: hæv skuldrene (skulder shrug) for fuld ROM.','Sænk kontrolleret tilbage til kravebenshøjde.'],
tips:'Lean ikke bagover under presset — hold kernen spændt og neutral ryg.',
fejl:'Undgå at presse stangen fremad i bue — direkte lodret bane.'},

{id:'db_shoulder_press',navn:'Dumbbell shoulder press',engelsk:'dumbbell shoulder press',kategori:'Skuldre',primær:'Skuldre',sekundære:['Triceps'],udstyr:'Håndvægt',sværhed:2,ikon:'💪',
beskrivelse:['Sid på bænk med ryglæn. Håndvægte i skulderhøjde, håndflader fremad.','Pres håndvægtene op over hovedet til armene er strakte.','Sænk kontrolleret tilbage til skulderhøjde.'],
tips:'Let indadrotation af håndvægtene i toppen (pinky lidt op) giver bedre aktivering.',
fejl:'Undgå at arke lænderyggen — sæt dig mod ryglænet.'},

{id:'arnold_press',navn:'Arnold press',engelsk:'arnold press',kategori:'Skuldre',primær:'Skuldre',sekundære:['Triceps'],udstyr:'Håndvægt',sværhed:2,ikon:'💪',
beskrivelse:['Start med håndvægte foran skuldrene, håndflader mod dig.','Rotér håndvægtene udad mens du presser dem op — slut med håndflader fremad.','Omvendt rotation mens du sænker tilbage til start.'],
tips:'Aktiverer alle tre hoveder af skulderen takket være rotationen.',
fejl:'Brug ikke for tung vægt — fokus på rotation og kontrol.'},

{id:'lateral_raise',navn:'Lateral raises',engelsk:'lateral raise',kategori:'Skuldre',primær:'Skuldre',sekundære:[],udstyr:'Håndvægt',sværhed:1,ikon:'💪',
beskrivelse:['Stå oprejst med en håndvægt i hver hånd foran hofterne.','Løft håndvægtene til siden til skulderhøjde med let bøjede albuer.','Sænk langsomt og kontrolleret. 3 sekunder nedad.'],
tips:'Tip den lille finger let op (som at hælde vand) for mere sidedelt aktivering.',
fejl:'Undgå at løfte over skulderhøjde og brug ikke momentum.'},

{id:'front_raise',navn:'Front raises',engelsk:'front raise',kategori:'Skuldre',primær:'Skuldre',sekundære:['Forreste skulder'],udstyr:'Håndvægt',sværhed:1,ikon:'💪',
beskrivelse:['Stå oprejst med håndvægte foran lårene.','Løft en (eller begge) håndvægt fremad til skulderhøjde.','Sænk kontrolleret.'],
tips:'Alternér arme for bedre kontrol og form. Kabel-version giver konstant spænding.',
fejl:'Brug ikke overkrop til at svaje håndvægtene op.'},

{id:'rear_delt_fly',navn:'Rear delt flyes',engelsk:'rear delt fly',kategori:'Skuldre',primær:'Skuldre',sekundære:['Ryg'],udstyr:'Håndvægt',sværhed:1,ikon:'💪',
beskrivelse:['Lean fremover 45° med en håndvægt i hver hånd (eller brug pec deck baglæns).','Løft håndvægtene til siden til skulderhøjde med let bøjede albuer.','Klem bagskuldrene i toppen. Sænk langsomt.'],
tips:'Vigtig for skulderbalance og holdning. Prioritér denne øvelse.',
fejl:'Hold ryggen neutral — ikke rund.'},

{id:'cable_lateral_raise',navn:'Cable lateral raises',engelsk:'cable lateral raise',kategori:'Skuldre',primær:'Skuldre',sekundære:[],udstyr:'Kabel',sværhed:1,ikon:'🔗',
beskrivelse:['Stå sidevænt mod kabelmaskinen. Kabel i bundposition.','Løft armen til siden op til skulderhøjde.','Sænk langsomt mod kablets spænding.'],
tips:'Kabel giver konstant spænding — bedre end håndvægt for isolation.',
fejl:'Undgå at dreje kroppen til siden for at hjælpe med løftet.'},

{id:'upright_row',navn:'Upright row',engelsk:'upright row',kategori:'Skuldre',primær:'Skuldre',sekundære:['Biceps','Øvre ryg'],udstyr:'Vægtstang',sværhed:2,ikon:'🏋️',
beskrivelse:['Stå med stangen foran lårene, overhånds greb skulderbredde.','Træk stangen op langs kroppen til hagehoejde med albuerne højt.','Sænk langsomt.'],
tips:'Smalt greb fokuserer på skuldre; bredt greb fokuserer på øvre ryg.',
fejl:'Bredt greb reducerer risiko for impingement sammenlignet med smalt greb.'},

{id:'shrug_bar',navn:'Shrugs (vægtstang)',engelsk:'barbell shrug',kategori:'Skuldre',primær:'Skuldre',sekundære:['Øvre ryg'],udstyr:'Vægtstang',sværhed:1,ikon:'🏋️',
beskrivelse:['Hold stangen foran kroppen med overhåndsgreb.','Løft skuldrene direkte op mod ørerne — ingen rotation.','Hold 1–2 sekunder øverst. Sænk langsomt.'],
tips:'Tænk ikke på at rulle skuldrene — ren vertikal bevægelse.',
fejl:'Rotér ikke skuldrene i cirkel — risiko for skulder- og nakkeskader.'},

{id:'shrug_db',navn:'Shrugs (håndvægt)',engelsk:'dumbbell shrug',kategori:'Skuldre',primær:'Skuldre',sekundære:[],udstyr:'Håndvægt',sværhed:1,ikon:'💪',
beskrivelse:['Hold håndvægte ved siden af kroppen.','Løft skuldrene direkte op mod ørerne.','Hold 1–2 sek i toppen og sænk kontrolleret.'],
tips:'Håndvægte giver bedre ROM end vægtstang.',
fejl:'Undgå at bøje i albuerne under bevægelsen.'},

{id:'machine_shoulder_press',navn:'Machine shoulder press',engelsk:'machine shoulder press',kategori:'Skuldre',primær:'Skuldre',sekundære:['Triceps'],udstyr:'Maskine',sværhed:1,ikon:'⚙️',
beskrivelse:['Juster sædet. Grib håndtagene i skulderhøjde.','Pres håndtagene direkte op. Stop inden albuerne låser.','Sænk kontrolleret til startposition.'],
tips:'God øvelse til drop-sæt eller udmattelsestræning.',
fejl:'Undgå at trykke nakken fremad.'},

{id:'rear_delt_machine',navn:'Rear delt maskine',engelsk:'rear delt machine',kategori:'Skuldre',primær:'Skuldre',sekundære:['Ryg'],udstyr:'Maskine',sværhed:1,ikon:'⚙️',
beskrivelse:['Sid i pec deck maskinen vendt baglæns.','Justér sædet så håndtagene er i skulderhøjde.','Pres håndtagene bagud og ud. Klem bagskuldrene.'],
tips:'Lettere at isolere bagskulderen end frie vægte.',
fejl:'Undgå at løfte skuldrene op mod ørerne under øvelsen.'},

{id:'push_press',navn:'Push press',engelsk:'push press',kategori:'Skuldre',primær:'Skuldre',sekundære:['Triceps','Ben','Core'],udstyr:'Vægtstang',sværhed:3,ikon:'🏋️',
beskrivelse:['Stang i front rack. Squat lidt ned (dip).','Udnyt ben-drive til at accelerere stangen op.','Lås armene ud over hovedet.'],
tips:'Push press tillader tungere belastning end strict press.',
fejl:'Gå ikke for dybt i dippen — det er en lille knæbøj, ikke en squat.'},

/* ── BICEPS ──────────────────────────────────────────────── */
{id:'bb_curl',navn:'Barbell curl',engelsk:'barbell curl',kategori:'Biceps',primær:'Biceps',sekundære:['Underarme'],udstyr:'Vægtstang',sværhed:1,ikon:'💪',
beskrivelse:['Stå oprejst med stangen i underhåndsgreb, skulderbredde.','Hold albuerne tæt til kroppen. Curl stangen op til skuldrene.','Klem biceps i toppen. Sænk langsomt.'],
tips:'Hold albuerne stationære — kun underarmen bevæger sig.',
fejl:'Brug ikke overkroppens svaj til at løfte stangen.'},

{id:'db_curl',navn:'Dumbbell curl',engelsk:'dumbbell curl',kategori:'Biceps',primær:'Biceps',sekundære:['Underarme'],udstyr:'Håndvægt',sværhed:1,ikon:'💪',
beskrivelse:['Stå med håndvægte langs kroppen, håndflader fremad.','Curl én (eller begge) håndvægt op til skulderen.','Sænk langsomt og stræk biceps fuldt ud i bunden.'],
tips:'Supiner håndleddet (rotér udad) under curlen for fuld biceps aktivering.',
fejl:'Undgå at svaje — hold ryggen neutral.'},

{id:'hammer_curl',navn:'Hammer curl',engelsk:'hammer curl',kategori:'Biceps',primær:'Biceps',sekundære:['Underarme','Brachialis'],udstyr:'Håndvægt',sværhed:1,ikon:'💪',
beskrivelse:['Hold håndvægte med neutral greb (som hammere), håndflader mod hinanden.','Curl op til skulderen mens du beholder neutral håndledsstilling.','Sænk langsomt.'],
tips:'Aktiverer brachialis og brachioradialis mere end standard curl.',
fejl:'Hold albuerne stationære — undgå at løfte dem fremad.'},

{id:'incline_db_curl',navn:'Incline dumbbell curl',engelsk:'incline dumbbell curl',kategori:'Biceps',primær:'Biceps',sekundære:[],udstyr:'Håndvægt',sværhed:2,ikon:'💪',
beskrivelse:['Sæt bænken til 60°. Sid tilbage med armene hængende bag kroppen.','Curl håndvægtene op med supineret greb.','Langsom ekscentrisk — mærk strækket i bunden.'],
tips:'Inkline-positionen giver bedre stræk i bunden og øger ROM.',
fejl:'Lad ikke albuerne svinge fremad i toppen.'},

{id:'concentration_curl',navn:'Concentration curl',engelsk:'concentration curl',kategori:'Biceps',primær:'Biceps',sekundære:[],udstyr:'Håndvægt',sværhed:1,ikon:'💪',
beskrivelse:['Sid på bænk, læn fremover. Støt albuen mod indersiden af låret.','Curl håndvægten op til skulderen.','Sænk langsomt til fuldt stræk.'],
tips:'Armbuen mod låret eliminerer cheat — ren isolationsøvelse.',
fejl:'Brug let vægt — fokus er isolation, ikke tyngde.'},

{id:'cable_curl',navn:'Cable curl',engelsk:'cable curl',kategori:'Biceps',primær:'Biceps',sekundære:[],udstyr:'Kabel',sværhed:1,ikon:'🔗',
beskrivelse:['Stå foran kabelmaskine med kablet i bundposition.','Curl stangen/rebet op til skuldrene med albuerne stationære.','Sænk langsomt og nyd den konstante spænding fra kablet.'],
tips:'Kabel giver konstant spænding i hele ROM — fremragende til peak-kontraktion.',
fejl:'Undgå at vippes frem og tilbage — stå stabilt.'},

{id:'preacher_curl',navn:'Preacher curl (EZ-bar)',engelsk:'preacher curl',kategori:'Biceps',primær:'Biceps',sekundære:[],udstyr:'Vægtstang',sværhed:2,ikon:'🏋️',
beskrivelse:['Sid ved preacher bench. Armene placeret fladt på skråbænken.','Curl EZ-stangen op mod skuldrene med kontrol.','Sænk langsomt til næsten fuldt udstrakt (stop lidt inden fuld stræk).'],
tips:'Undgå fuld udstrækning i bunden — kan belaste biceps-senen.',
fejl:'Lad ikke albuerne løfte sig fra bænken.'},

{id:'spider_curl',navn:'Spider curl',engelsk:'spider curl',kategori:'Biceps',primær:'Biceps',sekundære:[],udstyr:'Håndvægt',sværhed:2,ikon:'💪',
beskrivelse:['Læn overkroppen over den lodrette side af en incline-bænk. Arme hænger ned.','Curl håndvægtene op mod skuldrene.','Sænk langsomt med fuld kontrol.'],
tips:'Tyngdekraften trækker igennem hele ROM — fremragende peak-kontraktion.',
fejl:'Brug ikke for tung vægt — fokus er form og kontraktion.'},

{id:'reverse_curl',navn:'Reverse curl',engelsk:'reverse curl',kategori:'Biceps',primær:'Biceps',sekundære:['Underarme','Brachialis'],udstyr:'Vægtstang',sværhed:1,ikon:'💪',
beskrivelse:['Hold stangen med overhåndsgreb (proneret), skulderbredde.','Curl stangen op til skuldrene.','Sænk langsomt.'],
tips:'Primær øvelse for brachioradialis og brachialis.',
fejl:'Undgå at lade håndleddene droppe ned — hold dem neutrale.'},

{id:'zottman_curl',navn:'Zottman curl',engelsk:'zottman curl',kategori:'Biceps',primær:'Biceps',sekundære:['Underarme'],udstyr:'Håndvægt',sværhed:2,ikon:'💪',
beskrivelse:['Curl håndvægtene op med supineret greb (normal curl).','Rotér til proneret greb (overhånd) i toppen.','Sænk langsomt med proneret greb. Rotér tilbage i bunden.'],
tips:'Kombinerer supineret curl og reverse curl i én bevægelse.',
fejl:'Brug lav vægt — rotation kræver kontrol.'},

{id:'cross_body_hammer',navn:'Cross-body hammer curl',engelsk:'cross body hammer curl',kategori:'Biceps',primær:'Biceps',sekundære:['Underarme'],udstyr:'Håndvægt',sværhed:1,ikon:'💪',
beskrivelse:['Hold håndvægte neutralt langs kroppen.','Curl alternativt håndvægtene opad og på tværs af kroppen (mod modsat skulder).','Sænk kontrolleret.'],
tips:'God variation som aktiverer brachialis og brachioradialis effektivt.',
fejl:'Undgå at sno kroppen — hold hofter og skuldre stabile.'},

{id:'machine_curl',navn:'Maskine curl',engelsk:'machine curl',kategori:'Biceps',primær:'Biceps',sekundære:[],udstyr:'Maskine',sværhed:1,ikon:'⚙️',
beskrivelse:['Juster sædet og albuestøtten.','Curl håndtagene op mod skuldrene.','Sænk kontrolleret.'],
tips:'God til pre-exhaustion og pumpe-sæt.',
fejl:'Undgå at løfte skuldrene under løftet.'},

/* ── TRICEPS ─────────────────────────────────────────────── */
{id:'tricep_pushdown',navn:'Triceps pushdown (kabel)',engelsk:'tricep pushdown',kategori:'Triceps',primær:'Triceps',sekundære:[],udstyr:'Kabel',sværhed:1,ikon:'🔗',
beskrivelse:['Stå foran kabelmaskine. Kabel i topposition med stang eller reb.','Hold albuerne tæt til kroppen og stationære. Pres ned til armen er fuldt udstrakt.','Vend langsomt tilbage til 90° i albuen. Spænd triceps i bunden.'],
tips:'Klem triceps aktivt i bundpositionen i 1 sekund.',
fejl:'Lad ikke albuerne flare ud eller flytte sig fremad.'},

{id:'overhead_tricep_ext',navn:'Overhead triceps extension',engelsk:'overhead tricep extension',kategori:'Triceps',primær:'Triceps',sekundære:[],udstyr:'Håndvægt',sværhed:2,ikon:'💪',
beskrivelse:['Sid eller stå. Hold én håndvægt med begge hænder over hovedet.','Sænk håndvægten bag hoved ved at bøje albuerne.','Stræk armene op igen. Hold albuerne tæt ind til hovedet.'],
tips:'Overhead position strækker det lange hoved af triceps optimalt.',
fejl:'Lad ikke albuerne falde ud til siderne.'},

{id:'skull_crusher',navn:'Skull crushers (EZ-bar)',engelsk:'skull crusher',kategori:'Triceps',primær:'Triceps',sekundære:[],udstyr:'Vægtstang',sværhed:2,ikon:'🏋️',
beskrivelse:['Læg dig på bænk. Hold EZ-stangen over brystet med overhandsgrip.','Bøj kun i albuerne — sænk stangen mod panden/hårlinje.','Stræk armene op igen. Albuerne peger mod loftet hele vejen.'],
tips:'Sænk mod hårlinje (ikke panden) for lavere skulderstress.',
fejl:'Flare ikke albuerne ud — hold dem parallelle.'},

{id:'close_grip_bench',navn:'Close-grip bench press',engelsk:'close grip bench press',kategori:'Triceps',primær:'Triceps',sekundære:['Bryst','Forreste skulder'],udstyr:'Vægtstang',sværhed:2,ikon:'🏋️',
beskrivelse:['Læg dig på bænk. Grib stangen med ca. 30 cm mellemrum (smalt greb).','Sænk stangen til nedre bryst med albuerne 45° ud.','Pres stangen op og fokus på at triceps udfører arbejdet.'],
tips:'Smalt greb — men ikke for smalt (håndledsskade risiko). 30–40 cm er ideelt.',
fejl:'Undgå at flare albuerne for meget — det skifter focus til bryst.'},

{id:'dips_triceps',navn:'Dips (triceps)',engelsk:'tricep dip',kategori:'Triceps',primær:'Triceps',sekundære:['Bryst','Forreste skulder'],udstyr:'Kropsvægt',sværhed:2,ikon:'🤸',
beskrivelse:['Grib parallelle stænger og hold armene strakte. Oprejst krop.','Sænk kroppen ved at bøje albuerne til 90°. Hold kroppen lodret.','Pres op til fuld udstrækning.'],
tips:'Oprejst krop med albuerne tæt til kroppen = triceps fokus.',
fejl:'Gå ikke for dybt — stop ved 90° for at beskytte skuldrene.'},

{id:'kickback',navn:'Kickbacks',engelsk:'tricep kickback',kategori:'Triceps',primær:'Triceps',sekundære:[],udstyr:'Håndvægt',sværhed:1,ikon:'💪',
beskrivelse:['Lean fremover 45°. Hold albuen tæt til kroppen i 90°.','Stræk armen bagud til fuldt udstrakt.','Sænk kontrolleret til 90° igen.'],
tips:'Bryder du 90° kan du ikke aktivere triceps fuldt. Hold spændet.',
fejl:'Svaj ikke med overkroppen for at få vægten op.'},

{id:'diamond_pushup',navn:'Diamond push-ups',engelsk:'diamond push up',kategori:'Triceps',primær:'Triceps',sekundære:['Bryst'],udstyr:'Kropsvægt',sværhed:2,ikon:'🤸',
beskrivelse:['Placer hænderne tæt sammen under brystet med pegefingre og tommelfingre i en diamantform.','Sænk kroppen til brystet næsten rammer hænderne.','Pres op og fokus på at triceps udfører arbejdet.'],
tips:'God bodyweight triceps øvelse når udstyr ikke er tilgængeligt.',
fejl:'Hold kroppen som bræt — balderne hverken oppe eller nede.'},

{id:'cable_overhead_ext',navn:'Cable overhead extension',engelsk:'cable overhead extension',kategori:'Triceps',primær:'Triceps',sekundære:[],udstyr:'Kabel',sværhed:1,ikon:'🔗',
beskrivelse:['Sæt kablet i bundposition med reb-attachment. Stå med ryggen til maskinen.','Hold rebet bag nakken med albuerne pegende fremad.','Stræk armene fremad/op. Hold albuerne stationære.'],
tips:'Kabel-version giver konstant spænding i overhead position.',
fejl:'Hold albuerne tæt ved siderne af hovedet.'},

{id:'onearm_cable_pushdown',navn:'One-arm cable pushdown',engelsk:'one arm cable pushdown',kategori:'Triceps',primær:'Triceps',sekundære:[],udstyr:'Kabel',sværhed:1,ikon:'🔗',
beskrivelse:['Kabel i top. Grib håndtaget med én hånd.','Hold albuen stationær tæt til kroppen.','Pres ned til fuld udstrækning. Vend langsomt tilbage.'],
tips:'Én arm ad gangen giver bedre mind-muscle connection.',
fejl:'Undgå at rotere overkroppen under bevægelsen.'},

{id:'bench_dip',navn:'Bænk dips',engelsk:'bench dip',kategori:'Triceps',primær:'Triceps',sekundære:['Forreste skulder'],udstyr:'Kropsvægt',sværhed:1,ikon:'🤸',
beskrivelse:['Sæt hænderne på kanten af en bænk bag dig. Benene strakte fremad.','Sænk kroppen ved at bøje albuerne til ~90°.','Pres op igen.'],
tips:'Placer vægte på lårene for at øge sværhedsgraden.',
fejl:'Undgå at hænderne er for langt fra kroppen — det belaster skuldrene.'},

{id:'tate_press',navn:'Tate press',engelsk:'tate press',kategori:'Triceps',primær:'Triceps',sekundære:[],udstyr:'Håndvægt',sværhed:2,ikon:'💪',
beskrivelse:['Læg dig på bænk. Hold håndvægte over brystet med albuerne pegende ud.','Sænk håndvægtene mod brystet ved at bøje albuerne udad.','Pres op igen. Albuerne flares ud under hele bevægelsen.'],
tips:'Unik øvelse der fokuserer på det mediale hoved af triceps.',
fejl:'Brug let vægt — teknisk svær øvelse.'},

/* ── UNDERARME ───────────────────────────────────────────── */
{id:'wrist_curl',navn:'Wrist curl',engelsk:'wrist curl',kategori:'Underarme',primær:'Underarme',sekundære:[],udstyr:'Vægtstang',sværhed:1,ikon:'💪',
beskrivelse:['Sid på bænk. Underarme på lårene, håndflader opad. Hold stangen.','Lad stangen rulle til fingerspidserne. Curl håndleddet opad.','Sænk kontrolleret.'],
tips:'Lav höje reps (15–20) og fokus på det fulde bevægeudslag.',
fejl:'Brug ikke for tung vægt — fokus er isolering.'},

{id:'reverse_wrist_curl',navn:'Reverse wrist curl',engelsk:'reverse wrist curl',kategori:'Underarme',primær:'Underarme',sekundære:[],udstyr:'Vægtstang',sværhed:1,ikon:'💪',
beskrivelse:['Som wrist curl men med overhåndsgreb (håndryg opad).','Curl håndleddet opad mod dig.','Sænk langsomt.'],
tips:'Træner extensorer på toppen af underarmen. Vigtigt for balance.',
fejl:'Hold underarmen stationær mod låret.'},

{id:'farmers_walk',navn:'Farmer\'s walk',engelsk:'farmers walk',kategori:'Underarme',primær:'Underarme',sekundære:['Core','Skuldre','Ben'],udstyr:'Håndvægt',sværhed:2,ikon:'💪',
beskrivelse:['Tag tunge håndvægte i begge hænder. Stå oprejst.','Gå en bestemt distance (20–40 m) med rolige, kontrollerede skridt.','Hold håndvægtene stabilt — undgå at svinges.'],
tips:'En af de bedste grebsstyrke-øvelser. Brug den tungeste vægt du kan holde.',
fejl:'Hold ryggen neutral — hæng ikke i skuldrene.'},

{id:'plate_pinch',navn:'Plate pinch',engelsk:'plate pinch',kategori:'Underarme',primær:'Underarme',sekundære:[],udstyr:'Vægtstang',sværhed:2,ikon:'🏋️',
beskrivelse:['Hold to skiver (fx 2×5 kg) med knibegreb (tommel + fingre) i én hånd.','Hold i 20–30 sekunder. Skift hånd.','Øg tid eller vægt progressivt.'],
tips:'Fremragende til at bygge fingerstyrke og knibegreb.',
fejl:'Start med lette skiver og øg gradvist.'},

{id:'wrist_roller',navn:'Wrist roller',engelsk:'wrist roller',kategori:'Underarme',primær:'Underarme',sekundære:[],udstyr:'Andet',sværhed:2,ikon:'🔧',
beskrivelse:['Hold en stang/rør med en vægt hængende fra et reb.','Rotér stangen fremad for at rulle rebet op og løfte vægten.','Rotér bagud for at sænke igen.'],
tips:'Fremragende for total underarmsudvikling.',
fejl:'Brug lav vægt til at starte — pumpen er intens.'},

{id:'behind_back_wrist_curl',navn:'Behind-the-back wrist curl',engelsk:'behind the back wrist curl',kategori:'Underarme',primær:'Underarme',sekundære:[],udstyr:'Vægtstang',sværhed:1,ikon:'🏋️',
beskrivelse:['Stå med stangen bag ryggen i begge hænder.','Curl håndleddene opad.','Sænk langsomt.'],
tips:'Tillader tungere belastning end siddende wrist curl.',
fejl:'Undgå at bevæge skuldrene under øvelsen.'},

/* ── CORE / MAVE ─────────────────────────────────────────── */
{id:'plank',navn:'Planke',engelsk:'plank',kategori:'Core/Mave',primær:'Core/Mave',sekundære:['Skulder','Balder'],udstyr:'Kropsvægt',sværhed:1,ikon:'🤸',
beskrivelse:['Underarmplanke: underarme på gulvet, albuer under skuldrene.','Hold kroppen strakt som et bræt — ingen saggy hofter.','Hold i 20–60 sekunder med aktiv kerne.'],
tips:'Tænk på at trække navlen mod rygsøjlen og klem balderne.',
fejl:'Lad ikke hofterne falde ned eller skyde op.'},

{id:'side_plank',navn:'Side planke',engelsk:'side plank',kategori:'Core/Mave',primær:'Core/Mave',sekundære:['Skulder'],udstyr:'Kropsvægt',sværhed:1,ikon:'🤸',
beskrivelse:['Lig på siden med underarmen på gulvet under skulderen.','Løft hofterne så kroppen er i en ret linje fra hoved til fødder.','Hold i 20–45 sekunder. Skift side.'],
tips:'Fokuserer på oblique muskler — vigtig for rygsundhed og stabilitet.',
fejl:'Lad ikke hofterne falde ned mod gulvet.'},

{id:'crunch',navn:'Crunches',engelsk:'crunch',kategori:'Core/Mave',primær:'Core/Mave',sekundære:[],udstyr:'Kropsvægt',sværhed:1,ikon:'🤸',
beskrivelse:['Lig på ryggen med knæene bøjede. Hænder bag nakken (let).','Curl overkroppen op ved at trykke lænden mod gulvet.','Stop når du mærker maksimal sammentrækning — ca. 30° elevation.','Sænk langsomt.'],
tips:'Fokusér på at "krølle" rygsøjlen, ikke på at løfte overkroppen højt.',
fejl:'Træk ikke i nakken med hænderne — det belaster cervikal rygsøjle.'},

{id:'situp',navn:'Sit-ups',engelsk:'sit up',kategori:'Core/Mave',primær:'Core/Mave',sekundære:['Hoftefleksorer'],udstyr:'Kropsvægt',sværhed:1,ikon:'🤸',
beskrivelse:['Lig på ryggen med knæene bøjede. Hænder krydsede over brystet.','Løft hele overkroppen op til du sidder oprejst.','Sænk langsomt.'],
tips:'Involverer hoftefleksorer mere end crunch. God kombination.',
fejl:'Undgå at rykke op med momentum — brug mavemusklerne.'},

{id:'leg_raise',navn:'Leg raises',engelsk:'leg raise',kategori:'Core/Mave',primær:'Core/Mave',sekundære:['Hoftefleksorer'],udstyr:'Kropsvægt',sværhed:2,ikon:'🤸',
beskrivelse:['Lig på ryggen med benene strakte. Hænder under balderne som støtte.','Løft benene til 90° med gulvet ved at bruge mavemusklerne.','Sænk langsomt — stop lige inden hæle rammer gulvet.'],
tips:'Pres lænden aktivt mod gulvet under hele bevægelsen.',
fejl:'Lad ikke lænden løfte sig fra gulvet — det øger skade-risikoen.'},

{id:'hanging_leg_raise',navn:'Hanging leg raises',engelsk:'hanging leg raise',kategori:'Core/Mave',primær:'Core/Mave',sekundære:['Hoftefleksorer','Skulder'],udstyr:'Kropsvægt',sværhed:3,ikon:'🤸',
beskrivelse:['Hæng i en pullup-stang med strakte arme.','Løft benene (strakt eller bøjede) til vandret eller højere.','Sænk langsomt — undgå sving.'],
tips:'Bøjede knæ er lettere; strakte ben er sværere. Progression mod V-ups hængende.',
fejl:'Undgå at svinges — brug core til at kontrollere bevægelsen.'},

{id:'russian_twist',navn:'Russian twists',engelsk:'russian twist',kategori:'Core/Mave',primær:'Core/Mave',sekundære:[],udstyr:'Kropsvægt',sværhed:2,ikon:'🤸',
beskrivelse:['Sid på gulvet med benene bøjede. Lean let bagover (45°).','Hold hænderne samlet (eller med medicinbold). Rotér torso til en side.','Rotér til den anden side. Gentag rytmisk.'],
tips:'Løft fødderne fra gulvet for at øge sværhedsgraden.',
fejl:'Rotér med overkroppen, ikke kun armene.'},

{id:'ab_wheel',navn:'Ab wheel rollout',engelsk:'ab wheel rollout',kategori:'Core/Mave',primær:'Core/Mave',sekundære:['Skulder','Ryg'],udstyr:'Andet',sværhed:3,ikon:'⚙️',
beskrivelse:['Knæl på gulvet med ab-hjulet foran dig.','Rul langsomt fremad mens du holder kernen spændt. Hofterne må ikke droppe.','Rul tilbage til startposition med aktiv core.'],
tips:'Start med korte udrulninger. Progressér til stående rollouts over tid.',
fejl:'Lad ikke lænden synke ned — kerne er aktiv hele vejen.'},

{id:'cable_crunch',navn:'Cable crunches',engelsk:'cable crunch',kategori:'Core/Mave',primær:'Core/Mave',sekundære:[],udstyr:'Kabel',sværhed:1,ikon:'🔗',
beskrivelse:['Knæl foran kabelmaskine med reb i topposition. Hold rebet ved tindingerne.','Curl overkroppen ned ved at trykke albuerne mod lårene — kun fleksion i talje.','Hold kontraktion 1 sekund. Stræk tilbage med kontrol.'],
tips:'Fantasisk weighted core-øvelse. Gå progressivt op i vægt.',
fejl:'Brug ikke hofterne til at trykke — isolér mavens fleksion.'},

{id:'bicycle_crunch',navn:'Bicycle crunches',engelsk:'bicycle crunch',kategori:'Core/Mave',primær:'Core/Mave',sekundære:[],udstyr:'Kropsvægt',sværhed:2,ikon:'🤸',
beskrivelse:['Lig på ryggen. Hænder bag nakken. Løft begge ben.','Træk højre knæ mod brystet mens du roterer venstre albue mod det.','Skift side i en cyklisk bevægelse.'],
tips:'Slow og kontrolleret > hurtig og unkontrolleret.',
fejl:'Træk ikke i nakken med hænderne.'},

{id:'mountain_climber',navn:'Mountain climbers',engelsk:'mountain climber',kategori:'Core/Mave',primær:'Core/Mave',sekundære:['Skulder','Ben'],udstyr:'Kropsvægt',sværhed:2,ikon:'🤸',
beskrivelse:['Start i high plank position. Core spændt.','Træk det ene knæ mod brystet hurtigt. Skub det tilbage.','Skift ben hurtigt — som om du løber på stedet.'],
tips:'Kan bruges som conditioning/cardio-element i HIIT.',
fejl:'Lad ikke hofterne skyde op i luften.'},

{id:'vup',navn:'V-ups',engelsk:'v up',kategori:'Core/Mave',primær:'Core/Mave',sekundære:['Hoftefleksorer'],udstyr:'Kropsvægt',sværhed:2,ikon:'🤸',
beskrivelse:['Lig fladt på ryggen med arme strakt over hovedet.','Løft ben og overkrop simultant mod hinanden — prøv at røre tæerne.','Sænk begge dele kontrolleret.'],
tips:'Hold benene strakte for at maksimere vanskelighed.',
fejl:'Brug momentum fra armene, ikke kun mavemusklerne.'},

{id:'dragon_flag',navn:'Dragon flag',engelsk:'dragon flag',kategori:'Core/Mave',primær:'Core/Mave',sekundære:['Ryg','Skulder'],udstyr:'Kropsvægt',sværhed:3,ikon:'🤸',
beskrivelse:['Lig på en flad bænk. Grib bænken bag hovedet.','Løft hele kroppen til lodret med kun skuldre/nakke på bænken.','Sænk kroppen langsomt og kontrolleret ned uden at kroppen bøjer.'],
tips:'En af de sværeste core-øvelser. Start med modificeret version (bøjede knæ).',
fejl:'Kroppen skal forblive stiv som et bræt — ingen hoftefleksion.'},

{id:'dead_bug',navn:'Dead bug',engelsk:'dead bug',kategori:'Core/Mave',primær:'Core/Mave',sekundære:[],udstyr:'Kropsvægt',sværhed:1,ikon:'🤸',
beskrivelse:['Lig på ryggen. Arme strakt op. Knæene bøjede 90° i luften.','Pres lænden aktivt mod gulvet. Sænk modsat arm og ben simultant.','Vend langsomt tilbage og skift side.'],
tips:'Fremragende for anti-rotation og lumbal stabilitet. Vigtigt for holdning.',
fejl:'Lad ikke lænden løfte sig fra gulvet — det er kernen i øvelsen.'},

{id:'hollow_hold',navn:'Hollow body hold',engelsk:'hollow body hold',kategori:'Core/Mave',primær:'Core/Mave',sekundære:[],udstyr:'Kropsvægt',sværhed:2,ikon:'🤸',
beskrivelse:['Lig på ryggen. Pres lænden mod gulvet.','Løft arme og ben let fra gulvet — hold en "banan-form".','Hold stillingen i 20–40 sekunder.'],
tips:'Fundamental gymnastics-øvelse. Bygger total anterior core-styrke.',
fejl:'Kig ikke op — hold nakken neutral i forlængelse af rygsøjlen.'},

{id:'pallof_press',navn:'Pallof press',engelsk:'pallof press',kategori:'Core/Mave',primær:'Core/Mave',sekundære:['Skulder'],udstyr:'Kabel',sværhed:2,ikon:'🔗',
beskrivelse:['Stå sidevænt mod kabelmaskine. Kablet i brysthøjde.','Hold håndtaget ved brystet. Pres det frem til armene er strakte.','Hold 2 sekunder. Træk tilbage til brystet.'],
tips:'Anti-rotationsøvelse — kernen modstår drejning, ikke udfører det.',
fejl:'Lad ikke kablet rotere kroppen — hold hofter og skulder stabilt.'},

/* ── BALDER ──────────────────────────────────────────────── */
{id:'hip_thrust',navn:'Hip thrust (vægtstang)',engelsk:'barbell hip thrust',kategori:'Balder',primær:'Balder',sekundære:['Lår (hamstrings)','Core'],udstyr:'Vægtstang',sværhed:2,ikon:'🏋️',
beskrivelse:['Sid med øvre ryg mod en flad bænk. Stangen over hoften (brug pude).','Fødder fladt i gulvet, skulderbredde. Sænk hofterne mod gulvet.','Pres eksplosivt hofterne op til lårene er parallelle med gulvet.','Klem balderne aktivt i topposition i 1–2 sekunder.'],
tips:'Chin-to-chest forhindrer lænde-hyperekstension. Klem balderne maksimalt i toppen.',
fejl:'Pres ikke med lænden — drive skal komme fra balderne.'},

{id:'glute_bridge',navn:'Glute bridge',engelsk:'glute bridge',kategori:'Balder',primær:'Balder',sekundære:['Lår (hamstrings)'],udstyr:'Kropsvægt',sværhed:1,ikon:'🤸',
beskrivelse:['Lig på ryggen med knæene bøjede og fødder fladt i gulvet.','Pres hofterne op ved at klemme balderne.','Hold 2 sek i toppen. Sænk kontrolleret.'],
tips:'Tilføj en håndvægt eller stang på hofterne for ekstra belastning.',
fejl:'Undgå at hyperekstendere lænden — stop ved neutral stilling i toppen.'},

{id:'cable_kickback',navn:'Kabel kickbacks',engelsk:'cable kickback',kategori:'Balder',primær:'Balder',sekundære:[],udstyr:'Kabel',sværhed:1,ikon:'🔗',
beskrivelse:['Fastgør kabel-manketten om anklen. Stå foran maskinen.','Lean let fremover med støtte. Spark benet bagud til hofteekstension.','Sænk kontrolleret.'],
tips:'Hold core aktivt og undgå at svaje lænden.',
fejl:'Spark ikke for højt — lænden hyperekstenderer og balderne mister engagement.'},

{id:'donkey_kick',navn:'Donkey kicks',engelsk:'donkey kick',kategori:'Balder',primær:'Balder',sekundære:[],udstyr:'Kropsvægt',sværhed:1,ikon:'🤸',
beskrivelse:['Start i tabletop position på alle fire. Knæ under hofter, hænder under skuldre.','Hold knæet bøjet 90°. Spark hælen op mod loftet.','Klem balderne i toppen. Sænk kontrolleret.'],
tips:'Tilføj ankelvægte eller kabel for øget modstand.',
fejl:'Undgå at rotere hoften opad — hold hofterne parallelle.'},

{id:'glute_machine',navn:'Glute machine',engelsk:'glute machine',kategori:'Balder',primær:'Balder',sekundære:[],udstyr:'Maskine',sværhed:1,ikon:'⚙️',
beskrivelse:['Placer knæet på puden i maskinen. Justér belastning.','Pres benet bagud ved at klemme balderne.','Sænk kontrolleret.'],
tips:'Isolerer glute max effektivt. God til høje rep-sæt.',
fejl:'Brug ikke momentum — langsom og kontrolleret.'},

{id:'rdl',navn:'Romanian deadlift',engelsk:'romanian deadlift',kategori:'Balder',primær:'Lår (hamstrings)',sekundære:['Balder','Ryg'],udstyr:'Vægtstang',sværhed:2,ikon:'🏋️',
beskrivelse:['Stå oprejst med stangen. Ben næsten strakte (let bøjede knæ).','Lean fremover ved hoften med neutral ryg. Stangen nær benene.','Sænk til du mærker stræk i baglårene (ca. skinneben-niveau).','Pres hofterne frem og rejs dig op igen.'],
tips:'Mærk strækket i baglårene — det er pointen. Gå ikke længere ned.',
fejl:'Bøj ikke i knæene for meget — det gør det til en dødløft.'},

{id:'sumo_deadlift',navn:'Sumo deadlift',engelsk:'sumo deadlift',kategori:'Balder',primær:'Balder',sekundære:['Lår (quads)','Lår (hamstrings)','Ryg'],udstyr:'Vægtstang',sværhed:3,ikon:'🏋️',
beskrivelse:['Bred fodstilling med tæerne pegende udad. Stangen over midtfoden.','Grib stangen med skulderbredde greb (indeni benene).','Løft med oprejst torso — mere vertikal end konventionel dødløft.'],
tips:'Bredt stance aktiverer indre lår og balderne mere end konventionel.',
fejl:'Knæene skal følge tæernes retning — undgå at de kollapser indad.'},

{id:'abductor_machine',navn:'Abductor maskine',engelsk:'abductor machine',kategori:'Balder',primær:'Balder',sekundære:['Lår (quads)'],udstyr:'Maskine',sværhed:1,ikon:'⚙️',
beskrivelse:['Sid i maskinen med benene mod de to puder.','Pres benene ud til siden.','Vend langsomt tilbage.'],
tips:'Aktiverer gluteus medius — vigtigt for hoftebalance og knæsundhed.',
fejl:'Sid oprejst — bøj ikke fremover.'},

{id:'hip_abduction',navn:'Hip abduction',engelsk:'hip abduction',kategori:'Balder',primær:'Balder',sekundære:[],udstyr:'Kabel',sværhed:1,ikon:'🔗',
beskrivelse:['Fastgør kabel om anklen (bundposition). Stå sidevænt.','Løft benet ud til siden mod kavelts modstand.','Sænk kontrolleret.'],
tips:'Hold kernen aktiv — undgå at læne kroppen til siden.',
fejl:'Løft ikke benet for højt — stop ved hofteniveau.'},

{id:'frog_pump',navn:'Frog pumps',engelsk:'frog pump',kategori:'Balder',primær:'Balder',sekundære:[],udstyr:'Kropsvægt',sværhed:1,ikon:'🤸',
beskrivelse:['Lig på ryggen. Pres fodsålerne mod hinanden (som en frø).','Pres hofterne op ved at klemme balderne.','Hold 1–2 sek i toppen. Sænk.'],
tips:'Aktiverer glute med unik abduktion-ekstern rotation. God finisher.',
fejl:'Pres fodsålerne aktivt mod hinanden under hele bevægelsen.'},

{id:'single_leg_glute_bridge',navn:'Single-leg glute bridge',engelsk:'single leg glute bridge',kategori:'Balder',primær:'Balder',sekundære:['Lår (hamstrings)'],udstyr:'Kropsvægt',sværhed:2,ikon:'🤸',
beskrivelse:['Lig på ryggen. Ét ben strakt, det andet bøjet med fod i gulvet.','Pres hofterne op med det bøjede ben. Hold det strakte ben i luften.','Klem balde i toppen. Sænk kontrolleret.'],
tips:'God progression fra glute bridge. Aktiverer mere end bilateral version.',
fejl:'Hold hofterne horisontale — undgå at den ene side dropper.'},

/* ── LÅR (QUADS) ─────────────────────────────────────────── */
{id:'squat_bar',navn:'Squat (vægtstang)',engelsk:'barbell squat',kategori:'Lår (quads)',primær:'Lår (quads)',sekundære:['Balder','Lår (hamstrings)','Core'],udstyr:'Vægtstang',sværhed:3,ikon:'🏋️',
beskrivelse:['Stangen på øvre ryg (low bar) eller øvre fælder (high bar). Hoftebredde fodstilling.','Brystet frem, core spændt. Squat ned som om du sætter dig på en stol.','Gå ned til lårene er parallelle med gulvet (eller dybere).','Pres gulvet væk og rejs dig op igen.'],
tips:'Knæene følger tæernes retning. Hæle i gulvet hele vejen.',
fejl:'Undgå at knæene kollapser indad (valgus kollaps).'},

{id:'goblet_squat',navn:'Goblet squat',engelsk:'goblet squat',kategori:'Lår (quads)',primær:'Lår (quads)',sekundære:['Balder','Core'],udstyr:'Håndvægt',sværhed:1,ikon:'💪',
beskrivelse:['Hold en håndvægt vertikalt foran brystet med begge hænder.','Hoftebredde fodstilling med tæerne let udad.','Squat ned til albuen rører indersiden af knæet.','Pres op.'],
tips:'Fremragende teknisk-indlæringsøvelse. Håndvægt foran balancerer og korrigerer automatisk.',
fejl:'Hold overkroppen oprejst — ikke lean fremover.'},

{id:'leg_press',navn:'Leg press',engelsk:'leg press',kategori:'Lår (quads)',primær:'Lår (quads)',sekundære:['Balder','Lår (hamstrings)'],udstyr:'Maskine',sværhed:1,ikon:'⚙️',
beskrivelse:['Sid i maskinen. Fødder skulderbredde midt på platformen.','Pres platformen væk til benene næsten er strakte (stop inden fuld lock-out).','Sænk kontrolleret — stop inden knæene rammer brystet.'],
tips:'Høj fodposition = mere balder/hams; lav position = mere quads.',
fejl:'Løft aldrig balderne fra sædet — det belaster lænden.'},

{id:'leg_extension',navn:'Leg extension',engelsk:'leg extension',kategori:'Lår (quads)',primær:'Lår (quads)',sekundære:[],udstyr:'Maskine',sværhed:1,ikon:'⚙️',
beskrivelse:['Sid i maskinen med ankler bag rullerne. Knæene i 90°.','Stræk benene til fuldt udstrakt.','Sænk langsomt.'],
tips:'Hold topp-kontraktionen 1–2 sek for maximal quad-aktivering.',
fejl:'Brug ikke for tung vægt — det kan belaste patellasenen.'},

{id:'bulgarian_split_squat',navn:'Bulgarian split squat',engelsk:'bulgarian split squat',kategori:'Lår (quads)',primær:'Lår (quads)',sekundære:['Balder','Lår (hamstrings)'],udstyr:'Håndvægt',sværhed:3,ikon:'💪',
beskrivelse:['Placer det bageste ben på en bænk bag dig. Stå på det forreste ben.','Sænk kroppen ned til bagknæet næsten rammer gulvet.','Pres op med det forreste ben.'],
tips:'Hæld forreste fod lidt fremad for mere glute; tæt fodposition = mere quad.',
fejl:'Lad ikke forreste knæ kollapse indad.'},

{id:'lunge',navn:'Lunges',engelsk:'lunge',kategori:'Lår (quads)',primær:'Lår (quads)',sekundære:['Balder','Lår (hamstrings)'],udstyr:'Kropsvægt',sværhed:1,ikon:'🤸',
beskrivelse:['Stå oprejst. Tag et langt skridt fremad med det ene ben.','Sænk bagknæet mod gulvet til forreste lår er parallelt med gulvet.','Pres op og bring forreste ben tilbage til startposition. Skift ben.'],
tips:'Brug håndvægte eller stang for ekstra belastning.',
fejl:'Lad ikke forreste knæ gå ud over tæerne (generelt).'},

{id:'step_up',navn:'Step-ups',engelsk:'step up',kategori:'Lår (quads)',primær:'Lår (quads)',sekundære:['Balder'],udstyr:'Kropsvægt',sværhed:1,ikon:'🤸',
beskrivelse:['Stå foran en stabil boks eller bænk. Sæt det ene ben op på boksen.','Pres igennem hælen og stå op på boksen.','Sæt foden ned og gentag.'],
tips:'Hold overkroppen oprejst — undgå at læne fremover.',
fejl:'Undgå at bruge bagbenets frastød — alt arbejde fra forbenets hæl.'},

{id:'hack_squat',navn:'Hack squat',engelsk:'hack squat',kategori:'Lår (quads)',primær:'Lår (quads)',sekundære:['Balder'],udstyr:'Maskine',sværhed:2,ikon:'⚙️',
beskrivelse:['Stå i hack squat-maskinen med skuldre mod puden.','Squat ned til lårene er parallelle (eller dybere).','Pres op.'],
tips:'Tillader dybere squat med mindre rygrisk end fri vægtstangssquat.',
fejl:'Lad ikke hælene løfte sig — hold dem på platformen.'},

{id:'front_squat',navn:'Front squat',engelsk:'front squat',kategori:'Lår (quads)',primær:'Lår (quads)',sekundære:['Core','Balder'],udstyr:'Vægtstang',sværhed:3,ikon:'🏋️',
beskrivelse:['Placer stangen i front rack-position foran skuldrene.','Hoftebredde fodstilling med tæerne let ud.','Squat dybt ned med oprejst torso (stangen holder dig oprejst).'],
tips:'Front squat kræver god ankelmobilitet og oprejst torso. Aktiverer quad mere end back squat.',
fejl:'Lad ikke albuerne droppe ned under squattet — stangen falder.'},

{id:'wall_sit',navn:'Wall sit',engelsk:'wall sit',kategori:'Lår (quads)',primær:'Lår (quads)',sekundære:[],udstyr:'Kropsvægt',sværhed:1,ikon:'🤸',
beskrivelse:['Stå med ryggen mod en glat væg.','Gled ned til lårene er parallelle med gulvet — som at sidde på en usynlig stol.','Hold stillingen i 30–60 sekunder.'],
tips:'Tilsæt overhead arm raise for at øge vanskelighed og Core-engagement.',
fejl:'Knæene må ikke gå ud over tæerne.'},

{id:'sissy_squat',navn:'Sissy squat',engelsk:'sissy squat',kategori:'Lår (quads)',primær:'Lår (quads)',sekundære:[],udstyr:'Kropsvægt',sværhed:3,ikon:'🤸',
beskrivelse:['Stå oprejst med støtte (fx stang). Fødder tæt sammen på hæle.','Lean bagover mens knæene bevæger sig fremad og opad.','Sænk ned til bagbenene næsten rammer hæle. Pres op.'],
tips:'Isolerer quads med ekstrem effektivitet. Kræver god knæsundhed.',
fejl:'Hold overkroppen relativt oprejst — lean ikke for langt bagud.'},

/* ── LÅR (HAMSTRINGS) ────────────────────────────────────── */
{id:'leg_curl_lying',navn:'Leg curl (liggende)',engelsk:'lying leg curl',kategori:'Lår (hamstrings)',primær:'Lår (hamstrings)',sekundære:['Balder'],udstyr:'Maskine',sværhed:1,ikon:'⚙️',
beskrivelse:['Lig på maven i maskinen. Ankler bag rullerne.','Curl benene op mod balderne.','Hold 1 sek i toppen. Sænk langsomt.'],
tips:'Sænk langsomt med 3–4 sekunder for at øge muskelvækst.',
fejl:'Løft ikke hofterne fra puden — isolér hamstrings.'},

{id:'leg_curl_seated',navn:'Leg curl (siddende)',engelsk:'seated leg curl',kategori:'Lår (hamstrings)',primær:'Lår (hamstrings)',sekundære:[],udstyr:'Maskine',sværhed:1,ikon:'⚙️',
beskrivelse:['Sid i maskinen. Juster ankelpuden og lårpuden.','Curl benene ned mod gulvet.','Sænk langsomt til fuld udstrækning.'],
tips:'Siddende variant giver bedre stræk i toppen pga. hoftefleksion.',
fejl:'Hold ryggen mod ryglænet under hele bevægelsen.'},

{id:'nordic_curl',navn:'Nordic curl',engelsk:'nordic hamstring curl',kategori:'Lår (hamstrings)',primær:'Lår (hamstrings)',sekundære:[],udstyr:'Kropsvægt',sværhed:3,ikon:'🤸',
beskrivelse:['Knæl med anklerne fastholdt (af partner eller under en stang).','Sænk overkroppen fremad mod gulvet langsomt — bare hamstrings holder dig.','Fald kontrolleret næsten til gulvet. Brug hænderne til at "skubbe" op igen.'],
tips:'En af de mest effektive øvelser til forebyggelse af baglårs skader.',
fejl:'Sænk meget langsomt — dette er ekstremt krævende. Start med modificeret version.'},

{id:'stiff_leg_dl',navn:'Stiff-leg deadlift',engelsk:'stiff leg deadlift',kategori:'Lår (hamstrings)',primær:'Lår (hamstrings)',sekundære:['Balder','Ryg'],udstyr:'Vægtstang',sværhed:2,ikon:'🏋️',
beskrivelse:['Hold stangen foran lårene. Benene næsten strakte (stivere end RDL).','Lean fremover ved hoften til torso er næsten parallelt med gulvet.','Pres hofterne frem for at rejse sig.'],
tips:'Endnu mere hamstrings-fokuseret end RDL pga. mere strakte ben.',
fejl:'Hold ryggen neutral — aldrig rund under belastning.'},

{id:'glute_ham_raise',navn:'Glute-ham raise',engelsk:'glute ham raise',kategori:'Lår (hamstrings)',primær:'Lår (hamstrings)',sekundære:['Balder','Core'],udstyr:'Maskine',sværhed:3,ikon:'⚙️',
beskrivelse:['Placer dig i GHR-maskinen med knæe på puden og ankler fastholdtk.','Sænk overkroppen fremad mod gulvet kontrolleret.','Curl dig op igen ved at bøje knæene og bruge hamstrings.'],
tips:'Kombinerer knæfleksion og hofteekstension — unik for hamstrings.',
fejl:'Sænk meget langsomt til at starte — ekstremt krævende.'},

{id:'swiss_ball_leg_curl',navn:'Swiss ball leg curl',engelsk:'swiss ball leg curl',kategori:'Lår (hamstrings)',primær:'Lår (hamstrings)',sekundære:['Balder','Core'],udstyr:'Andet',sværhed:2,ikon:'⚙️',
beskrivelse:['Lig på ryggen med hæle på en Swiss ball.','Løft hofterne fra gulvet. Curl bolden ind mod balderne.','Stræk benene igen.'],
tips:'Træner hamstrings med hofteekstension — ligner glute-ham raise.',
fejl:'Hold hofterne oppe under hele bevægelsen.'},

{id:'single_leg_rdl',navn:'Single-leg Romanian deadlift',engelsk:'single leg romanian deadlift',kategori:'Lår (hamstrings)',primær:'Lår (hamstrings)',sekundære:['Balder','Core'],udstyr:'Håndvægt',sværhed:2,ikon:'💪',
beskrivelse:['Stå på et ben. Hold håndvægt i modsatte hånd.','Lean fremover ved hoften med neutral ryg. Det frie ben løfter bagud.','Sænk til torso er parallelt med gulvet. Pres hoften frem og stå op igen.'],
tips:'Fremragende for balance, stabilitet og unilateral hamstring-styrke.',
fejl:'Hold hoftene parallelle — undgå at åbne hoften til siden.'},

/* ── LÆGGE ───────────────────────────────────────────────── */
{id:'calf_standing',navn:'Standing calf raise',engelsk:'standing calf raise',kategori:'Lægge',primær:'Lægge',sekundære:[],udstyr:'Maskine',sværhed:1,ikon:'⚙️',
beskrivelse:['Stå i standing calf raise maskinen eller på kanten af en step.','Sænk hælene så langt ned som muligt for fuld stræk.','Pres op på tæerne til maksimal kontraktion.','Hold 1–2 sek i toppen. Sænk langsomt.'],
tips:'Fuld ROM er afgørende — stræk i bunden, klem i toppen.',
fejl:'Bøj ikke i knæene — hold benene strakte (aktiverer gastrocnemius).'},

{id:'calf_seated',navn:'Seated calf raise',engelsk:'seated calf raise',kategori:'Lægge',primær:'Lægge',sekundære:[],udstyr:'Maskine',sværhed:1,ikon:'⚙️',
beskrivelse:['Sid i seated calf raise maskinen. Puder over knæene.','Sænk hælene ned for fuld stræk.','Pres op til toppen. Hold kontraktion.'],
tips:'Bøjede knæ aktiverer soleus mere end gastrocnemius.',
fejl:'Brug fuld ROM — ikke kun halvt bevægeudslag.'},

{id:'calf_leg_press',navn:'Leg press calf raise',engelsk:'leg press calf raise',kategori:'Lægge',primær:'Lægge',sekundære:[],udstyr:'Maskine',sværhed:1,ikon:'⚙️',
beskrivelse:['Sid i leg press maskinen. Placer kun tæerne nederst på platformen.','Pres tæerne fremad til fuldt udstrakt.','Sænk kontrolleret til fuld stræk.'],
tips:'Brug moderat vægt og fokus på fuld ROM.',
fejl:'Hold benene næsten strakte under hele øvelsen.'},

{id:'donkey_calf',navn:'Donkey calf raise',engelsk:'donkey calf raise',kategori:'Lægge',primær:'Lægge',sekundære:[],udstyr:'Håndvægt',sværhed:2,ikon:'💪',
beskrivelse:['Lean fremover 90° med hænder støttet på en bænk. Tæerne på en step.','Sænk hælene ned for fuld stræk.','Pres op til toppen.'],
tips:'Hoftefleksion i denne position giver ekstra stræk på gastrocnemius.',
fejl:'Hold ryggen neutral — lean fra hoften, ikke ryggen.'},

{id:'single_leg_calf',navn:'Single-leg calf raise',engelsk:'single leg calf raise',kategori:'Lægge',primær:'Lægge',sekundære:[],udstyr:'Kropsvægt',sværhed:2,ikon:'🤸',
beskrivelse:['Stå på ét ben på kanten af en step. Anden fod hænger.','Sænk hælen til fuld stræk.','Pres op til toppen. Klem i toppen.'],
tips:'Brug finger på en væg/stang til balance. Tung nok med kropsvægt alene.',
fejl:'Bøj ikke knæet — fuld isolering af læggen.'},

{id:'tibialis_raise',navn:'Tibialis raise',engelsk:'tibialis raise',kategori:'Lægge',primær:'Lægge',sekundære:[],udstyr:'Kropsvægt',sværhed:1,ikon:'🤸',
beskrivelse:['Stå med hælene på kanten af en step (eller gulvet). Tæerne i luften.','Løft tæerne så højt som muligt.','Sænk langsomt.'],
tips:'Træner skinnebenet (tibialis anterior) — vigtigt for løbere.',
fejl:'Hold benene strakte.'},

/* ── CARDIO ──────────────────────────────────────────────── */
{id:'treadmill_walk',navn:'Løbebånd (gang)',engelsk:'treadmill walking',kategori:'Cardio',primær:'Cardio',sekundære:['Ben'],udstyr:'Maskine',sværhed:1,ikon:'🚶',
beskrivelse:['Indstil hastighed til 5–7 km/t. Brug inkline (1–3%) for ekstra kalorieforbrænding.','Gå med naturlig gangart. Undgå at holde i håndtagene.','Hold gangen i 20–45 minutter.'],
tips:'Inkline walking er effektivt til fedtforbrænding uden påvirkning af led.',
fejl:'Undgå at se ned i gulvet — hold blikket fremad.'},

{id:'treadmill_run',navn:'Løbebånd (løb)',engelsk:'treadmill running',kategori:'Cardio',primær:'Cardio',sekundære:['Ben'],udstyr:'Maskine',sværhed:2,ikon:'🏃',
beskrivelse:['Start med 5 min opvarmning i gangtempo. Øg gradvist til løbehastighed.','Hold en bæredygtig pace i den ønskede varighed (20–40 min).','Afkøl med 5 min gang.'],
tips:'Zone 2 cardio (kan tale men er anstrengt) er optimal til fedtforbrænding.',
fejl:'Ikke starte for hurtigt — byg hastighed gradvist.'},

{id:'stationary_bike',navn:'Stationær cykel',engelsk:'stationary bike',kategori:'Cardio',primær:'Cardio',sekundære:['Ben'],udstyr:'Maskine',sværhed:1,ikon:'🚴',
beskrivelse:['Justér sadelhøjde så benet er næsten strakt i bunden.','Pedal i moderat tempo (60–80 rpm) med modstand der giver let anstrengelse.','Hold i 20–45 minutter.'],
tips:'Skånsom for leddene — fremragende restitutions-cardio.',
fejl:'Pedal ikke kun med tæerne — brug hele fodfladen.'},

{id:'rowing_machine',navn:'Romaskine',engelsk:'rowing machine',kategori:'Cardio',primær:'Cardio',sekundære:['Ryg','Ben','Core'],udstyr:'Maskine',sværhed:2,ikon:'🚣',
beskrivelse:['Sæt dig på maskinen, grib åren. Knæene bøjede, tag strakt foran.','Begynd med ben-drive (60%), derefter lean bagover (20%), til sidst arm-pull (20%).','Hold armene trukket ind til nedre bryst/øvre mave. Forny.'],
tips:'Sekvens er vigtig: ben → krop → arme. Omvendt på vejen frem.',
fejl:'Undgå at trække med ryggen før benene er strakte.'},

{id:'elliptical',navn:'Ellipsetrainer',engelsk:'elliptical',kategori:'Cardio',primær:'Cardio',sekundære:['Ben','Skulder'],udstyr:'Maskine',sværhed:1,ikon:'⚙️',
beskrivelse:['Trin op på maskinen. Grib håndtagene.','Pedal i jævnt tempo med modstand der giver moderat anstrengelse.','Brug armene aktivt frem og tilbage.'],
tips:'Ellipsetrainer er skånsom for knæ og hofter — god for restitution.',
fejl:'Undgå at hænge i armene — brug dem aktivt.'},

{id:'stepmaster',navn:'Stepmaster',engelsk:'stair climber',kategori:'Cardio',primær:'Cardio',sekundære:['Balder','Lår (quads)'],udstyr:'Maskine',sværhed:2,ikon:'⚙️',
beskrivelse:['Stå på trappemaskinen. Sæt hastighed til moderat niveau.','Tag naturlige step — tryk hælen ned på hvert trin.','Hold i 15–30 minutter.'],
tips:'Excellent for balder og kondition. Undgå at holde i håndtagene.',
fejl:'Undgå at hænge i armene — det reducerer effekten markant.'},

{id:'jump_rope',navn:'Hoppetov',engelsk:'jump rope',kategori:'Cardio',primær:'Cardio',sekundære:['Lægge','Skulder'],udstyr:'Andet',sværhed:2,ikon:'🪃',
beskrivelse:['Hold tovets håndtag. Start med enkle hop.','Hop med begge ben simultant eller skift fod.','Byg varighed: start 1 min, byg til 3–5 min kontinuerligt.'],
tips:'Et af de mest effektive konditionsredskaber. Kalorieforbrænding svarende til løb.',
fejl:'Hop kun 2–3 cm fra gulvet — ikke høje hop.'},

{id:'hiit',navn:'HIIT intervaller',engelsk:'HIIT intervals',kategori:'Cardio',primær:'Cardio',sekundære:['Hele kroppen'],udstyr:'Kropsvægt',sværhed:3,ikon:'⚡',
beskrivelse:['Varm op 5 min. Vælg øvelse (sprints, burpees, cykel).','Arbejd med MAKSIMAL intensitet i 20–40 sek.','Hold i 10–20 sek. Gentag 8–15 runder.','Afkøl 5 min.'],
tips:'20/10 Tabata-protokol er klassisk og effektiv. Max 3 gange ugentligt.',
fejl:'HIIT er ineffektiv hvis du ikke arbejder til MAKSIMAL intensitet i arbejdsperioderne.'},

{id:'burpee',navn:'Burpees',engelsk:'burpee',kategori:'Cardio',primær:'Cardio',sekundære:['Bryst','Ben','Core'],udstyr:'Kropsvægt',sværhed:3,ikon:'⚡',
beskrivelse:['Stå oprejst. Hop ned i squat-position og sæt hænder i gulvet.','Hop benene bagud til plankeposition. Lav en push-up (valgfri).','Hop benene frem igen og rejs dig eksplosivt op. Hop med armene oppe.'],
tips:'Perfekt kondition-øvelse som bruger hele kroppen.',
fejl:'Oprethold neutral ryg i planke-positionen.'},

{id:'jumping_jack',navn:'Jumping jacks',engelsk:'jumping jack',kategori:'Cardio',primær:'Cardio',sekundære:['Skulder','Ben'],udstyr:'Kropsvægt',sværhed:1,ikon:'🤸',
beskrivelse:['Stå oprejst med fødder samlet og arme langs kroppen.','Hop ud med benene og løft armene over hovedet simultant.','Hop tilbage til startposition.'],
tips:'God opvarmningsøvelse eller lavintensitets cardio-element.',
fejl:'Hold knæene let bøjede for at skåne leddene.'},

{id:'box_jump',navn:'Box jumps',engelsk:'box jump',kategori:'Cardio',primær:'Cardio',sekundære:['Lår (quads)','Balder','Lægge'],udstyr:'Andet',sværhed:2,ikon:'📦',
beskrivelse:['Stå foran en stabil boks (50–75 cm). Knæ let bøjede.','Hop eksplosivt op på boksen — land blødt med bøjede knæ.','Stå oprejst på toppen. Stig ned (eller hop ned). Gentag.'],
tips:'Fokus på blød landing — dæmpet, ikke hård. Træner eksplosiv kraft.',
fejl:'Hop ikke ned fra boksen — stig ned for at reducere pres på sener.'},

{id:'kb_swing_cardio',navn:'Kettlebell swings',engelsk:'kettlebell swing',kategori:'Cardio',primær:'Cardio',sekundære:['Balder','Ryg','Core'],udstyr:'Kettlebell',sværhed:2,ikon:'🏋️',
beskrivelse:['Hold kettlebell med begge hænder foran underlivet.','Bøj let i knæene og hæng kettlebell bagud mellem benene.','Pres hofterne eksplosivt frem — kettlebell svinger op til brysthøjde.','Lad den svinge tilbage og gentag rytmisk.'],
tips:'Kraft fra hofterne — ikke armene. Eksplosivt hip drive er nøglen.',
fejl:'Dette er ikke en squat — det er et hip hinge.'},

{id:'assault_bike',navn:'Assault bike',engelsk:'assault bike',kategori:'Cardio',primær:'Cardio',sekundære:['Hele kroppen'],udstyr:'Maskine',sværhed:3,ikon:'🚴',
beskrivelse:['Sid på cyklen. Grib håndtagene.','Pedal og skub/træk håndtagene frem og tilbage simultant.','Kør i moderat til høj intensitet.'],
tips:'Assault bike er ekstremt hård — start med korte intervaller.',
fejl:'Brug begge arme og ben aktivt — ikke kun benene.'},

{id:'sprint_intervals',navn:'Sprint intervaller',engelsk:'sprint interval',kategori:'Cardio',primær:'Cardio',sekundære:['Ben'],udstyr:'Kropsvægt',sværhed:3,ikon:'⚡',
beskrivelse:['Varm op 5–10 min med let jogging.','Sprint maksimalt i 15–30 sek.','Gå eller jog i 60–90 sek restitution. Gentag 6–10 gange.'],
tips:'Sprint intervaller er tideffektiv fedtforbrænding og forbedrer VO2 max hurtigt.',
fejl:'Varm grundigt op — kolde muskler + sprint = øget skaderisiko.'},

{id:'swimming',navn:'Svømning',engelsk:'swimming',kategori:'Cardio',primær:'Cardio',sekundære:['Hele kroppen'],udstyr:'Andet',sværhed:2,ikon:'🏊',
beskrivelse:['Varm op med 100–200 m crawl i lavt tempo.','Svøm i et bæredygtigt tempo. Varier stile for variation.','Hold i 20–45 minutter med korte pauser.'],
tips:'Svømning er skånsom for alle led. Fremragende restitutions-cardio.',
fejl:'Fokus på teknik — ineffektiv teknik øger træthed markant.'},

{id:'outdoor_cycling',navn:'Cykling (udendørs)',engelsk:'outdoor cycling',kategori:'Cardio',primær:'Cardio',sekundære:['Ben','Core'],udstyr:'Andet',sværhed:1,ikon:'🚴',
beskrivelse:['Start med flad rute til konditionsopbygning.','Hold en pace der er anstrengende men bæredygtig.','Varier rute og underlag for at udfordre dig selv.'],
tips:'Zone 2 cykling (næse-vejrtrækning mulig) er fremragende til fedtforbrænding.',
fejl:'Juster sadelhøjden korrekt — forkert saddel giver knæproblemer.'},

/* ── HELKROP / FUNKTIONEL ────────────────────────────────── */
{id:'kettlebell_swing',navn:'Kettlebell swing',engelsk:'kettlebell swing',kategori:'Helkrop',primær:'Balder',sekundære:['Ryg','Core','Lår (hamstrings)'],udstyr:'Kettlebell',sværhed:2,ikon:'🏋️',
beskrivelse:['Stå med kb foran dig. Grib med begge hænder, skulderbredde.','Hinge i hoften og sving kb bagud mellem benene.','Pres hofterne eksplosivt frem — sving kb op til bryst/skulder-højde.','Kontrollér tilbageswinget. Gentag rytmisk.'],
tips:'Kraft fra hofterne (posteriorchain) — armene er passive kabler.',
fejl:'Bøj ikke for meget i knæene — dette er HIP HINGE, ikke squat.'},

{id:'clean_press',navn:'Clean & press',engelsk:'clean and press',kategori:'Helkrop',primær:'Skuldre',sekundære:['Balder','Ryg','Ben','Core'],udstyr:'Vægtstang',sværhed:3,ikon:'🏋️',
beskrivelse:['Stang på gulvet. Grib skulderbredde. Eksplosivt løft stangen til skulderne (clean).','Brug hofterne og benene til at drive stangen fra skuldrene over hovedet.','Stå oprejst med stangen over skuldrene. Sænk kontrolleret.'],
tips:'Clean & press er én af de bedste helkrops-styrkeøvelser.',
fejl:'Synkronisér ben-drive med arm-presset — timing er alt.'},

{id:'thruster',navn:'Thruster',engelsk:'thruster',kategori:'Helkrop',primær:'Skuldre',sekundære:['Lår (quads)','Core','Balder'],udstyr:'Vægtstang',sværhed:3,ikon:'🏋️',
beskrivelse:['Hold stang/håndvægte i front rack position.','Squat dybt ned med front rack.','Brug ben-drive til at rejse dig og pres stangen over hovedet simultant.'],
tips:'Thrusteren kombinerer front squat og overhead press i én flydende bevægelse.',
fejl:'Brug ben-drivekraften — pres ikke kun med armene.'},

{id:'turkish_getup',navn:'Turkish get-up',engelsk:'turkish get up',kategori:'Helkrop',primær:'Core',sekundære:['Skulder','Balder','Ben'],udstyr:'Kettlebell',sværhed:3,ikon:'🏋️',
beskrivelse:['Lig på ryggen med kb i én hånd lodret over skulderen.','Bevæg dig sekventielt: sid op → knæl → stå — mens kb holdes lodret over dig.','Omvendt bevægelse ned til startposition.'],
tips:'Langsom og kontrolleret — fokus på skulder stabilitet og bevægelseskvalitet.',
fejl:'Hold øjet på kettlebellen hele vejen — tab aldrig fokus.'},

{id:'bear_crawl',navn:'Bear crawl',engelsk:'bear crawl',kategori:'Helkrop',primær:'Core',sekundære:['Skulder','Ben'],udstyr:'Kropsvægt',sværhed:2,ikon:'🐻',
beskrivelse:['Start i "bear" position: hænder og tæer i gulvet, knæ 5 cm fra gulvet.','Bevæg modsatte arm og ben frem simultant.','Kravl fremad (eller bagud) en bestemt distance.'],
tips:'Hold nakken neutral og kernen spændt. Knæene forbliver 5 cm fra gulvet.',
fejl:'Lad ikke hofterne svaje op og ned under bevægelsen.'},

{id:'sled_push',navn:'Sled push',engelsk:'sled push',kategori:'Helkrop',primær:'Ben',sekundære:['Skuldre','Core'],udstyr:'Andet',sværhed:2,ikon:'🏋️',
beskrivelse:['Placer hænderne på slædehaandtagene. Lean fremover (45°).','Driv slæden fremad med eksplosive skridt.','Hold kroppen i den faste vinkel under hele distancen.'],
tips:'Fremragende til kondition, sprint-styrke og lower body power.',
fejl:'Hold ryggen neutral — lean fra hoften, ikke ryggen.'},

{id:'battle_ropes',navn:'Battle ropes',engelsk:'battle ropes',kategori:'Helkrop',primær:'Skulder',sekundære:['Core','Ben','Ryg'],udstyr:'Andet',sværhed:2,ikon:'🌊',
beskrivelse:['Hold et reb i hver hånd. Stå i atletisk position.','Alternér arme op og ned i bølgebevægelse (eller simultant).','Hold i 20–40 sek intenst arbejde.'],
tips:'Varier: alternerende bølger, simultane bølger, slam, cirkel-bevægelse.',
fejl:'Hold kernen aktiv — undgå at kroppen svajer med i bevægelsen.'},

{id:'broad_jump',navn:'Broad jumps',engelsk:'broad jump',kategori:'Helkrop',primær:'Ben',sekundære:['Core','Balder'],udstyr:'Kropsvægt',sværhed:2,ikon:'🦘',
beskrivelse:['Stå med fødder skulderbredde. Squat let ned og arm bagud.','Hop eksplosivt fremad så langt som muligt.','Land blødt med bøjede knæ i atletisk position.'],
tips:'Horisontal power-øvelse. God til atleter og explosive sports.',
fejl:'Land altid blødt — hård landing øger skaderisiko.'},

{id:'med_ball_slam',navn:'Medicine ball slam',engelsk:'medicine ball slam',kategori:'Helkrop',primær:'Core',sekundære:['Skulder','Ryg','Ben'],udstyr:'Andet',sværhed:2,ikon:'🏐',
beskrivelse:['Hold en medicinbold med begge hænder over hovedet.','Smid bolden med fuld kraft direkte ned i gulvet.','Fang bolden på opgangen (eller saml den op).'],
tips:'Tillader 100% eksplosiv kraft — fremragende for power og stressrelief.',
fejl:'Brug core og latissimus til at trække ned — ikke kun armene.'},

{id:'power_clean',navn:'Power clean',engelsk:'power clean',kategori:'Helkrop',primær:'Ben',sekundære:['Ryg','Skulder','Core'],udstyr:'Vægtstang',sværhed:3,ikon:'🏋️',
beskrivelse:['Stangen på gulvet. Grib skulderbredde. Ryggen neutral.','Eksplosivt løft stangen forbi knæene og driv hofterne frem.','Shrug skuldrene og træk stangen op til skuldrene i en "front rack".'],
tips:'Power clean er basis for olympisk weightlifting. Kræv coaching for korrekt teknik.',
fejl:'Stangen SKAL forblive tæt på kroppen under hele løftet.'},

{id:'wall_ball',navn:'Wall ball',engelsk:'wall ball',kategori:'Helkrop',primær:'Ben',sekundære:['Skuldre','Core'],udstyr:'Andet',sværhed:2,ikon:'🏀',
beskrivelse:['Hold medicinbold foran brystet. Stå foran en væg (mål: 3 m oppe).','Squat dybt ned. Brug benene til at kaste bolden op mod målpunkt.','Fang bolden og gå direkte ned i næste squat.'],
tips:'Klassisk CrossFit-øvelse. Fremragende for kondition og helkrop.',
fejl:'Kast med hele kroppen — ikke kun arme.'},

{id:'tire_flip',navn:'Dæk flip',engelsk:'tire flip',kategori:'Helkrop',primær:'Ben',sekundære:['Ryg','Skulder','Core'],udstyr:'Andet',sværhed:3,ikon:'🔄',
beskrivelse:['Squatned til dækket. Grib underside med underhåndsgreb.','Brug ben-drive til at løfte dækket. Shift hænder til push position.','Pres dækket over til den anden side.'],
tips:'Kombination af sumo deadlift og push press. Bruges i konditionstræning.',
fejl:'Hold ryggen neutral — aldrig rund ved løftets start.'},

{id:'slam_ball',navn:'Slam ball',engelsk:'slam ball',kategori:'Helkrop',primær:'Core',sekundære:['Skulder','Ryg'],udstyr:'Andet',sværhed:2,ikon:'🏐',
beskrivelse:['Hold slam ball (der ikke springer) over hovedet.','Smid den med maksimal kraft direkte ned i gulvet.','Saml den op og gentag.'],
tips:'Slamball er tungere og harder end medicinbold. Fokus på total body power.',
fejl:'Stå tæt på bolden under opsang — undgå at bøje dig for langt frem.'}


/* ── EKSTRA ØVELSER — runder op til 200+ ─────────────────── */
,
// Bryst (ekstra)
{id:'pushup_pike',navn:'Pike push-up',engelsk:'pike push up',kategori:'Bryst',primær:'Bryst',sekundære:['Skuldre','Triceps'],udstyr:'Kropsvægt',sværhed:2,ikon:'🤸',beskrivelse:['Start i high plank. Løft hofterne op så kroppen danner en omvendt V.','Sænk hovedet mod gulvet ved at bøje albuerne.','Pres op igen.'],tips:'God overgang mod håndstandspres.',fejl:'Hold benene strakte — ikke bøj knæ.'},
{id:'dumbbell_pullover',navn:'Dumbbell pullover',engelsk:'dumbbell pullover',kategori:'Bryst',primær:'Bryst',sekundære:['Ryg','Triceps'],udstyr:'Håndvægt',sværhed:2,ikon:'💪',beskrivelse:['Læg dig på tværs af en bænk. Hold én håndvægt med begge hænder over brystet.','Sænk håndvægten bagud over hoved i en bue. Mærk strækket i bryst og lat.','Bring tilbage over brystet.'],tips:'Aktiverer bredt over bryst og lat — unik kombinations-øvelse.',fejl:'Bøj let i albuerne — aldrig låste albuer.'},
{id:'floor_press',navn:'Floor press',engelsk:'floor press',kategori:'Bryst',primær:'Bryst',sekundære:['Triceps'],udstyr:'Håndvægt',sværhed:1,ikon:'💪',beskrivelse:['Lig på gulvet med håndvægte. Albuerne hviler i gulvet i bunden.','Pres håndvægtene op.','Sænk kontrolleret til albuerne rammer gulvet.'],tips:'Begrænset ROM beskytter skuldrene — god for folk med skulderproblemer.',fejl:'Pause kort i bunden for at eliminere stretch reflex.'},

// Ryg (ekstra)
{id:'renegade_row',navn:'Renegade row',engelsk:'renegade row',kategori:'Ryg',primær:'Ryg',sekundære:['Core','Bryst'],udstyr:'Håndvægt',sværhed:3,ikon:'💪',beskrivelse:['Start i push-up position med en håndvægt i hver hånd.','Hold plankeposition stabil. Træk den ene håndvægt op til hoften.','Sæt ned og gentag på anden side.'],tips:'Hold hofterne fuldstændig stabile — ingen rotation.',fejl:'Brug lette vægte til at starte — core-kravet er højt.'},
{id:'iso_row',navn:'Isometrisk row-hold',engelsk:'isometric row hold',kategori:'Ryg',primær:'Ryg',sekundære:['Biceps'],udstyr:'Kabel',sværhed:2,ikon:'🔗',beskrivelse:['Udfør en seated cable row.','Hold kontraktionen i 3–5 sekunder i toppen.','Stræk langsomt til startposition.'],tips:'Isometrisk hold øger TUT (time under tension) og muskelvækst.',fejl:'Hold skuldrene nede under holdet.'},
{id:'wide_row',navn:'Bred cable row',engelsk:'wide grip cable row',kategori:'Ryg',primær:'Ryg',sekundære:['Bagreste skulder'],udstyr:'Kabel',sværhed:2,ikon:'🔗',beskrivelse:['Brug bred stang på kabel-maskinen.','Træk til brystet med albuerne ud til siderne.','Klem midtre ryg i slutposition.'],tips:'Bredt greb fokuserer på midtre og øvre ryg.',fejl:'Undgå for meget bagover-lean.'},

// Skuldre (ekstra)
{id:'cable_face_pull',navn:'Cable face pull (reb)',engelsk:'cable face pull',kategori:'Skuldre',primær:'Skuldre',sekundære:['Øvre ryg'],udstyr:'Kabel',sværhed:1,ikon:'🔗',beskrivelse:['Kabel i øjenhøjde med reb-attachment.','Træk rebet mod ansigtet med albuerne høje og udad.','Rotér hænderne udad i slutpositionen — tommelfingrene bag.'],tips:'Essentiel for skulder-sundhed og rotatorcuff-styrke.',fejl:'Træk ikke med albuerne nedad — hold dem oppe.'},
{id:'band_pull_apart',navn:'Band pull-apart',engelsk:'band pull apart',kategori:'Skuldre',primær:'Skuldre',sekundære:['Øvre ryg'],udstyr:'Andet',sværhed:1,ikon:'🔧',beskrivelse:['Hold et elastikbånd med begge hænder foran dig, armene strakte.','Træk båndet fra hinanden til armene er i en T-form.','Vend langsomt tilbage.'],tips:'Fremragende prehab/rehab øvelse. Lav 20–30 reps dagligt.',fejl:'Hold armene strakte under hele bevægelsen.'},
{id:'db_lateral_seated',navn:'Siddende lateral raise',engelsk:'seated lateral raise',kategori:'Skuldre',primær:'Skuldre',sekundære:[],udstyr:'Håndvægt',sværhed:1,ikon:'💪',beskrivelse:['Sid på kanten af en bænk. Håndvægte foran hofterne.','Løft til siden til skulderhøjde.','Sænk langsomt.'],tips:'Siddende eliminerer sving — ren isolation.',fejl:'Lean ikke til side for at løfte højere.'},

// Biceps (ekstra)
{id:'cable_21s',navn:'21s curl (kabel)',engelsk:'cable 21s',kategori:'Biceps',primær:'Biceps',sekundære:[],udstyr:'Kabel',sværhed:2,ikon:'🔗',beskrivelse:['7 reps i bundhalvdelen (0–90°).','7 reps i tophavdelen (90–topp).','7 reps fuld ROM. I alt 21 reps.'],tips:'Intenst teknik-sæt. Brug lav vægt.',fejl:'Kontrollér alle dele — ingen swing i nogen del.'},
{id:'chin_negative',navn:'Negative chin-ups',engelsk:'negative chin up',kategori:'Biceps',primær:'Biceps',sekundære:['Ryg'],udstyr:'Kropsvægt',sværhed:3,ikon:'🤸',beskrivelse:['Stå på en stol og start i top-positionen af en chin-up.','Sænk kroppen ekstremt langsomt (5–10 sek) til fuldt udstrakt.','Brug stolen til at komme op igen.'],tips:'Excentrisk træning giver stor muskelvækst. God til begyndere der ikke kan lave chin-ups endnu.',fejl:'Sænk — lad dig ikke bare falde ned.'},
{id:'prone_curl',navn:'Bænk håndvægt curl (prone)',engelsk:'prone incline curl',kategori:'Biceps',primær:'Biceps',sekundære:[],udstyr:'Håndvægt',sværhed:2,ikon:'💪',beskrivelse:['Læg dig med maven mod en incline bænk (45°). Arme hænger ned.','Curl håndvægtene op med supineret greb.','Sænk langsomt.'],tips:'Fremragende peak-kontraktion pga. tyngdekraftens bane.',fejl:'Hold skuldrene mod bænken — undgå at trække dem opad.'},

// Triceps (ekstra)
{id:'tricep_pushdown_rope',navn:'Triceps pushdown (reb)',engelsk:'rope pushdown',kategori:'Triceps',primær:'Triceps',sekundære:[],udstyr:'Kabel',sværhed:1,ikon:'🔗',beskrivelse:['Kabel i topposition med reb-attachment.','Pres rebet ned. Spred enderne ud til siden i bunden.','Vend langsomt tilbage.'],tips:'Rebets spredning giver bedre lateral hoved-aktivering.',fejl:'Hold albuerne tæt til kroppen under hele bevægelsen.'},
{id:'pushdown_v_bar',navn:'Triceps pushdown (V-stang)',engelsk:'v bar pushdown',kategori:'Triceps',primær:'Triceps',sekundære:[],udstyr:'Kabel',sværhed:1,ikon:'🔗',beskrivelse:['Fastgør V-stang i topposition.','Grib stangen med overhåndsgreb.','Pres ned til fuld udstrækning.'],tips:'V-stang giver god "squeeze" i bunden.',fejl:'Lad ikke albuerne flytte sig fremad under presset.'},
{id:'lying_tricep_ext_db',navn:'Liggende triceps extension (håndvægt)',engelsk:'lying tricep extension dumbbell',kategori:'Triceps',primær:'Triceps',sekundære:[],udstyr:'Håndvægt',sværhed:2,ikon:'💪',beskrivelse:['Læg dig på bænk med en håndvægt i hver hånd over brystet.','Bøj albuerne og sænk håndvægtene mod skuldrene (ikke panden).','Stræk op igen.'],tips:'Mere skulderskånsom end skull crushers da håndvægtene sænkes til skulder-niveau.',fejl:'Hold albuerne stationære — kun underarmen bevæger sig.'},

// Core (ekstra)
{id:'stirring_pot',navn:'Stirring the pot',engelsk:'stirring the pot',kategori:'Core/Mave',primær:'Core/Mave',sekundære:['Skulder'],udstyr:'Andet',sværhed:3,ikon:'⚙️',beskrivelse:['Underarmplanke med armene på en Swiss ball.','Rotér armene i cirkel — som at røre i en gryde.','Hold kernen ekstremt stabil.'],tips:'Meget avanceret instabilitets-øvelse fra Stuart McGill.',fejl:'Hold hofterne helt stabile — ingen rokken.'},
{id:'landmine_rotation',navn:'Landmine rotation',engelsk:'landmine rotation',kategori:'Core/Mave',primær:'Core/Mave',sekundære:['Skulder'],udstyr:'Vægtstang',sværhed:2,ikon:'🏋️',beskrivelse:['Hold enden af stangen med begge hænder foran brystet.','Rotér stangen til siden ved at vride overkroppen.','Hold armene strakte. Vend til midten og gentag.'],tips:'Funktionel rotationsstyrke. Kan laves knælende eller stående.',fejl:'Brug benene og hofterne — ikke kun armene.'},
{id:'cable_wood_chop',navn:'Cable wood chop',engelsk:'cable wood chop',kategori:'Core/Mave',primær:'Core/Mave',sekundære:['Skulder'],udstyr:'Kabel',sværhed:2,ikon:'🔗',beskrivelse:['Kabel i topposition. Stå sidevænt.','Træk kablet diagonalt ned fra skulder til modsatte hofte.','Rotér overkroppen og hofterne i bevægelsen.'],tips:'Efterligner funktionelle rotationsbevægelser fra sport.',fejl:'Brug core til at rotere — ikke kun armene.'},

// Balder (ekstra)
{id:'fire_hydrant',navn:'Fire hydrant',engelsk:'fire hydrant',kategori:'Balder',primær:'Balder',sekundære:[],udstyr:'Kropsvægt',sværhed:1,ikon:'🤸',beskrivelse:['Start i tabletop position. Knæ under hofter.','Løft det ene knæ til siden (som en hund ved en brandhydrant).','Klem balder i toppen. Sænk.'],tips:'Aktiverer gluteus medius — god prehab og opvarmning.',fejl:'Hold hofterne parallelle — den ene side må ikke løfte sig.'},
{id:'sumo_rdl',navn:'Sumo RDL',engelsk:'sumo romanian deadlift',kategori:'Balder',primær:'Balder',sekundære:['Lår (hamstrings)'],udstyr:'Vægtstang',sværhed:2,ikon:'🏋️',beskrivelse:['Bred fodstilling (sumo) med tæerne udad. Hold stangen.','Hinge ved hoften med neutral ryg. Sænk til skinneben.','Pres hofterne frem og rejs.'],tips:'Sumo position aktiverer indre lår og balder mere.',fejl:'Hold ryggen neutral under hele bevægelsen.'},

// Lår quads (ekstra)
{id:'reverse_lunge',navn:'Reverse lunges',engelsk:'reverse lunge',kategori:'Lår (quads)',primær:'Lår (quads)',sekundære:['Balder'],udstyr:'Kropsvægt',sværhed:1,ikon:'🤸',beskrivelse:['Stå oprejst. Tag et skridt BAGUD med det ene ben.','Sænk bagknæet mod gulvet.','Pres op og bring benet frem igen.'],tips:'Reverse lunge er mere knæskånsom end fremad lunge.',fejl:'Hold overkroppen oprejst — lean ikke fremover.'},
{id:'cossack_squat',navn:'Cossack squat',engelsk:'cossack squat',kategori:'Lår (quads)',primær:'Lår (quads)',sekundære:['Balder','Indre lår'],udstyr:'Kropsvægt',sværhed:3,ikon:'🤸',beskrivelse:['Bred fodstilling. Armene ud foran for balance.','Squat ned til den ene side mens det andet ben er strakt.','Skub op igen og skift side.'],tips:'Fremragende for hoftemobilitet og lateral bevægestyrke.',fejl:'Hold hælen på det bøjede ben i gulvet.'},
{id:'leg_press_single',navn:'Enbens leg press',engelsk:'single leg press',kategori:'Lår (quads)',primær:'Lår (quads)',sekundære:['Balder'],udstyr:'Maskine',sværhed:2,ikon:'⚙️',beskrivelse:['Sid i leg press. Placer kun ét ben på platformen.','Pres med ét ben til næsten strakt.','Sænk kontrolleret.'],tips:'Afdækker styrkeforskelle mellem ben. Vigtig for restitution efter skader.',fejl:'Hold lænden mod sædet under hele bevægelsen.'},

// Lår hamstrings (ekstra)
{id:'dumbbell_rdl',navn:'Håndvægt RDL',engelsk:'dumbbell romanian deadlift',kategori:'Lår (hamstrings)',primær:'Lår (hamstrings)',sekundære:['Balder'],udstyr:'Håndvægt',sværhed:1,ikon:'💪',beskrivelse:['Hold håndvægte foran lårene.','Hinge ved hoften med neutral ryg.','Sænk til du mærker strækket. Pres op.'],tips:'God for begyndere — nemmere at lære end vægtstang RDL.',fejl:'Hold håndvægtene tæt til kroppen.'},
{id:'lying_hamstring_stretch_curl',navn:'Liggende hamstring curl (slow)',engelsk:'slow lying hamstring curl',kategori:'Lår (hamstrings)',primær:'Lår (hamstrings)',sekundære:[],udstyr:'Maskine',sværhed:2,ikon:'⚙️',beskrivelse:['Liggende leg curl maskine.','Curl op hurtigt (1 sek). Sænk meget langsomt (4–5 sek).','Fokus på ekscentrisk fase.'],tips:'Excentrisk overbelastning giver større muskelvækst.',fejl:'Hold hofterne på puden — undgå at løfte dem.'},
{id:'seated_good_morning',navn:'Siddende good morning',engelsk:'seated good morning',kategori:'Lår (hamstrings)',primær:'Lår (hamstrings)',sekundære:['Ryg'],udstyr:'Vægtstang',sværhed:2,ikon:'🏋️',beskrivelse:['Sid på en bænk med stangen på øvre ryg.','Lean fremover ved hoften til torso er parallelt med gulvet.','Pres hoften frem og rejs.'],tips:'Siddende version isolerer hamstrings mere end stående.',fejl:'Hold ryggen neutral under hele bevægelsen.'},

// Lægge (ekstra)
{id:'box_calf',navn:'Boks calf raise',engelsk:'box calf raise',kategori:'Lægge',primær:'Lægge',sekundære:[],udstyr:'Kropsvægt',sværhed:1,ikon:'📦',beskrivelse:['Stå med tæerne på kanten af en boks/step.','Sænk hælene til fuldt stræk.','Pres op til toppen. Klem maksimalt.'],tips:'Dybere stræk end gulv-version = større ROM = bedre vækst.',fejl:'Hold benene strakte for gastrocnemius-fokus.'},
{id:'jump_calf',navn:'Hoppe calf raise',engelsk:'jump calf raise',kategori:'Lægge',primær:'Lægge',sekundære:[],udstyr:'Kropsvægt',sværhed:2,ikon:'🤸',beskrivelse:['Stå på tæerne. Udfør hurtige, elastiske hop med minimal knæbøj.','Fokus på læggens springkraft.','30–50 hurtige reps.'],tips:'Træner den elastiske komponent af lægmuskulaturen.',fejl:'Hold knæene næsten strakte — det er et lægge-hop, ikke et leg-hop.'},

// Cardio (ekstra)
{id:'ski_erg',navn:'Ski erg',engelsk:'ski erg',kategori:'Cardio',primær:'Cardio',sekundære:['Ryg','Core','Skuldre'],udstyr:'Maskine',sværhed:2,ikon:'⛷️',beskrivelse:['Grib begge håndtag. Stå let bøjet.','Pres håndtagene ned og bagud i en koordineret bevægelse som langrend.','Kig fremad. Gentag rytmisk.'],tips:'God low-impact cardio som aktiverer overkroppen intensivt.',fejl:'Brug hele overkroppen — ikke kun armene.'},
{id:'cycling_sprint',navn:'Cykel-sprint',engelsk:'cycling sprint',kategori:'Cardio',primær:'Cardio',sekundære:['Ben'],udstyr:'Maskine',sværhed:3,ikon:'🚴',beskrivelse:['Stationær cykel på maksimal modstand.','Sprint i 10–20 sek med maksimal kraft.','Pedal let i 40–50 sek. Gentag 8–12 gange.'],tips:'High-intensity cycling intervals øger VO2 max hurtigt.',fejl:'Varm grundigt op — kolde ben + max sprint = skaderisiko.'},

// Helkrop (ekstra)
{id:'manmaker',navn:'Man maker',engelsk:'man maker',kategori:'Helkrop',primær:'Bryst',sekundære:['Ryg','Skuldre','Core','Ben'],udstyr:'Håndvægt',sværhed:3,ikon:'💪',beskrivelse:['Start i push-up position med håndvægte.','Udfør en push-up. Lav en renegade row med begge sider.','Hop benene ind og lav en clean + thruster.'],tips:'Komplet konditions-styrke-øvelse i én bevægelse.',fejl:'Brug lette vægte til at starte — teknisk og krævende.'},
{id:'sandbag_carry',navn:'Sandsæk bær',engelsk:'sandbag carry',kategori:'Helkrop',primær:'Core',sekundære:['Ben','Skulder'],udstyr:'Andet',sværhed:2,ikon:'🎒',beskrivelse:['Løft sandsæk op i skulder-bær position (over skulderen).','Gå en bestemt distance.','Sæt ned og skift skulder.'],tips:'Ustruktureret belastning kræver stor stabilisatormuskler-aktivering.',fejl:'Hold ryggen neutral — undgå at vride med sandsækken.'},
{id:'kb_goblet_squat',navn:'Kettlebell goblet squat',engelsk:'kettlebell goblet squat',kategori:'Helkrop',primær:'Lår (quads)',sekundære:['Core','Balder'],udstyr:'Kettlebell',sværhed:1,ikon:'🏋️',beskrivelse:['Hold kettlebell ved håndtaget foran brystet.','Squat dybt ned — albuer rammer indersiden af knæene i bunden.','Pres op.'],tips:'Kettlebell goblet squat er lidt sværere end håndvægt version pga. vægtfordeling.',fejl:'Hold knæene i linje med tæerne.'},
{id:'kb_clean',navn:'Kettlebell clean',engelsk:'kettlebell clean',kategori:'Helkrop',primær:'Balder',sekundære:['Ryg','Core'],udstyr:'Kettlebell',sværhed:2,ikon:'🏋️',beskrivelse:['Hold kettlebell foran underlivet. Sving den bagud.','Drev hofterne frem og træk kb op tæt mod kroppen.','"Punch" hånden igennem håndtaget og land kb i rack-position ved skulderen.'],tips:'Håndleddet roterer — kb rammer ikke håndleddet udefra.',fejl:'Lad ikke kb swinge langt ud fra kroppen — hold den tæt.'}



,
{id:'chest_dip_weighted',navn:'Weighted dips (bryst)',engelsk:'weighted chest dip',kategori:'Bryst',primær:'Bryst',sekundære:['Triceps'],udstyr:'Kropsvægt',sværhed:3,ikon:'💪',beskrivelse:['Fastgør et bæltevægt eller hold en håndvægt mellem benene.','Udfør dips med let fremoverlean for brystfokus.','Sænk til 90° og pres op.'],tips:'Progression fra bodyweight dips. Tilføj 2.5–5 kg ad gangen.',fejl:'Kontrollér nedfasen — gå ikke for hurtigt.'},
{id:'bb_row_underhand',navn:'Underhånds barbell row',engelsk:'underhand barbell row',kategori:'Ryg',primær:'Ryg',sekundære:['Biceps'],udstyr:'Vægtstang',sværhed:2,ikon:'🏋️',beskrivelse:['Som bent-over row men med underhåndsgreb (supineret).','Træk stangen til navlen.','Klem skulderbladsene.'],tips:'Supineret greb aktiverer biceps og nedre del af lat mere.',fejl:'Undgå overdriven bagover-lean — isolér ryggen.'},
{id:'lateral_raise_cable_cross',navn:'Kryds cable lateral raise',engelsk:'cross cable lateral raise',kategori:'Skuldre',primær:'Skuldre',sekundære:[],udstyr:'Kabel',sværhed:2,ikon:'🔗',beskrivelse:['Stå midt i kabelmaskinen. Tag det modsatte kabels håndtag.','Løft armen til siden (på tværs af kroppen).','Sænk langsomt.'],tips:'Kryds-kabel giver en unik vinkel på sidedelten.',fejl:'Undgå at drejer kroppen under løftet.'},
{id:'incline_hammer_curl',navn:'Incline hammer curl',engelsk:'incline hammer curl',kategori:'Biceps',primær:'Biceps',sekundære:['Underarme'],udstyr:'Håndvægt',sværhed:2,ikon:'💪',beskrivelse:['Incline bænk 60°. Sid tilbage med arme hængende.','Curl med neutralt greb (hammer-greb) til skulder.','Langsom ekscentrisk.'],tips:'Neutral greb i inklineret position giver fantastisk stræk af brachialis.',fejl:'Lad ikke albuerne svinge fremad.'},
{id:'lgr_oblique_crunch',navn:'Side crunch',engelsk:'side crunch',kategori:'Core/Mave',primær:'Core/Mave',sekundære:[],udstyr:'Kropsvægt',sværhed:1,ikon:'🤸',beskrivelse:['Lig på ryggen. Lad benene falde til den ene side.','Udfør crunches med overkroppen.','Skift side.'],tips:'Aktiverer oblique muskler effektivt.',fejl:'Hold skuldrene fladt mod gulvet under benet-rotation.'}


]; // end EXERCISES

/* ============================================================
   KATEGORIER  (til filtrer-chips)
   ============================================================ */
/* ============================================================
   DIREKTE BILLEDE-OPSLAG  (wger.de — ingen API-nøgle nødvendig)
   99 øvelser med verificerede URLs
   ============================================================ */
const WGER_IMAGES = {
  'bench_bar':'https://wger.de/media/exercise-images/192/Bench-press-1.png',
  'bench_db':'https://wger.de/media/exercise-images/97/Dumbbell-bench-press-1.png',
  'incline_bench':'https://wger.de/media/exercise-images/41/Incline-bench-press-1.png',
  'decline_bench':'https://wger.de/media/exercise-images/100/Decline-bench-press-1.png',
  'pec_deck':'https://wger.de/media/exercise-images/98/Butterfly-machine-2.png',
  'cable_crossover':'https://wger.de/media/exercise-images/71/Cable-crossover-2.png',
  'pushup':'https://wger.de/media/exercise-images/1551/a6a9e561-3965-45c6-9f2b-ee671e1a3a45.png',
  'dips_chest':'https://wger.de/media/exercise-images/194/34600351-8b0b-4cb0-8daa-583537be15b0.png',
  'chest_machine':'https://wger.de/media/exercise-images/1655/b263c968-e067-4750-916a-d8758a7df23e.webp',
  'incline_fly':'https://wger.de/media/exercise-images/828/2e959dab-f39b-4c7c-9063-eb43064ab5eb.png',
  'svaeveflyes':'https://wger.de/media/exercise-images/122/Incline-cable-flyes-1.png',
  'cable_fly_low':'https://wger.de/media/exercise-images/1296/c42782fe-337a-44f4-9079-7f6dedab4885.png',
  'cable_fly_high':'https://wger.de/media/exercise-images/71/Cable-crossover-2.png',
  'wide_pushup':'https://wger.de/media/exercise-images/1551/a6a9e561-3965-45c6-9f2b-ee671e1a3a45.png',
  'deadlift':'https://wger.de/media/exercise-images/184/1709c405-620a-4d07-9658-fade2b66a2df.jpeg',
  'seated_cable_row':'https://wger.de/media/exercise-images/1117/e74255c0-67a0-4309-b78d-2d79e6ff8c11.png',
  'bb_row':'https://wger.de/media/exercise-images/109/Barbell-rear-delt-row-1.png',
  'db_row':'https://wger.de/media/exercise-images/81/a751a438-ae2d-4751-8d61-cef0e9292174.png',
  'lat_pulldown_narrow':'https://wger.de/media/exercise-images/158/02e8a7c3-dc67-434e-a4bc-77fdecf84b49.webp',
  'pullup':'https://wger.de/media/exercise-images/475/b0554016-16fd-4dbe-be47-a2a17d16ae0e.jpg',
  'chinup':'https://wger.de/media/exercise-images/181/Chin-ups-2.png',
  'tbar_row':'https://wger.de/media/exercise-images/106/T-bar-row-1.png',
  'onearm_row':'https://wger.de/media/exercise-images/1186/1987a039-cf35-437e-bbdc-40c53dd7d053.jpg',
  'face_pull':'https://wger.de/media/exercise-images/1732/d13b9adb-968e-4f73-95e6-b16690bcf616.jpg',
  'rack_pull':'https://wger.de/media/exercise-images/161/Dead-lifts-2.png',
  'good_morning':'https://wger.de/media/exercise-images/116/Good-mornings-2.png',
  'hyperextension':'https://wger.de/media/exercise-images/128/Hyperextensions-1.png',
  'back_extension':'https://wger.de/media/exercise-images/1348/a3769120-2445-49f2-97d3-afc1238bfc2a.webp',
  'straight_arm_pulldown':'https://wger.de/media/exercise-images/1726/2e7e541b-5f55-405a-ae78-3e71b3f42db4.png',
  'chest_supported_row':'https://wger.de/media/exercise-images/1283/e7262f70-7512-408a-8d00-4c499ef632fc.jpg',
  'mil_press':'https://wger.de/media/exercise-images/1893/7dbad19e-0616-41fd-9d7d-3e21649c0eea.png',
  'db_shoulder_press':'https://wger.de/media/exercise-images/123/dumbbell-shoulder-press-large-1.png',
  'lateral_raise':'https://wger.de/media/exercise-images/148/lateral-dumbbell-raises-large-2.png',
  'front_raise':'https://wger.de/media/exercise-images/256/b7def5bc-2352-499b-b9e5-fff741003831.png',
  'rear_delt_fly':'https://wger.de/media/exercise-images/829/ad724e5c-b1ed-49e8-9279-a17545b0dd0b.png',
  'cable_lateral_raise':'https://wger.de/media/exercise-images/1378/7c1fcf34-fb7e-45e7-a0c1-51f296235315.jpg',
  'upright_row':'https://wger.de/media/exercise-images/693/05c91bd2-7814-40b6-b2d1-51ae942b8321.png',
  'shrug_bar':'https://wger.de/media/exercise-images/150/Barbell-shrugs-1.png',
  'shrug_db':'https://wger.de/media/exercise-images/1645/9e730259-1dcd-4b5e-b4cc-9ebc0cfda75c.webp',
  'machine_shoulder_press':'https://wger.de/media/exercise-images/53/Shoulder-press-machine-2.png',
  'push_press':'https://wger.de/media/exercise-images/478/70a2d72c-a822-45f3-8de2-54ea85951b84.jpg',
  'bb_curl':'https://wger.de/media/exercise-images/74/Bicep-curls-1.png',
  'db_curl':'https://wger.de/media/exercise-images/81/Biceps-curl-1.png',
  'hammer_curl':'https://wger.de/media/exercise-images/86/Bicep-hammer-curl-1.png',
  'cable_curl':'https://wger.de/media/exercise-images/912/e10a034f-6370-4dd6-b1c2-416b27844529.png',
  'preacher_curl':'https://wger.de/media/exercise-images/193/Preacher-curl-3-1.png',
  'reverse_curl':'https://wger.de/media/exercise-images/1190/c05818bf-1c81-46df-9f24-42e354265388.png',
  'concentration_curl':'https://wger.de/media/exercise-images/1109/00b0a0bf-c14a-4f13-bb14-62c09030a1aa.png',
  'tricep_pushdown':'https://wger.de/media/exercise-images/805/7a437824-e2cc-46e1-804a-674f0ea31d25.png',
  'overhead_tricep_ext':'https://wger.de/media/exercise-images/1519/fab7f641-27d4-40b5-8edd-1a0a137bfd94.gif',
  'skull_crusher':'https://wger.de/media/exercise-images/84/Lying-close-grip-triceps-press-to-chin-1.png',
  'close_grip_bench':'https://wger.de/media/exercise-images/88/Narrow-grip-bench-press-1.png',
  'dips_triceps':'https://wger.de/media/exercise-images/83/Bench-dips-1.png',
  'kickback':'https://wger.de/media/exercise-images/990/de20457c-914a-45c9-8cf9-0ad9739759a1.png',
  'diamond_pushup':'https://wger.de/media/exercise-images/1086/b2ee8d9b-0480-4992-8494-c223b37c2696.jpg',
  'cable_overhead_ext':'https://wger.de/media/exercise-images/1298/ec4b83ec-5a8f-4303-9050-99ec4389bc2a.png',
  'bench_dip':'https://wger.de/media/exercise-images/83/Bench-dips-1.png',
  'tricep_pushdown_rope':'https://wger.de/media/exercise-images/1900/a8243245-8f8f-4e2b-93ca-694d416cb11d.png',
  'wrist_curl':'https://wger.de/media/exercise-images/51/f1730f56-7aca-4566-8338-3e42b1bee6e1.webp',
  'reverse_wrist_curl':'https://wger.de/media/exercise-images/1333/89f43354-32e3-473a-9bcf-caca51f1a8e3.webp',
  'plank':'https://wger.de/media/exercise-images/458/b7bd9c28-9f1d-4647-bd17-ab6a3adf5770.png',
  'crunch':'https://wger.de/media/exercise-images/91/Crunches-1.png',
  'leg_raise':'https://wger.de/media/exercise-images/125/Leg-raises-2.png',
  'hanging_leg_raise':'https://wger.de/media/exercise-images/979/27097a3a-5749-428d-b94c-6082afe390f6.png',
  'russian_twist':'https://wger.de/media/exercise-images/1193/70ca5d80-3847-4a8c-8882-c6e9e485e29e.png',
  'ab_wheel':'https://wger.de/media/exercise-images/1573/a9ab402b-61ef-4d60-b91a-df52bf7f41a9.jpg',
  'pallof_press':'https://wger.de/media/exercise-images/1194/074e1766-4208-4a67-a211-9721772d99b0.png',
  'dead_bug':'https://wger.de/media/exercise-images/957/0fd94587-6021-4763-856e-7227f5fcba2a.png',
  'rdl':'https://wger.de/media/exercise-images/1652/0306c8c0-70cc-45d4-92de-6fa72ceaa834.webp',
  'sumo_deadlift':'https://wger.de/media/exercise-images/630/b0f0c7d8-5878-4d9e-b820-21acc013741d.webp',
  'hip_thrust':'https://wger.de/media/exercise-images/1642/a81ad922-caf5-47f8-99b4-640cb0717436.webp',
  'cable_kickback':'https://wger.de/media/exercise-images/1613/a851fe9d-771f-44da-82f0-799e02ae3fd1.jpg',
  'squat_bar':'https://wger.de/media/exercise-images/1801/60043328-1cfb-4289-9865-aaf64d5aaa28.jpg',
  'goblet_squat':'https://wger.de/media/exercise-images/203/1c052351-2af0-4227-aeb0-244008e4b0a8.jpeg',
  'leg_press':'https://wger.de/media/exercise-images/371/d2136f96-3a43-4d4c-9944-1919c4ca1ce1.webp',
  'leg_extension':'https://wger.de/media/exercise-images/851/4d621b17-f6cb-4107-97c0-9f44e9a2dbc6.webp',
  'bulgarian_split_squat':'https://wger.de/media/exercise-images/988/6283b258-a4d7-4833-84f7-a38987022d3d.png',
  'lunge':'https://wger.de/media/exercise-images/984/5c7ffe68-e7b2-47f3-a22a-f9cc28640432.png',
  'step_up':'https://wger.de/media/exercise-images/981/f9377a7e-eb58-4cca-b805-2d36863aeb03.png',
  'hack_squat':'https://wger.de/media/exercise-images/130/Narrow-stance-hack-squats-1-1024x721.png',
  'front_squat':'https://wger.de/media/exercise-images/191/Front-squat-1-857x1024.png',
  'pistol_squat':'https://wger.de/media/exercise-images/456/3b681e59-377b-40db-9113-ca5873ce084b.jpg',
  'reverse_lunge':'https://wger.de/media/exercise-images/999/d0931eb3-8db0-4049-bb08-aa4036072056.jfif',
  'leg_curl_lying':'https://wger.de/media/exercise-images/154/lying-leg-curl-machine-large-1.png',
  'leg_curl_seated':'https://wger.de/media/exercise-images/117/seated-leg-curl-large-1.png',
  'single_leg_rdl':'https://wger.de/media/exercise-images/1736/aa724cc5-c485-4f3e-9d2a-0c6ae4baefbe.png',
  'calf_standing':'https://wger.de/media/exercise-images/622/9a429bd0-afd3-4ad0-8043-e9beec901c81.jpeg',
  'calf_seated':'https://wger.de/media/exercise-images/1620/edd40e39-e337-4460-a8dd-6127d40ddd16.jpeg',
  'calf_leg_press':'https://wger.de/media/exercise-images/146/8b284904-d072-4381-a256-4c81d8fd9c1f.png',
  'treadmill_walk':'https://wger.de/media/exercise-images/1615/7792295c-83b6-4ea8-9353-ce02f0ad2559.jpg',
  'treadmill_run':'https://wger.de/media/exercise-images/1615/7792295c-83b6-4ea8-9353-ce02f0ad2559.jpg',
  'stationary_bike':'https://wger.de/media/exercise-images/1618/c18baedc-ff98-4fb2-b4f5-38a05c12f637.png',
  'jumping_jack':'https://wger.de/media/exercise-images/320/6c9124b6-3551-47a8-9c22-20141c8b9c53.png',
  'kettlebell_swing':'https://wger.de/media/exercise-images/960/da4d0560-da89-4bb5-b91f-746458fb04ad.png',
  'clean_press':'https://wger.de/media/exercise-images/1901/046f0f42-0ed5-48c5-a9ee-41de25e3b6a0.png',
  'kb_swing_cardio':'https://wger.de/media/exercise-images/960/da4d0560-da89-4bb5-b91f-746458fb04ad.png',
  'wall_ball':'https://wger.de/media/exercise-images/1100/ab203e0c-8220-4537-987c-871eb259d687.jpg',
  'power_clean':'https://wger.de/media/exercise-images/1638/046c09b0-c35d-48d0-a552-39dd49f956d2.webp',
};

const CATEGORIES = [
  'Alle','Bryst','Ryg','Skuldre','Biceps','Triceps',
  'Underarme','Core/Mave','Balder','Lår (quads)',
  'Lår (hamstrings)','Lægge','Cardio','Helkrop'
];

/* ============================================================
   NAVIGATOR-KONFIGURATION
   ============================================================ */
const NAV_ITEMS = [
  {id:'dashboard', label:'Hjem',      icon:'🏠'},
  {id:'program',   label:'Program',   icon:'📋'},
  {id:'library',   label:'Øvelser',   icon:'💪'},
  {id:'calories',  label:'Kalorier',  icon:'🥗'},
  {id:'progress',  label:'Fremgang',  icon:'📈'},
];

/* ============================================================
   APP KLASSE
   ============================================================ */
class FitPlanApp {
  constructor() {
    this.user       = null;
    this.program    = null;
    this.favorites  = [];   // array of exercise IDs
    this.progress   = [];
    this.settings   = {};
    this.gifCache   = {};

    // Onboarding temp state
    this.draft = {};
    this.onboardingStep = 1;

    // Library filter state
    this.libFilter   = 'Alle';
    this.libSearch   = '';

    // Program view state
    this.activeProgramDay = 0;

    this.init();
  }

  /* ──────────────────────────────────────────────────────
     STORAGE
  ────────────────────────────────────────────────────── */
  load() {
    try {
      this.user     = JSON.parse(localStorage.getItem('fitplan_user'))     || null;
      this.program  = JSON.parse(localStorage.getItem('fitplan_program'))  || null;
      this.favorites= JSON.parse(localStorage.getItem('fitplan_exercises'))|| [];
      this.progress = JSON.parse(localStorage.getItem('fitplan_progress')) || [];
      this.settings = JSON.parse(localStorage.getItem('fitplan_settings')) || {};
      this.gifCache = JSON.parse(localStorage.getItem('fitplan_gif_cache'))|| {};
    } catch(e) { console.warn('Load fejl:', e); }
  }

  save(key, data) {
    try { localStorage.setItem('fitplan_' + key, JSON.stringify(data)); }
    catch(e) { this.toast('Kunne ikke gemme data', 'error'); }
  }

  saveUser()      { this.save('user',     this.user);     }
  saveProgram()   { this.save('program',  this.program);  }
  saveFavorites() { this.save('exercises',this.favorites);}
  saveProgress()  { this.save('progress', this.progress); }
  saveSettings()  { this.save('settings', this.settings); }
  saveGifCache()  { this.save('gif_cache',this.gifCache); }

  /* ──────────────────────────────────────────────────────
     INIT
  ────────────────────────────────────────────────────── */
  init() {
    this.load();
    this.buildNav();
    this.setupModalClose();

    if (!this.user || !this.user.onboardingDone) {
      this.navigate('onboarding');
    } else {
      this.navigate('dashboard');
    }
  }

  /* ──────────────────────────────────────────────────────
     NAVIGATION
  ────────────────────────────────────────────────────── */
  navigate(view) {
    this.currentView = view;

    // hide all views
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));

    // show requested view
    const el = document.getElementById('view-' + view);
    if (el) el.classList.add('active');

    // update nav active state
    document.querySelectorAll('.nav-item, .nav-item-mobile').forEach(n => {
      n.classList.toggle('active', n.dataset.view === view);
    });

    // show/hide nav based on onboarding
    const showNav = view !== 'onboarding';
    document.getElementById('bottom-nav').style.display = showNav ? '' : 'none';
    document.getElementById('sidebar').style.display    = showNav ? '' : 'none';

    // render view
    switch(view) {
      case 'onboarding': this.renderOnboarding(); break;
      case 'dashboard':  this.renderDashboard();  break;
      case 'program':    this.renderProgram();    break;
      case 'library':    this.renderLibrary();    break;
      case 'calories':   this.renderCalories();   break;
      case 'progress':   this.renderProgress();   break;
    }

    window.scrollTo(0, 0);
  }

  /* ──────────────────────────────────────────────────────
     BUILD NAV
  ────────────────────────────────────────────────────── */
  buildNav() {
    // sidebar
    const sidebar = document.getElementById('sidebar-nav');
    sidebar.innerHTML = NAV_ITEMS.map(item => `
      <button class="nav-item" data-view="${item.id}" onclick="app.navigate('${item.id}')">
        <span class="nav-icon">${item.icon}</span>
        ${item.label}
      </button>
    `).join('');

    // bottom nav
    const bnav = document.getElementById('bottom-nav');
    bnav.innerHTML = NAV_ITEMS.map(item => `
      <button class="nav-item-mobile" data-view="${item.id}" onclick="app.navigate('${item.id}')">
        <span class="ni">${item.icon}</span>
        ${item.label}
      </button>
    `).join('');
  }

  /* ──────────────────────────────────────────────────────
     TOAST
  ────────────────────────────────────────────────────── */
  toast(msg, type = 'info') {
    const container = document.getElementById('toast-container');
    const t = document.createElement('div');
    t.className = `toast toast-${type}`;
    t.textContent = msg;
    container.appendChild(t);
    setTimeout(() => {
      t.style.animation = 'toastOut .3s ease forwards';
      setTimeout(() => t.remove(), 300);
    }, 2700);
  }

  /* ──────────────────────────────────────────────────────
     MODAL
  ────────────────────────────────────────────────────── */
  setupModalClose() {
    document.getElementById('modal-close').addEventListener('click', () => this.closeModal());
    document.getElementById('modal-overlay').addEventListener('click', e => {
      if (e.target === document.getElementById('modal-overlay')) this.closeModal();
    });
  }

  openModal(title, bodyHTML, footerHTML = '') {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML    = bodyHTML;
    const footer = document.getElementById('modal-footer');
    if (footerHTML) {
      footer.innerHTML = footerHTML;
      footer.style.display = '';
    } else {
      footer.style.display = 'none';
    }
    document.getElementById('modal-overlay').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    document.getElementById('modal-overlay').classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ──────────────────────────────────────────────────────
     API — ExerciseDB GIF
  ────────────────────────────────────────────────────── */
  // ── Illustration system ──────────────────────────────────
  // Lag 1: SVG muskeldiagram (altid tilgængeligt, offline)
  // Lag 2: wger.de billede (gratis API, ingen nøgle, async)

  // ── ILLUSTRATIONSSYSTEM ──────────────────────────────────────
  // Ensartede, professionelle øvelsesillustationer — fyldte figurer,
  // identisk visuel stil, animeret bevægelse for alle 13 kategorier.
  movementSVG(kategori) {
    // Farvepalette — alle illustrationer bruger nøjagtig disse
    const BG = '#0c0c1a';  // baggrund
    const BD = '#242448';  // krop (mørk indigo)
    const LB = '#1c1c3c';  // lys krop / sekundære led
    const HL = '#4f8ef7';  // highlight (aktiv muskel)
    const WB = '#303060';  // udstyr/stang
    const WT = '#454580';  // vægte
    const AR = '#f7764f';  // bevægelses-accent

    // Shared builders
    const R = (x,y,w,h,f,rx) =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx!=null?rx:Math.min(w,h)/2}" fill="${f}"/>`;
    const C = (cx,cy,r,f) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}"/>`;
    const E = (cx,cy,rx,ry,f,op=1,gl=false) =>
      `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" opacity="${op}"${gl?' filter="url(#gl)"':''}/>`;
    const AT = (v,d='1.7s') =>
      `<animateTransform attributeName="transform" type="translate" values="${v}" dur="${d}" repeatCount="indefinite" calcMode="spline" keySplines="0.42 0 0.58 1;0.42 0 0.58 1"/>`;
    const ARt = (v,o,d='1.7s') =>
      `<animateTransform attributeName="transform" type="rotate" values="${v}" dur="${d}" additive="sum" repeatCount="indefinite" calcMode="spline" keySplines="0.42 0 0.58 1;0.42 0 0.58 1" transform-origin="${o}"/>`;
    const LBL = (t) =>
      `<text x="60" y="135" text-anchor="middle" fill="#3a3a62" font-size="7" font-family="system-ui,sans-serif" font-weight="700" letter-spacing="1.2">${t}</text>`;

    const wrap = (body) =>
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" style="width:100%;height:100%;display:block">
      <defs>
        <filter id="gl"><feGaussianBlur stdDeviation="3" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <radialGradient id="bg" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stop-color="#13133a"/>
          <stop offset="100%" stop-color="${BG}"/>
        </radialGradient>
      </defs>
      <rect width="120" height="140" fill="url(#bg)"/>
      ${body}
    </svg>`;

    const svgs = {

/* ── 1. BRYST — bænkpres, sidevisning ──────────────────── */
'Bryst': wrap(`
  ${R(6,90,108,10,WB,5)} ${R(10,100,8,28,LB,3)} ${R(102,100,8,28,LB,3)}
  ${C(98,79,10,BD)} ${R(52,73,48,14,BD,7)}
  ${E(67,77,13,7,HL,0.85,true)}
  <g>${AT('0,0;0,-24;0,0')}
    ${R(53,50,10,27,BD,5)} ${R(67,50,10,27,BD,5)}
    ${R(22,44,76,8,WB,4)}
    ${R(16,37,12,22,WT,3)} ${R(92,37,12,22,WT,3)}
    ${R(20,37,6,22,LB,2)} ${R(94,37,6,22,LB,2)}
  </g>
  ${LBL('BRYSTØVELSE')}`),

/* ── 2. RYG — bent-over row, sidevisning ────────────────── */
'Ryg': wrap(`
  <line x1="10" y1="120" x2="110" y2="120" stroke="${WB}" stroke-width="4" stroke-linecap="round"/>
  ${R(38,90,16,32,BD,8)} ${R(64,90,16,32,BD,8)}
  ${R(34,118,22,8,LB,4)} ${R(62,118,22,8,LB,4)}
  <g transform="rotate(-48 62 90)">
    ${C(62,48,11,BD)} ${R(54,57,16,36,BD,8)}
    ${E(62,67,9,18,HL,0.8,true)}
  </g>
  <g transform="rotate(-48 62 90)">${AT('0,0;0,-22;0,0','1.6s')}
    ${R(42,85,12,24,BD,6)} ${R(68,85,12,24,BD,6)}
    ${R(28,104,68,8,WB,4)}
    ${R(22,98,12,20,WT,3)} ${R(88,98,12,20,WT,3)}
  </g>
  ${LBL('RYGØVELSE')}`),

/* ── 3. SKULDRE — OHP, forsidevisning ───────────────────── */
'Skuldre': wrap(`
  ${C(60,16,11,BD)}
  ${R(54,26,12,10,BD,5)}
  ${R(38,35,44,28,BD,10)}
  ${E(40,41,9,10,HL,0.85,true)} ${E(80,41,9,10,HL,0.85,true)}
  ${R(34,61,52,16,BD,8)} ${R(38,75,20,36,BD,8)} ${R(62,75,20,36,BD,8)}
  ${R(36,109,18,24,BD,8)} ${R(66,109,18,24,BD,8)}
  <g>${AT('0,0;0,-24;0,0')}
    ${R(20,38,14,28,BD,7)} ${R(86,38,14,28,BD,7)}
    ${R(18,30,14,10,BD,5)} ${R(88,30,14,10,BD,5)}
    ${R(10,26,100,8,WB,4)}
    ${R(4,20,14,20,WT,3)} ${R(102,20,14,20,WT,3)}
  </g>
  ${LBL('SKULDERØVELSE')}`),

/* ── 4. BICEPS — curl, sidevisning ─────────────────────── */
'Biceps': wrap(`
  ${C(60,16,11,BD)}
  ${R(54,26,12,10,BD,5)}
  ${R(40,35,40,28,BD,10)}
  ${R(34,61,52,16,BD,8)}
  ${R(38,75,20,38,BD,8)} ${R(62,75,20,38,BD,8)}
  ${R(36,111,18,16,BD,8)} ${R(66,111,18,16,BD,8)}
  ${R(86,37,12,28,BD,6)}
  <g transform="translate(86,63)">${ARt('-5 6 0;-80 6 0;-5 6 0','6 0')}
    ${E(6,4,8,16,HL,0.9,true)}
    ${R(0,0,12,26,BD,6)}
    ${C(6,30,7,WT)}
  </g>
  <g transform="translate(22,37)">${ARt('5 6 0;80 6 0;5 6 0','6 0')}
    ${E(6,4,8,16,HL,0.9,true)}
    ${R(0,0,12,28,BD,6)}
    ${C(6,32,7,WT)}
  </g>
  ${LBL('BICEPSØVELSE')}`),

/* ── 5. TRICEPS — pushdown, sidevisning ─────────────────── */
'Triceps': wrap(`
  ${R(52,0,16,12,WB,4)} ${R(56,12,8,14,WB,4)}
  ${C(60,38,11,BD)} ${R(54,48,12,10,BD,5)}
  ${R(40,57,40,26,BD,10)} ${R(34,81,52,14,BD,8)}
  ${R(38,93,20,36,BD,8)} ${R(62,93,20,36,BD,8)}
  ${R(38,127,20,12,BD,6)} ${R(62,127,20,12,BD,6)}
  ${R(20,60,12,28,BD,6)}
  <g transform="translate(86,60)">${ARt('-5 6 0;75 6 0;-5 6 0','6 0')}
    ${E(6,18,8,16,HL,0.9,true)}
    ${R(0,0,12,28,BD,6)}
    ${C(6,32,7,AR)}
  </g>
  ${LBL('TRICEPSØVELSE')}`),

/* ── 6. UNDERARME — wrist curl, siddende ───────────────── */
'Underarme': wrap(`
  ${R(20,80,80,12,WB,6)} ${R(20,92,12,35,LB,4)} ${R(88,92,12,35,LB,4)}
  ${C(60,36,11,BD)} ${R(54,46,12,10,BD,5)} ${R(42,55,36,30,BD,10)}
  ${R(36,83,18,18,BD,7)} ${R(66,83,18,18,BD,7)}
  ${R(22,63,16,24,BD,7)} ${R(82,63,16,24,BD,7)}
  <g transform="translate(22,85)">${ARt('0 8 2;-35 8 2;0 8 2','8 2','1.3s')}
    ${E(8,6,10,8,HL,0.85,true)}
    ${R(0,0,16,14,BD,7)}
    ${R(4,14,8,12,BD,4)}
    ${R(2,24,12,6,WT,2)}
  </g>
  <g transform="translate(82,85)">${ARt('0 8 2;35 8 2;0 8 2','8 2','1.3s')}
    ${E(8,6,10,8,HL,0.85,true)}
    ${R(0,0,16,14,BD,7)}
    ${R(4,14,8,12,BD,4)}
    ${R(2,24,12,6,WT,2)}
  </g>
  ${LBL('UNDERARMSØVELSE')}`),

/* ── 7. CORE/MAVE — crunch, sidevisning ─────────────────── */
'Core/Mave': wrap(`
  <line x1="10" y1="118" x2="110" y2="118" stroke="${WB}" stroke-width="4" stroke-linecap="round"/>
  ${R(24,106,72,14,BD,7)} ${R(28,114,18,8,LB,4)} ${R(74,114,18,8,LB,4)}
  <g>${AT('0,0;0,-18;0,0','1.8s')}
    ${C(92,86,10,BD)}
    ${R(52,90,44,18,BD,9)}
    ${E(68,96,18,9,HL,0.85,true)}
    ${R(42,97,16,14,BD,7)}
    ${R(36,104,16,16,BD,7)}
  </g>
  ${LBL('COREØVELSE')}`),

/* ── 8. BALDER — hip thrust, sidevisning ────────────────── */
'Balder': wrap(`
  ${R(6,92,40,12,WB,6)} ${R(74,92,40,12,WB,6)} ${R(8,104,10,28,LB,4)} ${R(102,104,10,28,LB,4)}
  <g>${AT('0,0;0,-24;0,0','1.7s')}
    ${C(22,72,10,BD)}
    ${R(30,68,48,16,BD,8)}
    ${E(56,73,16,9,HL,0.9,true)}
    ${R(46,83,26,12,BD,6)}
  </g>
  ${R(62,86,22,40,BD,8)} ${R(36,90,20,36,BD,8)}
  ${R(62,124,24,10,LB,5)} ${R(34,124,24,10,LB,5)}
  ${R(34,82,56,8,WB,4)} ${R(28,76,14,22,WT,4)} ${R(78,76,14,22,WT,4)}
  ${LBL('BALDE ØVELSE')}`),

/* ── 9. LÅR QUADS — squat, sidevisning ──────────────────── */
'Lår (quads)': wrap(`
  <line x1="10" y1="128" x2="110" y2="128" stroke="${WB}" stroke-width="4" stroke-linecap="round"/>
  <g>${AT('0,0;0,22;0,0','1.8s')}
    ${C(60,14,11,BD)}
    ${R(54,24,12,10,BD,5)}
    ${R(40,33,40,28,BD,10)}
    ${R(20,35,16,26,BD,7)} ${R(84,35,16,26,BD,7)}
    ${R(16,57,18,22,BD,7)} ${R(86,57,18,22,BD,7)}
    ${R(34,59,52,16,BD,8)}
  </g>
  <g>${AT('0,0;0,10;0,0','1.8s')}
    ${E(48,82,12,28,HL,0.85,true)} ${E(72,82,12,28,HL,0.85,true)}
    ${R(38,68,20,44,BD,8)} ${R(62,68,20,44,BD,8)}
  </g>
  <g>${AT('0,0;0,-8;0,0','1.8s')}
    ${R(34,110,22,22,BD,8)} ${R(64,110,22,22,BD,8)}
    ${R(32,126,26,8,LB,4)} ${R(62,126,26,8,LB,4)}
  </g>
  ${R(20,30,80,8,WB,4)} ${R(12,22,16,24,WT,4)} ${R(92,22,16,24,WT,4)}
  ${LBL('QUAD ØVELSE')}`),

/* ── 10. LÅR HAMSTRINGS — RDL, sidevisning ──────────────── */
'Lår (hamstrings)': wrap(`
  <line x1="10" y1="122" x2="110" y2="122" stroke="${WB}" stroke-width="4" stroke-linecap="round"/>
  ${R(38,90,22,34,BD,8)} ${R(60,90,22,34,BD,8)}
  ${R(34,118,26,8,LB,4)} ${R(60,118,26,8,LB,4)}
  ${E(49,90,12,22,HL,0.85,true)} ${E(71,90,12,22,HL,0.85,true)}
  <g transform-origin="60 90">${ARt('0 60 90;38 60 90;0 60 90','60 90','1.8s')}
    ${C(60,44,11,BD)}
    ${R(54,54,12,10,BD,5)}
    ${R(40,62,40,30,BD,10)}
    ${R(22,64,14,24,BD,7)} ${R(84,64,14,24,BD,7)}
    ${R(18,84,16,18,BD,7)} ${R(86,84,16,18,BD,7)}
  </g>
  ${R(26,90,8,24,WB,4)} ${R(86,90,8,24,WB,4)}
  ${LBL('HAMSTRING ØVELSE')}`),

/* ── 11. LÆGGE — calf raise, sidevisning ────────────────── */
'Lægge': wrap(`
  <line x1="10" y1="126" x2="110" y2="126" stroke="${WB}" stroke-width="4" stroke-linecap="round"/>
  <g>${AT('0,0;0,-16;0,0','1.5s')}
    ${C(60,14,11,BD)}
    ${R(54,24,12,10,BD,5)}
    ${R(40,33,40,28,BD,10)}
    ${R(20,35,16,26,BD,7)} ${R(84,35,16,26,BD,7)}
    ${R(16,57,18,20,BD,7)} ${R(86,57,18,20,BD,7)}
    ${R(34,59,52,14,BD,8)}
    ${R(38,71,20,42,BD,8)} ${R(62,71,20,42,BD,8)}
    ${R(36,111,22,14,BD,7)} ${R(62,111,22,14,BD,7)}
  </g>
  <g>${AT('0,0;0,-16;0,0','1.5s')}
    ${E(47,116,12,10,HL,0.9,true)} ${E(73,116,12,10,HL,0.9,true)}
    ${R(36,110,24,16,BD,7)} ${R(62,110,24,16,BD,7)}
    ${R(34,124,26,6,LB,3)} ${R(62,124,26,6,LB,3)}
  </g>
  ${LBL('LÆGGE ØVELSE')}`),

/* ── 12. CARDIO — løb ───────────────────────────────────── */
'Cardio': wrap(`
  ${C(72,16,11,BD)}
  ${R(66,26,12,10,BD,5)}
  ${R(54,34,28,26,BD,10)}
  <g>
    <animate attributeName="opacity" values="1;0.7;1" dur="0.5s" repeatCount="indefinite"/>
    ${E(68,44,14,13,HL,0.7,true)}
  </g>
  <g>${AT('-4,0;4,0;-4,0','0.5s','linear','')}
    ${R(36,38,14,24,BD,7)}
    ${R(34,58,12,20,BD,6)}
    ${R(30,76,14,8,BD,6)}
  </g>
  <g>${AT('4,0;-4,0;4,0','0.5s','linear','')}
    ${R(80,36,14,26,BD,7)}
    ${R(82,58,12,20,BD,6)}
    ${R(80,76,14,8,BD,6)}
  </g>
  <g>${AT('0,0;0,-8;0,0','0.5s','linear','')}
    ${R(52,58,22,40,BD,8)}
    ${R(38,96,20,32,BD,8)}
    ${R(36,126,24,8,LB,4)}
  </g>
  <g>${AT('0,-8;0,8;0,-8','0.5s','linear','')}
    ${R(62,58,22,38,BD,8)}
    ${R(64,94,20,32,BD,8)}
    ${R(64,124,24,8,LB,4)}
  </g>
  ${LBL('CARDIOØVELSE')}`),

/* ── 13. HELKROP — jumping jack, forsidevisning ─────────── */
'Helkrop': wrap(`
  ${C(60,14,11,BD)}
  ${R(54,24,12,10,BD,5)}
  ${R(40,33,40,28,BD,10)}
  ${R(34,59,52,16,BD,8)}
  <g>
    <animate attributeName="opacity" values="0.6;1;0.6" dur="1.0s" repeatCount="indefinite"/>
    ${E(60,47,20,15,HL,0.7,true)}
  </g>
  <g>${AT('0,0;0,-6;0,0','1.0s')}
    ${R(22,34,14,28,BD,7)} ${R(84,34,14,28,BD,7)}
    ${R(14,58,16,16,BD,7)} ${R(90,58,16,16,BD,7)}
  </g>
  <g>${AT('0,0;0,8;0,0','1.0s')}
    ${R(36,73,20,38,BD,8)} ${R(64,73,20,38,BD,8)}
    ${R(34,109,20,22,BD,8)} ${R(66,109,20,22,BD,8)}
    ${R(32,128,22,8,LB,4)} ${R(66,128,22,8,LB,4)}
  </g>
  ${LBL('HELKROPSØVELSE')}`)
    };
    return svgs[kategori] || svgs['Helkrop'];
  }

  // ── MUSKELDIAGRAM — menneskeligt krop med korrekte proportioner ──
  muscleSVG(kategori) {
    const BG = '#0c0c1a';
    const BD = '#1e1e3c';   // krop — mørk indigo
    const LN = '#2a2a52';   // krop lys (arme/ben)
    const SK = '#161630';   // skygge/dybde
    const c1 = '#4f8ef7';   // highlight blå
    const c2 = '#f7764f';   // highlight orange

    // Glow-filter id er unikt per view for at undgå konflikter
    const glow = (id) =>
      `<filter id="${id}"><feGaussianBlur stdDeviation="2.8" result="b"/>
       <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;

    // ── FRONT-VIEW KROP ─────────────────────────────────────────
    // viewBox 100×148 — nøje kalibrerede menneskeproporrioner
    const frontBody = () => `
      <!-- Hoved -->
      <ellipse cx="50" cy="12" rx="11" ry="13" fill="${BD}"/>
      <path d="M40 19 Q40 25 50 27 Q60 25 60 19" fill="${BD}"/>
      <!-- Hals -->
      <path d="M44 24 L44 30 L56 30 L56 24 Z" fill="${SK}"/>
      <!-- Trapez/skulder-top -->
      <path d="M44 28 Q34 28 22 36 L22 44 Q36 40 44 40 L56 40 Q64 40 78 44 L78 36 Q66 28 56 28 Z" fill="${BD}"/>
      <!-- Torso (bryst + mave) -->
      <path d="M22 40 L78 40 L76 88 L24 88 Z" fill="${BD}"/>
      <!-- Indre torso-dybde -->
      <path d="M32 42 L68 42 L66 86 L34 86 Z" fill="${SK}" opacity="0.4"/>
      <!-- Bækkenet -->
      <path d="M24 86 L76 86 Q76 100 70 104 L30 104 Q24 100 24 86 Z" fill="${BD}"/>
      <!-- Venstre overarm -->
      <path d="M20 38 L10 42 L8 72 L20 76 L24 44 Z" fill="${LN}"/>
      <!-- Venstre underarm -->
      <path d="M8 70 L6 92 L16 94 L20 74 Z" fill="${LN}"/>
      <!-- Venstre hånd -->
      <ellipse cx="11" cy="96" rx="5" ry="6" fill="${LN}"/>
      <!-- Højre overarm -->
      <path d="M80 38 L90 42 L92 72 L80 76 L76 44 Z" fill="${LN}"/>
      <!-- Højre underarm -->
      <path d="M92 70 L94 92 L84 94 L80 74 Z" fill="${LN}"/>
      <!-- Højre hånd -->
      <ellipse cx="89" cy="96" rx="5" ry="6" fill="${LN}"/>
      <!-- Venstre lår -->
      <path d="M28 102 L46 102 L44 132 L26 130 Z" fill="${LN}"/>
      <!-- Højre lår -->
      <path d="M54 102 L72 102 L74 130 L56 132 Z" fill="${LN}"/>
      <!-- Gap (skridtet) -->
      <path d="M46 100 L54 100 L54 108 L46 108 Z" fill="${BG}"/>
      <!-- Venstre skinneben -->
      <path d="M26 128 L44 130 L42 146 L24 144 Z" fill="${LN}"/>
      <!-- Højre skinneben -->
      <path d="M56 130 L74 128 L76 144 L58 146 Z" fill="${LN}"/>
      <!-- Fødder -->
      <ellipse cx="33" cy="147" rx="11" ry="4" fill="${BD}"/>
      <ellipse cx="67" cy="147" rx="11" ry="4" fill="${BD}"/>`;

    // ── BACK-VIEW KROP ──────────────────────────────────────────
    const backBody = () => `
      <!-- Hoved (set bagfra) -->
      <ellipse cx="50" cy="12" rx="11" ry="13" fill="${BD}"/>
      <!-- Hals -->
      <path d="M44 24 L44 30 L56 30 L56 24 Z" fill="${SK}"/>
      <!-- Trapez (prominenet bagfra) -->
      <path d="M44 28 Q30 29 20 38 L20 46 Q36 41 44 41 L56 41 Q64 41 80 46 L80 38 Q70 29 56 28 Z" fill="${BD}"/>
      <!-- Ryg-torso (bredere ved skulder, smalere ved talje) -->
      <path d="M20 42 L80 42 L76 90 L24 90 Z" fill="${BD}"/>
      <!-- Midter-ryg-linje -->
      <line x1="50" y1="42" x2="50" y2="90" stroke="${SK}" stroke-width="2.5"/>
      <!-- Bækkenet bagfra -->
      <path d="M24 88 L76 88 Q78 100 72 104 L28 104 Q22 100 24 88 Z" fill="${BD}"/>
      <!-- Venstre overarm (bagfra) -->
      <path d="M18 38 L8 42 L6 72 L18 76 L22 44 Z" fill="${LN}"/>
      <!-- Venstre underarm -->
      <path d="M6 70 L4 92 L14 94 L18 74 Z" fill="${LN}"/>
      <ellipse cx="9" cy="96" rx="5" ry="6" fill="${LN}"/>
      <!-- Højre overarm (bagfra) -->
      <path d="M82 38 L92 42 L94 72 L82 76 L78 44 Z" fill="${LN}"/>
      <!-- Højre underarm -->
      <path d="M94 70 L96 92 L86 94 L82 74 Z" fill="${LN}"/>
      <ellipse cx="91" cy="96" rx="5" ry="6" fill="${LN}"/>
      <!-- Venstre lår (bagfra) -->
      <path d="M26 102 L44 102 L42 132 L24 130 Z" fill="${LN}"/>
      <!-- Højre lår -->
      <path d="M56 102 L74 102 L76 130 L58 132 Z" fill="${LN}"/>
      <path d="M44 100 L56 100 L56 108 L44 108 Z" fill="${BG}"/>
      <!-- Venstre lægge -->
      <path d="M24 128 L42 130 L40 146 L22 144 Z" fill="${LN}"/>
      <!-- Højre lægge -->
      <path d="M58 130 L76 128 L78 144 L60 146 Z" fill="${LN}"/>
      <!-- Fødder -->
      <ellipse cx="31" cy="147" rx="11" ry="4" fill="${BD}"/>
      <ellipse cx="69" cy="147" rx="11" ry="4" fill="${BD}"/>`;

    const wrapSVG = (fid, isBack, highlights) =>
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 150" style="width:100%;height:100%;display:block">
        <defs>${glow(fid)}</defs>
        <rect width="100" height="150" fill="${BG}" rx="8"/>
        ${isBack ? backBody() : frontBody()}
        ${highlights}
      </svg>`;

    const hl = (shapes) => shapes;
    const G = (id) => `filter="url(#${id})"`;

    const maps = {
      'Bryst': wrapSVG('gf1',false,`
        <ellipse cx="36" cy="58" rx="13" ry="15" fill="${c1}" opacity="0.75" ${G('gf1')}/>
        <ellipse cx="64" cy="58" rx="13" ry="15" fill="${c1}" opacity="0.75" ${G('gf1')}/>`),

      'Ryg': wrapSVG('gb1',true,`
        <path d="M22 42 L46 42 L44 86 L24 84 Z" fill="${c1}" opacity="0.7" ${G('gb1')}/>
        <path d="M54 42 L78 42 L76 84 L56 86 Z" fill="${c1}" opacity="0.7" ${G('gb1')}/>
        <path d="M36 30 L64 30 L62 44 L38 44 Z" fill="${c2}" opacity="0.5" ${G('gb1')}/>`),

      'Skuldre': wrapSVG('gs1',false,`
        <ellipse cx="15" cy="57" rx="9" ry="14" fill="${c1}" opacity="0.85" ${G('gs1')}/>
        <ellipse cx="85" cy="57" rx="9" ry="14" fill="${c1}" opacity="0.85" ${G('gs1')}/>
        <path d="M34 30 L66 30 L62 43 L38 43 Z" fill="${c2}" opacity="0.55" ${G('gs1')}/>`),

      'Biceps': wrapSVG('gbi1',false,`
        <path d="M10 42 L22 42 L22 72 L10 70 Z" fill="${c1}" opacity="0.85" ${G('gbi1')}/>
        <path d="M90 42 L78 42 L78 72 L90 70 Z" fill="${c1}" opacity="0.85" ${G('gbi1')}/>`),

      'Triceps': wrapSVG('gt1',true,`
        <path d="M8 42 L20 42 L20 72 L8 70 Z" fill="${c2}" opacity="0.85" ${G('gt1')}/>
        <path d="M92 42 L80 42 L80 72 L92 70 Z" fill="${c2}" opacity="0.85" ${G('gt1')}/>`),

      'Underarme': wrapSVG('gu1',false,`
        <path d="M6 70 L18 74 L16 94 L4 92 Z" fill="${c1}" opacity="0.85" ${G('gu1')}/>
        <path d="M94 70 L82 74 L84 94 L96 92 Z" fill="${c1}" opacity="0.85" ${G('gu1')}/>`),

      'Core/Mave': wrapSVG('gc1',false,`
        <rect x="32" y="55" width="36" height="10" rx="3" fill="${c1}" opacity="0.7" ${G('gc1')}/>
        <rect x="32" y="67" width="36" height="10" rx="3" fill="${c1}" opacity="0.7" ${G('gc1')}/>
        <rect x="32" y="79" width="36" height="9" rx="3" fill="${c1}" opacity="0.65" ${G('gc1')}/>
        <rect x="49" y="55" width="2" height="33" fill="${BG}" opacity="0.5"/>`),

      'Balder': wrapSVG('gba1',true,`
        <ellipse cx="35" cy="98" rx="17" ry="13" fill="${c2}" opacity="0.82" ${G('gba1')}/>
        <ellipse cx="65" cy="98" rx="17" ry="13" fill="${c2}" opacity="0.82" ${G('gba1')}/>`),

      'Lår (quads)': wrapSVG('gq1',false,`
        <path d="M28 100 L46 100 L44 132 L26 130 Z" fill="${c1}" opacity="0.82" ${G('gq1')}/>
        <path d="M54 100 L72 100 L74 130 L56 132 Z" fill="${c1}" opacity="0.82" ${G('gq1')}/>`),

      'Lår (hamstrings)': wrapSVG('gh1',true,`
        <path d="M26 100 L44 100 L42 132 L24 130 Z" fill="${c1}" opacity="0.82" ${G('gh1')}/>
        <path d="M56 100 L74 100 L76 130 L58 132 Z" fill="${c1}" opacity="0.82" ${G('gh1')}/>`),

      'Lægge': wrapSVG('gl1',true,`
        <path d="M24 128 L42 130 L40 146 L22 144 Z" fill="${c1}" opacity="0.85" ${G('gl1')}/>
        <path d="M58 130 L76 128 L78 144 L60 146 Z" fill="${c1}" opacity="0.85" ${G('gl1')}/>`),

      'Cardio': wrapSVG('gca1',false,`
        <ellipse cx="50" cy="75" rx="42" ry="68" fill="${c2}" opacity="0.1" ${G('gca1')}/>
        <path d="M42 58 C42 53 37 51 35 56 C33 61 37 67 42 71 C47 67 51 61 49 56 C47 51 42 53 42 58Z"
          fill="${c2}" opacity="0.9" ${G('gca1')}/>`),

      'Helkrop': wrapSVG('ghk1',false,`
        <ellipse cx="36" cy="58" rx="13" ry="15" fill="${c1}" opacity="0.3"/>
        <ellipse cx="64" cy="58" rx="13" ry="15" fill="${c1}" opacity="0.3"/>
        <ellipse cx="15" cy="57" rx="9" ry="14" fill="${c1}" opacity="0.3"/>
        <ellipse cx="85" cy="57" rx="9" ry="14" fill="${c1}" opacity="0.3"/>
        <rect x="32" y="55" width="36" height="33" rx="5" fill="${c1}" opacity="0.25" ${G('ghk1')}/>
        <path d="M28 100 L46 100 L44 132 L26 130 Z" fill="${c1}" opacity="0.3"/>
        <path d="M54 100 L72 100 L74 130 L56 132 Z" fill="${c1}" opacity="0.3"/>`),
    };
    return maps[kategori] || maps['Helkrop'];
  }

  gifPlaceholder(exercise, size = 'card') {
    const svg = this.muscleSVG(exercise.kategori);
    if (size === 'modal') {
      return `<div class="exercise-modal-placeholder" style="padding:0;overflow:hidden;border-radius:var(--radius-lg)">
        ${svg}
      </div>`;
    }
    return `<div style="width:100%;height:100%">${svg}</div>`;
  }

  // Hent billede fra wger.de (gratis, ingen API-nøgle nødvendig)
  async fetchWger(exercise) {
    if (this.gifCache[exercise.id]) return this.gifCache[exercise.id];
    try {
      const name = encodeURIComponent(exercise.engelsk);
      const res1 = await fetch(
        `https://wger.de/api/v2/exerciseinfo/?format=json&language=2&name=${name}&limit=5`,
        { signal: AbortSignal.timeout(5000) }
      );
      if (!res1.ok) return null;
      const data1 = await res1.json();
      for (const ex of (data1.results || [])) {
        if (ex.images && ex.images.length > 0) {
          const imgUrl = ex.images[0].image;
          this.gifCache[exercise.id] = imgUrl;
          this.saveGifCache();
          return imgUrl;
        }
      }
    } catch(e) { /* timeout eller netværksfejl — ingen toast */ }
    return null;
  }

  // Prøv direkte WGER_IMAGES → wger API → ExerciseDB
  async fetchGif(exercise) {
    if (this.gifCache[exercise.id]) return this.gifCache[exercise.id];
    // 0) Direkte opslag — ingen netværkskald
    if (WGER_IMAGES[exercise.id]) {
      this.gifCache[exercise.id] = WGER_IMAGES[exercise.id];
      this.saveGifCache();
      return WGER_IMAGES[exercise.id];
    }
    // 1) wger.de gratis API
    const wgerUrl = await this.fetchWger(exercise);
    if (wgerUrl) return wgerUrl;
    // 2) ExerciseDB (kun hvis nøgle er indsat)
    if (RAPIDAPI_KEY !== 'DIN_API_NØGLE_HER') {
      try {
        const name = encodeURIComponent(exercise.engelsk);
        const res  = await fetch(
          `https://exercisedb.p.rapidapi.com/exercises/name/${name}?limit=1`,
          { headers: { 'X-RapidAPI-Key': RAPIDAPI_KEY, 'X-RapidAPI-Host': RAPIDAPI_HOST },
            signal: AbortSignal.timeout(5000) }
        );
        if (res.ok) {
          const data = await res.json();
          if (data?.[0]?.gifUrl) {
            this.gifCache[exercise.id] = data[0].gifUrl;
            this.saveGifCache();
            return data[0].gifUrl;
          }
        }
      } catch(e) { /* fallback til SVG */ }
    }
    return null;
  }

  async getGifImgHTML(exercise, size = 'card') {
    const url = await this.fetchGif(exercise);
    if (url) return `<img src="${url}" alt="${exercise.navn}" loading="lazy" style="width:100%;height:100%;object-fit:cover">`;
    return this.gifPlaceholder(exercise, size);
  }

  // Sync gif — bruger WGER_IMAGES lookup direkte (ingen API-kald nødvendigt)
  gifHTML(exercise, size = 'card') {
    // 1) localStorage cache
    if (this.gifCache[exercise.id]) {
      return `<img src="${this.gifCache[exercise.id]}" alt="${exercise.navn}"
        loading="lazy" style="width:100%;height:100%;object-fit:cover;background:#12122a"
        onerror="this.style.display='none';this.nextSibling.style.display='block'">
        <div style="display:none;width:100%;height:100%">${this.movementSVG(exercise.kategori)}</div>`;
    }
    // 2) Direkte WGER_IMAGES opslag — vises straks uden API-kald
    const directUrl = WGER_IMAGES[exercise.id];
    if (directUrl) {
      // Cache det for næste gang
      this.gifCache[exercise.id] = directUrl;
      return `<img src="${directUrl}" alt="${exercise.navn}"
        loading="lazy" style="width:100%;height:100%;object-fit:cover;background:#12122a"
        onerror="this.style.display='none';this.nextSibling.style.display='block'">
        <div style="display:none;width:100%;height:100%">${this.movementSVG(exercise.kategori)}</div>`;
    }
    // 3) Ingen URL — vis animeret SVG (async fetch kører i baggrunden)
    const svg = this.movementSVG(exercise.kategori);
    return `<div class="muscle-svg-wrap" data-exid="${exercise.id}" style="width:100%;height:100%;overflow:hidden">${svg}</div>`;
  }

  /* ──────────────────────────────────────────────────────
     UTILITIES
  ────────────────────────────────────────────────────── */
  today() {
    return new Date().toISOString().split('T')[0];
  }

  formatDate(str) {
    if (!str) return '';
    const d = new Date(str + 'T12:00:00');
    return d.toLocaleDateString('da-DK', {day:'numeric', month:'short', year:'numeric'});
  }

  getDayName(idx) {
    return ['Mandag','Tirsdag','Onsdag','Torsdag','Fredag','Lørdag','Søndag'][idx] || `Dag ${idx+1}`;
  }

  getExerciseById(id) {
    return EXERCISES.find(e => e.id === id) || null;
  }

  isFavorite(id) {
    return this.favorites.includes(id);
  }

  toggleFavorite(id) {
    if (this.isFavorite(id)) {
      this.favorites = this.favorites.filter(f => f !== id);
    } else {
      this.favorites.push(id);
    }
    this.saveFavorites();
  }

  // Count-up animation
  countUp(el, target, duration = 1000, decimals = 0, suffix = '') {
    const start   = performance.now();
    const initial = 0;
    const step = ts => {
      const progress = Math.min((ts - start) / duration, 1);
      const ease     = 1 - Math.pow(1 - progress, 3); // cubic ease out
      const val      = initial + (target - initial) * ease;
      el.textContent = val.toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // Rep/set/rest strings based on goal+experience
  getSetsReps(kategori) {
    const goal = this.user?.maal || 'muskelmasse';
    const exp  = this.user?.erfaring || 'begynder';

    const sets = exp === 'begynder' ? 3 : exp === 'øvet' ? 4 : 5;

    if (goal === 'fedt') {
      return { sets, reps: '12–15', rest: '60 sek' };
    } else if (goal === 'styrke') {
      return { sets: exp === 'begynder' ? 3 : 5, reps: '4–6', rest: '3–5 min' };
    } else if (goal === 'kondition') {
      return { sets: 3, reps: '15–20', rest: '30–45 sek' };
    } else if (goal === 'muskelmasse') {
      return { sets, reps: '8–12', rest: '90 sek' };
    } else if (goal === 'lean') {
      // Lean gains: hypertrofi-rep-range + moderat rest → stimulus for muskelvækst med kaloriebalance
      return { sets, reps: '8–15', rest: '75 sek' };
    } else {
      return { sets: 3, reps: '10–12', rest: '90 sek' };
    }
  }

  /* ──────────────────────────────────────────────────────
     TDEE / MACRO CALCULATOR
  ────────────────────────────────────────────────────── */
  calcBMR() {
    if (!this.user) return 0;
    const { køn, alder, vægt, højde } = this.user;
    if (køn === 'kvinde') {
      return (10 * vægt) + (6.25 * højde) - (5 * alder) - 161;
    } else {
      return (10 * vægt) + (6.25 * højde) - (5 * alder) + 5;
    }
  }

  calcTDEE() {
    const bmr = this.calcBMR();
    const multipliers = { stillesiddende:1.2, let:1.375, moderat:1.55, meget:1.725, ekstremt:1.9 };
    const m = multipliers[this.user?.aktivitet] || 1.375;
    return Math.round(bmr * m);
  }

  calcGoalCalories(tdee) {
    const goal = this.user?.maal || 'form';
    if (goal === 'fedt') return Math.max(Math.round(tdee - 500), Math.round(tdee * 0.8));
    if (goal === 'muskelmasse') return Math.round(tdee + 300);
    if (goal === 'lean') return tdee; // Rekomp: præcis vedligeholdelse
    return tdee;
  }

  calcMacros(kcal) {
    const vægt   = this.user?.vægt || 80;
    const goal   = this.user?.maal || 'form';
    // Lean gains → højere protein (2.3 g/kg) for at understøtte muskelvækst i kaloriebalance
    const proteinPerKg = goal === 'lean' ? 2.3 : 2.1;
    const protein_g = Math.round(vægt * proteinPerKg);
    const fat_g     = Math.round((kcal * 0.27) / 9);
    const carb_g    = Math.round((kcal - (protein_g * 4) - (fat_g * 9)) / 4);
    return { protein: protein_g, fat: fat_g, carbs: Math.max(carb_g, 50) };
  }

} // end class

/* ============================================================
   ONBOARDING  (trin 1–6)
   ============================================================ */

FitPlanApp.prototype.renderOnboarding = function() {
  const el = document.getElementById('view-onboarding');
  el.innerHTML = `
    <div class="onboarding-header">
      <div class="logo-big">Fit<span>Plan</span></div>
      <p style="color:var(--text-secondary);font-size:.9rem">Dit personlige træningsprogram</p>
    </div>
    <div class="progress-bar-wrap" id="ob-progress"></div>
    <div id="ob-step-container"></div>
    <div class="onboarding-footer" id="ob-footer"></div>
  `;
  this.renderOnboardingStep();
};

FitPlanApp.prototype.renderOnboardingStep = function() {
  const step = this.onboardingStep;
  const totalSteps = 6;

  // Progress bar
  const progEl = document.getElementById('ob-progress');
  progEl.innerHTML = Array.from({length: totalSteps}, (_, i) => {
    const cls = i + 1 < step ? 'done' : i + 1 === step ? 'active' : '';
    return `<div class="progress-step ${cls}"></div>`;
  }).join('');

  // Footer buttons
  const footer = document.getElementById('ob-footer');
  const isFirst = step === 1;
  const isLast  = step === totalSteps;
  footer.innerHTML = `
    ${!isFirst ? `<button class="btn btn-secondary btn-full" onclick="app.obPrev()">← Tilbage</button>` : ''}
    <button class="btn btn-primary btn-full" onclick="app.obNext()" id="ob-next-btn">
      ${isLast ? 'Generer mit program 🚀' : 'Næste →'}
    </button>
  `;

  // Step content
  const container = document.getElementById('ob-step-container');
  const steps = [
    this.obStep1.bind(this),
    this.obStep2.bind(this),
    this.obStep3.bind(this),
    this.obStep4.bind(this),
    this.obStep5.bind(this),
    this.obStep6.bind(this),
  ];
  container.innerHTML = steps[step - 1]();

  // Init step-specific listeners
  if (step === 3) this.initStep3Listeners();
  if (step === 5) this.initStep5Listeners();
};

/* ── Trin 1: Personlig info ──────────────────────────────── */
FitPlanApp.prototype.obStep1 = function() {
  const d = this.draft;
  return `
    <div class="onboarding-step active">
      <div class="step-title">Hvem er du? 👋</div>
      <div class="step-subtitle">Trin 1 af 6 — Personlig information</div>

      <div class="form-group">
        <label>Dit navn</label>
        <input class="input-field" type="text" id="ob-navn" placeholder="Fx Anders" value="${d.navn||''}" maxlength="40">
      </div>

      <div class="form-group">
        <label>Køn</label>
        <div class="radio-group" id="ob-køn">
          ${[['mand','Mand 👨'],['kvinde','Kvinde 👩'],['andet','Andet']].map(([v,l]) =>
            `<label class="radio-row ${d.køn===v?'selected':''}" data-val="${v}">
              <input type="radio" name="køn" value="${v}" ${d.køn===v?'checked':''}>
              <span class="label-text">${l}</span>
            </label>`
          ).join('')}
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <div class="form-group">
          <label>Alder</label>
          <input class="input-field" type="number" id="ob-alder" placeholder="25" min="10" max="100" value="${d.alder||''}">
        </div>
        <div class="form-group">
          <label>Vægt (kg)</label>
          <input class="input-field" type="number" id="ob-vægt" placeholder="75" min="30" max="300" value="${d.vægt||''}">
        </div>
      </div>

      <div class="form-group">
        <label>Højde (cm)</label>
        <input class="input-field" type="number" id="ob-højde" placeholder="175" min="100" max="250" value="${d.højde||''}">
      </div>

      <div class="form-group">
        <label>Aktivitetsniveau</label>
        <select class="input-field" id="ob-aktivitet">
          <option value="">Vælg aktivitetsniveau</option>
          ${[
            ['stillesiddende','Stillesiddende (kontorjob, ingen motion)'],
            ['let','Let aktiv (let motion 1–3 dage/uge)'],
            ['moderat','Moderat aktiv (motion 3–5 dage/uge)'],
            ['meget','Meget aktiv (hård træning 6–7 dage/uge)'],
            ['ekstremt','Ekstremt aktiv (fysisk arbejde + daglig træning)'],
          ].map(([v,l]) => `<option value="${v}" ${d.aktivitet===v?'selected':''}>${l}</option>`).join('')}
        </select>
      </div>
    </div>
  `;
};

/* ── Trin 2: Træningsmål ─────────────────────────────────── */
FitPlanApp.prototype.obStep2 = function() {
  const d = this.draft;
  const goals = [
    ['fedt','Tabe fedt 🔥','Kalorieunderskud og kondition'],
    ['muskelmasse','Øge muskelmasse 💪','Hypertrofi og volumentræning'],
    ['lean','Lean Gains (Rekomp) ⚖️💪','Tabe fedt OG bygge muskler — muligt for begyndere og ved overvægt'],
    ['styrke','Øge styrke 🏋️','Lav rep, tung belastning'],
    ['kondition','Forbedre kondition 🏃','Udholdenhed og aerob kapacitet'],
    ['form','Holde nuværende form ⚖️','Vedligeholdelse og sundhed'],
  ];
  return `
    <div class="onboarding-step active">
      <div class="step-title">Hvad er dit mål? 🎯</div>
      <div class="step-subtitle">Trin 2 af 6 — Træningsmål og erfaring</div>

      <div class="form-group">
        <label>Primært mål</label>
        <div class="radio-group" id="ob-maal">
          ${goals.map(([v,l,desc]) =>
            `<label class="radio-row ${d.maal===v?'selected':''}" data-val="${v}">
              <input type="radio" name="maal" value="${v}" ${d.maal===v?'checked':''}>
              <span class="label-text">
                ${l}
                <div class="label-desc">${desc}</div>
              </span>
            </label>`
          ).join('')}
        </div>
      </div>

      <div class="form-group">
        <label>Sekundært mål (valgfri)</label>
        <select class="input-field" id="ob-maal2">
          <option value="">Intet sekundært mål</option>
          ${goals.map(([v,l]) => `<option value="${v}" ${d.maal2===v?'selected':''}>${l}</option>`).join('')}
        </select>
      </div>

      <div class="form-group">
        <label>Erfaringsniveau</label>
        <div class="radio-group" id="ob-erfaring">
          ${[
            ['begynder','Begynder 🌱','Træner siden under 1 år'],
            ['øvet','Øvet 🌿','Træner siden 1–3 år'],
            ['erfaren','Erfaren 🌳','Træner siden over 3 år'],
          ].map(([v,l,desc]) =>
            `<label class="radio-row ${d.erfaring===v?'selected':''}" data-val="${v}">
              <input type="radio" name="erfaring" value="${v}" ${d.erfaring===v?'checked':''}>
              <span class="label-text">
                ${l}
                <div class="label-desc">${desc}</div>
              </span>
            </label>`
          ).join('')}
        </div>
      </div>
    </div>
  `;
};

/* ── Trin 3: Træningsplan ────────────────────────────────── */
FitPlanApp.prototype.obStep3 = function() {
  const d = this.draft;
  const dage = d.dage || 3;
  const splits = [
    ['fullbody','Full Body 💪','Anbefalet — alle muskelgrupper per træning'],
    ['upperlower','Upper / Lower Split','Overkrop og underkrop alternerer'],
    ['ppl','Push / Pull / Legs','PPL-rotation — 3 eller 6 dage/uge'],
    ['bro','Bro Split (klassisk)','Bryst/Ryg/Ben/Skuldre/Core opdeling'],
  ];
  return `
    <div class="onboarding-step active">
      <div class="step-title">Din træningsplan 📅</div>
      <div class="step-subtitle">Trin 3 af 6 — Split, dage og cardio</div>

      <div class="form-group">
        <label>Træningssplit</label>
        <div class="radio-group" id="ob-split">
          ${splits.map(([v,l,desc]) =>
            `<label class="radio-row ${d.split===v?'selected':''}" data-val="${v}">
              <input type="radio" name="split" value="${v}" ${d.split===v?'checked':''}>
              <span class="label-text">
                ${l}
                <div class="label-desc">${desc}</div>
              </span>
            </label>`
          ).join('')}
        </div>
      </div>

      <div class="form-group">
        <label>Træningsdage per uge</label>
        <div style="text-align:center;margin:8px 0">
          <div class="slider-value"><span id="dage-val">${dage}</span> <span class="slider-unit">dage</span></div>
        </div>
        <div class="number-stepper">
          <button onclick="app.changeDage(-1)">−</button>
          <span class="stepper-value" id="dage-display">${dage}</span>
          <button onclick="app.changeDage(1)">+</button>
        </div>
      </div>

      <div class="form-group">
        <label>Inkludér cardio?</label>
        <div class="radio-group" id="ob-cardio">
          ${[
            ['nej',     'Nej — kun styrketræning',                          'Fokus 100% på progression i styrke'],
            ['finisher','Ja — cardio-finisher efter styrke (15–20 min)',    'LISS eller HIIT direkte efter træning'],
            ['separate','Ja — egne cardiodage (separat fra styrke)',        'Cardio på hviledage eller ekstra dage'],
            ['both',    'Ja — begge dele (finisher + egne cardiodage)',     'Maksimal forbrænding og kondition'],
          ].map(([v,l,desc]) =>
            `<label class="radio-row ${(d.cardio||'nej')===v?'selected':''}" data-val="${v}">
              <input type="radio" name="cardio" value="${v}" ${(d.cardio||'nej')===v?'checked':''}>
              <span class="label-text">${l}<div class="label-desc">${desc}</div></span>
            </label>`
          ).join('')}
        </div>
      </div>

      <div id="cardio-options" style="display:${(d.cardio && d.cardio!=='nej')?'block':'none'}">
        <div class="form-group">
          <label>Cardio-type</label>
          <select class="input-field" id="ob-cardio-type">
            ${[
              ['løbebånd','Løbebånd'],['cykel','Stationær cykel'],
              ['roning','Romaskine'],['hoppetov','Hoppetov'],['hiit','HIIT'],
            ].map(([v,l]) => `<option value="${v}" ${d.cardioType===v?'selected':''}>${l}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label>Cardiodage per uge</label>
          <div class="number-stepper">
            <button onclick="app.changeCardioDage(-1)">−</button>
            <span class="stepper-value" id="cardio-dage-display">${d.cardioDage||2}</span>
            <button onclick="app.changeCardioDage(1)">+</button>
          </div>
        </div>
      </div>
    </div>
  `;
};

FitPlanApp.prototype.initStep3Listeners = function() {
  // Save draft.dage
  this.draft.dage = this.draft.dage || 3;
  this.draft.cardioDage = this.draft.cardioDage || 2;

  // Cardio toggle
  document.querySelectorAll('#ob-cardio .radio-row').forEach(row => {
    row.addEventListener('click', () => {
      this.draft.cardio = row.dataset.val;
      document.querySelectorAll('#ob-cardio .radio-row').forEach(r => r.classList.remove('selected'));
      row.classList.add('selected');
      document.getElementById('cardio-options').style.display = (row.dataset.val !== 'nej') ? 'block' : 'none';
    });
  });
};

FitPlanApp.prototype.changeDage = function(delta) {
  const cur = (this.draft.dage || 3) + delta;
  this.draft.dage = Math.min(7, Math.max(1, cur));
  const el1 = document.getElementById('dage-val');
  const el2 = document.getElementById('dage-display');
  if (el1) el1.textContent = this.draft.dage;
  if (el2) el2.textContent = this.draft.dage;
};

FitPlanApp.prototype.changeCardioDage = function(delta) {
  const cur = (this.draft.cardioDage || 2) + delta;
  this.draft.cardioDage = Math.min(7, Math.max(1, cur));
  const el = document.getElementById('cardio-dage-display');
  if (el) el.textContent = this.draft.cardioDage;
};

/* ── Trin 4: Fokusmuskelgrupper ──────────────────────────── */
FitPlanApp.prototype.obStep4 = function() {
  const d = this.draft;
  const selected = d.fokus || [];
  const muscles = ['Bryst','Ryg','Skuldre','Biceps','Triceps','Underarme','Core/Mave','Balder','Lår (for)','Lår (bag)','Lægge'];
  return `
    <div class="onboarding-step active">
      <div class="step-title">Fokusmuskelgrupper 🎯</div>
      <div class="step-subtitle">Trin 4 af 6 — Vælg hvilke muskler du vil prioritere (valgfri)</div>
      <div class="check-grid">
        ${muscles.map(m => `
          <div class="check-chip ${selected.includes(m)?'selected':''}" data-val="${m}">
            <input type="checkbox" ${selected.includes(m)?'checked':''}> ${m}
          </div>
        `).join('')}
      </div>
      <p style="margin-top:16px;color:var(--text-muted);font-size:.8rem">Vælg 0 eller flere — appen supplerer automatisk med passende øvelser.</p>
    </div>
  `;
};

/* ── Trin 5: Vælg øvelser ────────────────────────────────── */
FitPlanApp.prototype.obStep5 = function() {
  const d = this.draft;
  const search = d._step5search || '';
  const catFilter = d._step5cat || 'Alle';
  const selected = this.favorites;

  const filtered = EXERCISES.filter(ex => {
    const matchCat = catFilter === 'Alle' || ex.kategori === catFilter;
    const matchSearch = !search || ex.navn.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch && ex.kategori !== 'Cardio';
  });

  return `
    <div class="onboarding-step active">
      <div class="step-title">Vælg dine øvelser 💪</div>
      <div class="step-subtitle">Trin 5 af 6 — Marker favoritter der skal med i dit program</div>

      <div style="display:flex;gap:8px;margin-bottom:10px">
        <div class="search-input-wrap" style="flex:1">
          <span class="search-icon">🔍</span>
          <input class="input-field" type="search" id="step5-search" placeholder="Søg øvelse..." value="${search}">
        </div>
        <button class="btn btn-secondary btn-sm" onclick="app.autoSelectExercises()">Auto-vælg 🎲</button>
      </div>

      <div class="filter-chips" id="step5-cats">
        ${['Alle','Bryst','Ryg','Skuldre','Biceps','Triceps','Core/Mave','Balder','Lår (quads)','Lår (hamstrings)','Lægge','Helkrop'].map(c =>
          `<button class="filter-chip ${catFilter===c?'active':''}" data-cat="${c}">${c}</button>`
        ).join('')}
      </div>

      <div style="font-size:.8rem;color:var(--text-secondary);margin-bottom:10px">
        <strong style="color:var(--accent)">${selected.length}</strong> øvelser valgt
        ${selected.length < 5 ? ' — <span style="color:var(--accent2)">vælg mindst 5</span>' : ' ✅'}
      </div>

      <div class="picker-list" id="step5-list">
        ${filtered.map(ex => `
          <div class="picker-exercise ${selected.includes(ex.id)?'selected':''}" data-id="${ex.id}">
            <div class="picker-thumb" onclick="app.openExerciseModal('${ex.id}')" style="cursor:pointer">${this.gifHTML(ex)}</div>
            <span class="picker-name" onclick="app.togglePickerExercise('${ex.id}')" style="cursor:pointer">${ex.navn}</span>
            <button onclick="app.openExerciseModal('${ex.id}')" class="icon-btn" style="width:28px;height:28px;font-size:.7rem;flex-shrink:0" title="Se detaljer">ℹ️</button>
            <div class="picker-check" onclick="app.togglePickerExercise('${ex.id}')" style="cursor:pointer">✓</div>
          </div>
        `).join('')}
        ${filtered.length === 0 ? '<p style="color:var(--text-muted);text-align:center;padding:20px">Ingen øvelser matcher søgningen</p>' : ''}
      </div>
    </div>
  `;
};

FitPlanApp.prototype.initStep5Listeners = function() {
  const searchEl = document.getElementById('step5-search');
  if (searchEl) {
    searchEl.addEventListener('input', e => {
      this.draft._step5search = e.target.value;
      document.getElementById('step5-list').innerHTML = this.step5List();
    });
  }
  document.querySelectorAll('#step5-cats .filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      this.draft._step5cat = chip.dataset.cat;
      document.querySelectorAll('#step5-cats .filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      document.getElementById('step5-list').innerHTML = this.step5List();
    });
  });
};

FitPlanApp.prototype.step5List = function() {
  const search    = this.draft._step5search || '';
  const catFilter = this.draft._step5cat || 'Alle';
  const filtered  = EXERCISES.filter(ex => {
    const matchCat    = catFilter === 'Alle' || ex.kategori === catFilter;
    const matchSearch = !search || ex.navn.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch && ex.kategori !== 'Cardio';
  });
  return filtered.map(ex => `
    <div class="picker-exercise ${this.favorites.includes(ex.id)?'selected':''}" data-id="${ex.id}">
      <div class="picker-thumb" onclick="app.openExerciseModal('${ex.id}')" style="cursor:pointer">${this.gifHTML(ex)}</div>
      <span class="picker-name" onclick="app.togglePickerExercise('${ex.id}')" style="cursor:pointer">${ex.navn}</span>
      <button onclick="app.openExerciseModal('${ex.id}')" class="icon-btn" style="width:28px;height:28px;font-size:.7rem;flex-shrink:0" title="Se detaljer">ℹ️</button>
      <div class="picker-check" onclick="app.togglePickerExercise('${ex.id}')" style="cursor:pointer">✓</div>
    </div>
  `).join('') || '<p style="color:var(--text-muted);text-align:center;padding:20px">Ingen resultater</p>';
};

FitPlanApp.prototype.togglePickerExercise = function(id) {
  this.toggleFavorite(id);
  const el = document.querySelector(`[data-id="${id}"]`);
  if (el) el.classList.toggle('selected', this.isFavorite(id));
  const count = document.querySelector('#ob-step-container strong');
  if (count) count.textContent = this.favorites.length;
};

FitPlanApp.prototype.autoSelectExercises = function() {
  const categories = ['Bryst','Ryg','Skuldre','Biceps','Triceps','Core/Mave','Balder','Lår (quads)','Lår (hamstrings)','Lægge'];
  this.favorites = [];
  categories.forEach(cat => {
    const pool = EXERCISES.filter(e => e.kategori === cat && e.sværhed <= 2);
    if (pool.length > 0) {
      const pick = pool[Math.floor(Math.random() * pool.length)];
      this.favorites.push(pick.id);
    }
  });
  this.saveFavorites();
  this.toast(`${this.favorites.length} øvelser auto-valgt 🎲`, 'success');
  document.getElementById('ob-step-container').innerHTML = `<div>${this.obStep5()}</div>`;
  this.initStep5Listeners();
};

/* ── Trin 6: Gennemse & Bekræft ──────────────────────────── */
FitPlanApp.prototype.obStep6 = function() {
  const d = this.draft;
  const maalLabels = { fedt:'Tabe fedt', muskelmasse:'Øge muskelmasse', lean:'Lean Gains', styrke:'Øge styrke', kondition:'Forbedre kondition', form:'Holde form' };
  const splitLabels = { fullbody:'Full Body', upperlower:'Upper/Lower', ppl:'Push/Pull/Legs', bro:'Bro Split' };
  const erfaringLabels = { begynder:'Begynder', øvet:'Øvet', erfaren:'Erfaren' };
  const aktivitetLabels = { stillesiddende:'Stillesiddende', let:'Let aktiv', moderat:'Moderat aktiv', meget:'Meget aktiv', ekstremt:'Ekstremt aktiv' };

  return `
    <div class="onboarding-step active">
      <div class="step-title">Klar til at træne! 🚀</div>
      <div class="step-subtitle">Trin 6 af 6 — Gennemse dine valg</div>

      <div class="card" style="margin-bottom:16px">
        <div class="summary-grid">
          <div class="summary-row"><span class="summary-key">Navn</span><span class="summary-val">${d.navn||'—'}</span></div>
          <div class="summary-row"><span class="summary-key">Køn / Alder</span><span class="summary-val">${d.køn||'—'} / ${d.alder||'—'} år</span></div>
          <div class="summary-row"><span class="summary-key">Vægt / Højde</span><span class="summary-val">${d.vægt||'—'} kg / ${d.højde||'—'} cm</span></div>
          <div class="summary-row"><span class="summary-key">Aktivitet</span><span class="summary-val">${aktivitetLabels[d.aktivitet]||'—'}</span></div>
        </div>
      </div>

      <div class="card" style="margin-bottom:16px">
        <div class="summary-grid">
          <div class="summary-row"><span class="summary-key">Primært mål</span><span class="summary-val">${maalLabels[d.maal]||'—'}</span></div>
          <div class="summary-row"><span class="summary-key">Erfaring</span><span class="summary-val">${erfaringLabels[d.erfaring]||'—'}</span></div>
          <div class="summary-row"><span class="summary-key">Split</span><span class="summary-val">${splitLabels[d.split]||'—'}</span></div>
          <div class="summary-row"><span class="summary-key">Træningsdage/uge</span><span class="summary-val">${d.dage||3} dage</span></div>
          <div class="summary-row"><span class="summary-key">Cardio</span><span class="summary-val">${d.cardio==='ja'?`Ja — ${d.cardioDage||2} dage`:'Nej'}</span></div>
        </div>
      </div>

      <div class="card">
        <div class="summary-row">
          <span class="summary-key">Valgte øvelser</span>
          <span class="summary-val">${this.favorites.length} øvelser</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">
          ${this.favorites.slice(0, 10).map(id => {
            const ex = this.getExerciseById(id);
            return ex ? `<span class="tag">${ex.ikon} ${ex.navn}</span>` : '';
          }).join('')}
          ${this.favorites.length > 10 ? `<span class="tag">+${this.favorites.length - 10} mere</span>` : ''}
        </div>
      </div>

      <div style="margin-top:16px;padding:16px;background:var(--accent-dim);border-radius:var(--radius-md);text-align:center;color:var(--accent);font-size:.9rem">
        ✅ Alt ser godt ud! Klik "Generer mit program" for at starte.
      </div>
    </div>
  `;
};

/* ── Onboarding navigation ───────────────────────────────── */
FitPlanApp.prototype.obNext = function() {
  if (!this.obValidate()) return;
  this.obSaveDraft();

  if (this.onboardingStep < 6) {
    this.onboardingStep++;
    this.renderOnboardingStep();
    window.scrollTo(0, 0);
  } else {
    this.completeOnboarding();
  }
};

FitPlanApp.prototype.obPrev = function() {
  if (this.onboardingStep > 1) {
    this.onboardingStep--;
    this.renderOnboardingStep();
    window.scrollTo(0, 0);
  }
};

FitPlanApp.prototype.obValidate = function() {
  const step = this.onboardingStep;
  if (step === 1) {
    const navn = document.getElementById('ob-navn')?.value?.trim();
    const alder = document.getElementById('ob-alder')?.value;
    const vægt  = document.getElementById('ob-vægt')?.value;
    const højde = document.getElementById('ob-højde')?.value;
    const køn   = document.querySelector('#ob-køn .radio-row.selected')?.dataset.val
                  || document.querySelector('#ob-køn input:checked')?.value;
    const akt   = document.getElementById('ob-aktivitet')?.value;
    if (!navn) { this.toast('Indtast venligst dit navn', 'error'); return false; }
    if (!køn)  { this.toast('Vælg venligst dit køn', 'error'); return false; }
    if (!alder || alder < 10 || alder > 100) { this.toast('Ugyldig alder (10–100)', 'error'); return false; }
    if (!vægt  || vægt  < 30) { this.toast('Ugyldig vægt', 'error'); return false; }
    if (!højde || højde < 100) { this.toast('Ugyldig højde', 'error'); return false; }
    if (!akt)  { this.toast('Vælg aktivitetsniveau', 'error'); return false; }
  }
  if (step === 2) {
    const maal = document.querySelector('#ob-maal .radio-row.selected')?.dataset.val
                || document.querySelector('#ob-maal input:checked')?.value;
    const erf  = document.querySelector('#ob-erfaring .radio-row.selected')?.dataset.val
                || document.querySelector('#ob-erfaring input:checked')?.value;
    if (!maal) { this.toast('Vælg dit primære mål', 'error'); return false; }
    if (!erf)  { this.toast('Vælg dit erfaringsniveau', 'error'); return false; }
  }
  if (step === 3) {
    const split = document.querySelector('#ob-split .radio-row.selected')?.dataset.val
                 || document.querySelector('#ob-split input:checked')?.value;
    if (!split) { this.toast('Vælg et træningssplit', 'error'); return false; }
  }
  if (step === 5 && this.favorites.length < 5) {
    this.toast('Vælg mindst 5 øvelser (eller brug auto-vælg)', 'error');
    return false;
  }
  return true;
};

FitPlanApp.prototype.obSaveDraft = function() {
  const step = this.onboardingStep;
  if (step === 1) {
    this.draft.navn      = document.getElementById('ob-navn')?.value?.trim();
    this.draft.alder     = +document.getElementById('ob-alder')?.value;
    this.draft.vægt      = +document.getElementById('ob-vægt')?.value;
    this.draft.højde     = +document.getElementById('ob-højde')?.value;
    this.draft.køn       = document.querySelector('#ob-køn .radio-row.selected')?.dataset.val
                          || document.querySelector('#ob-køn input:checked')?.value || 'mand';
    this.draft.aktivitet = document.getElementById('ob-aktivitet')?.value;
    // Make radio rows work
    document.querySelectorAll('#ob-køn .radio-row').forEach(r => {
      r.addEventListener('click', () => {
        document.querySelectorAll('#ob-køn .radio-row').forEach(x => x.classList.remove('selected'));
        r.classList.add('selected');
      });
    });
  }
  if (step === 2) {
    this.draft.maal     = document.querySelector('#ob-maal .radio-row.selected')?.dataset.val
                         || document.querySelector('#ob-maal input:checked')?.value;
    this.draft.maal2    = document.getElementById('ob-maal2')?.value;
    this.draft.erfaring = document.querySelector('#ob-erfaring .radio-row.selected')?.dataset.val
                         || document.querySelector('#ob-erfaring input:checked')?.value;
  }
  if (step === 3) {
    this.draft.split      = document.querySelector('#ob-split .radio-row.selected')?.dataset.val
                           || document.querySelector('#ob-split input:checked')?.value;
    this.draft.cardio     = document.querySelector('#ob-cardio .radio-row.selected')?.dataset.val
                           || document.querySelector('#ob-cardio input:checked')?.value || 'nej';
    this.draft.cardioType = document.getElementById('ob-cardio-type')?.value || 'løbebånd';
  }
  if (step === 4) {
    this.draft.fokus = [...document.querySelectorAll('#ob-step-container .check-chip.selected')].map(c => c.dataset.val);
  }
};

FitPlanApp.prototype.completeOnboarding = function() {
  this.user = {
    ...this.draft,
    onboardingDone: true,
    createdAt: this.today(),
  };
  this.saveUser();

  // Add initial weight to progress
  if (this.draft.vægt && this.progress.length === 0) {
    this.progress.push({ dato: this.today(), vægt: this.draft.vægt, fedtpct: null, muskelmasse: null, noter: 'Start-vægt fra onboarding' });
    this.saveProgress();
  }

  this.program = this.generateProgram();
  this.saveProgram();

  this.toast(`Velkommen, ${this.user.navn}! 🚀 Dit program er klar.`, 'success');
  this.navigate('dashboard');
};

/* ============================================================
   PROGRAMGENERATOR
   ============================================================ */

// Radio row click handler (generic)
document.addEventListener('click', function(e) {
  const row = e.target.closest('.radio-row');
  if (!row) return;
  const group = row.closest('.radio-group');
  if (!group) return;
  group.querySelectorAll('.radio-row').forEach(r => r.classList.remove('selected'));
  row.classList.add('selected');
  const inp = row.querySelector('input[type=radio]');
  if (inp) inp.checked = true;
});

// Checkbox chip click
document.addEventListener('click', function(e) {
  const chip = e.target.closest('.check-chip');
  if (!chip) return;
  chip.classList.toggle('selected');
  const inp = chip.querySelector('input');
  if (inp) inp.checked = chip.classList.contains('selected');
});

FitPlanApp.prototype.generateProgram = function() {
  const u = this.user;
  if (!u) return null;

  const split   = u.split || 'fullbody';
  const days    = Math.min(u.dage || 3, 7);
  const exp     = u.erfaring || 'begynder';
  const exPerSession = exp === 'begynder' ? 4 : exp === 'øvet' ? 6 : 8;

  // Build workout day templates per split
  let templates = [];

  if (split === 'fullbody') {
    const dayMuscles = [
      ['Lår (quads)','Lår (hamstrings)','Balder','Bryst','Ryg','Core/Mave'],
    ];
    for (let i = 0; i < days; i++) templates.push({ name: `Full Body ${i+1}`, muscles: dayMuscles[0], isRest: false });
  } else if (split === 'upperlower') {
    const upper = ['Bryst','Ryg','Skuldre','Biceps','Triceps'];
    const lower = ['Lår (quads)','Lår (hamstrings)','Balder','Lægge'];
    for (let i = 0; i < days; i++) {
      if (i % 2 === 0) templates.push({ name: 'Overkrop', muscles: upper, isRest: false });
      else             templates.push({ name: 'Underkrop', muscles: lower, isRest: false });
    }
  } else if (split === 'ppl') {
    const cycle = [
      { name: 'Push', muscles: ['Bryst','Skuldre','Triceps'] },
      { name: 'Pull', muscles: ['Ryg','Biceps'] },
      { name: 'Legs', muscles: ['Lår (quads)','Lår (hamstrings)','Balder','Lægge'] },
    ];
    for (let i = 0; i < days; i++) templates.push({ ...cycle[i % 3], isRest: false });
  } else if (split === 'bro') {
    const bro = [
      { name: 'Bryst & Triceps',   muscles: ['Bryst','Triceps'] },
      { name: 'Ryg & Biceps',      muscles: ['Ryg','Biceps'] },
      { name: 'Ben',               muscles: ['Lår (quads)','Lår (hamstrings)','Balder','Lægge'] },
      { name: 'Skuldre & Core',    muscles: ['Skuldre','Core/Mave','Underarme'] },
      { name: 'Arme & Finisher',   muscles: ['Biceps','Triceps','Underarme','Core/Mave'] },
    ];
    for (let i = 0; i < days; i++) templates.push({ ...bro[i % bro.length], isRest: false });
  }

  // ── Evidensbaseret hviledag-fordeling ──────────────────────
  // Princip: Full Body kræver 48h hvile; PPL kan køre konsekutivt
  // (forskellig muskulatur); Bro Split isolerer → konsekutive OK.
  const SCHEDULES = {
    fullbody: {
      1:[0],2:[0,3],3:[0,2,4],4:[0,1,3,4],5:[0,1,2,4,5],6:[0,1,2,4,5,6],7:[0,1,2,3,4,5,6]
    },
    upperlower: {
      1:[0],2:[0,3],3:[0,2,4],4:[0,1,3,4],5:[0,1,3,4,5],6:[0,1,2,3,4,5],7:[0,1,2,3,4,5,6]
    },
    ppl: {
      1:[0],2:[0,3],3:[0,2,4],4:[0,1,2,4],5:[0,1,2,4,5],6:[0,1,2,3,4,5],7:[0,1,2,3,4,5,6]
    },
    bro: {
      1:[0],2:[0,3],3:[0,1,3],4:[0,1,3,4],5:[0,1,2,3,4],6:[0,1,2,3,4,5],7:[0,1,2,3,4,5,6]
    },
  };
  const scheduleMap = SCHEDULES[split] || SCHEDULES.fullbody;
  const clampedDays = Math.min(days, 7);
  const trainingIndices = new Set(scheduleMap[clampedDays] || scheduleMap[Object.keys(scheduleMap).pop()]);

  // Cardio finisher: tilføjes til styrkedage hvis valgt
  const cardioMode = u.cardio || 'nej';
  const cardioType = u.cardioType || 'løbebånd';
  const cardioFinisherLabel = {
    løbebånd:'Løbebånd (LISS)', cykel:'Stationær cykel', roning:'Romaskine',
    hoppetov:'Hoppetov-intervaller', hiit:'HIIT-intervaller',
  }[cardioType] || cardioType;

  const weekDays = [];
  let templateIdx = 0;
  for (let d = 0; d < 7; d++) {
    if (trainingIndices.has(d) && templateIdx < templates.length) {
      const tpl      = templates[templateIdx++];
      const exercises = this.pickExercises(tpl.muscles, exPerSession);
      const finisher = (cardioMode === 'finisher' || cardioMode === 'both')
        ? { type: cardioType, label: cardioFinisherLabel, varighed: '15–20 min', intensitet: 'Moderat (zone 2)' }
        : null;
      weekDays.push({ dayIndex: d, name: tpl.name, exercises, isRest: false, cardioFinisher: finisher });
    } else {
      weekDays.push({ dayIndex: d, name: 'Hviledag', exercises: [], isRest: true, cardioFinisher: null });
    }
  }

  return {
    split, days, generatedAt: this.today(), weekDays
  };
};

FitPlanApp.prototype.pickExercises = function(muscles, count) {
  const u = this.user;
  const exp = u?.erfaring || 'begynder';
  const maxDiff = exp === 'begynder' ? 2 : exp === 'øvet' ? 3 : 3;

  // Expand muscle category mapping
  const muscleMap = {
    'Lår (quads)': 'Lår (quads)', 'Lår (hamstrings)': 'Lår (hamstrings)',
    'Balder': 'Balder', 'Bryst': 'Bryst', 'Ryg': 'Ryg',
    'Core/Mave': 'Core/Mave', 'Skuldre': 'Skuldre', 'Biceps': 'Biceps',
    'Triceps': 'Triceps', 'Lægge': 'Lægge', 'Underarme': 'Underarme',
  };

  // Pool: exercises matching needed muscles, difficulty OK
  let pool = EXERCISES.filter(ex => {
    const cat = ex.kategori;
    return muscles.includes(cat) && ex.sværhed <= maxDiff && cat !== 'Cardio';
  });

  // Sort: favorites first
  pool.sort((a, b) => {
    const aFav = this.favorites.includes(a.id) ? -1 : 0;
    const bFav = this.favorites.includes(b.id) ? -1 : 0;
    return aFav - bFav;
  });

  // Pick one per muscle group first, then fill
  const picked = [];
  const pickedIds = new Set();

  for (const muscle of muscles) {
    const forMuscle = pool.filter(e => e.kategori === muscle && !pickedIds.has(e.id));
    if (forMuscle.length > 0) {
      // Prefer favorites
      const fav = forMuscle.find(e => this.favorites.includes(e.id));
      const pick = fav || forMuscle[0];
      picked.push(pick);
      pickedIds.add(pick.id);
      if (picked.length >= count) break;
    }
  }

  // Fill remaining slots
  if (picked.length < count) {
    const remaining = pool.filter(e => !pickedIds.has(e.id));
    for (const ex of remaining) {
      if (picked.length >= count) break;
      picked.push(ex);
      pickedIds.add(ex.id);
    }
  }

  return picked.map(ex => {
    const sr = this.getSetsReps(ex.kategori);
    return {
      id: ex.id,
      sets: sr.sets,
      reps: sr.reps,
      rest: sr.rest,
      note: '',
    };
  });
};


/* ============================================================
   DASHBOARD
   ============================================================ */
FitPlanApp.prototype.renderDashboard = function() {
  const u = this.user;
  if (!u) return;

  const now     = new Date();
  const weekday = now.getDay(); // 0=Sun
  const dayIdx  = weekday === 0 ? 6 : weekday - 1; // Mon=0

  const todayWorkout = this.program?.weekDays?.[dayIdx];
  const tdee   = this.calcTDEE();
  const goal   = this.calcGoalCalories(tdee);
  const latest = this.progress.length ? this.progress[this.progress.length - 1].vægt : u.vægt;

  const dayNames = ['Mandag','Tirsdag','Onsdag','Torsdag','Fredag','Lørdag','Søndag'];
  const months   = ['januar','februar','marts','april','maj','juni','juli','august','september','oktober','november','december'];
  const dateStr  = `${dayNames[dayIdx]} d. ${now.getDate()}. ${months[now.getMonth()]}`;

  const maalLabel = { fedt:'Tabe fedt', muskelmasse:'Øge muskelmasse', lean:'Lean Gains', styrke:'Øge styrke', kondition:'Forbedre kondition', form:'Holde form' };

  const el = document.getElementById('view-dashboard');
  el.innerHTML = `
    <div class="dashboard-header">
      <div>
        <div class="dashboard-greeting">Hej, ${u.navn}! 👋</div>
        <div class="dashboard-date">${dateStr}</div>
        <div style="margin-top:8px"><span class="badge badge-blue">${maalLabel[u.maal]||u.maal}</span></div>
      </div>
      <div class="dashboard-avatar">${u.køn === 'kvinde' ? '👩' : u.køn === 'mand' ? '👨' : '🧑'}</div>
    </div>

    ${todayWorkout && !todayWorkout.isRest ? `
      <div class="today-workout" onclick="app.navigate('program')">
        <div class="today-label">⚡ Dagens træning</div>
        <div class="today-name">${todayWorkout.name}</div>
        <div class="today-meta">${todayWorkout.exercises.length} øvelser · Tryk for at se program</div>
      </div>
    ` : `
      <div class="today-workout" style="background:linear-gradient(135deg,#1a2a1a,#0a120a)">
        <div class="today-label">😴 I dag</div>
        <div class="today-name">Hviledag</div>
        <div class="today-meta">Restitution er vigtig for fremgang</div>
      </div>
    `}

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-label">Dagligt kaloriemål</div>
        <div class="stat-value" id="stat-kcal">0</div>
        <div class="stat-unit">kcal / dag</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Seneste vægt</div>
        <div class="stat-value" id="stat-vægt">0</div>
        <div class="stat-unit">kg</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Træningsmål</div>
        <div class="stat-value" style="font-size:1rem">${maalLabel[u.maal]||'—'}</div>
      </div>
    </div>

    <div class="section-label">HURTIG ADGANG</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
      ${[
        { view:'program',  icon:'📋', label:'Mit program',   desc:this.program?`${this.program.days} dage/uge`:'Ingen program' },
        { view:'library',  icon:'💪', label:'Øvelsesbibliotek', desc:`${EXERCISES.length} øvelser` },
        { view:'calories', icon:'🥗', label:'Kalorier & Makro', desc:`${goal} kcal/dag` },
        { view:'progress', icon:'📈', label:'Fremgang', desc:`${this.progress.length} målinger` },
      ].map(item => `
        <div class="card" style="cursor:pointer" onclick="app.navigate('${item.view}')">
          <div style="font-size:1.8rem;margin-bottom:8px">${item.icon}</div>
          <div style="font-weight:700;font-size:.95rem;margin-bottom:4px">${item.label}</div>
          <div style="font-size:.8rem;color:var(--text-secondary)">${item.desc}</div>
        </div>
      `).join('')}
    </div>

    <div class="section-label" style="margin-top:24px">DINE OPLYSNINGER</div>
    <div class="card">
      <div class="summary-grid">
        <div class="summary-row"><span class="summary-key">Alder</span><span class="summary-val">${u.alder} år</span></div>
        <div class="summary-row"><span class="summary-key">Højde</span><span class="summary-val">${u.højde} cm</span></div>
        <div class="summary-row"><span class="summary-key">Startvægt</span><span class="summary-val">${u.vægt} kg</span></div>
        <div class="summary-row"><span class="summary-key">TDEE</span><span class="summary-val">${tdee} kcal</span></div>
        <div class="summary-row"><span class="summary-key">Erfaring</span><span class="summary-val">${{begynder:'Begynder',øvet:'Øvet',erfaren:'Erfaren'}[u.erfaring]||u.erfaring}</span></div>
      </div>
      <button class="btn btn-ghost btn-sm" style="margin-top:12px;color:var(--red)" onclick="app.confirmReset()">🔄 Nulstil og start forfra</button>
    </div>
  `;

  // Count-up animations
  setTimeout(() => {
    const kcalEl = document.getElementById('stat-kcal');
    const vægtEl = document.getElementById('stat-vægt');
    if (kcalEl) this.countUp(kcalEl, goal, 900);
    if (vægtEl) this.countUp(vægtEl, +latest, 900, 1);
  }, 100);
};

FitPlanApp.prototype.confirmReset = function() {
  this.openModal('Nulstil FitPlan', `
    <p style="color:var(--text-secondary);margin-bottom:16px">
      Dette vil slette alle dine data inkl. program og fremgang. Er du sikker?
    </p>
  `, `
    <button class="btn btn-secondary" onclick="app.closeModal()">Annuller</button>
    <button class="btn btn-danger" onclick="app.resetApp()">Ja, nulstil</button>
  `);
};

FitPlanApp.prototype.resetApp = function() {
  ['fitplan_user','fitplan_program','fitplan_exercises','fitplan_progress','fitplan_settings','fitplan_gif_cache'].forEach(k => localStorage.removeItem(k));
  location.reload();
};

/* ============================================================
   PROGRAM VIEW
   ============================================================ */
FitPlanApp.prototype.renderProgram = function() {
  const el = document.getElementById('view-program');
  if (!this.program) {
    el.innerHTML = `<div class="no-program">
      <div class="np-icon">📋</div>
      <h2>Intet program endnu</h2>
      <p>Gennemfør onboarding for at få et personligt program genereret.</p>
      <button class="btn btn-primary" onclick="app.navigate('onboarding')">Start onboarding</button>
    </div>`;
    return;
  }

  const splitLabels = { fullbody:'Full Body', upperlower:'Upper/Lower', ppl:'Push/Pull/Legs', bro:'Bro Split' };
  const weekDays = this.program.weekDays;

  el.innerHTML = `
    <div class="page-header">
      <div>
        <div class="page-title">Mit program 📋</div>
        <div class="page-subtitle">${splitLabels[this.program.split]||this.program.split} · ${this.program.days} dage/uge</div>
      </div>
      <button class="btn btn-secondary btn-sm" onclick="app.regenerateProgram()">🔄 Regenerér</button>
    </div>

    <div class="week-tabs" id="program-tabs">
      ${weekDays.map((day, i) => `
        <button class="day-tab ${day.isRest?'rest':''} ${i===this.activeProgramDay?'active':''}"
          onclick="app.switchProgramDay(${i})">
          ${'MTOTFLS'[i]}<br><span style="font-size:.65rem">${day.isRest?'Hvile':day.name.split(' ')[0]}</span>
        </button>
      `).join('')}
    </div>

    <div id="program-day-content"></div>
  `;

  this.renderProgramDay(this.activeProgramDay);
};

FitPlanApp.prototype.switchProgramDay = function(idx) {
  this.activeProgramDay = idx;
  document.querySelectorAll('.day-tab').forEach((t, i) => t.classList.toggle('active', i === idx));
  this.renderProgramDay(idx);
};

FitPlanApp.prototype.renderProgramDay = function(idx) {
  const day = this.program.weekDays[idx];
  const container = document.getElementById('program-day-content');
  if (!container) return;

  const dayName = this.getDayName(idx);

  if (day.isRest) {
    container.innerHTML = `
      <div class="rest-day-card">
        <div class="rest-day-icon">😴</div>
        <h3>${dayName} — Hviledag</h3>
        <p style="color:var(--text-secondary);margin-top:8px">Restitution er en aktiv del af din træning. Sov godt, spis godt.</p>
      </div>
    `;
    return;
  }

  const srInfo = this.getSetsReps('default');
  container.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
      <div>
        <h3 style="margin-bottom:4px">${dayName} — ${day.name}</h3>
        <div style="font-size:.8rem;color:var(--text-secondary)">${day.exercises.length} øvelser · ${srInfo.sets} sæt · ${srInfo.reps} reps · ${srInfo.rest} rest</div>
      </div>
    </div>
    <div class="section-label">ØVELSER</div>
    ${day.exercises.map((exEntry, exIdx) => {
      const ex = this.getExerciseById(exEntry.id);
      if (!ex) return '';
      return `
        <div class="exercise-row" onclick="app.openExerciseModal('${ex.id}')">
          <div class="exercise-gif">${this.gifHTML(ex)}</div>
          <div class="exercise-info">
            <div class="exercise-name">${ex.navn}</div>
            <div class="exercise-muscle">${ex.primær} · ${ex.udstyr}</div>
            <input class="input-field" style="margin-top:6px;padding:6px 10px;font-size:.8rem" type="text"
              placeholder="Notater (fx: 80 kg × 3 sæt)"
              value="${exEntry.note||''}"
              onclick="event.stopPropagation()"
              onchange="app.saveExerciseNote(${idx},${exIdx},this.value)">
          </div>
          <div class="exercise-sets-reps">
            <div class="sets-reps-val">${exEntry.sets}×${exEntry.reps}</div>
            <div class="sets-reps-label">sæt×reps</div>
            <div class="exercise-rest">${exEntry.rest}</div>
          </div>
        </div>
      `;
    }).join('')}

    ${day.cardioFinisher ? `
      <div class="section-label" style="margin-top:20px">CARDIO FINISHER</div>
      <div class="cardio-block">
        <div class="cardio-name">🏃 ${day.cardioFinisher.label}</div>
        <div class="cardio-meta">${day.cardioFinisher.varighed} · ${day.cardioFinisher.intensitet}</div>
        <div style="font-size:.78rem;color:var(--text-muted);margin-top:4px">Udfør direkte efter styrketræning mens kroppen stadig er varm.</div>
      </div>
    ` : ''}

    <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap">
      <button class="btn btn-secondary btn-sm" onclick="app.addExerciseToDay(${idx})">+ Tilføj øvelse</button>
    </div>
  `;

  // Load billeder async (wger.de) — swap SVG → foto
  day.exercises.forEach(exEntry => {
    const ex = this.getExerciseById(exEntry.id);
    if (ex && !this.gifCache[ex.id]) {
      this.fetchGif(ex).then(url => {
        if (url) {
          document.querySelectorAll(`.muscle-svg-wrap[data-exid="${ex.id}"]`).forEach(wrap => {
            wrap.outerHTML = `<img src="${url}" alt="${ex.navn}" loading="lazy" style="width:100%;height:100%;object-fit:cover">`;
          });
        }
      });
    }
  });
};

FitPlanApp.prototype.saveExerciseNote = function(dayIdx, exIdx, val) {
  if (this.program?.weekDays?.[dayIdx]?.exercises?.[exIdx]) {
    this.program.weekDays[dayIdx].exercises[exIdx].note = val;
    this.saveProgram();
  }
};

FitPlanApp.prototype.regenerateProgram = function() {
  this.program = this.generateProgram();
  this.saveProgram();
  this.activeProgramDay = 0;
  this.renderProgram();
  this.toast('Program regenereret ✅', 'success');
};

FitPlanApp.prototype.addExerciseToDay = function(dayIdx) {
  const day    = this.program.weekDays[dayIdx];
  const muscles = day.exercises.map(e => this.getExerciseById(e.id)?.kategori).filter(Boolean);
  const used   = new Set(day.exercises.map(e => e.id));
  const pool   = EXERCISES.filter(ex => !used.has(ex.id) && ex.kategori !== 'Cardio');

  this.openModal('Tilføj øvelse', `
    <div class="picker-list" style="max-height:350px">
      ${pool.slice(0, 60).map(ex => `
        <div class="picker-exercise" data-id="${ex.id}" onclick="app.addExToDayConfirm(${dayIdx},'${ex.id}')">
          <div class="picker-thumb">${this.gifHTML(ex)}</div>
          <span class="picker-name">${ex.navn}</span>
          <span class="badge badge-blue">${ex.kategori}</span>
        </div>
      `).join('')}
    </div>
  `);
};

FitPlanApp.prototype.addExToDayConfirm = function(dayIdx, exId) {
  const sr = this.getSetsReps('default');
  this.program.weekDays[dayIdx].exercises.push({ id: exId, sets: sr.sets, reps: sr.reps, rest: sr.rest, note: '' });
  this.saveProgram();
  this.closeModal();
  this.renderProgramDay(dayIdx);
  this.toast('Øvelse tilføjet ✅', 'success');
};

/* ============================================================
   ØVELSESBIBLIOTEK
   ============================================================ */
FitPlanApp.prototype.renderLibrary = function() {
  const el = document.getElementById('view-library');
  el.innerHTML = `
    <div class="page-header">
      <div class="page-title">Øvelsesbibliotek 💪</div>
    </div>
    <div class="library-controls">
      <div class="search-input-wrap">
        <span class="search-icon">🔍</span>
        <input class="input-field" type="search" id="lib-search" placeholder="Søg øvelse..." value="${this.libSearch}">
      </div>
    </div>
    <div class="filter-chips" id="lib-cats">
      ${CATEGORIES.map(c => `<button class="filter-chip ${this.libFilter===c?'active':''}" data-cat="${c}">${c}</button>`).join('')}
    </div>
    <div id="lib-count" style="font-size:.8rem;color:var(--text-secondary);margin-bottom:12px"></div>
    <div class="exercise-grid" id="lib-grid"></div>
  `;

  document.getElementById('lib-search').addEventListener('input', e => {
    this.libSearch = e.target.value;
    this.renderLibraryGrid();
  });
  document.querySelectorAll('#lib-cats .filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      this.libFilter = chip.dataset.cat;
      document.querySelectorAll('#lib-cats .filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      this.renderLibraryGrid();
    });
  });

  this.renderLibraryGrid();
};

FitPlanApp.prototype.renderLibraryGrid = function() {
  const search   = this.libSearch.toLowerCase();
  const filter   = this.libFilter;
  const filtered = EXERCISES.filter(ex => {
    const matchCat = filter === 'Alle' || ex.kategori === filter;
    const matchSearch = !search || ex.navn.toLowerCase().includes(search) || ex.primær.toLowerCase().includes(search);
    return matchCat && matchSearch;
  });

  const countEl = document.getElementById('lib-count');
  if (countEl) countEl.textContent = `${filtered.length} øvelser`;

  const grid = document.getElementById('lib-grid');
  if (!grid) return;

  grid.innerHTML = filtered.map(ex => `
    <div class="exercise-card" onclick="app.openExerciseModal('${ex.id}')">
      <div class="exercise-card-gif">${this.gifHTML(ex)}</div>
      <div class="exercise-card-body">
        <div class="exercise-card-name">${ex.navn}</div>
        <div class="exercise-card-meta">
          <span class="badge badge-blue">${ex.primær}</span>
          <span class="badge badge-gray">${ex.udstyr}</span>
          <span class="difficulty-stars">${'★'.repeat(ex.sværhed)}${'☆'.repeat(3-ex.sværhed)}</span>
        </div>
      </div>
    </div>
  `).join('');

  // Async: load wger billeder og swap SVG → foto
  filtered.forEach(ex => {
    if (!this.gifCache[ex.id]) {
      this.fetchGif(ex).then(url => {
        if (url) {
          document.querySelectorAll(`.muscle-svg-wrap[data-exid="${ex.id}"]`).forEach(wrap => {
            const img = document.createElement('img');
            img.src   = url;
            img.alt   = ex.navn;
            img.style.cssText = 'width:100%;height:100%;object-fit:cover';
            img.loading = 'lazy';
            wrap.replaceWith(img);
          });
        }
      });
    }
  });
};

FitPlanApp.prototype.openExerciseModal = function(id) {
  const ex = this.getExerciseById(id);
  if (!ex) return;

  const isFav    = this.isFavorite(id);
  const diff     = ex.sværhed || 1;
  const diffText = ['','Begynder','Øvet','Erfaren'][diff];
  const diffCol  = ['','var(--green)','var(--yellow)','var(--red)'][diff];
  const equip    = { 'Vægtstang':'🏋️','Håndvægt':'💪','Kabel':'🔗','Maskine':'⚙️','Kropsvægt':'🤸','Kettlebell':'⚫','Andet':'🔧' };
  const equipIcon = equip[ex.udstyr] || '🏋️';

  // Udtræk overordnet bevægelses-type til begyndere
  const moveType = {
    'Bryst':'Presøvelse — du presser vægt væk fra kroppen',
    'Ryg':'Trækøvelse — du trækker vægt mod kroppen',
    'Skuldre':'Presøvelse — du presser opad over skuldrene',
    'Biceps':'Curlbevægelse — du bøjer albuen og løfter håndleddet',
    'Triceps':'Stræk-øvelse — du strækker albuen og sænker håndleddet',
    'Underarme':'Håndledsbevægelse — styrker greb og underarme',
    'Core/Mave':'Stabilitetsøvelse — aktiverer hele maven og kernen',
    'Balder':'Hofteekstension — du presser hofterne op og frem',
    'Lår (quads)':'Squatbevægelse — du bøjer knæ og hofte',
    'Lår (hamstrings)':'Hinge-bevægelse — du bøjer ved hoften med strakt ryg',
    'Lægge':'Ankelbevægelse — du rejser dig på tæerne',
    'Cardio':'Konditionsøvelse — hæver pulsen og forbedrer udholdenhed',
    'Helkrop':'Helkropsøvelse — bruger mange muskelgrupper på én gang',
  }[ex.kategori] || 'Styrkeøvelse';

  const movSvg   = this.movementSVG(ex.kategori);
  const musclSvg = this.muscleSVG(ex.kategori);

  const stepsHTML = (ex.beskrivelse || []).map((step, i) => `
    <div style="display:flex;gap:14px;align-items:flex-start;margin-bottom:14px">
      <div style="min-width:32px;height:32px;border-radius:50%;background:var(--accent-dim);color:var(--accent);
        display:flex;align-items:center;justify-content:center;font-weight:800;font-size:.9rem;flex-shrink:0">${i+1}</div>
      <div style="font-size:.95rem;line-height:1.6;color:var(--text-primary);padding-top:5px">${step}</div>
    </div>
  `).join('');

  const body = `
    <!-- Illustrationer: bevægelse + muskeldiagram side om side -->
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:20px">
      <div>
        <div style="font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:.5px;
          color:var(--text-muted);margin-bottom:6px;text-align:center">Bevægelse</div>
        <div style="border-radius:var(--radius-md);overflow:hidden;aspect-ratio:1">${movSvg}</div>
      </div>
      <div>
        <div style="font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:.5px;
          color:var(--text-muted);margin-bottom:6px;text-align:center">Muskelgrupper</div>
        <div style="border-radius:var(--radius-md);overflow:hidden;aspect-ratio:0.68">${musclSvg}</div>
      </div>
    </div>

    <!-- Bevægelses-type forklaring (begyndervenlig) -->
    <div style="background:var(--bg-secondary);border-radius:var(--radius-md);padding:12px 14px;
      margin-bottom:16px;border-left:3px solid var(--accent)">
      <div style="font-size:.75rem;color:var(--text-muted);font-weight:600;margin-bottom:2px">ØVELSESTYPE</div>
      <div style="font-size:.9rem;color:var(--text-primary)">${moveType}</div>
    </div>

    <!-- Meta-info -->
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px">
      <span class="badge badge-blue">🎯 ${ex.primær}</span>
      ${(ex.sekundære||[]).slice(0,3).map(s=>`<span class="badge badge-gray">${s}</span>`).join('')}
      <span class="badge badge-orange">${equipIcon} ${ex.udstyr}</span>
      <span style="padding:3px 10px;border-radius:var(--radius-full);font-size:.7rem;font-weight:700;background:#00000033;color:${diffCol};border:1px solid ${diffCol}">
        ${'●'.repeat(diff)}${'○'.repeat(3-diff)} ${diffText}
      </span>
    </div>

    <!-- Trin-for-trin -->
    <div style="font-size:.75rem;font-weight:800;text-transform:uppercase;letter-spacing:.8px;
      color:var(--text-muted);margin-bottom:16px">📋 SÅDAN UDFØRES ØVELSEN</div>
    ${stepsHTML}

    ${ex.tips ? `
      <div style="margin-top:8px;padding:14px 16px;background:#4f8ef711;border-radius:var(--radius-md);border:1px solid #4f8ef733">
        <div style="font-size:.75rem;font-weight:800;color:var(--accent);margin-bottom:6px">💡 PRO TIP</div>
        <p style="font-size:.88rem;color:var(--text-secondary);line-height:1.6;margin:0">${ex.tips}</p>
      </div>
    ` : ''}
    ${ex.fejl ? `
      <div style="margin-top:10px;padding:14px 16px;background:#f8716111;border-radius:var(--radius-md);border:1px solid #f8716133">
        <div style="font-size:.75rem;font-weight:800;color:var(--red);margin-bottom:6px">⚠️ UNDGÅ DISSE FEJL</div>
        <p style="font-size:.88rem;color:var(--text-secondary);line-height:1.6;margin:0">${ex.fejl}</p>
      </div>
    ` : ''}

    <!-- YouTube video-link -->
    <div style="margin-top:16px">
      <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(ex.engelsk+' exercise tutorial form')}"
        target="_blank" rel="noopener"
        style="display:flex;align-items:center;gap:10px;padding:12px 16px;background:#FF000018;
          border-radius:var(--radius-md);border:1px solid #FF000033;text-decoration:none;color:var(--text-primary)">
        <span style="font-size:1.4rem">▶️</span>
        <div>
          <div style="font-size:.85rem;font-weight:600">Se video-demonstration</div>
          <div style="font-size:.75rem;color:var(--text-muted)">Åbner YouTube tutorial i ny fane</div>
        </div>
      </a>
    </div>
  `;

  const footer = `
    <button class="btn btn-secondary" onclick="app.closeModal()">Luk</button>
    <button class="btn ${isFav?'btn-accent2':'btn-primary'}" onclick="app.toggleFavFromModal('${id}')">
      ${isFav ? '★ Fjernet fra program' : '☆ Tilføj til program'}
    </button>
  `;

  this.openModal(ex.navn, body, footer);

  // Prøv at hente rigtigt foto async → opdater KUN bevægelses-billedet
  this.fetchGif(ex).then(url => {
    if (url) {
      const wrap = document.querySelector(`#modal-body .muscle-svg-wrap[data-exid="${ex.id}"]`);
      if (wrap) {
        const img = document.createElement('img');
        img.src   = url;
        img.alt   = ex.navn;
        img.style.cssText = 'width:100%;height:100%;object-fit:cover';
        wrap.replaceWith(img);
      }
    }
  });
};

FitPlanApp.prototype.toggleFavFromModal = function(id) {
  this.toggleFavorite(id);
  const btn = document.querySelector('#modal-footer .btn-primary, #modal-footer .btn-accent2');
  if (btn) {
    const isFav = this.isFavorite(id);
    btn.className = `btn ${isFav ? 'btn-accent2' : 'btn-primary'}`;
    btn.textContent = isFav ? '★ Fjern favorit' : '☆ Tilføj til program';
  }
  this.toast(this.isFavorite(id) ? 'Tilføjet til favoritter ⭐' : 'Fjernet fra favoritter', 'info');
};

/* ============================================================
   KALORIER & MAKRO
   ============================================================ */
FitPlanApp.prototype.renderCalories = function() {
  const el = document.getElementById('view-calories');
  if (!this.user) {
    el.innerHTML = `<div class="empty-state"><div class="es-icon">🥗</div><div class="es-title">Gennemfør onboarding først</div></div>`;
    return;
  }

  const tdee   = this.calcTDEE();
  const settingsKcal = this.settings.customKcal || 0;
  const goalKcal = settingsKcal || this.calcGoalCalories(tdee);
  const macros = this.calcMacros(goalKcal);
  const meals  = this.settings.meals || 4;

  const maalLabels = { fedt:'Tabe fedt (-500 kcal)', muskelmasse:'Øge muskelmasse (+300 kcal)', lean:'Lean Gains (TDEE × høj protein)', styrke:'Vedligeholde', kondition:'Vedligeholde', form:'Vedligeholde' };

  const proteinPct = Math.round((macros.protein * 4 / goalKcal) * 100);
  const fatPct     = Math.round((macros.fat     * 9 / goalKcal) * 100);
  const carbPct    = 100 - proteinPct - fatPct;

  el.innerHTML = `
    <div class="page-title" style="margin-bottom:24px">Kalorier & Makro 🥗</div>

    <div class="tdee-hero">
      <div style="font-size:.8rem;color:rgba(255,255,255,.6);text-transform:uppercase;letter-spacing:.5px;margin-bottom:4px">Ligevægtsindtag (TDEE)</div>
      <div class="tdee-number" id="tdee-num">0</div>
      <div class="tdee-label">kcal / dag</div>
      <div class="tdee-goal-box" id="goal-kcal-display">${goalKcal} kcal mål</div>
      <div style="font-size:.8rem;margin-top:8px;opacity:.7">${maalLabels[this.user.maal]||''}</div>
    </div>

    <div class="card macro-section">
      <div class="card-header"><div class="card-title">Makrofordeling</div></div>
      <div class="macro-chart-wrap">
        <div class="macro-pie">
          ${this.renderMacroPie(proteinPct, fatPct, carbPct)}
        </div>
        <div class="macro-legend">
          <div class="macro-item">
            <div class="macro-dot" style="background:#4f8ef7"></div>
            <div class="macro-info">
              <div class="macro-name">Protein</div>
              <div class="macro-grams">${macros.protein}g</div>
              <div class="macro-kcal">${macros.protein*4} kcal</div>
            </div>
            <div class="macro-pct">${proteinPct}%</div>
          </div>
          <div class="macro-item">
            <div class="macro-dot" style="background:#f7764f"></div>
            <div class="macro-info">
              <div class="macro-name">Fedt</div>
              <div class="macro-grams">${macros.fat}g</div>
              <div class="macro-kcal">${macros.fat*9} kcal</div>
            </div>
            <div class="macro-pct">${fatPct}%</div>
          </div>
          <div class="macro-item">
            <div class="macro-dot" style="background:#4ade80"></div>
            <div class="macro-info">
              <div class="macro-name">Kulhydrat</div>
              <div class="macro-grams">${macros.carbs}g</div>
              <div class="macro-kcal">${macros.carbs*4} kcal</div>
            </div>
            <div class="macro-pct">${carbPct}%</div>
          </div>
        </div>
      </div>
    </div>

    <div class="card" style="margin-bottom:20px">
      <div class="card-title" style="margin-bottom:12px">Justér kaloriemål</div>
      <div style="display:flex;justify-content:space-between;margin-bottom:8px">
        <span style="font-size:.85rem;color:var(--text-secondary)">Dagligt mål</span>
        <span style="font-weight:700;color:var(--accent)" id="kcal-slider-val">${goalKcal} kcal</span>
      </div>
      <input type="range" id="kcal-slider" min="${Math.round(tdee*0.6)}" max="${Math.round(tdee*1.4)}" value="${goalKcal}" step="50"
        oninput="app.updateKcalSlider(this.value)">
      <div style="display:flex;justify-content:space-between;font-size:.75rem;color:var(--text-muted);margin-top:4px">
        <span>${Math.round(tdee*0.6)} kcal</span>
        <span>TDEE: ${tdee} kcal</span>
        <span>${Math.round(tdee*1.4)} kcal</span>
      </div>
    </div>

    <div class="card">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
        <div class="card-title">Måltidsfordeling</div>
        <div class="number-stepper" style="max-width:140px">
          <button onclick="app.changeMeals(-1)">−</button>
          <span class="stepper-value" id="meals-display">${meals}</span>
          <button onclick="app.changeMeals(1)">+</button>
        </div>
      </div>
      <div class="meal-plan" id="meal-plan-list">
        ${this.renderMealPlan(macros, meals)}
      </div>
    </div>
  `;

  setTimeout(() => {
    const tdeeEl = document.getElementById('tdee-num');
    if (tdeeEl) this.countUp(tdeeEl, tdee, 800);
  }, 100);
};

FitPlanApp.prototype.renderMacroPie = function(p, f, c) {
  const size   = 120;
  const cx     = 60, cy = 60, r = 50;
  const circ   = 2 * Math.PI * r;

  const segments = [
    { pct: p, color: '#4f8ef7' },
    { pct: f, color: '#f7764f' },
    { pct: c, color: '#4ade80' },
  ];

  let offset = 0;
  const paths = segments.map(seg => {
    const dash    = (seg.pct / 100) * circ;
    const gap     = circ - dash;
    const svg     = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${seg.color}" stroke-width="20"
      stroke-dasharray="${dash} ${gap}" stroke-dashoffset="${-offset}" transform="rotate(-90 ${cx} ${cy})"/>`;
    offset += dash;
    return svg;
  });

  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--border)" stroke-width="20"/>
    ${paths.join('')}
  </svg>`;
};

FitPlanApp.prototype.renderMealPlan = function(macros, meals) {
  const mealNames = ['Morgenmad','Mellemmåltid','Frokost','Mellemmåltid 2','Aftensmad','Aftenssnack'];
  return Array.from({length: meals}, (_, i) => {
    const ratio = i === 0 || i === Math.floor(meals/2) ? 1.3 : 0.8;
    const totalRatio = 1; // simplified equal distribution
    const p = Math.round(macros.protein / meals);
    const f = Math.round(macros.fat     / meals);
    const c = Math.round(macros.carbs   / meals);
    const k = p*4 + f*9 + c*4;
    return `
      <div class="meal-item">
        <div>
          <div class="meal-name">${mealNames[i] || `Måltid ${i+1}`}</div>
          <div class="meal-macros">${p}g P · ${f}g F · ${c}g K</div>
        </div>
        <div class="meal-kcal">${k} kcal</div>
      </div>
    `;
  }).join('');
};

FitPlanApp.prototype.updateKcalSlider = function(val) {
  this.settings.customKcal = +val;
  this.saveSettings();
  document.getElementById('kcal-slider-val').textContent = val + ' kcal';
  document.getElementById('goal-kcal-display').textContent = val + ' kcal mål';
  const macros = this.calcMacros(+val);
  const meals  = this.settings.meals || 4;
  document.getElementById('meal-plan-list').innerHTML = this.renderMealPlan(macros, meals);
};

FitPlanApp.prototype.changeMeals = function(delta) {
  this.settings.meals = Math.min(6, Math.max(1, (this.settings.meals||4) + delta));
  this.saveSettings();
  const el = document.getElementById('meals-display');
  if (el) el.textContent = this.settings.meals;
  const kcal = this.settings.customKcal || this.calcGoalCalories(this.calcTDEE());
  const macros = this.calcMacros(kcal);
  const mealEl = document.getElementById('meal-plan-list');
  if (mealEl) mealEl.innerHTML = this.renderMealPlan(macros, this.settings.meals);
};

/* ============================================================
   FREMGANG
   ============================================================ */
FitPlanApp.prototype.renderProgress = function() {
  const el = document.getElementById('view-progress');
  const entries = [...this.progress].sort((a,b) => a.dato.localeCompare(b.dato));
  const latest  = entries.length ? entries[entries.length-1] : null;
  const first   = entries.length ? entries[0] : null;
  const diff    = latest && first ? (latest.vægt - first.vægt).toFixed(1) : null;

  el.innerHTML = `
    <div class="page-title" style="margin-bottom:20px">Fremgang 📈</div>

    <div class="progress-input-card card">
      <h3 style="margin-bottom:16px">➕ Tilføj måling</h3>
      <div class="progress-form">
        <div class="form-group">
          <label>Dato</label>
          <input class="input-field" type="date" id="prog-dato" value="${this.today()}">
        </div>
        <div class="form-group">
          <label>Vægt (kg)</label>
          <input class="input-field" type="number" id="prog-vægt" placeholder="75.5" step="0.1" min="20" max="300">
        </div>
        <div class="form-group">
          <label>Fedtprocent % (valgfri)</label>
          <input class="input-field" type="number" id="prog-fedt" placeholder="20.0" step="0.1" min="2" max="60">
        </div>
        <div class="form-group">
          <label>Muskelmasse kg (valgfri)</label>
          <input class="input-field" type="number" id="prog-muskel" placeholder="60.0" step="0.1">
        </div>
        <div class="form-group full-width">
          <label>Notater</label>
          <textarea class="input-field" id="prog-noter" placeholder="Fx: Sov godt, god energi..." rows="2"></textarea>
        </div>
        <div class="full-width">
          <button class="btn btn-primary btn-full" onclick="app.addProgressEntry()">Gem måling</button>
        </div>
      </div>
    </div>

    ${entries.length >= 2 ? `
      <div class="stats-grid" style="margin-bottom:20px">
        <div class="stat-card">
          <div class="stat-label">Start</div>
          <div class="stat-value">${first.vægt}</div>
          <div class="stat-unit">kg</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Nu</div>
          <div class="stat-value">${latest.vægt}</div>
          <div class="stat-unit">kg</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Ændring</div>
          <div class="stat-value" style="color:${diff < 0 ? 'var(--green)' : diff > 0 ? 'var(--red)' : 'var(--text-primary)'}">
            ${diff > 0 ? '+' : ''}${diff}
          </div>
          <div class="stat-unit">kg</div>
        </div>
      </div>

      ${this.renderWeightChart(entries)}
      ${entries.some(e => e.fedtpct) ? this.renderFatChart(entries) : ''}
    ` : ''}

    ${entries.length === 0 ? `
      <div class="empty-state">
        <div class="es-icon">📏</div>
        <div class="es-title">Ingen målinger endnu</div>
        <div class="es-desc">Tilføj din første måling for at starte tracking.</div>
      </div>
    ` : `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <div class="section-label" style="margin:0">HISTORIK</div>
        <button class="btn btn-secondary btn-sm" onclick="app.exportCSV()">📥 Eksportér CSV</button>
      </div>
      <div style="overflow-x:auto">
        <table class="progress-table">
          <thead><tr>
            <th>Dato</th><th>Vægt</th><th>Fedt%</th><th>Muskelmasse</th><th>Notater</th><th></th>
          </tr></thead>
          <tbody>
            ${[...entries].reverse().map((e, i) => `
              <tr>
                <td>${this.formatDate(e.dato)}</td>
                <td><strong>${e.vægt} kg</strong></td>
                <td>${e.fedtpct ? e.fedtpct + '%' : '—'}</td>
                <td>${e.muskelmasse ? e.muskelmasse + ' kg' : '—'}</td>
                <td style="color:var(--text-secondary);font-size:.8rem">${e.noter||'—'}</td>
                <td><button class="icon-btn" style="font-size:.75rem;width:32px;height:32px" onclick="app.deleteProgress(${entries.length-1-i})">🗑</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `}
  `;
};

FitPlanApp.prototype.addProgressEntry = function() {
  const dato  = document.getElementById('prog-dato')?.value;
  const vægt  = +document.getElementById('prog-vægt')?.value;
  const fedt  = +document.getElementById('prog-fedt')?.value || null;
  const muskel= +document.getElementById('prog-muskel')?.value || null;
  const noter = document.getElementById('prog-noter')?.value?.trim() || '';

  if (!dato || !vægt || vægt < 20) {
    this.toast('Udfyld venligst dato og vægt', 'error');
    return;
  }

  this.progress.push({ dato, vægt, fedtpct: fedt, muskelmasse: muskel, noter });
  this.saveProgress();
  this.toast('Måling gemt ✅', 'success');
  this.renderProgress();
};

FitPlanApp.prototype.deleteProgress = function(idx) {
  this.progress.splice(idx, 1);
  this.saveProgress();
  this.renderProgress();
  this.toast('Måling slettet', 'info');
};

FitPlanApp.prototype.exportCSV = function() {
  const rows = [['Dato','Vægt (kg)','Fedtprocent (%)','Muskelmasse (kg)','Notater']];
  this.progress.forEach(e => rows.push([e.dato, e.vægt, e.fedtpct||'', e.muskelmasse||'', (e.noter||'').replace(/,/g,';')]));
  const csv  = rows.map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], {type:'text/csv'});
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href = url; a.download = 'fitplan_fremgang.csv'; a.click();
  URL.revokeObjectURL(url);
  this.toast('CSV eksporteret 📥', 'success');
};

/* SVG line chart */
FitPlanApp.prototype.renderWeightChart = function(entries) {
  return this.renderLineChart(entries.map(e => ({x: e.dato, y: e.vægt})), 'Vægt over tid', 'kg', '#4f8ef7');
};

FitPlanApp.prototype.renderFatChart = function(entries) {
  const fatEntries = entries.filter(e => e.fedtpct);
  return this.renderLineChart(fatEntries.map(e => ({x: e.dato, y: e.fedtpct})), 'Fedtprocent over tid', '%', '#f7764f');
};

FitPlanApp.prototype.renderLineChart = function(data, title, unit, color) {
  if (data.length < 2) return '';

  const W = 600, H = 200, padL = 50, padR = 20, padT = 20, padB = 40;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;

  const ys = data.map(d => d.y);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const rangeY = maxY - minY || 1;

  const toX = (i) => padL + (i / (data.length - 1)) * innerW;
  const toY = (v) => padT + innerH - ((v - minY) / rangeY) * innerH;

  const points = data.map((d, i) => `${toX(i)},${toY(d.y)}`).join(' ');
  const areaPoints = `${toX(0)},${padT + innerH} ${points} ${toX(data.length-1)},${padT + innerH}`;

  // Labels
  const labelStep = Math.max(1, Math.floor(data.length / 5));
  const xLabels = data.filter((_, i) => i % labelStep === 0 || i === data.length - 1)
    .map((d, idx, arr) => {
      const origIdx = data.indexOf(d);
      const date = new Date(d.x + 'T12:00:00');
      const label = `${date.getDate()}/${date.getMonth()+1}`;
      return `<text x="${toX(origIdx)}" y="${H - 8}" text-anchor="middle" fill="var(--text-muted)" font-size="10">${label}</text>`;
    }).join('');

  const yLabels = [minY, (minY + maxY)/2, maxY].map(v => `
    <text x="${padL - 8}" y="${toY(v) + 4}" text-anchor="end" fill="var(--text-muted)" font-size="10">${v.toFixed(1)}</text>
    <line x1="${padL}" y1="${toY(v)}" x2="${W - padR}" y2="${toY(v)}" stroke="var(--border)" stroke-width="1" stroke-dasharray="3,3"/>
  `).join('');

  // Trend
  const first = data[0].y, last = data[data.length-1].y;
  const trendPct = (((last - first) / first) * 100).toFixed(1);
  const trendColor = (unit === 'kg' && trendPct < 0) || (unit === '%' && trendPct < 0) ? 'var(--green)' : (trendPct > 0 ? 'var(--red)' : 'var(--text-secondary)');
  const trendArrow = trendPct < 0 ? '↓' : trendPct > 0 ? '↑' : '→';

  return `
    <div class="chart-wrap">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
        <div class="chart-title">${title}</div>
        <div style="font-size:.9rem;font-weight:700;color:${trendColor}">${trendArrow} ${Math.abs(trendPct)}%</div>
      </div>
      <div class="chart-svg-wrap">
        <svg viewBox="0 0 ${W} ${H}" class="chart-svg">
          <defs>
            <linearGradient id="grad_${color.replace('#','')}" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${color}" stop-opacity="0.3"/>
              <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
            </linearGradient>
          </defs>
          ${yLabels}
          <polygon points="${areaPoints}" fill="url(#grad_${color.replace('#','')})" />
          <polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
          ${data.map((d, i) => `<circle cx="${toX(i)}" cy="${toY(d.y)}" r="3.5" fill="${color}" stroke="var(--bg-card)" stroke-width="2"/>`).join('')}
          ${xLabels}
        </svg>
      </div>
    </div>
  `;
};

/* ============================================================
   START APP
   ============================================================ */

// Global error handler — viser fejl i stedet for blank side
window.onerror = function(msg, src, line, col, err) {
  document.body.style.cssText = 'background:#1a1a2e;color:#e8e8f2;font-family:monospace;padding:32px';
  document.body.innerHTML = `
    <h2 style="color:#f87171">⚠️ FitPlan — JavaScript fejl</h2>
    <p style="color:#f7764f;margin:16px 0">${msg}</p>
    <p style="color:#9090a8">Linje ${line}:${col}</p>
    <pre style="background:#0a0a0f;padding:16px;border-radius:8px;color:#4ade80;font-size:.8rem;overflow:auto">${err ? err.stack : ''}</pre>
    <p style="margin-top:16px;color:#9090a8">Kopiér fejlbesked og send til udvikler.</p>
  `;
};

try {
  const app = new FitPlanApp();
  window.app = app;
} catch(e) {
  console.error('FitPlan init fejl:', e);
  document.body.style.cssText = 'background:#1a1a2e;color:#e8e8f2;font-family:monospace;padding:32px';
  document.body.innerHTML = `
    <h2 style="color:#f87171">⚠️ FitPlan — Startfejl</h2>
    <p style="color:#f7764f;margin:16px 0">${e.message}</p>
    <pre style="background:#0a0a0f;padding:16px;border-radius:8px;color:#4ade80;font-size:.8rem;overflow:auto">${e.stack}</pre>
  `;
}
