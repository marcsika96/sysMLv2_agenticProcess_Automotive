# Tervek


(Autóipari) Nagyvallálati rendszertervezési folyamatokat szeretnék kidolgozni, amelyek végeredményeként előáll egy SysMLv2 rendszermodell, ami érvelhetően ASPICE kompatibilis. ( Természetesen a rendszermodell különböző nézetei támogatnák is az egymásra épülő lépéseket és a döntéshozást )

## A fő probléma az autóiparban a rendszertervezéssel a következő:

Elavult modellező eszközökben kell Modelleket karban tartani amelyek gyakran nem, illetve csak minimálisan interoparibilisek egymássak. Igy a modellek gyakran redundánsak, hiszen az egyik analízis az egyik a másik analízist a másik eszközben kell végrehajtani. 

Ezekhez az eszközökhöz:

- nem fér hozzá mindenki (például a licensz díj miatt), 
- nem ért mindenki (mindegyik kicsit más nyelvet használ, sok felhasználói trükk van), 
- nem szereti senki (elavult, lassú, sokszor omlik össze, nem verziókezelhető, nem könnyen támogatható AI-al)

Így a rendszertervező mérnököknek a többiek ötleteit, munkáját is dokumentálniuk kell hiszen ők nem tudnak/akarnak az eszközhöz nyúlni. 

Ez pedig akkor adokumentációs terhelést ró a rendszetervező mérnökökre, hogy abban az esetben amikor jól végzik a munkájukat kényszerűen nem tudnak részt venni az aktuális döntéshozó megbeszéléseken. Ez hosszú távon azt eredményez hogy a dokumentáció teljesen utólagos, a modell pedig csak írva van olvasva használva pedig nincs. 

Ha ezeket a toolokat nem használnánk többet, a modellt mindenki számára elérhető verziókezelt tiszta API-al rendelkező sysmlV2 fájlokban tárolnánk és a folyamatokhoz illeszkedő élő nézeteit webesen elérhetővé tennénk, már azzal is sokat csökkentenénmk a rendszertervezőkre nehezedő terheken.

Ha ezen felül a nagyvállalati kultúrát és egyéb kötelezően használt eszközöket kiaknázva (team meeting transcription/mom writing ; daily jira ticket commenting, weekly refreshed confluence page) ágenseket kreálnánk akik automatikusan figyelnek és

- figyelmeztetik a rendszetervező mérnököket döntések meghozataláról, 
- képesek egy funckió/architektúra előrehaladását követni
- a modellbe változtatási javaslatokat adni meetingek/wiki oldalak alapján,
- meeting témájának megfelelő felkészülő kivonatot írnak a résztvevőknek a modell alapján, 
- észrevesznek modell alapján feasibilitási problémákat.
- lehetővé teszik a fejlesztők számára hogy rendszermódosítási ötleteket javasoljanak.
- stb.

Akkor a modell hirtelen központi támogató szerepbe kerülne a fejlesztés/tervezés során és mindig az aktuális igazat tárolná. És könnyen szerkeszthető, érthető és elérhető lenne azok számára akiknek igazából készül. 

## A munkám lépései:

**Nulladik lépésben**  összegyűjteném hogy a magyarországon jelen lévő autóipari vállaltok milyen toolokat használnak, hogy ezzel bizonyítsam a munkám relevanciáját.

**Feltérképezés** készíteni fogok egy gyűjteményt ipari tapasztalatok alapján, ahol megnevezek egy folyamat halmazt, amelyben információ hiányzott a döntéshez, vagy az effektív haladáshoz. Megnevezem továbbá hogy mi volt a hiányzó információ, és hogy képzelem el a nézetet ami tudná azt reprezentálni. Javaslatokat teszek arra is hogy milyen formán lett volna praktikus az adott információt elérhetővé tenni a folyamat résztvevőinek számára.

**Az első lépés** az volna hogy egy minimális rendszermodellt definiáljak ami véleményem szerint elegendő a legtöbb autóipari részvevő számára - hiszen nem akarjuk azt sem hogy a rendszermodellben feleslegesen sok dolgot tároljunk, maradjunk annál ami éppen elég. 
-ezt a módszertant az alapján szeretném meghatározni hogy definiálom mik azok a nézetek amik a modellből mindenképp elő kell hogy álljanak - a felhasználók és az auditorok számára.

**A második lépés** pedig az hogy ágenseket definiáljak akik ismerik teljeskörűen a modellezési módszertant és a SysmlV2 API rá vonatkozó részeit, működtetném őket példa szituációkban hogy teszteljem a képességeiket

**A harmadik lépésben** pedig definiálnám hogyan kell deployolni ezeket az ágenseket, megadnám hogy milyen formátumú adatra van szükségük, azt hogyan lehet előállítani a leggyakrabban használt nagyvállalati eszközökből.  

