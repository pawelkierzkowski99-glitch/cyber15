
// [temat, tytuł, [akapity], zadanie, pytanie, [odpowiedzi], indeks dobrej, wyjaśnienie]
const L=[
["Podstawy","Trzy cele: poufność, integralność, dostępność",["Całe bezpieczeństwo chroni trzy rzeczy. Poufność: dane widzi tylko ten, kto powinien. Integralność: nikt ich niezauważenie nie zmieni. Dostępność: działają, gdy są potrzebne.","Ryzyko to połączenie prawdopodobieństwa i skutku. Zagrożenie (np. złodziej) wykorzystuje podatność (otwarte okno), żeby dostać się do zasobu. Nie da się zabezpieczyć wszystkiego jednakowo, więc zaczyna się od tego, co boli najbardziej."],"Wybierz jedną swoją aplikację. Zapisz, jakie dane przetwarza i co byłoby najgorsze: wyciek, zmiana czy niedostępność.","Ktoś po cichu zmienia kwotę w pliku. Co zostało naruszone?",["Poufność","Integralność","Dostępność"],1,"Dane zmieniono bez uprawnienia, czyli naruszono integralność."],
["Dom","Hasła i menedżer haseł",["Najczęstszy problem to powtarzanie hasła. Po wycieku z jednego serwisu atakujący automatycznie próbują tej samej pary w innych (credential stuffing).","Liczy się długość i unikalność, a nie wymyślne znaki. Menedżer haseł generuje i pamięta osobne hasło do każdego konta. Na iPhonie masz wbudowaną aplikację Hasła. W pracy używaj tego, co dopuszcza firma."],"Otwórz Hasła na iPhonie, wejdź w zalecenia bezpieczeństwa i zmień jedno powtórzone hasło, zaczynając od poczty.","Co najlepiej chroni przed credential stuffing?",["Zmiana hasła co miesiąc","Unikalne hasło do każdego konta","Wykrzyknik na końcu"],1,"Wyciek z jednego miejsca nie otwiera wtedy pozostałych."],
["Dom","Logowanie wieloskładnikowe i passkeys",["MFA wymaga drugiego dowodu poza hasłem. Kod SMS jest lepszy niż nic, ale można go wyłudzić lub przejąć numer. Kody z aplikacji są mocniejsze, choć też da się je wpisać na fałszywej stronie.","Passkeys i klucze sprzętowe są powiązane z domeną serwisu, więc fałszywa strona nie może ich użyć. Nigdy nie zatwierdzaj powiadomienia logowania, którego nie rozpoczynałeś."],"Włącz MFA lub passkey na głównej poczcie i zapisz kody odzyskiwania w bezpiecznym miejscu.","Która metoda jest najbardziej odporna na phishing?",["Kod SMS","Kod z aplikacji","Passkey"],2,"Passkey działa tylko dla właściwej domeny."],
["Dom","Phishing: jak rozpoznać",["Typowe sygnały: pośpiech, strach lub nagroda, prośba o login, kod albo płatność, dziwny nadawca. Brak błędów językowych niczego nie dowodzi.","Czytaj domenę od końca: w adresie bank.pl.logowanie-konto.com prawdziwą domeną jest logowanie-konto.com. Kłódka oznacza szyfrowane połączenie, a nie uczciwą stronę. W razie wątpliwości wejdź na stronę sam, z zakładki."],"Podejrzany SMS prześlij na numer 8080 (CERT Polska). Sprawdź też, jak zgłasza się phishing w Twojej firmie.","Jaka jest domena w adresie poczta.firma.pl.weryfikacja.net?",["firma.pl","weryfikacja.net","poczta.firma.pl"],1,"Decyduje końcówka przed pierwszym ukośnikiem."],
["Podstawy","Sieć: adres IP, DNS, porty",["Adres IP wskazuje urządzenie w sieci, port wskazuje usługę na nim (np. 443 to HTTPS). DNS tłumaczy nazwę na adres IP.","Zapora decyduje, które połączenia przepuścić. Program, który nasłuchuje na porcie, wystawia drzwi: jeśli musi, niech słucha tylko na 127.0.0.1, czyli lokalnie."],"Na prywatnym komputerze uruchom: nslookup example.com oraz netstat -ano | findstr LISTENING.","Usługa słucha na 127.0.0.1. Kto może się z nią połączyć?",["Cały Internet","Tylko ten sam komputer","Cała sieć domowa"],1,"To adres pętli zwrotnej. Inne lokalne programy nadal mogą się łączyć, więc to nie zastępuje uwierzytelnienia."],
["Podstawy","Szyfrowanie, hashowanie, podpis",["Szyfrowanie da się odwrócić kluczem. Symetryczne używa jednego klucza (AES), asymetryczne pary: publicznego i prywatnego.","Hash to jednokierunkowy odcisk danych. Hasła przechowuje się wolnymi funkcjami z solą, np. Argon2id. Podpis cyfrowy potwierdza autora i brak zmian. Base64 to tylko kodowanie, nie zabezpieczenie."],"W PowerShell policz Get-FileHash dla dowolnego pliku, zmień w kopii jeden znak i porównaj wynik.","Czym jest Base64?",["Szyfrowaniem","Hashem","Kodowaniem"],2,"Każdy może je odwrócić bez klucza."],
["Podstawy","HTTPS i certyfikaty",["TLS szyfruje połączenie, chroni przed zmianą danych i pozwala sprawdzić, że serwer ma certyfikat dla tej domeny.","Nie mówi, czy właściciel strony jest uczciwy. W kodzie nigdy nie wyłączaj sprawdzania certyfikatu, żeby coś zadziałało. W firmie bywa inspekcja TLS, więc ruch może być widoczny dla IT."],"Przeszukaj swój kod pod kątem ServerCertificateCustomValidationCallback i ServerCertificateValidationCallback.","Co oznacza kłódka przy adresie?",["Strona jest bezpieczna","Połączenie jest szyfrowane","Firma jest zweryfikowana"],1,"Oszuści też mają certyfikaty."],
["Podstawy","Typy ataków i malware",["Ransomware szyfruje dane i często też je kradnie. Infostealer wyciąga hasła i ciasteczka sesji z przeglądarki. Atak na łańcuch dostaw przychodzi przez zaufaną bibliotekę, aktualizację lub dodatek.","Typowa droga: wejście (phishing, stare oprogramowanie, wyciek hasła), zdobycie wyższych uprawnień, poruszanie się po sieci, cel. Przerwanie dowolnego etapu pomaga."],"Przejrzyj listę rozszerzeń w prywatnej przeglądarce i usuń te, których nie używasz.","Skradzione ciasteczko sesji może pozwolić na:",["Wejście na konto bez ponownego logowania","Tylko śledzenie reklam","Nic"],0,"Dlatego po infekcji trzeba też unieważnić sesje, nie tylko zmienić hasło."],
["Aplikacje","Modelowanie zagrożeń w 10 minut",["Cztery pytania: co budujemy, co może pójść źle, co z tym robimy, czy to wystarczy.","Narysuj przepływ danych i zaznacz granice zaufania: miejsca, gdzie dane przychodzą z zewnątrz (strona WWW, plik, schowek). Lista STRIDE pomaga: podszycie, manipulacja, wyparcie się, ujawnienie, odmowa usługi, podniesienie uprawnień."],"Narysuj na kartce przepływ danych jednego swojego dodatku i wskaż dwie granice zaufania.","Gdzie przebiega granica zaufania w dodatku do przeglądarki?",["Między stroną a content scriptem","Między dwiema funkcjami w jednym pliku","Nigdzie"],0,"Treść strony może być wroga lub zmanipulowana."],
["Dodatki","Dodatki: minimalne uprawnienia",["W Manifest V3 każde permission i host_permissions to obszar szkód w razie błędu lub przejęcia. Unikaj <all_urls>; podawaj konkretne adresy.","activeTab daje dostęp do karty dopiero po działaniu użytkownika. Nie ładuj zdalnego kodu i nie dodawaj externally_connectable bez potrzeby."],"Otwórz manifest.json jednego dodatku i przy każdym uprawnieniu dopisz w notatkach, po co jest. Brak powodu to kandydat do usunięcia.","Dodatek działa na jednym portalu. Jakie host_permissions?",["<all_urls>","Tylko adres tego portalu","https://*/*"],1,"Najwęższy zakres, który wystarcza."],
["Dodatki","XSS: dane ze strony w Twoim interfejsie",["XSS to wykonanie cudzego kodu przez potraktowanie danych jak HTML. Nazwa dokumentu czy pole z formularza mogą zawierać znaczniki.","Używaj textContent i createElement zamiast innerHTML. Nie używaj eval ani new Function. Adresy z danych sprawdzaj przez new URL i dopuszczaj tylko oczekiwany protokół i domenę."],"Wyszukaj w kodzie innerHTML, insertAdjacentHTML i outerHTML. Przy każdym sprawdź, skąd pochodzą dane.","Jak bezpiecznie wstawić nazwę dokumentu?",["el.innerHTML = nazwa","el.textContent = nazwa","eval(nazwa)"],1,"textContent nie interpretuje znaczników."],
["Dodatki","Wiadomości i pamięć w dodatku",["Wiadomości od content scriptu traktuj jak niezaufane: sprawdzaj sender, typ akcji i format danych. Nie udostępniaj akcji w stylu „pobierz dowolny URL”.","chrome.storage.local nie jest sejfem: nie trzymaj tam haseł ani tokenów. Zapisuj tylko to, co potrzebne, i daj możliwość usunięcia."],"Znajdź wszystkie onMessage i sprawdź, czy mają listę dozwolonych akcji i walidację.","Gdzie trzymać hasło użytkownika w dodatku?",["W storage.local","W kodzie","Najlepiej wcale; użyć istniejącej sesji"],2,"Czego nie przechowujesz, to nie wycieknie."],
["Dodatki","Automatyzacja klikania: błędy też są ryzykiem",["Skrypt działa z Twoimi uprawnieniami, więc jego pomyłka to Twoja operacja. To kwestia integralności.","Przed zapisem sprawdzaj, czy jesteś na właściwej stronie i rekordzie. Przy niejednoznacznym wyniku zatrzymaj się. Zapewnij przycisk stop, ochronę przed podwójnym wysłaniem i log bez danych osobowych."],"W jednej automatyzacji wypisz, co się stanie, gdy strona załaduje się tylko częściowo lub zmieni układ.","Wyszukiwanie zwraca dwie osoby. Co powinien zrobić skrypt?",["Wybrać pierwszą","Pominąć lub zatrzymać i zapisać powód","Losować"],1,"Domyślnie bezpieczna odmowa."],
["Dodatki","Monitorowanie linków w tle",["Narzędzie sprawdzające strony cyklicznie działa na Twojej sesji i generuje ruch. Warto uzgodnić częstotliwość z IT.","Pobraną treść traktuj jak niezaufaną. Dopuszczaj tylko https i znane domeny, zapisuj raczej odcisk (hash) niż całą treść, a w powiadomieniu nie pokazuj poufnych szczegółów."],"Spisz dla planowanego monitora: dozwolone domeny, odstęp, co jest zapisywane, co widać w powiadomieniu.","Co najbezpieczniej zapisać, by wykrywać zmiany?",["Całą stronę","Hash wybranego fragmentu","Ciasteczka sesji"],1,"Wystarcza do porównania i ujawnia mało. Przy łatwych do zgadnięcia treściach hash nie ukrywa wszystkiego."],
["Aplikacje","Aplikacja Windows: uprawnienia i sekrety",["Działaj jako zwykły użytkownik (asInvoker), bez UAC, jeśli się da. Dane trzymaj w profilu użytkownika.","Sekretów nie zapisuj w kodzie ani w plikach konfiguracji. W Windows jest Credential Manager i DPAPI (ProtectedData, zakres CurrentUser). DPAPI nie chroni przed złośliwym programem działającym na tym samym koncie."],"Przeszukaj repozytorium pod kątem słów password, token, secret, apikey. Sprawdź też historię commitów.","Sekret trafił do commita. Co najpierw?",["Usunąć w nowym commicie","Unieważnić i wymienić sekret","Nic, repo jest prywatne"],1,"Zostaje w historii i kopiach, więc trzeba go uznać za ujawniony."],
["Aplikacje","Walidacja plików i poleceń",["Każdy import jest niezaufany. Path traversal: nazwa z ..\\ wychodzi poza folder. Sprawdzaj pełną ścieżkę po Path.GetFullPath, razem z separatorem na końcu katalogu bazowego.","Nie sklejaj poleceń z danych; używaj ProcessStartInfo.ArgumentList i unikaj powłoki. W SQL stosuj parametry. Komórka CSV zaczynająca się od =, +, - lub @ może zostać wykonana jako formuła."],"Znajdź jedno miejsce, gdzie aplikacja czyta plik, i sprawdź limit rozmiaru oraz obsługę błędnego formatu.","Jak chronić się przed SQL injection?",["Parametry zapytań","Usuwanie spacji","Ukrycie błędów"],0,"Parametry oddzielają dane od polecenia."],
["Aplikacje","Zależności, GitHub, łańcuch dostaw",["Każda biblioteka to cudzy kod z Twoimi uprawnieniami. Dodawaj tylko potrzebne, przypinaj wersje i sprawdzaj nazwę pakietu, bo istnieją łudząco podobne.","Na koncie GitHub włącz MFA. Sprawdź, czy Twój plan daje alerty zależności i wykrywanie sekretów dla prywatnych repozytoriów."],"Uruchom: dotnet list package --vulnerable --include-transitive (łączy się z repozytorium pakietów, więc rób to na etapie programowania). Sprawdź MFA na GitHubie.","Co zmniejsza ryzyko łańcucha dostaw najbardziej?",["Więcej bibliotek","Mniej zależności i kontrola wersji","Automatyczne pobieranie najnowszych w działającej aplikacji"],1,"Mniej kodu z zewnątrz to mniej miejsc ataku."],
["Dom","Telefon, router, kopie zapasowe",["Aktualizacje łatają znane dziury, więc włącz automatyczne na prywatnych urządzeniach. W routerze zmień hasło administratora, użyj WPA2 lub WPA3, wyłącz WPS i zdalne zarządzanie.","Kopie według zasady 3-2-1: trzy kopie, dwa nośniki, jedna poza domem lub odłączona. Kopia nietestowana to tylko nadzieja."],"Sprawdź aktualizacje routera i odtwórz jeden plik z kopii zapasowej.","Czy stale podłączony dysk wystarczy przeciw ransomware?",["Tak","Nie, może zostać zaszyfrowany razem z komputerem","Tak, jeśli jest duży"],1,"Potrzebna jest kopia odłączona lub wersjonowana."],
["Dom","Bank, PESEL i oszustwa telefoniczne",["Numer dzwoniącego można podrobić. Bank nie prosi o hasło, kod BLIK ani instalację programu do zdalnego pulpitu. Rozłącz się i zadzwoń sam na oficjalny numer.","Zastrzeż numer PESEL (np. w mObywatel) i ustal z rodziną hasło na wypadek telefonu „na wypadek”, także z podrobionym głosem."],"Zastrzeż PESEL, ustaw limity transakcji i ustal rodzinne hasło.","Dzwoni „bank” i prosi o kod, aby chronić pieniądze. Co robisz?",["Podaję","Rozłączam się i sam dzwonię do banku","Pytam o nazwisko i podaję"],1,"Własne połączenie na znany numer weryfikuje sprawę."],
["Praca","Incydent i przygotowanie do audytu",["Coś kliknąłeś? Zgłoś od razu zgodnie z procedurą, także gdy outsourcing robi cyber. Zapisz czas i co widziałeś. Nie kasuj śladów i nie naprawiaj po cichu; postępuj według poleceń zespołu bezpieczeństwa.","Przed audytem własnej aplikacji przygotuj: cel, jakie dane i gdzie leżą, uprawnienia, zależności, połączenia sieciowe, sposób aktualizacji i osobę odpowiedzialną."],"Znajdź kontakt do zgłaszania incydentów i napisz jednostronicową metrykę jednej aplikacji (poza tą stroną).","Po kliknięciu podejrzanego linku najlepiej:",["Poczekać, czy coś się stanie","Zgłosić od razu","Wyczyścić historię"],1,"Czas reakcji ogranicza szkody."]
];
let done=[];try{const v=JSON.parse(localStorage.getItem("cyber15"));if(Array.isArray(v))done=v.filter(n=>Number.isInteger(n)&&n>=0&&n<L.length)}catch(e){}
const $=id=>document.getElementById(id);
function el(t,text,cls){const e=document.createElement(t);if(text)e.textContent=text;if(cls)e.className=cls;return e}
let cur=Math.max(0,L.findIndex((_,i)=>!done.includes(i)));
// Postęp gry: punkty, passa i data ostatniej nauki
let S={xp:0,streak:0,last:"",got:[]};try{const v=JSON.parse(localStorage.getItem("cyber15g"));if(v&&Number.isFinite(v.xp)&&Number.isFinite(v.streak)&&Array.isArray(v.got))S={xp:v.xp,streak:v.streak,last:String(v.last),got:v.got}}catch(e){}
const day=o=>{const d=new Date();d.setDate(d.getDate()-o);return d.toDateString()};
function showGame(){const names=["Nowicjusz","Czujny","Tropiciel","Strażnik","Mistrz"],lv=Math.min(4,Math.floor(S.xp/300)),alive=S.last===day(0)||S.last===day(1);
 $("game").textContent=["🐣","👀","🕵️","🛡️","🏆"][lv]+" Poziom: "+names[lv]+" · "+S.xp+" pkt · passa: "+(alive?S.streak:0)+" dni 🔥"+(lv<4?" · do awansu "+((lv+1)*300-S.xp)+" pkt":"")}
