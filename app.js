{
const M=(t,h,sit,old,neu,m)=>({t,h,sit,old,neu,m});
const star=['s','Schön, dass Sie da waren! Mögen Sie uns kurz bei Google bewerten? Es dauert zwei Klicks.'];
const B={
physio:{l:'Physio und Ergo',n:'Physio am Kanal',c:'#0b5d45',p:'Patient',f:[
 M('08:40','Deine Website vergibt Termine','Du behandelst gerade. Frau Krause möchte eine Massage buchen.','Sie landet auf dem Anrufbeantworter und ruft die nächste Praxis an.','Sie bucht in einer Minute selbst. Am Abend vorher wird sie automatisch erinnert.',[['p','Ich hätte gern eine Massage diese Woche.'],['s','Gern! Frei sind Donnerstag 17:30 oder Freitag 9:00.'],['p','Donnerstag passt.'],['s','Gebucht. Sie bekommen am Mittwoch eine Erinnerung.'],['y','Neuer Termin: Krause, Do 17:30']]),
 M('11:15','Deine Website beantwortet Fragen','Ein Patient will wissen, ob er für die Massage ein Rezept braucht.','Dein Telefon klingelt mitten in der Behandlung.','Ein digitaler Helfer auf deiner Seite antwortet sofort, Tag und Nacht. Er gibt nur Auskunft, keine Beratung.',[['p','Brauche ich für die Massage ein Rezept?'],['s','Nein, Massagen können Sie ohne Rezept selbst buchen. 30 Minuten kosten 32 €.'],['p','Und wo kann ich parken?'],['s','Direkt im Hof gibt es vier Parkplätze.']]),
 M('13:30','Deine Website findet Mitarbeiter','Eine Physiotherapeutin sieht deine offene Stelle in der Mittagspause.','Sie soll Lebenslauf und Anschreiben schicken und lässt es bleiben.','Sie beantwortet drei Fragen am Handy und bekommt sofort eine Antwort. Du hast alles auf einen Blick.',[['s','Schön, dass du dich interessierst! Welchen Abschluss hast du?'],['p','Physiotherapeutin, seit 2019.'],['s','Voll- oder Teilzeit, und ab wann?'],['p','Vollzeit, ab März.'],['y','Neue Bewerbung: Physiotherapeutin, Vollzeit, ab März']]),
 M('18:00','Deine Website sammelt Sterne','Herr Demir war heute zufrieden mit seiner Behandlung.','Er geht nach Hause und niemand erfährt davon.','Er bekommt eine nette Nachricht und bewertet dich mit zwei Klicks bei Google.',[star,['p','★★★★★ Tolles Team, hat super geholfen!'],['y','Neue Google-Bewertung: 5 Sterne']]),
 M('Monatsende','Du siehst, was es gebracht hat','Du fragst dich, ob sich die Website lohnt.','Du weißt es nicht.','Einmal im Monat bekommst du eine kurze Übersicht in einfachen Zahlen.',[['y','Dein November: 23 gebuchte Termine, 3 Bewerbungen, 9 neue Bewertungen']])]},
heil:{l:'Heilpraktiker',n:'Praxis Lindenhof',c:'#5b6b3a',p:'Patientin',f:[
 M('09:00','Deine Website vergibt Termine','Du bist im Gespräch. Eine neue Patientin möchte dich kennenlernen.','Ihr telefoniert drei Tage aneinander vorbei.','Sie bucht ihr Erstgespräch selbst und wird vorher automatisch erinnert.',[['p','Ich würde Sie gern kennenlernen.'],['s','Sehr gern. Das Erstgespräch dauert 20 Minuten und ist kostenlos. Dienstag 10:00?'],['p','Ja, passt.'],['s','Gebucht. Sie bekommen am Montag eine Erinnerung.'],['y','Neues Erstgespräch: Di 10:00']]),
 M('12:20','Deine Website beantwortet Fragen','Jemand möchte wissen, was ein Termin kostet.','Die Frage landet auf dem Anrufbeantworter.','Ein digitaler Helfer antwortet sofort, Tag und Nacht. Er gibt nur Auskunft, keine Beratung.',[['p','Was kostet ein Termin bei Ihnen?'],['s','Das Kennenlernen ist kostenlos. Ein Folgetermin dauert 60 Minuten und kostet 90 €.'],['p','Wie läuft das ab?'],['s','Erst lernen Sie sich kennen, dann besprechen Sie gemeinsam das weitere Vorgehen.']]),
 M('15:45','Deine Website wird gefunden','Jemand in deiner Stadt sucht bei Google nach deinem Schwerpunkt.','Er findet nur andere Praxen.','Jeder Schwerpunkt hat eine eigene Seite für deinen Ort. So kann Google dich dafür anzeigen.',[['p','Suche: Osteopathie Duisburg'],['s','Praxis Lindenhof: Osteopathie in Duisburg'],['s','Praxis Lindenhof: Akupunktur in Duisburg']]),
 M('18:30','Deine Website sammelt Sterne','Eine Patientin war heute zufrieden.','Sie geht nach Hause und niemand erfährt davon.','Sie bekommt eine nette Nachricht und bewertet dich mit zwei Klicks bei Google.',[star,['p','★★★★★ Sehr einfühlsam, ich fühle mich gut aufgehoben.'],['y','Neue Google-Bewertung: 5 Sterne']]),
 M('Monatsende','Du siehst, was es gebracht hat','Du fragst dich, ob sich die Website lohnt.','Du weißt es nicht.','Einmal im Monat bekommst du eine kurze Übersicht in einfachen Zahlen.',[['y','Dein November: 17 gebuchte Termine, 11 Anfragen, 6 neue Bewertungen']])]},
makler:{l:'Versicherungsmakler',n:'Makler Brandt',c:'#1f3a5f',p:'Kunde',f:[
 M('10:10','Deine Website sortiert Anfragen vor','Du bist im Kundentermin. Jemand sucht eine Kfz-Versicherung.','Er schreibt „Bitte um Rückruf“ und du fragst alles am Telefon ab.','Die Seite stellt die wichtigsten Fragen vorab. Du rufst zurück und weißt schon, worum es geht.',[['s','Um welches Fahrzeug geht es?'],['p','VW Golf, Baujahr 2021.'],['s','Wann dürfen wir Sie zurückrufen?'],['p','Heute ab 17 Uhr.'],['y','Neue Kfz-Anfrage: Golf 2021, Rückruf heute ab 17 Uhr']]),
 M('14:00','Deine Website vergibt Termine','Eine Familie möchte sich beraten lassen.','Ihr schreibt fünf Mails, bis ein Termin steht.','Sie buchen selbst, vor Ort oder per Video.',[['p','Wir hätten gern eine Beratung.'],['s','Gern. Vor Ort oder per Video? Frei ist Mittwoch 18:00.'],['p','Per Video, Mittwoch passt.'],['y','Neuer Termin: Videoberatung, Mi 18:00']]),
 M('21:30','Deine Website ist abends da','Ein Kunde hat einen Wasserschaden. Dein Büro ist zu.','Er erreicht niemanden und ärgert sich.','Ein digitaler Helfer nimmt den Schaden auf und gibt alles an dich weiter. Er berät nicht.',[['p','Ich habe einen Wasserschaden in der Küche.'],['s','Das tut mir leid. Seit wann, und gibt es Fotos? Ich gebe alles an Herrn Brandt weiter.'],['y','Schadenmeldung: Wasserschaden Küche, mit Fotos']]),
 M('3 Tage später','Deine Website hakt nach','Ein Interessent hat auf dein Angebot nicht reagiert.','Du vergisst nachzufragen. Der Kunde ist weg.','Er bekommt automatisch eine freundliche Erinnerung in deinem Namen.',[['s','Guten Tag, haben Sie noch Fragen zu unserem Angebot? Ich helfe gern weiter.'],['p','Danke fürs Erinnern, rufen Sie mich morgen an?'],['y','Rückruf gewünscht: morgen']]),
 M('Monatsende','Du siehst, was es gebracht hat','Du fragst dich, ob sich die Website lohnt.','Du weißt es nicht.','Einmal im Monat bekommst du eine kurze Übersicht in einfachen Zahlen.',[['y','Dein November: 14 Anfragen, 8 Beratungstermine, 5 neue Bewertungen']])]}
};
const BR=document.body.dataset.branch;let br=BR||'physio',fi=0,auto=!matchMedia('(prefers-reduced-motion:reduce)').matches,tm;
const seg=document.getElementById('seg'),fl=document.getElementById('flist'),scr=document.getElementById('scr'),demo=fl&&fl.parentElement;if(fl){
function screen(b,f){let h='<div class="top" style="background:'+b.c+'">'+b.n+'<small>'+f.t+'</small></div><div class="body">';
 f.m.forEach((x,i)=>{const d='style="animation-delay:'+(i*.55)+'s'+(x[0]=='s'?';background:'+b.c:'')+'"';
  h+=x[0]=='p'?'<div class="bub q" '+d+'>'+x[1]+'</div>':x[0]=='s'?'<div class="bub a" '+d+'>'+x[1]+'</div>':'<div class="note2" '+d+'><small>Nachricht an dich</small>'+x[1]+'</div>'});
 return h+'</div>'}
function draw(){const b=B[br];demo.classList.toggle('auto',auto);
 if(seg)seg.innerHTML=Object.keys(B).map(k=>'<button type="button" data-b="'+k+'" aria-pressed="'+(k==br)+'">'+B[k].l+'</button>').join('');
 fl.innerHTML=b.f.map((f,i)=>'<button type="button" data-i="'+i+'" aria-pressed="'+(i==fi)+'"><time>'+f.t+'</time><b>'+f.h+'</b><span class="more"><span class="sit">'+f.sit+'</span><span class="old"><i>Früher</i><span>'+f.old+'</span></span><span class="neu"><i>Mit Sevino</i><span>'+f.neu+'</span></span></span><span class="bar"></span></button>').join('');
 scr.innerHTML=screen(b,b.f[fi]);clearTimeout(tm);if(auto)tm=setTimeout(()=>{fi=(fi+1)%b.f.length;draw()},7000)}
if(seg)seg.addEventListener('click',e=>{const t=e.target.closest('button');if(t){br=t.dataset.b;fi=0;auto=false;draw()}});
fl.addEventListener('click',e=>{const t=e.target.closest('button');if(t){fi=+t.dataset.i;auto=false;draw()}});
draw();}

const W=(c)=>'<div class="w">'+c+'</div>';
const X=[
['phm','Vergibt Termine','Patienten und Kunden buchen selbst, auch nachts und am Wochenende.',W('<b>Donnerstag</b><div class="cal"><span>15:30</span><span>16:30</span><span class="on">17:30</span><span>18:30</span><span>19:30</span></div><div class="go">Termin buchen</div>')],
['ph','Erinnert an Termine','Am Tag vorher geht automatisch eine Nachricht raus. Weniger vergessene Termine.',W('<small>Nachricht · gestern 18:00</small>Hallo Frau Krause, wir freuen uns morgen um 17:30 Uhr auf Sie. Passt es nicht? Einfach hier absagen.')],
['phm','Geht ans Telefon','Wenn du nicht rangehen kannst, nimmt ein digitaler Helfer den Anruf an und notiert das Anliegen.',W('<small>Anruf angenommen · 11:42</small><div class="wave"><i style="height:8px"></i><i style="height:18px"></i><i style="height:26px"></i><i style="height:14px"></i><i style="height:22px"></i><i style="height:10px"></i><i style="height:20px"></i><i style="height:26px"></i><i style="height:12px"></i><i style="height:6px"></i></div><b>Notiz für dich:</b>Herr Demir bittet um Rückruf wegen eines neuen Rezepts.')],
['phm','Antwortet auf Bewertungen','Zu jeder Google-Bewertung bekommst du einen fertigen Antwortvorschlag. Du gibst nur noch frei.',W('<span class="st">★★★★★</span>„Tolles Team, hat super geholfen!“')+W('<small>Antwort-Vorschlag</small>Vielen Dank, das freut uns sehr! Bis zum nächsten Mal.<div class="go">Freigeben</div>')],
['phm','Spricht mehrere Sprachen','Deine Seite begrüßt Besucher auch auf Türkisch, Arabisch oder Englisch.',W('<div><span class="pill">Deutsch</span> <span class="pill on">Türkçe</span> <span class="pill">English</span></div><b style="font-size:17px">Hoş geldiniz!</b><span class="rtl">أهلاً وسهلاً</span>')],
['p','Füllt deine Kurse','Anmeldung online, mit Warteliste. Wird ein Platz frei, rückt automatisch jemand nach.',W('<b>Rückenkurs, dienstags 18:00</b><div class="meter"><i style="width:100%"></i></div><small>10 von 10 Plätzen belegt · 2 auf der Warteliste</small>')+W('<b>Yoga für Einsteiger</b><div class="meter"><i style="width:60%"></i></div><small>6 von 10 Plätzen belegt</small>')],
['h','Verkauft Gutscheine und Workshops','Besucher kaufen direkt auf deiner Seite, auch als Geschenk.','<div class="tick"><div><small>Gutschein</small><br><b>Wohlfühl-Massage</b></div><span class="pill on">Kaufen</span></div>'],
['p','Sucht Mitarbeiter','Wir schreiben deine Stellenanzeige und die passenden Beiträge dazu.',W('<small>Wir suchen dich</small><b style="font-size:16px">Physiotherapeut (m/w/d)</b>Voll- oder Teilzeit · 4-Tage-Woche möglich<div class="go">In 60 Sekunden bewerben</div>')],
['ph','Pflegt deinen Google-Eintrag','Öffnungszeiten, Fotos und Neuigkeiten sind immer aktuell, ohne dass du daran denken musst.',W('<b>Physio am Kanal</b><span><span class="st">★★★★★</span> 4,9 · Physiotherapie</span><small style="color:#0b7a3e;font-weight:600">Geöffnet · schließt um 19:00</small><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px"><div class="img c" style="height:46px"></div><div class="img" style="height:46px"></div><div class="img b" style="height:46px"></div></div>')],
['h','Liefert fertige Beiträge','Jeden Monat bekommst du Vorlagen für Instagram und Facebook, passend zu deiner Praxis.',W('<div class="img b"></div><b>Praxis Lindenhof</b>Neu ab März: Workshop „Entspannt durch den Alltag“. Jetzt Platz sichern!')],
['h','Schreibt deinen Newsletter','Bleib bei deinen Patienten im Kopf, per Mail oder WhatsApp.',W('<small>Von: Praxis Lindenhof</small><b>Frühling in der Praxis: neue Termine und ein Workshop</b>Liebe Frau Yilmaz, im März starten wir mit …')],
['h','Schreibt Ratgeber für deine Seite','Hilfreiche Artikel sorgen dafür, dass Google dich öfter anzeigt.',W('<div class="img c" style="height:60px"></div><small>Ratgeber · 4 Min. Lesezeit</small><b>Was passiert eigentlich im Erstgespräch?</b>')],
['m','Hakt für dich nach','Reagiert ein Interessent nicht, liegt nach ein paar Tagen ein fertiger Mail-Entwurf bereit.',W('<small>Entwurf · an Familie Schulz</small><b>Noch Fragen zu unserem Angebot?</b>Guten Tag Frau Schulz, ich wollte kurz nachfragen, ob …<div class="go">Senden</div>')],
['m','Macht dich als Experte sichtbar','Fachartikel und LinkedIn-Beiträge in deinem Namen, von dir freigegeben.',W('<b>Thomas Brandt</b><small>Versicherungsmakler · Beitrag</small>Drei Dinge, die junge Familien bei der Absicherung oft vergessen: …')],
['m','Schaltet Werbung für dich','Wir bringen deine Angebote bei Google und Facebook vor die richtigen Leute.',W('<small>Gesponsert</small><div class="img"></div><b>Kfz-Versicherung wechseln? Wir vergleichen für Sie.</b><div class="go">Angebot anfragen</div>')]
];
const EX={chat:W('<small>Frage auf der Website · 22:14</small><div class="bub q" style="justify-self:end">Brauche ich ein Rezept?</div><div class="bub a" style="background:#092742">Für Massagen nicht. 30 Minuten kosten 32 €. Soll ich einen Termin vorschlagen?</div>'),
ad:W('<small>Gesponsert · Instagram</small><div class="img c"></div><b>Physiotherapeut (m/w/d) gesucht</b>4-Tage-Woche möglich · Duisburg<div class="go">Jetzt bewerben</div>')};
document.querySelectorAll('[data-mk]').forEach(e=>{const k=e.dataset.mk;e.innerHTML=EX[k]||X[+k][3]});
const xg=document.getElementById('xgrid');if(xg){let xf=xg.dataset.f||'';const xs=document.getElementById('xseg');const lim=+(xg.dataset.lim||0);
function xdraw(){if(xs)xs.innerHTML=[['','Alle'],['p','Physio und Ergo'],['h','Heilpraktiker'],['m','Versicherungsmakler']].map(o=>'<button type="button" data-f="'+o[0]+'" aria-pressed="'+(o[0]==xf)+'">'+o[1]+'</button>').join('');
 xg.innerHTML=X.filter(x=>!xf||x[0].includes(xf)).slice(0,lim||99).map(x=>'<article class="x"><div class="mk">'+x[3]+'</div><div class="tx"><h3>'+x[1]+'</h3><p>'+x[2]+'</p></div></article>').join('')}
if(xs)xs.addEventListener('click',e=>{const t=e.target.closest('button');if(t){xf=t.dataset.f;xdraw()}});xdraw();}
const paket=document.getElementById('paket');if(paket)
document.querySelectorAll('[data-plan]').forEach(b=>b.addEventListener('click',()=>{paket.value=b.dataset.plan}));
const f=document.getElementById('f'),ok=document.getElementById('ok');
if(f)f.addEventListener('submit',e=>{e.preventDefault();const n=document.getElementById('name'),m=document.getElementById('mail');let bad=null;
[n,m].forEach(x=>{const v=x===m?/^\S+@\S+\.\S+$/.test(x.value):x.value.trim().length>1;x.style.borderColor=v?'':'#e5484d';if(!v&&!bad)bad=x});
if(bad){bad.focus();return}ok.style.display='block';f.querySelector('button').disabled=true});
}
{const t=document.getElementById('menu'),n=document.getElementById('links');if(t)t.addEventListener('click',()=>{const o=n.classList.toggle('open');t.setAttribute('aria-expanded',o)})}
{
const T={
termin:{t:'Termin-Helfer',d:'Such dir einen Tag und eine Uhrzeit aus und buch den Termin, so wie dein Patient.',k:'book',m:5},
erinnerung:{t:'Erinnerungs-Helfer',d:'Spul die Zeit vor und sieh, welche Nachricht dein Patient bekommt. Sag dann ab und schau, was passiert.',k:'remind',m:4},
frage:{t:'Frage-Helfer',d:'Es ist 22 Uhr, die Praxis ist zu. Stell eine Frage oder schreib deine eigene.',k:'chat',m:4},
telefon:{t:'Telefon-Helfer',d:'Du bist mitten in der Behandlung, das Telefon klingelt. Lass den Helfer rangehen und entscheide, was der Anrufer will.',k:'call',m:6},
bewerbung:{t:'Bewerbungs-Helfer',d:'Bewirb dich in drei Klicks, so wie eine Physiotherapeutin abends am Handy.',k:'apply',m:15},
stelle:{t:'Stellenanzeigen-Helfer',d:'Wähl eine Stelle oder tipp deine eigene ein. Der Helfer schreibt die Anzeige.',k:'gen',g:'stelle',m:45,ph:'Eigene Stelle, z. B. Ergotherapeut'},
bewertung:{t:'Bewertungs-Helfer',d:'Gib der Praxis Sterne, wie ein Patient. Probier mal 5 Sterne und mal 2 Sterne.',k:'review',m:5},
google:{t:'Google-Helfer',d:'Trag einen Feiertag ein und sieh, wie dein Google-Eintrag sich sofort ändert.',k:'google',m:10},
beitrag:{t:'Beitrags-Helfer',d:'Wähl ein Thema oder tipp dein eigenes ein. Der Helfer schreibt den Beitrag.',k:'gen',g:'beitrag',m:30,ph:'Eigenes Thema, z. B. Rückenschule'},
ratgeber:{t:'Ratgeber-Helfer',d:'Wähl eine Patientenfrage oder stell deine eigene. Der Helfer schreibt den Artikel.',k:'gen',g:'ratgeber',m:60,ph:'Eigene Frage, z. B. Hilft Wärme bei Nackenschmerzen?'},
werbung:{t:'Werbe-Helfer',d:'Sag, was du bewerben willst. Der Helfer baut die Anzeige.',k:'gen',g:'werbung',m:40,ph:'Was willst du bewerben?'},
kurs:{t:'Kurs-Helfer',d:'Der Kurs ist voll. Melde dich trotzdem an und lass dann jemanden absagen.',k:'course',m:8},
gutschein:{t:'Gutschein-Helfer',d:'Stell einen Gutschein zusammen, wie jemand, der etwas verschenken will.',k:'voucher',m:10},
nachhak:{t:'Nachhak-Helfer',d:'Ein Interessent meldet sich nicht. Wähl einen Zeitpunkt oder sag, worum es ging.',k:'gen',g:'nachhak',m:10,ph:'Worum ging es? z. B. Kursanfrage'},
newsletter:{t:'Newsletter-Helfer',d:'Wähl ein Thema oder tipp dein eigenes ein. Der Helfer schreibt deinen Newsletter.',k:'gen',g:'newsletter',m:45,ph:'Eigenes Thema, z. B. Sommerpause'},
sprache:{t:'Sprach-Helfer',d:'Tipp eine Sprache an und sieh deine Seite in dieser Sprache.',k:'lang',m:20}};
const G={
stelle:[['Physiotherapeut (m/w/d)','Wir suchen dich! Physiotherapeut (m/w/d) in Voll- oder Teilzeit bei {P}. 4-Tage-Woche möglich, nettes Team, Fortbildungen bezahlt. Bewirb dich in 60 Sekunden, ganz ohne Lebenslauf.'],['Rezeption (m/w/d)','Du bist das Gesicht von {P}! Wir suchen Unterstützung am Empfang, 20 bis 30 Stunden pro Woche. Bewirb dich in 60 Sekunden am Handy.']],
beitrag:[['Neuer Kurs','Neu bei {P}: Rückenfit am Dienstag! Acht Termine, kleine Gruppe, viel Spaß. Jetzt Platz sichern, bevor er weg ist. #rückengesundheit #rheinland'],['Team vorstellen','Darf ich vorstellen: Lena, seit drei Jahren bei {P} und Expertin für Sportverletzungen. Ihr Tipp: Lieber zehn Minuten täglich als einmal pro Woche eine Stunde.']],
ratgeber:[['Was passiert beim ersten Termin?','Beim ersten Termin lernen wir uns kennen. Wir sprechen über deine Beschwerden, schauen uns die Bewegung an und planen gemeinsam die nächsten Schritte. Bring gern dein Rezept und bequeme Kleidung mit.'],['Was zahlt die Krankenkasse?','Mit einem ärztlichen Rezept übernimmt die Kasse die Behandlung. Du zahlst nur eine kleine Zuzahlung. Massagen ohne Rezept kannst du als Selbstzahler buchen.']],
werbung:[['Massage verschenken','Gesponsert · {P}\nWeihnachten steht vor der Tür: Verschenk eine Wohlfühl-Massage. Gutschein online kaufen und direkt ausdrucken.'],['Neue Patienten','Gesponsert · {P}\nRücken? Nacken? Wir haben diese Woche noch freie Termine. Jetzt online buchen.']],
nachhak:[['Nach 3 Tagen','Guten Tag Frau Schulz, Sie hatten sich bei {P} nach einer Beratung erkundigt. Haben Sie noch Fragen? Ich helfe gern weiter, ein kurzer Anruf genügt.'],['Nach 7 Tagen','Hallo Frau Schulz, ich wollte mich noch einmal melden. Passt Ihnen ein kurzer Termin nächste Woche? Hier können Sie ihn direkt buchen.']],
newsletter:[['Neue Termine','Liebe Patientinnen und Patienten, ab Januar ist {P} auch samstags für euch da. Termine könnt ihr ab sofort online buchen. Bis bald!'],['Gesundheitstipp','Dein Tipp für den Winter: Drei Minuten Schulterkreisen am Morgen machen den Nacken locker. Probier es direkt aus und erzähl uns, wie es war! Dein Team von {P}']]};
const TPL={
stelle:t=>'Wir suchen dich als '+t+' (m/w/d)! Bei '+pn()+' erwartet dich ein herzliches Team, faire Bezahlung und flexible Arbeitszeiten. Bewirb dich in 60 Sekunden am Handy, ganz ohne Lebenslauf.',
beitrag:t=>t+'? Darum geht es diese Woche bei '+pn()+'! Schau vorbei, stell uns deine Fragen oder buch direkt online einen Termin. Wir freuen uns auf dich!',
ratgeber:t=>t+'\n\nDas fragen uns viele Patienten. Die kurze Antwort: Es kommt auf deine Situation an. Hier erklären wir dir Schritt für Schritt, worauf es ankommt. Beim Termin bei '+pn()+' schauen wir es uns dann gemeinsam an.',
werbung:t=>'Gesponsert · '+pn()+'\n'+t+'. Jetzt online Termin buchen, in wenigen Sekunden und ohne Warteschleife.',
nachhak:t=>'Hallo, Sie hatten sich bei '+pn()+' wegen „'+t+'“ gemeldet. Haben Sie noch Fragen? Ich helfe gern weiter. Hier können Sie direkt einen Termin buchen.',
newsletter:t=>'Liebe Patientinnen und Patienten, heute geht es um '+t+'. Wir haben ein paar Tipps für euch zusammengestellt, und eure Fragen beantworten wir gern beim nächsten Termin. Herzliche Grüße, euer Team von '+pn()};
const LANG={Deutsch:['Willkommen in unserer Praxis','Termin buchen'],Türkçe:['Muayenehanemize hoş geldiniz','Randevu al'],English:['Welcome to our practice','Book an appointment'],'العربية':['مرحباً بكم في عيادتنا','احجز موعداً'],Polski:['Witamy w naszym gabinecie','Umów wizytę']};
const ORDER=Object.keys(T),ALL=ORDER.length;
const store={get(k,d){try{const v=localStorage.getItem('sv_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('sv_'+k,JSON.stringify(v))}catch(e){}}};
let tried=new Set(store.get('tried',[]).filter(k=>T[k])),saved=+store.get('saved',0)||0,pname=String(store.get('pname','Physio am Kanal')),sound=false,cur,rid=0,doneNow=false;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pn=()=>pname.trim()||'Deine Praxis',P=()=>esc(pn());
const dlg=document.createElement('dialog');dlg.className='try';dlg.setAttribute('aria-labelledby','tt');
dlg.innerHTML='<div class="tryh"><div><small>Live ausprobieren</small><h3 id="tt"></h3><p class="tryd" id="td"></p></div><button type="button" class="tclose" aria-label="Schließen">✕</button></div>'
+'<div class="tbar"><label class="pnl">Deine Praxis<input id="pn" maxlength="28" autocomplete="off"></label><span class="tstat" id="sv">⏱ <b>0</b> Min. gespart</span><span class="tstat" id="sc">✓ <b>0</b>/'+ALL+' ausprobiert</span><button type="button" class="snd" id="snd" aria-pressed="false">🔇 Ton aus</button></div>'
+'<div class="duo"><figure><figcaption>So erlebt es dein Patient</figcaption><div class="tryp"><div class="tryscr" id="ts" aria-live="polite"></div></div></figure>'
+'<figure><figcaption>So erlebst du es</figcaption><div class="tryp own"><div class="lock"><div class="lt" id="lt"></div><div class="ld" id="ld"></div><div class="nots" id="tn" aria-live="polite"></div></div></div></figure></div>'
+'<div class="tact"><button type="button" class="btn ghost2" id="tr">↺ Nochmal</button><button type="button" class="btn lime" id="tx">Nächster Helfer →</button></div>';
document.body.appendChild(dlg);
const $=s=>dlg.querySelector(s),ts=$('#ts'),tn=$('#tn'),own=$('.own');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const W=async ms=>{const r=rid;await wait(ms);if(r!==rid)throw 0};
const go=f=>(...a)=>Promise.resolve().then(()=>f(...a)).catch(()=>{});
const B=(l,c='')=>'<button type="button" class="tb '+c+'">'+l+'</button>';
const reduce=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
let ac;
const canSpeak='speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined';
const unlock=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const b=ac.createBuffer(1,1,22050),s=ac.createBufferSource();s.buffer=b;s.connect(ac.destination);s.start(0)}catch(e){}};
const setSound=v=>{sound=v;const b=$('#snd');b.setAttribute('aria-pressed',v);b.textContent=v?'🔊 Ton an':'🔇 Ton aus'};
const ping=()=>{if(!sound)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(880,t);o.frequency.setValueAtTime(1320,t+.09);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.18,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.38);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.4)}catch(e){}};
const voices=()=>{try{return speechSynthesis.getVoices().filter(v=>v.lang&&v.lang.toLowerCase().startsWith('de'))}catch(e){return[]}};
try{speechSynthesis.getVoices()}catch(e){}
const say=(t,alt)=>new Promise(r=>{let d=false;const f=()=>{if(!d){d=true;r()}};if(!sound||!window.speechSynthesis){setTimeout(f,Math.min(2400,500+t.length*30));return}
 try{const u=new SpeechSynthesisUtterance(t);u.lang='de-DE';u.rate=1.05;u.pitch=alt?1.3:1;u.volume=1;const v=voices();if(v.length)u.voice=v[alt&&v.length>1?1:0];u.onend=f;u.onerror=f;setTimeout(f,Math.max(4000,t.length*110));speechSynthesis.resume();speechSynthesis.speak(u)}catch(e){f()}});