function award(id,pts){if(S.got.includes(id))return;S.got.push(id);S.xp+=pts;
 if(S.last!==day(0)){S.streak=S.last===day(1)?S.streak+1:1;S.last=day(0)}
 try{localStorage.setItem("cyber15g",JSON.stringify(S))}catch(e){}showGame()}
// następna nieukończona lekcja po bieżącej; gdy wszystkie zrobione, zostaje bieżąca
function nextOpen(from,list,len){for(let k=1;k<len;k++){const i=(from+k)%len;if(!list.includes(i))return i}return from}
// obrazek lekcji: trzy emoji na kolorowym tle (bez plików i pobierania)
const PC=["🛡️","🔑","📲","🎣","🌐","🔐","🔒","🦠","🗺️","🧩","💉","📨","🤖","📡","🪟","📂","📦","🏠","🏦","🚨"];
const PZ=["👋","☕","🙉","🪤","🚉","🚦","📦","💻","🎧","📞","😂"];
function pic(main,left,right){const d=el("div","","pic");d.setAttribute("aria-hidden","true");[left,main,right].forEach(x=>d.append(el("span",x)));return d}
function save(){try{localStorage.setItem("cyber15",JSON.stringify(done))}catch(e){}}
function draw(){
 const [cat,title,paras,task,q,ans,good,why]=L[cur],a=$("lesson");a.replaceChildren();
 a.append(pic(PC[cur],"✨","🔎"),el("div","Lekcja "+(cur+1)+" z "+L.length+" · "+cat,"m"),el("h2",title),el("h3","Przeczytaj (ok. 5 min)"));
 paras.forEach(p=>a.append(el("p",p)));
 a.append(el("h3","Zrób (ok. 8 min)"),el("p",task),el("h3","Sprawdź się (ok. 2 min)"),el("p",q));
 const out=el("p","","m");out.setAttribute("aria-live","polite");
 ans.forEach((t,i)=>{const b=el("button",t,"a");b.onclick=()=>{a.querySelectorAll(".a").forEach(x=>x.classList.remove("ok","no"));b.classList.add(i===good?"ok":"no");out.textContent=i===good?"Dobrze. "+why:"Jeszcze nie. Spróbuj ponownie.";if(i===good)award("q"+cur,10)};a.append(b)});
 const d=el("button",done.includes(cur)?"Ukończona (cofnij)":"Oznacz jako ukończoną","p");
 d.onclick=()=>{done=done.includes(cur)?done.filter(n=>n!==cur):done.concat(cur);const ok=done.includes(cur);if(ok){award("l"+cur,50);cur=nextOpen(cur,done,L.length)}save();draw();if(ok)$("lesson").scrollIntoView()};
 a.append(out,d);
 $("stat").textContent="Ukończone: "+done.length+" z "+L.length;$("bar").value=done.length;
 const all=$("all");all.replaceChildren();
 L.forEach((l,i)=>{const b=el("button",(done.includes(i)?"✅ ":PC[i]+" ")+(i+1)+". "+l[1]);b.onclick=()=>{cur=i;draw();scrollTo(0,0)};all.append(b)});
}
const H=[
["SMS: „Paczka wstrzymana. Dopłać 3,99 zł: paczka-doplata.example”",true,"Drobna dopłata i obcy link to typowy sposób na dane karty."],
["Sam otwierasz aplikację banku z ikony i widzisz powiadomienie o nowym wyciągu.",false,"Wejście własną drogą jest bezpieczne."],
["Znajomy na komunikatorze: „Zagłosuj na moje dziecko, potem przepisz kod”.",true,"Konto znajomego mogło zostać przejęte, a kod daje dostęp do Twojego."],
["„Tu dział IT. Podaj kod z aplikacji, bo wyłączymy konto za godzinę.”",true,"Presja czasu i prośba o kod. Rozłącz się i zweryfikuj."],
["Strona każe wkleić polecenie w oknie Uruchom, żeby „potwierdzić, że jesteś człowiekiem”.",true,"To technika ClickFix: sam uruchamiasz złośliwy kod."],
["Menedżer haseł uzupełnia login na stronie, którą otworzyłeś z własnej zakładki.",false,"Dopasowanie domeny to dobry znak."]];
const mix=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
function run(items,key){let n=0,score=0;const box=$("play");
 (function next(){box.replaceChildren();
  if(n===items.length){box.append(el("h3","Wynik: "+score+" z "+items.length));cheer((score===items.length?"🌟 Komplet! ":"👏 ")+praise());return}
  const it=items[n],out=el("p","","m");let answered=false;box.append(el("h3",(n+1)+" z "+items.length),el("p",it.q));
  it.a.forEach((t,i)=>{const b=el("button",t,"a");b.onclick=()=>{if(answered)return;answered=true;
   const ok=i===it.g;b.classList.add(ok?"ok":"no");if(ok){score++;award(key+it.id+day(0),5)}
   out.textContent=(ok?"Dobrze. ":"Źle. Poprawnie: "+it.a[it.g]+". ")+it.w;
   const d=el("button","Dalej","p");d.onclick=()=>{n++;next()};box.append(d);if(ok)setTimeout(()=>{if(d.isConnected)d.click()},1500)};box.append(b)});
  box.append(out)})()}
$("g1").onclick=()=>run(mix(L.map((l,i)=>({id:i,q:l[4],a:l[5],g:l[6],w:l[7]}))).slice(0,5),"z");
$("g2").onclick=()=>run(mix(H.map((h,i)=>({id:i,q:h[0],a:["Haczyk","W porządku"],g:h[1]?0:1,w:h[2]}))),"h");
// [tytuł, [akapity], źródło]
function stories(id,list){list.forEach(([t,ps,src])=>{const d=el("details"),h=el("summary",t);d.append(h);ps.forEach(p=>d.append(el("p",p)));if(src)d.append(el("p","Źródło: "+src,"m"));$(id).append(d)})}
stories("more",[
["ClickFix: sam uruchamiasz wirusa",["Strona udaje błąd lub test „czy jesteś człowiekiem” i każe wkleić coś do okna Uruchom, PowerShella lub terminala. Polecenie trafia wcześniej do schowka.","Zasada: żadna uczciwa weryfikacja nie wymaga uruchamiania poleceń. Zamknij stronę."],""],
["Dlaczego przejęty dodatek jest groźny",["Dodatek aktualizuje się sam. Jeśli ktoś przejmie konto autora lub kupi projekt, nowa wersja dziedziczy wcześniej nadane uprawnienia.","Dlatego liczą się wąskie uprawnienia i kontrola tego, kto może publikować wersje."],""],
["Socjotechnika: cztery dźwignie",["Pośpiech, autorytet, strach i okazja. Gdy czujesz którąś z nich przy prośbie o dane lub pieniądze, zatrzymaj się i sprawdź innym kanałem."],""],
["Kliknąłem. Co teraz?",["Samo otwarcie strony to co innego niż podanie danych lub uruchomienie pliku. Jeśli podałeś hasło, zmień je z innego, zaufanego urządzenia i wyloguj sesje. Dane karty: dzwoń do banku. Służbowy sprzęt: od razu zgłoś."],""]]);
showGame();draw();