const S=async(t,alt)=>{const r=rid;await say(t,alt);if(r!==rid)throw 0};
const confetti=()=>{if(reduce())return;const box=document.createElement('div');box.className='conf';box.setAttribute('aria-hidden','true');const C=['#D2F000','#7fd3ff','#ffffff','#ffb547'];
 for(let i=0;i<40;i++){const s=document.createElement('i');s.style.left=(30+Math.random()*40)+'%';s.style.setProperty('--x',((Math.random()*2-1)*320)+'px');s.style.setProperty('--y',(-140-Math.random()*240)+'px');s.style.setProperty('--r',(Math.random()*900-450)+'deg');s.style.background=C[i%4];s.style.animationDelay=(Math.random()*.12)+'s';box.appendChild(s)}
 dlg.appendChild(box);setTimeout(()=>box.remove(),1800)};
const countUp=(a,b)=>{const el=$('#sv b');if(reduce()){el.textContent=b;return}const t0=performance.now();const step=t=>{const k=Math.min(1,(t-t0)/700);el.textContent=Math.round(a+(b-a)*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
const stats=()=>{$('#sv b').textContent=saved;$('#sc b').textContent=tried.size};
const paint=()=>{document.querySelectorAll('[data-try]').forEach(el=>el.classList.toggle('done',tried.has(el.dataset.try)));
 document.querySelectorAll('.tprog').forEach(bar=>{const n=tried.size;bar.querySelector('.tpbar i').style.width=(n/ALL*100)+'%';bar.querySelector('span').innerHTML=n>=ALL?'🎉 Alle '+ALL+' Helfer ausprobiert! <a href="#kontakt">Jetzt Gespräch vereinbaren →</a>':n?'<b>'+n+'</b> von '+ALL+' Helfern ausprobiert · ca. <b>'+saved+' Min.</b> Arbeit pro Woche gespart':'Noch keinen Helfer ausprobiert. Fang einfach irgendwo an!'})};
const win=()=>{const id=cur;confetti();if(!tried.has(id)){tried.add(id);store.set('tried',[...tried]);const m=T[id].m,from=saved;saved+=m;store.set('saved',saved);own.insertAdjacentHTML('beforeend','<span class="gain">+'+m+' Min. gespart</span>');setTimeout(()=>{const g=own.querySelector('.gain');if(g)g.remove()},1900);countUp(from,saved);$('#sc b').textContent=tried.size}paint();nextLabel()};
const owner=t=>{const e=tn.querySelector('.empty');if(e)e.remove();tn.insertAdjacentHTML('afterbegin','<div class="nt"><div class="ni">S</div><div><small>SEVINO · jetzt</small><p>'+t+'</p></div></div>');
 own.classList.remove('buzz');void own.offsetWidth;own.classList.add('buzz');ping();if(!doneNow){doneNow=true;win()}};
const nextId=()=>{const i=ORDER.indexOf(cur);for(let k=1;k<=ALL;k++){const n=ORDER[(i+k)%ALL];if(!tried.has(n))return n}return ORDER[(i+1)%ALL]};
const nextLabel=()=>{$('#tx').textContent='Weiter: '+T[nextId()].t+' →'};
const clock=()=>{const d=new Date();$('#lt').textContent=d.toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'});$('#ld').textContent=d.toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'})};
function run(id){rid++;try{speechSynthesis.cancel()}catch(e){}cur=id;doneNow=false;const c=T[id];$('#tt').textContent=c.t;$('#td').textContent=c.d;
 tn.innerHTML='<p class="empty">Noch ist nichts passiert.<br>Probier den Helfer links aus.</p>';ts.innerHTML='';ts.scrollTop=0;clock();stats();nextLabel();R[c.k](c)}
const R={
book(){const D={Mittwoch:['09:00','11:30','16:00','18:30'],Donnerstag:['08:30','15:30','17:30','19:00'],Freitag:['10:00','12:30','14:00','16:30']},X={Mittwoch:[1],Donnerstag:[0,3],Freitag:[2]};let day='Donnerstag',pick=null;
 const draw=()=>{ts.innerHTML='<small class="dim">'+P()+' · Online-Termin</small><b>Massage 30 Min.</b><div class="chips">'+Object.keys(D).map(d=>B(d,'day'+(d==day?' on':''))).join('')+'</div><div class="ts">'+D[day].map((x,i)=>'<button type="button" class="tb slot'+(x==pick?' on':'')+'"'+(X[day].includes(i)?' disabled aria-label="'+x+' vergeben"':'')+'>'+x+'</button>').join('')+'</div><small class="dim">Durchgestrichen = schon vergeben</small><button type="button" class="go2"'+(pick?'':' disabled')+'>'+(pick?day+', '+pick+' Uhr buchen':'Uhrzeit wählen')+'</button>';
  ts.querySelectorAll('.day').forEach(b=>b.onclick=()=>{day=b.textContent;pick=null;draw()});
  ts.querySelectorAll('.slot').forEach(b=>b.onclick=()=>{pick=b.textContent;draw()});
  ts.querySelector('.go2').onclick=()=>{ts.innerHTML='<div class="okb">✓</div><b>Termin gebucht!</b><p>'+day+', '+pick+' Uhr bei '+P()+'. Einen Tag vorher kommt eine Erinnerung.</p>';owner('📅 Neuer Termin: Massage, '+day+' '+pick+' Uhr. Steht schon in deinem Kalender.')}};draw()},
remind(){ts.innerHTML='<small class="dim">Termin von Frau Krause: Donnerstag 17:30 Uhr</small><div class="clock" id="ck">Dienstag 12:00</div>'+B('⏩ Zeit vorspulen','big');
 ts.querySelector('.big').onclick=go(async()=>{const b=ts.querySelector('.big');b.disabled=true;const ck=ts.querySelector('#ck');for(const s of['Dienstag 16:00','Dienstag 20:00','Mittwoch 08:00','Mittwoch 12:00','Mittwoch 18:00']){await W(240);ck.textContent=s}b.remove();
  ts.insertAdjacentHTML('beforeend','<small class="dim">WhatsApp von '+P()+'</small><div class="bub a">Hallo Frau Krause, wir freuen uns morgen um 17:30 Uhr auf Sie!</div><div class="row">'+B('Ich komme','ok')+B('Absagen','no')+'</div>');
  const row=ts.querySelector('.row');
  ts.querySelector('.ok').onclick=()=>{row.remove();ts.insertAdjacentHTML('beforeend','<div class="bub q">Ich komme 👍</div>');owner('✅ Frau Krause hat Donnerstag 17:30 bestätigt.')};
  ts.querySelector('.no').onclick=go(async()=>{row.remove();ts.insertAdjacentHTML('beforeend','<div class="bub q">Ich muss leider absagen.</div><div class="bub a">Kein Problem! Der Termin ist storniert.</div>');owner('❌ Absage: Donnerstag 17:30 ist frei. Die Warteliste wird gefragt …');await W(1900);owner('🔁 Herr Becker von der Warteliste hat Donnerstag 17:30 übernommen. Kein leerer Termin!')})})},
chat(){const A=[[/rezept|verordn/i,'Für Massagen brauchst du kein Rezept. Mit Rezept zahlt die Kasse, ohne kostet eine Massage mit 30 Minuten 32 €.'],[/park|auto|bus|bahn|anfahrt|adresse/i,'Direkt im Hof gibt es vier Parkplätze, und die Bushaltestelle ist zwei Minuten entfernt.'],[/samstag|sonntag|offen|öffnung|geöffnet|wann/i,'Wir sind montags bis freitags von 8 bis 19 Uhr und samstags von 9 bis 13 Uhr für dich da.'],[/preis|kost|teuer|€|euro|bezahl|zuzahl/i,'Eine Massage mit 30 Minuten kostet 32 €, mit 60 Minuten 58 €. Mit Rezept zahlst du nur die gesetzliche Zuzahlung.'],[/termin|buch|frei|zeit/i,'Diese Woche ist noch Donnerstag um 17:30 Uhr frei. Soll ich ihn für dich reservieren?'],[/hallo|hi |guten/i,'Hallo! Schön, dass du da bist. Was möchtest du wissen?']];
 const Q=['Brauche ich ein Rezept?','Wo kann ich parken?','Habt ihr samstags auf?'];
 ts.innerHTML='<small class="dim">'+P()+' · Chat · Mittwoch 22:14</small><div class="msgs"></div><div class="chips">'+Q.map(q=>B(q,'qq')).join('')+'</div><form class="ask"><input id="aq" placeholder="Eigene Frage tippen …" maxlength="80" aria-label="Eigene Frage" autocomplete="off"><button class="tb on" type="submit">Senden</button></form>';
 const m=ts.querySelector('.msgs');
 const ask=go(async q=>{q=q.trim();if(!q)return;m.insertAdjacentHTML('beforeend','<div class="bub q">'+esc(q)+'</div><div class="bub a typing"><span class="dots"><i></i><i></i><i></i></span></div>');m.scrollTop=m.scrollHeight;await W(1000);
  const hit=A.find(a=>a[0].test(q)),el=m.lastChild;el.classList.remove('typing');el.textContent=hit?hit[1]:'Gute Frage! Die gebe ich direkt an das Team weiter. Du bekommst morgen früh eine Antwort.';m.scrollTop=m.scrollHeight;
  owner(hit?'💬 Um 22:14 beantwortet: „'+esc(q)+'“. Du musstest nichts tun.':'💬 Neue Frage für dich: „'+esc(q)+'“. Eine Antwort morgen früh reicht.')});
 ts.querySelectorAll('.qq').forEach(b=>b.onclick=()=>{const q=b.textContent;b.remove();ask(q)});
 ts.querySelector('.ask').onsubmit=e=>{e.preventDefault();const i=ts.querySelector('#aq');ask(i.value);i.value=''}},
call(){ts.innerHTML='<div class="ring">📞</div><b>Eingehender Anruf</b><p class="dim">0203 55 41 … · Du behandelst gerade.</p>'+B('🔊 Helfer rangehen lassen','big')+'<p class="dim">'+(canSpeak?'Mach dein Handy laut. Am iPhone darf der Stumm-Schalter nicht an sein.':'Dein Browser kann hier leider nicht sprechen. Den Text siehst du trotzdem.')+'</p>';
 const O=[['Rückruf wegen Rezept','Ich brauche einen Rückruf wegen meines neuen Rezepts.','Alles klar, ich gebe es weiter. Sie werden heute noch zurückgerufen.','📞 Rückruf: Herr Demir, wegen neuem Rezept. Tel. 0203 55 41 …'],['Termin verschieben','Ich muss meinen Termin morgen leider verschieben.','Kein Problem. Passt Ihnen Freitag um 10 Uhr? Ich habe ihn für Sie eingetragen.','📅 Herr Demir hat seinen Termin von morgen auf Freitag 10:00 verschoben.'],['Frage zu Preisen','Was kostet eine Massage ohne Rezept?','Eine Massage mit 30 Minuten kostet 32 Euro. Soll ich Ihnen einen Termin vorschlagen?','💬 Anruf beantwortet: Preisfrage zur Massage. Erledigt.']];
 ts.querySelector('.big').onclick=()=>{if(!sound)setSound(true);unlock();const r=rid,g=pn()+', guten Tag. Was kann ich für Sie tun?';
  ts.innerHTML='<b>Helfer spricht …</b><div class="wave2">'+'<i></i>'.repeat(14)+'</div><div class="bub a">„'+P()+', guten Tag. Was kann ich für Sie tun?“</div>';
  const p=say(g);
  go(async()=>{await p;if(r!==rid)throw 0;
   ts.insertAdjacentHTML('beforeend','<small class="dim hint">Was will der Anrufer? Du entscheidest:</small><div class="chips">'+O.map((o,i)=>'<button type="button" class="tb" data-i="'+i+'">'+o[0]+'</button>').join('')+'</div>');
   const ch=ts.querySelector('.chips');
   ch.querySelectorAll('.tb').forEach(b=>b.onclick=()=>{const o=O[b.dataset.i];ch.remove();ts.querySelector('.hint').remove();ts.insertAdjacentHTML('beforeend','<div class="bub q">'+o[1]+'</div>');const p2=say(o[1],true);
    go(async()=>{await p2;if(r!==rid)throw 0;ts.insertAdjacentHTML('beforeend','<div class="bub a">'+o[2]+'</div>');await S(o[2]);const w=ts.querySelector('.wave2');if(w)w.classList.add('stop');ts.querySelector('b').textContent='Anruf beendet';owner(o[3])})()})})()}},
apply(){const Q=[['Welchen Abschluss hast du?',['Physiotherapeut/in','Masseur/in','In Ausbildung']],['Wie viele Stunden?',['Vollzeit','Teilzeit','Minijob']],['Ab wann kannst du?',['Sofort','In 1 Monat','In 3 Monaten']]];let a=[],i=0;
 const step=()=>{if(i==Q.length){ts.innerHTML='<div class="okb">✓</div><b>Bewerbung gesendet!</b><p>Danke! '+P()+' meldet sich innerhalb von 2 Tagen.</p><small class="dim">Gedauert hat das 3 Klicks. Kein Lebenslauf, kein Anschreiben.</small>';owner('🙋 Neue Bewerbung: '+a.join(', ')+'. Jetzt anrufen?');return}
  ts.innerHTML='<small class="dim">'+P()+' · Karriere</small><div class="prog"><i style="width:'+(i/Q.length*100)+'%"></i></div><small class="dim">Frage '+(i+1)+' von 3</small><b>'+Q[i][0]+'</b><div class="chips">'+Q[i][1].map(x=>B(x)).join('')+'</div>';
  ts.querySelectorAll('.chips .tb').forEach(b=>b.onclick=()=>{a.push(b.textContent);i++;step()})};step()},
review(){ts.innerHTML='<small class="dim">Nachricht von '+P()+' nach dem Termin</small><b>Wie war dein Termin?</b><div class="stars2">'+[1,2,3,4,5].map(n=>'<button type="button" data-n="'+n+'" aria-label="'+n+' Sterne">★</button>').join('')+'</div>';
 const st=ts.querySelectorAll('.stars2 button');st.forEach(b=>{b.onmouseenter=b.onfocus=()=>st.forEach(x=>x.classList.toggle('on',+x.dataset.n<=+b.dataset.n));b.onclick=()=>{const n=+b.dataset.n;
 if(n>=4){ts.innerHTML='<div class="stars2 done">'+'★'.repeat(n)+'</div><b>Danke! Teilst du das bei Google?</b>'+B('Auf Google bewerten','big');ts.querySelector('.big').onclick=()=>{ts.innerHTML='<div class="okb">✓</div><b>Bewertung veröffentlicht</b><div class="gcard"><b>'+P()+'</b><span class="st2">'+'★'.repeat(n)+' · gerade eben</span><span>„Super Behandlung, sehr nettes Team!“</span></div>';owner('⭐ Neue Google-Bewertung: '+n+' Sterne. Antwort-Vorschlag: „Vielen Dank, das freut uns sehr!“ <button type="button" class="tb mini">Freigeben</button>');const mi=tn.querySelector('.mini');if(mi)mi.onclick=e=>{e.target.outerHTML='<b>✓ Antwort veröffentlicht</b>'}}}
 else{ts.innerHTML='<b>Das tut uns leid.</b><p>Was können wir besser machen? Deine Nachricht geht direkt an das Team von '+P()+'.</p>';owner('🛡️ '+n+' Sterne: Die Kritik kam direkt bei dir an, nicht öffentlich bei Google. Du kannst in Ruhe reagieren.')}}})},
google(){let hol=false,photo=false;const draw=()=>{ts.innerHTML='<small class="dim">So sieht man dich bei Google</small><div class="gcard">'+(photo?'<div class="gph">📸 Neues Foto: Behandlungsraum</div>':'')+'<b>'+P()+'</b><span class="st2">★★★★★ 4,9 · 127 Bewertungen</span><span class="'+(hol?'cl':'op')+'">'+(hol?'Heute geschlossen (Feiertag)':'Geöffnet · schließt um 19:00')+'</span></div><div class="row">'+B(hol?'Feiertag entfernen':'Feiertag eintragen','big a1')+B(photo?'Foto entfernen':'Foto hochladen','a2')+'</div>';
 ts.querySelector('.a1').onclick=()=>{hol=!hol;draw();if(hol)owner('📍 Google-Eintrag aktualisiert: am Feiertag geschlossen. Niemand steht vor verschlossener Tür.')};
 ts.querySelector('.a2').onclick=()=>{photo=!photo;draw();if(photo)owner('📸 Neues Foto ist bei Google online. Einträge mit Fotos werden öfter angeklickt.')}};draw()},
course(){let free=0,wl=['Frau Yilmaz'];const draw=msg=>{ts.innerHTML='<small class="dim">'+P()+' · Kurse</small><b>Rückenfit · dienstags 18:00</b><div class="prog"><i style="width:'+(free?90:100)+'%"></i></div><small class="dim">'+(free?'9 von 10 Plätzen belegt':'10 von 10 Plätzen belegt')+' · Warteliste: '+wl.length+'</small>'+(msg||'')+'<div class="row">'+B(free?'Freien Platz buchen':'Auf die Warteliste','a1')+B('Jemand sagt ab','a2')+'</div>';bind()};
 const bind=()=>{ts.querySelector('.a1').onclick=()=>{if(free){free=0;draw('<p class="okt">✓ Du bist dabei!</p>');owner('🎟️ Neue Kursanmeldung: Rückenfit ist wieder voll.')}else{wl.push('Du');draw('<p class="okt">✓ Du stehst auf Platz '+wl.length+' der Warteliste</p>')}};
 ts.querySelector('.a2').onclick=()=>{const n=wl.shift();if(n){draw('<p class="okt">✓ '+(n=='Du'?'Du rückst':n+' rückt')+' automatisch nach und wird benachrichtigt</p>');owner('🔁 '+(n=='Du'?'Ein Interessent':n)+' ist automatisch in den Kurs nachgerückt. Der Kurs bleibt voll.')}else{free=1;draw('<p class="okt">Ein Platz ist frei geworden</p>')}}};draw()},
voucher(){let v='Massage 30 Min.';ts.innerHTML='<b>Was möchtest du verschenken?</b><div class="chips">'+['Massage 30 Min.','Massage 60 Min.','Wertgutschein 50 €'].map(x=>B(x,x==v?'on':'')).join('')+'</div><label class="lab">Für wen?<input id="vn" value="Mama" maxlength="20" autocomplete="off"></label><div class="vou"><small>Gutschein · '+P()+'</small><b id="vv">'+v+'</b><span id="vf">für Mama</span></div>'+B('Kaufen','big');
 ts.querySelectorAll('.chips .tb').forEach(b=>b.onclick=()=>{ts.querySelectorAll('.chips .tb').forEach(x=>x.classList.remove('on'));b.classList.add('on');v=b.textContent;ts.querySelector('#vv').textContent=v});
 const vn=ts.querySelector('#vn');vn.oninput=()=>{ts.querySelector('#vf').textContent='für '+vn.value};
 ts.querySelector('.big').onclick=()=>{const n=vn.value||'jemand Besonderen';ts.innerHTML='<div class="okb">✓</div><b>Gutschein gekauft!</b><p>Er kommt gleich per Mail zum Ausdrucken.</p>';owner('🎁 Gutschein verkauft: '+esc(v)+' für '+esc(n)+'. Das Geld ist schon da.')}},
lang(){const draw=l=>{ts.innerHTML='<div class="chips">'+Object.keys(LANG).map(x=>B(x,x==l?'on':'')).join('')+'</div><div class="lsite'+(l=='العربية'?' rtl':'')+'"><small>'+P()+'</small><b>'+LANG[l][0]+'</b><span class="go3">'+LANG[l][1]+'</span></div>';
 ts.querySelectorAll('.chips .tb').forEach(b=>b.onclick=()=>{const x=b.textContent;draw(x);if(x!='Deutsch')owner('🌍 Ein Besucher liest deine Seite gerade auf '+x+'. Übersetzt hat sie der Helfer.')})};draw('Deutsch')},
gen(c){const L=G[c.g],F=TPL[c.g];ts.innerHTML='<b>Wähl ein Thema</b><div class="chips">'+L.map((x,i)=>'<button type="button" class="tb" data-i="'+i+'">'+x[0]+'</button>').join('')+'</div><form class="ask"><input id="own" placeholder="'+esc(c.ph)+'" maxlength="60" aria-label="Eigenes Thema" autocomplete="off"><button class="tb on" type="submit">Schreiben</button></form><div class="draft" hidden></div>';
 const write=go(async txt=>{rid++;const r=rid;const d=ts.querySelector('.draft');d.hidden=false;d.innerHTML='<small class="dim">✍️ Helfer schreibt …</small><p></p>';const p=d.querySelector('p');
  for(let k=0;k<=txt.length;k+=3){p.textContent=txt.slice(0,k);await wait(14);if(r!==rid)return}p.textContent=txt;
  d.firstChild.textContent='Entwurf fertig';d.insertAdjacentHTML('beforeend','<div class="row"><button type="button" class="tb big fr">Freigeben</button></div>');
  d.querySelector('.fr').onclick=e=>{e.target.parentNode.outerHTML='<b class="okt">✓ Freigegeben und veröffentlicht</b>';owner('✍️ '+c.t.replace('-Helfer','')+': Der Text ist veröffentlicht. Du hast nur auf „Freigeben“ getippt.')}});
 ts.querySelectorAll('.chips .tb').forEach(b=>b.onclick=()=>{ts.querySelectorAll('.chips .tb').forEach(x=>x.classList.toggle('on',x==b));write(L[b.dataset.i][1].split('{P}').join(pn()))});
 ts.querySelector('.ask').onsubmit=e=>{e.preventDefault();const v=ts.querySelector('#own').value.trim();if(v){ts.querySelectorAll('.chips .tb').forEach(x=>x.classList.remove('on'));write(F(v))}}}
};
const pin=$('#pn');pin.value=pname;pin.oninput=()=>{pname=pin.value;store.set('pname',pname)};pin.onchange=()=>run(cur);
$('#snd').onclick=()=>{setSound(!sound);if(sound){unlock();ping();if(canSpeak)say('Ton ist an.')}else{try{speechSynthesis.cancel()}catch(x){}}};
const close=()=>{rid++;try{speechSynthesis.cancel()}catch(e){}};
$('.tclose').onclick=()=>dlg.close();dlg.addEventListener('close',close);
$('#tr').onclick=()=>run(cur);$('#tx').onclick=()=>run(nextId());
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
document.querySelectorAll('[data-try]').forEach(el=>{el.addEventListener('click',()=>{run(el.dataset.try);dlg.showModal()})});
paint();
}