// Czeski: [tytuł, [[po czesku, po polsku]], wskazówka]
const C=[
["Powitania",[["Ahoj","Cześć"],["Dobrý den","Dzień dobry"],["Na shledanou","Do widzenia"],["Jak se máš?","Jak się masz?"],["Mám se dobře","Mam się dobrze"],["Děkuji","Dziękuję"],["Prosím","Proszę"]],"Akcent pada na pierwszą sylabę. Do obcych w pracy mów „Dobrý den” i na „vy”."],
["Pogadajmy",[["Odkud jsi?","Skąd jesteś?"],["Jsem z Polska","Jestem z Polski"],["Co děláš?","Co robisz?"],["Pracuji v IT","Pracuję w IT"],["Jaký byl víkend?","Jaki był weekend?"],["Dáš si kávu?","Napijesz się kawy?"],["To je super","To jest super"]],"Dialog: „Jaký byl víkend?” „Fajn, a tvůj?” „Taky dobrý.”"],
["Gdy nie rozumiesz",[["Nerozumím","Nie rozumiem"],["Můžete to zopakovat?","Czy może Pan/Pani powtórzyć?"],["Mluvte pomaleji, prosím","Proszę mówić wolniej"],["Jak se to řekne česky?","Jak to się mówi po czesku?"],["Můžete mi to napsat?","Czy może mi to Pan/Pani napisać?"],["Mluvím jen trochu česky","Mówię tylko trochę po czesku"]],"„ř” brzmi w przybliżeniu jak „rż” wymówione jednocześnie."],
["Pułapki dla Polaka",[["sklep","piwnica"],["obchod","sklep"],["čerstvý","świeży"],["pozor","uwaga"],["záchod","toaleta"],["zápach","brzydki zapach"],["porada","narada"]],"Słowo brzmi znajomo? Sprawdź, zanim go użyjesz."],
["Dworzec i pociąg",[["vlak","pociąg"],["nádraží","dworzec"],["nástupiště","peron"],["kolej","tor"],["jízdní řád","rozkład jazdy"],["zpoždění","opóźnienie"],["strojvedoucí","maszynista"]],"Dialog: „Kolik má vlak zpoždění?” „Asi dvacet minut.”"],
["Ruch kolejowy",[["trať","linia kolejowa"],["výhybka","zwrotnica"],["návěstidlo","semafor kolejowy"],["výluka","zamknięcie toru"],["posun","manewry"],["souprava","skład pociągu"],["lokomotiva","lokomotywa"]],"Nazwy w instrukcjach bywają bardziej formalne; sprawdzaj je w dokumentach, z którymi pracujesz."],
["Przewozy",[["nákladní doprava","przewozy towarowe"],["osobní doprava","przewozy pasażerskie"],["dopravce","przewoźnik"],["náklad","ładunek"],["zásilka","przesyłka"],["cisternový vůz","wagon cysterna"],["Kdy dorazí zásilka?","Kiedy dotrze przesyłka?"]],"„Přeprava” to przewóz konkretnego ładunku lub osób."],
["Sprzęt i pliki",[["počítač","komputer"],["obrazovka","ekran"],["klávesnice","klawiatura"],["tiskárna","drukarka"],["soubor","plik"],["složka","folder"],["záloha","kopia zapasowa"]],"Dialog: „Máš zálohu?” „Ano, v úložišti.”"],
["Helpdesk",[["Nefunguje mi to","Nie działa mi to"],["heslo","hasło"],["přihlášení","logowanie"],["uživatel","użytkownik"],["porucha","awaria"],["Zkuste to restartovat","Proszę spróbować uruchomić ponownie"],["Pošlete mi snímek obrazovky","Proszę przesłać zrzut ekranu"]],"Nigdy nie proś o hasło, po czesku też nie."],
["Spotkanie i telefon",[["Slyšíte mě?","Słychać mnie?"],["Sdílím obrazovku","Udostępniam ekran"],["Souhlasím","Zgadzam się"],["Mám otázku","Mam pytanie"],["Pošlu to e-mailem","Wyślę to mailem"],["Ozvu se zítra","Odezwę się jutro"],["Hezký den","Miłego dnia"]],"Na koniec rozmowy: „Děkuji, na slyšenou.” (do usłyszenia)."],
["Zdania z memów",[["U mě to funguje","U mnie to działa"],["Vlak má zpoždění","Pociąg ma opóźnienie"],["Záloha? Jaká záloha?","Kopia zapasowa? Jaka kopia?"],["Tiskárna cítí tvůj strach","Drukarka czuje twój strach"],["Co by se mohlo pokazit?","Co może pójść źle?"],["Porada, která mohla být e-mail","Narada, która mogła być mailem"]],"Całe zdania łatwiej zapamiętać, gdy są śmieszne."]];
let cd=[];try{const v=JSON.parse(localStorage.getItem("cyber15cz"));if(Array.isArray(v))cd=v.filter(n=>Number.isInteger(n)&&n>=0&&n<C.length)}catch(e){}
let cc=Math.max(0,C.findIndex((_,i)=>!cd.includes(i)));
function say(t){if(!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="cs-CZ";u.rate=.85;
 const v=speechSynthesis.getVoices().find(x=>x.lang.replace("_","-").startsWith("cs"));if(v)u.voice=v;speechSynthesis.speak(u)}
if(window.speechSynthesis)speechSynthesis.getVoices();
function czdraw(){const [title,words,tip]=C[cc],a=$("czlesson");a.replaceChildren();
 a.append(pic(PZ[cc],"🇨🇿","💬"),el("div","Lekcja "+(cc+1)+" z "+C.length,"m"),el("h2",title),el("p","Dotknij zwrotu, żeby zobaczyć tłumaczenie i usłyszeć wymowę (jeśli telefon ma czeski głos).","m"));
 const st=el("button","▶ Start lekcji","plgo");st.onclick=czStart;a.append(st);
 words.forEach(([cz,pl])=>{const b=el("button",cz,"a");b.lang="cs";b.onclick=()=>{const open=b.textContent!==cz;b.textContent=open?cz:cz+" = "+pl;b.lang=open?"cs":"pl";if(!open)say(cz)};a.append(b)});
 a.append(el("h3","Wskazówka"),el("p",tip));
 const d=el("button",cd.includes(cc)?"Ukończona (cofnij)":"Oznacz jako ukończoną","p");
 d.onclick=()=>{cd=cd.includes(cc)?cd.filter(n=>n!==cc):cd.concat(cc);const ok=cd.includes(cc);if(ok){award("cz"+cc,50);cc=nextOpen(cc,cd,C.length);$("czplay").replaceChildren()}try{localStorage.setItem("cyber15cz",JSON.stringify(cd))}catch(e){}czdraw();if(ok)$("czlesson").scrollIntoView()};a.append(d);
 $("czstat").textContent="Czeski: "+cd.length+" z "+C.length+" · punkty są wspólne z cyber";$("czbar").value=cd.length;
 const all=$("czall");all.replaceChildren();C.forEach((l,i)=>{const b=el("button",(cd.includes(i)?"✅ ":PZ[i]+" ")+(i+1)+". "+l[0]);b.onclick=()=>{cc=i;czdraw();scrollTo(0,0)};all.append(b)})}
$("czq").onclick=()=>{const words=C[cc][1];let n=0,score=0;const box=$("czplay"),list=mix(words).slice(0,5);
 (function next(){box.replaceChildren();if(n===list.length){box.append(el("h3","Wynik: "+score+" z "+n));cheer((score===n?"🌟 Komplet! ":"👏 ")+praise());return}
  const [cz,pl]=list[n],opts=mix([pl,...mix(words.filter(w=>w[1]!==pl)).slice(0,2).map(w=>w[1])]),out=el("p","","m");let hit=false;
  box.append(el("h3",(n+1)+" z "+list.length),el("p","Co znaczy: "+cz+"?"));
  opts.forEach(o=>{const b=el("button",o,"a");b.onclick=()=>{if(hit)return;hit=true;const ok=o===pl;b.classList.add(ok?"ok":"no");if(ok){score++;award("czq"+cz+day(0),5)}
   out.textContent=ok?"Dobře!":"Poprawnie: "+pl;const d=el("button","Dalej","p");d.onclick=()=>{n++;next()};box.append(d);if(ok)setTimeout(()=>{if(d.isConnected)d.click()},700)};box.append(b)});box.append(out)})()};
function tab(cz){$("czech").hidden=!cz;$("cyber").hidden=cz;$("tz").setAttribute("aria-pressed",cz);$("tc").setAttribute("aria-pressed",!cz);$("stat").hidden=cz;$("bar").hidden=cz}
$("tc").onclick=()=>tab(false);$("tz").onclick=()=>tab(true);
czdraw();

fetch("news.json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(n=>{
 const box=$("news");box.replaceChildren();
 $("newsinfo").textContent="Odświeżone: "+new Date(n.updated).toLocaleString("pl-PL")+(n.failed.length?" · nie udało się: "+n.failed.join(", "):"");
 n.items.forEach(i=>{const d=el("details"),when=i.date?new Date(i.date).toLocaleDateString("pl-PL")+" · ":"";
  d.append(el("summary",when+i.title),el("p",i.summary));
  if(String(i.link).startsWith("https://")){const l=el("a","Cały artykuł: "+i.source);l.href=i.link;l.target="_blank";l.rel="noopener noreferrer";const p=el("p");p.append(l);d.append(p)}
  box.append(d)})
}).catch(()=>{$("newsinfo").textContent="Nie udało się wczytać aktualności."});

// ---- Tryb ćwiczeń na pełnym ekranie: jedno zadanie naraz, błędne wracają na koniec ----
const words=t=>t.replace(/[.,!?„”()=]/g,"").split(/\s+/).filter(Boolean);
function czTasks(i){const list=C[i][1],all=C.flatMap(l=>l[1]);
 return mix(list.flatMap(([cz,pl],n)=>{const toCz=n%2===1,src=toCz?pl:cz,dst=toCz?cz:pl,col=toCz?0:1;
  const task={head:toCz?"Przetłumacz na czeski":"Przetłumacz na polski",text:src,speak:toCz?"":cz,answer:dst};
  if(words(dst).length>1){const need=words(dst),extra=mix(all.flatMap(p=>words(p[col])).filter(w=>!need.includes(w))).slice(0,3);task.tiles=mix(need.concat(extra))}
  else task.options=mix([dst,...mix([...new Set(all.map(p=>p[col]))].filter(w=>w!==dst&&words(w).length===1)).slice(0,3)]);
  return task}))}
function cyberTasks(){return mix(L.map(l=>({head:"Wybierz odpowiedź",text:l[4],answer:l[5][l[6]],options:l[5],why:l[7]})).concat(H.map(h=>({head:"Haczyk czy nie?",text:h[0],answer:h[1]?"Haczyk":"W porządku",options:["Haczyk","W porządku"],why:h[2]})))).slice(0,8)}
function play(tasks,key,onDone){
 const box=el("div","","pl");box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");box.setAttribute("aria-label","Ćwiczenia");
 document.body.append(box);document.body.classList.add("lock");
 const queue=tasks.slice(),total=tasks.length;let good=0,wrong=0;
 const close=()=>{box.remove();document.body.classList.remove("lock")};
 function step(){box.replaceChildren();
  const top=el("div","","pltop"),x=el("button","✕","plx"),bar=el("progress");x.setAttribute("aria-label","Zamknij ćwiczenia");x.onclick=close;bar.max=total;bar.value=good;top.append(x,bar);box.append(top);
  if(!queue.length){box.append(el("div","🎉","plbig"),el("h2",praise()+" Zaliczone!"),el("p","Błędy po drodze: "+wrong));
   const b=el("button","Dalej","plgo");b.onclick=()=>{close();onDone()};box.append(b);b.focus();cheer(wrong?"💪 "+praise():"🌟 Bez ani jednego błędu! "+praise());return}
  const t=queue[0],picked=[];let choice=null;
  box.append(el("h2",t.head));
  const row=el("div","","plrow"),bubble=el("div",t.text,"plbub");row.append(el("div","🦊","plpet"),bubble);
  if(t.speak){const s=el("button","🔊","plsay");s.setAttribute("aria-label","Odsłuchaj");s.onclick=()=>say(t.speak);bubble.prepend(s)}
  box.append(row);
  const line=el("div","","plline"),bank=el("div","","plbank"),go=el("button","Sprawdź","plgo");go.disabled=true;
  if(t.tiles){t.tiles.forEach(w=>{const b=el("button",w,"pltile");b.onclick=()=>{
     const c=el("button",w,"pltile");picked.push(c);line.append(c);if(t.head.includes("na czeski"))say(w);
     if(picked.map(p=>p.textContent).join(" ").toLowerCase()===words(t.answer).join(" ").toLowerCase())go.onclick();b.disabled=true;go.disabled=false;
     c.onclick=()=>{if(go.dataset.done)return;picked.splice(picked.indexOf(c),1);c.remove();b.disabled=false;go.disabled=!picked.length}};bank.append(b)});box.append(line,bank)}
  else{t.options.forEach(o=>{const b=el("button",o,"pltile plwide");b.onclick=()=>{if(go.dataset.done)return;choice=o;if(t.head.includes("na czeski"))say(o);bank.querySelectorAll("button").forEach(z=>z.setAttribute("aria-pressed",z===b));go.disabled=false;go.onclick()};bank.append(b)});box.append(bank)}
  const msg=el("div","","plmsg");msg.setAttribute("aria-live","polite");box.append(msg,go);
  go.onclick=()=>{
   if(go.dataset.done){step();return}
   const given=t.tiles?picked.map(p=>p.textContent).join(" "):choice,ok=t.tiles?given.toLowerCase()===words(t.answer).join(" ").toLowerCase():given===t.answer;
   go.dataset.done="1";bank.querySelectorAll("button").forEach(z=>z.disabled=true);queue.shift();
   if(ok){good++;award(key+t.text+day(0),2)}else{wrong++;queue.push(t)}
   msg.className="plmsg "+(ok?"ok":"no");msg.textContent=(ok?"✅ Świetnie!":"❌ Poprawnie: "+t.answer)+(t.why?" "+t.why:"");go.textContent="Dalej";
   if(ok)setTimeout(()=>{if(go.isConnected)step()},t.why?1800:700)}}
 step()}
function czStart(){const i=cc;play(czTasks(i),"p",()=>{if(!cd.includes(i)){cd=cd.concat(i);award("cz"+i,50)}try{localStorage.setItem("cyber15cz",JSON.stringify(cd))}catch(e){}cc=nextOpen(i,cd,C.length);$("czplay").replaceChildren();czdraw();$("czlesson").scrollIntoView()})}
const train=el("button","▶ Trening: 8 zadań","plgo");train.onclick=()=>play(cyberTasks(),"t",()=>{});$("g1").parentNode.insertBefore(train,$("g1"));

// ---- Memy: własne, dwujęzyczne, przewijane pionowo ----
const M=[
["💻🔥","U mě to funguje.","U mnie działa."],
["🕓💥","Pátek 15:59 a všechno spadlo.","Piątek 15:59 i wszystko padło."],
["🔌🔁","Zkoušeli jste to vypnout a zapnout?","Czy próbowali Państwo wyłączyć i włączyć?"],
["🚆⏳","Vlak má zpoždění. Překvapení!","Pociąg ma opóźnienie. Niespodzianka!"],
["🇵🇱🛒🕳️","Polák: Jdu do sklepu. Čech: Do sklepa? Na brambory?","Polak: Idę do sklepu. Czech słyszy: do piwnicy. Po ziemniaki?"],
["🔑🙈","Moje heslo je silné: heslo123.","Moje hasło jest mocne: hasło123."],
["📱🖥️📸","Pošlete snímek obrazovky. Uživatel: fotí monitor mobilem.","Proszę o zrzut ekranu. Użytkownik: robi zdjęcie monitora telefonem."],
["💾😰","Záloha? Jaká záloha?","Kopia zapasowa? Jaka kopia?"],
["🗓️😴","Porada, která mohla být e-mail.","Narada, która mogła być mailem."],
["🎁🎣","Vyhráli jste telefon! Jen zadejte číslo karty.","Wygrałeś telefon! Podaj tylko numer karty."],
["🛠️🤞","Jen jedna malá úprava. Co by se mohlo pokazit?","Tylko jedna mała poprawka. Co może pójść źle?"],
["🖨️👹","Tiskárna cítí tvůj strach.","Drukarka czuje twój strach."]];
const tm=el("button","Memy");tm.id="tm";tm.setAttribute("aria-pressed","false");$("tz").after(" ",tm);
const feed=el("div","","feed");feed.id="memy";feed.hidden=true;$("czech").after(feed);
const hintCard=el("section","","meme m1");hintCard.append(el("div","🖼️","mpic"),el("p","Tu będą Twoje memy","mcz"),el("p","Dodaj pierwszy przyciskiem nad tą kartą.","mpl"));feed.append(hintCard);
function show(which){const cz=which==="z",me=which==="m";$("cyber").hidden=cz||me;$("czech").hidden=!cz;feed.hidden=!me;$("stat").hidden=$("bar").hidden=cz||me;$("game").hidden=me;
 [["tc","c"],["tz","z"],["tm","m"]].forEach(([id,k])=>$(id).setAttribute("aria-pressed",k===which));if(me)feed.scrollIntoView()}
$("tc").onclick=()=>show("c");$("tz").onclick=()=>show("z");tm.onclick=()=>show("m");

// ---- Trwałość postępu: prośba o trwałą pamięć i kopia w postaci kodu ----
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
const KEYS=["cyber15","cyber15g","cyber15cz"];
const bk=el("section","","card"),ta=el("textarea","","bkta"),info=el("p","","m"),mk=el("button","Zrób kopię"),rs=el("button","Przywróć z kodu");
ta.rows=4;ta.setAttribute("aria-label","Kod kopii postępu");info.setAttribute("aria-live","polite");
bk.append(el("h2","💾 Kopia postępu"),el("p","Zrób kopię i wklej kod do Notatek. Po utracie danych wklej go tutaj i przywróć.","m"),mk," ",rs,ta,info);
$("memy").after(bk);
mk.onclick=()=>{const o={};try{KEYS.forEach(k=>{const v=localStorage.getItem(k);if(v!==null)o[k]=v})}catch(e){}
 ta.value=JSON.stringify(o);ta.select();info.textContent="Zaznacz kod i zapisz w Notatkach.";
 if(navigator.clipboard)navigator.clipboard.writeText(ta.value).then(()=>{info.textContent="Skopiowano. Wklej do Notatek."}).catch(()=>{})};
rs.onclick=()=>{try{if(ta.value.length>20000)throw 0;const o=JSON.parse(ta.value),found=KEYS.filter(k=>typeof o[k]==="string");if(!found.length)throw 0;
 found.forEach(k=>{JSON.parse(o[k]);localStorage.setItem(k,o[k])});location.reload()}catch(e){info.textContent="To nie wygląda na poprawny kod kopii."}};

// ---- Własne memy: obrazek i podpisy zostają tylko w IndexedDB na tym urządzeniu ----
const mine=el("details","","card");mine.hidden=true;
const pick=el("input"),inCz=el("input"),inPl=el("input"),addB=el("button","Dodaj mema"),note=el("p","","m");
pick.type="file";pick.accept="image/*";pick.setAttribute("aria-label","Obrazek z telefonu");
inCz.placeholder="Podpis po czesku (opcjonalnie)";inPl.placeholder="Podpis po polsku (opcjonalnie)";inCz.lang="cs";
[inCz,inPl].forEach(i=>{i.className="mfield";i.maxLength=200;i.setAttribute("aria-label",i.placeholder)});note.setAttribute("aria-live","polite");
mine.append(el("summary","➕ Dodaj swój mem"),el("p","Zostaje tylko na tym telefonie. Nie wchodzi do kopii postępu. Nie dodawaj zdjęć z pracy.","m"),pick,inCz,inPl,addB,note);
feed.before(mine);
function db(mode,work){return new Promise((ok,bad)=>{const open=indexedDB.open("cyber15memy",1);
 open.onupgradeneeded=()=>open.result.createObjectStore("m",{keyPath:"id",autoIncrement:true});open.onerror=()=>bad(open.error);
 open.onsuccess=()=>{const d=open.result,tx=d.transaction("m",mode),req=work(tx.objectStore("m"));tx.oncomplete=()=>{d.close();ok(req.result)};tx.onabort=tx.onerror=()=>{d.close();bad(tx.error)}}})}
// przerysowanie przez canvas zmniejsza plik i usuwa metadane zdjęcia (np. lokalizację)
function shrink(file){return new Promise((ok,bad)=>{const rd=new FileReader();rd.onerror=bad;rd.onload=()=>{const im=new Image();im.onerror=bad;
 im.onload=()=>{const k=Math.min(1,1080/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));
  const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);ok(c.toDataURL("image/jpeg",.85))};im.src=rd.result};rd.readAsDataURL(file)})}
function ownCard(m){const c=el("section","","meme own m3"),im=el("img","","mimg");im.src=m.img;im.alt=m.pl||m.cz||"Twój mem";c.append(im);
 if(m.cz){const t=el("p",m.cz,"mcz"),b=el("button","🔊 Przeczytaj po czesku");t.lang="cs";b.onclick=()=>say(m.cz);c.append(t,b)}
 if(m.pl)c.append(el("p",m.pl,"mpl"));
 const del=el("button","🗑️ Usuń");del.onclick=()=>{if(!del.dataset.sure){del.dataset.sure="1";del.textContent="Stuknij jeszcze raz, żeby usunąć";return}db("readwrite",s=>s.delete(m.id)).then(loadOwn)};c.append(del);return c}
function loadOwn(){return db("readonly",s=>s.getAll()).then(list=>{feed.querySelectorAll(".own").forEach(x=>x.remove());
 hintCard.hidden=list.length>0;
 list.filter(m=>typeof m.img==="string"&&m.img.startsWith("data:image/jpeg")).forEach(m=>feed.prepend(ownCard(m)))}).catch(()=>{note.textContent="Ta przeglądarka nie pozwala zapisać własnych memów."})}
addB.onclick=()=>{const f=pick.files[0];if(!f||!f.type.startsWith("image/")||f.size>20e6){note.textContent="Wybierz obrazek (do 20 MB).";return}
 addB.disabled=true;note.textContent="Dodaję…";
 shrink(f).then(img=>db("readwrite",s=>s.add({img,cz:inCz.value.trim(),pl:inPl.value.trim()}))).then(loadOwn).then(()=>{pick.value=inCz.value=inPl.value="";mine.open=false;note.textContent="";feed.scrollTop=0})
 .catch(()=>{note.textContent="Nie udało się dodać. Spróbuj inny obrazek."}).finally(()=>{addB.disabled=false})};
[["tc","c"],["tz","z"],["tm","m"]].forEach(([id,k])=>{$(id).onclick=()=>{mine.hidden=k!=="m";show(k)}});
loadOwn();

// ---- Śmieszne czeskie teksty: najpierw zgadujesz, stuknięcie odsłania tłumaczenie ----
// [obrazek, po czesku, po polsku, dosłownie albo uwaga]
const FUN=M.map(([p,cz,pl])=>[p,cz,pl,""]).concat([
["🧈","Máš máslo na hlavě.","Masz coś na sumieniu.","dosłownie: masz masło na głowie"],
["🌲","Jsi úplně vedle jak ta jedle.","Kompletnie nie trafiłeś.","dosłownie: obok, jak ta jodła"],
["🐫","Neděláj z komára velblouda.","Nie rób z igły widły.","dosłownie: z komara wielbłąda"],
["🤷","Je mi to šumafuk.","Wisi mi to.",""],
["⚙️","Má o kolečko víc.","Ma nierówno pod sufitem.","dosłownie: ma o jedno kółko za dużo"],
["🥣","Nechoď kolem horké kaše.","Nie owijaj w bawełnę.","dosłownie: nie chodź wokół gorącej kaszy"],
["🔫🌾","Neházej flintu do žita.","Nie poddawaj się.","dosłownie: nie rzucaj strzelby w żyto"],
["🧱","Jako když hrách na stěnu hází.","Jak grochem o ścianę.",""],
["🦷","Mám toho plné zuby.","Mam tego po dziurki w nosie.","dosłownie: pełne zęby"],
["🐇","Nekupuj zajíce v pytli.","Nie kupuj kota w worku.","po czesku w worku siedzi zając"],
["🪂","Dostal padáka.","Wyleciał z roboty.","dosłownie: dostał spadochron"],
["🤒","Hodil se marod.","Poszedł na L4.",""],
["🐒","Má opici.","Jest wstawiony.","dosłownie: ma małpę"],
["🪟","Mám okno.","Urwał mi się film.","dosłownie: mam okno"],
["😴","Dám si šlofíka.","Utnę sobie drzemkę.",""],
["🛏️","Jdu na kutě.","Idę w kimono.",""],
["🧍","Stojí jak tvrdé Y.","Stoi jak kołek.","dosłownie: jak twarde Y"],
["🐭","Koukáš jako vyoraná myš.","Patrzysz kompletnie zdezorientowany.","dosłownie: jak wyorana mysz"],
["🏒","Čumí jako puk.","Gapi się i nic nie kuma.","dosłownie: gapi się jak krążek hokejowy"],
["😲","To mě podrž!","Trzymajcie mnie!",""],
["🐘","Jako slon v porcelánu.","Jak słoń w składzie porcelany.",""],
["👄💨","Lže, až se mu od huby práší.","Kłamie jak z nut.","dosłownie: aż mu się z gęby kurzy"],
["👂","Ten to má za ušima.","To niezły cwaniak.",""],
["☔","Až naprší a uschne.","Na święty nigdy.","dosłownie: jak napada i wyschnie"],
["🏃","Vzal nohy na ramena.","Wziął nogi za pas.","dosłownie: nogi na ramiona"],
["🧠","Nemá všech pět pohromadě.","Brakuje mu piątej klepki.",""],
["🎪","Mám fofr.","Mam młyn.",""],
["😎","Pohoda, klídek, tabáček.","Pełen luzik.",""],
["🪙","Jsem švorc.","Jestem spłukany.",""],
["🏷️","Je to za pár šupů.","To za grosze.",""],
["🧺","Dala mu košem.","Dała mu kosza.",""],
["🥿","Natáhl bačkory.","Kopnął w kalendarz.","dosłownie: wyciągnął kapcie"],
["🐕","Tady je zakopaný pes.","Tu jest pies pogrzebany.",""],
["🤪","Mluvíš z cesty.","Bredzisz.",""],
["🧥","Udělal si z ostudy kabát.","Narobił sobie strasznego wstydu.","dosłownie: uszył ze wstydu płaszcz"],
["🤸","Dělá psí kusy.","Wygłupia się.",""],
["🧈➡️","Jde to jako po másle.","Idzie jak po maśle.",""],
["✅","Je to v suchu.","Załatwione.",""],
["🎵","To je brnkačka.","To pikuś.",""],
["🌰","Pecka!","Ekstra!","dosłownie: pestka"],
["😬","To je průšvih.","Ale wtopa.",""],
["🧘","Neřeš to.","Nie przejmuj się.",""],
["💪","Neboj, to dáme.","Spoko, damy radę.",""],
["🙄","Tak určitě.","Jasne, już lecę.","mówione ironicznie"],
["🤥","To je pěkná kravina.","Ale bzdura.","potoczne"],
["🤬","Ty vole!","O kurde!","bardzo potoczne, tylko z kumplami"],
["🛋️","Zase se fláká.","Znowu się obija.",""],
["⛏️","Makám jako šroub.","Haruję jak wół.","dosłownie: jak śruba"],
["🚪","Zdrhnul dřív z práce.","Zwiał wcześniej z pracy.",""],
["🥶","Je mi to fuk.","Mam to w nosie.",""],
["🐺","Mám hlad jako vlk.","Jestem głodny jak wilk.",""],
["🦛","Má hroší kůži.","Ma grubą skórę.","dosłownie: skórę hipopotama"],
["🪨","Spadl mi kámen ze srdce.","Kamień spadł mi z serca.",""],
["🐿️","Veverka","Wiewiórka","brzmi jak łamaniec"],
["🍦","Nanuk","Lód na patyku",""],
["🌭","Párek v rohlíku","Hot dog","parówka w rogaliku"],
["✈️","Letuška","Stewardesa",""],
["🧦","Ponožky","Skarpetki",""],
["🤧","Kapesník","Chusteczka","od: kieszeń"],
["🥔","Bramborák","Placek ziemniaczany",""]]);
let seen=[];try{const v=JSON.parse(localStorage.getItem("cyber15fun"));if(Array.isArray(v))seen=v.filter(x=>typeof x==="string")}catch(e){}
KEYS.push("cyber15fun");
function funQuiz(){const known=FUN.filter(f=>seen.includes(f[1])),pool=known.length>=5?known:FUN;
 play(mix(pool).slice(0,8).map(f=>({head:"Co to znaczy?",text:f[1],speak:f[1],answer:f[2],why:f[3]?"("+f[3]+")":"",options:mix([f[2],...mix([...new Set(FUN.map(x=>x[2]))].filter(x=>x!==f[2])).slice(0,3)])})),"f",()=>{})}
// kiedy ostatnio widziałeś dany tekst; przez 3 dni nie wraca w przeglądaniu
const REST=3*864e5;
let viewed=new Map();try{const v=JSON.parse(localStorage.getItem("cyber15funseen"));if(v&&typeof v==="object")viewed=new Map(Object.entries(v).filter(e=>Number.isFinite(e[1])))}catch(e){}
KEYS.push("cyber15funseen");
function markViewed(cz){viewed.set(cz,Date.now());try{localStorage.setItem("cyber15funseen",JSON.stringify(Object.fromEntries(viewed)))}catch(e){}}
// trudniejsza powtórka: z polskiego na czeski, układanie z kafelków albo wybór
function funHard(){const pool=FUN.filter(f=>viewed.has(f[1]));
 if(pool.length<4){funInfo.textContent="Najpierw przejrzyj co najmniej 4 teksty.";return}
 funInfo.textContent="";const all=FUN.flatMap(f=>words(f[1]));
 play(mix(pool).slice(0,8).map(f=>{const need=words(f[1]),task={head:"Powiedz to na czeski",text:f[2],speak:"",answer:f[1]};
  if(need.length>1&&need.length<=7)task.tiles=mix(need.concat(mix([...new Set(all)].filter(w=>!need.includes(w))).slice(0,4)));
  else task.options=mix([f[1],...mix(FUN.map(x=>x[1]).filter(x=>x!==f[1])).slice(0,3)]);
  return task}),"h2",()=>{})}
function funBrowse(){const box=el("div","","fun"),top=el("div","","funtop"),x=el("button","✕"),q=el("button","🎯 Odpytaj mnie"),list=el("div","","feed");
 box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");box.setAttribute("aria-label","Śmieszne teksty");x.setAttribute("aria-label","Zamknij");
 let n=0;
 const watch=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){watch.unobserve(e.target);markViewed(e.target.dataset.cz)}}),{root:list,threshold:.6});
 const close=()=>{watch.disconnect();box.remove();document.body.classList.remove("lock")};x.onclick=close;q.onclick=()=>{close();funQuiz()};
 function card([pic,cz,pl,lit]){const c=el("section","","meme m"+n++%4),art=el("div",pic,"mpic"),t=el("p",cz,"mcz"),ans=el("div"),hint=el("button","👀 Pokaż tłumaczenie"),s=el("button","🔊 Przeczytaj");
  c.dataset.cz=cz;art.setAttribute("aria-hidden","true");t.lang="cs";ans.hidden=true;ans.setAttribute("aria-live","polite");ans.append(el("p",pl,"mpl"));if(lit)ans.append(el("p",lit,"mnum"));
  c.onclick=()=>{ans.hidden=!ans.hidden;hint.textContent=ans.hidden?"👀 Pokaż tłumaczenie":"🙈 Ukryj";
   if(!ans.hidden&&!seen.includes(cz)){seen.push(cz);try{localStorage.setItem("cyber15fun",JSON.stringify(seen))}catch(e){}}};
  s.onclick=ev=>{ev.stopPropagation();say(cz)};c.append(art,t,ans,hint,s);return c}
 function add(items){items.forEach(f=>{const c=card(f);list.append(c);watch.observe(c)})}
 function end(){const c=el("section","","meme m1"),hard=el("button","🧠 Powtórka (trudniejsza)"),again=el("button","🔁 Pokaż widziane jeszcze raz");
  hard.onclick=()=>{close();funHard()};
  again.onclick=()=>{c.remove();add(mix(FUN).sort((a,b)=>(viewed.get(a[1])||0)-(viewed.get(b[1])||0)));end();list.scrollTop=0;list.firstChild&&list.firstChild.scrollIntoView()};
  c.append(el("div","🏁","mpic"),el("p","Na razie to wszystko nowe","mcz"),el("p","Widziane teksty wrócą po 3 dniach.","mpl"),hard,again);list.append(c)}
 top.append(x,q);box.append(top,list);document.body.append(box);document.body.classList.add("lock");
 add(mix(FUN.filter(f=>Date.now()-(viewed.get(f[1])||0)>REST)));end()}
const funCard=el("section","","card"),funGo=el("button","😂 Przeglądaj teksty","plgo"),funAsk=el("button","🎯 Odpytaj mnie","a");
funGo.onclick=funBrowse;funAsk.onclick=funQuiz;
funCard.append(el("h2","😂 Śmieszne czeskie teksty"),el("p","Zgadnij, co znaczy, potem stuknij kartę. Pytam o te, które odsłoniłeś (gdy jest ich mało, o wszystkie).","m"),funGo,funAsk);
const funRep=el("button","🧠 Powtórka (trudniejsza)","a"),funInfo=el("p","","m");funRep.onclick=funHard;funInfo.setAttribute("aria-live","polite");funCard.append(funRep,funInfo);
$("czlesson").before(funCard);

// ---- Gratulacje: dymek z pochwałą i konfetti ----
function cheer(text){document.querySelectorAll(".cheer").forEach(x=>x.remove());
 const box=el("div","","cheer"),msg=el("div",text,"cheermsg");msg.setAttribute("role","status");
 for(let i=0;i<28;i++){const c=el("span",["🎉","⭐","✨","🎊","🏆"][i%5],"conf");c.setAttribute("aria-hidden","true");c.style.left=Math.random()*94+"%";c.style.animationDelay=Math.random()*.6+"s";box.append(c)}
 box.append(msg);document.body.append(box);setTimeout(()=>box.remove(),2600)}
const praise=()=>mix(["Brawo!","Świetna robota!","Výborně!","Ale idziesz!","Paráda!","Mistrzowsko!"])[0];
const plainAward=award;
award=function(id,pts){const had=S.got.includes(id),level=Math.floor(S.xp/300),last=S.last;plainAward(id,pts);if(had)return;
 const up=Math.floor(S.xp/300);
 if(up>level&&up<=4)cheer("🏆 Nowy poziom! "+praise());
 else if(/^(l|cz)\d+$/.test(id))cheer("🎓 Lekcja ukończona. "+praise()+" +"+pts+" pkt");
 else if(last!==S.last&&S.streak>1)cheer("🔥 Passa: "+S.streak+" dni z rzędu! "+praise())};
