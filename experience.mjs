// Erklärinhalte und Mischungsdefinitionen, getrennt von der Darstellung.
import {customPortfolio,simulate} from './core.mjs?v=prompt-only-v1';
export const depths=['Grundlagen','Verstehen','Vertiefung'];
export const depthRule={
 Grundlagen:'Erkläre Ziel und Grundidee in Alltagssprache, mit einem anschaulichen Beispiel und der wichtigsten Grenze. Keine Formeln.',
 Verstehen:'Erkläre Zusammenhänge, Annahmen und Unterschiede. Führe Fachbegriffe mit einer alltagssprachlichen Erklärung ein und erläutere die Entstehung der Anteile.',
 Vertiefung:'Erkläre Berechnung, Schätzverfahren, Nebenbedingungen und methodische Grenzen anhand der gelieferten Implementierungsfakten. Erfinde keine Modellparameter.'
};
const entry=(short,understand,deep,limit)=>({Grundlagen:short,Verstehen:understand,Vertiefung:deep,Grenze:limit});
export const knowledge={
 chart:entry('Die Kurve zeigt, was aus demselben Startkapital und denselben Einzahlungen geworden wäre. Beispiel: Ein höherer Endpunkt bedeutet hier mehr Geld nach den modellierten Handelskosten.', 'Der Verlauf verbindet Monatsrenditen, Einzahlungen und Modellkosten. Eine höhere Rendite kann mit stärkeren zwischenzeitlichen Verlusten verbunden sein. Das Rendite-Schwankungs-Diagramm betrachtet Renditen ohne Einzahlungen; es beantwortet deshalb eine andere Frage als der Kontostand.', 'Portfoliorendite rₚ,ₜ=Σwᵢ,ₜrᵢ,ₜ. Die Modellrechnung zieht Handelskosten zum jeweiligen Handelszeitpunkt ab und schreibt den Rest mit der Monatsrendite fort. Rendite p.a.=(Π(1+rₜ))^(12/T)−1; Schwankungen p.a.=s(rₜ)√12. Kein tägliches Depotmodell.', 'Historische Verläufe, kein Blick in die Zukunft. Steuern fehlen; Kosten sind vereinfacht. Datenstand und Zinsszenarien beachten.'),
 method:entry('Die Anwendung schaut zurück. Beispiel: Eine Optimierung schätzt erst mit älteren Monaten und zeigt danach den Verlauf in späteren Monaten.', 'Beim Walk-Forward-Test sind Schätzzeit und nachfolgende Testmonate getrennt. Die importierten Optimierungen werden im Browser nicht neu geschätzt. Feste und selbst gewählte Mischungen werden dagegen aus den importierten ETF-Monatsrenditen berechnet.', 'Die Schätz- und Haltefenster sowie Kosten und Bänder stammen aus dem Import. Modellgewichte werden lokal optimiert; der Browser verwendet sie und berechnet Vermögenskurven. Die Kovarianzmatrix, vollständige Black-Litterman-Einstellungen und Solverdiagnostik sind nicht im v1-Import enthalten und werden nicht rekonstruiert.', 'Ein Walk-Forward-Test verhindert nicht die nachträgliche Auswahl einer besonders günstigen Strategie. Ein unabhängiger Zukunftstest fehlt.'),
 world:entry('Ein ETF (Exchange Traded Fund, ein börsengehandelter Fonds) auf den MSCI World bündelt Aktien aus Industrieländern. Du beteiligst dich damit an vielen Unternehmen, statt einzelne Aktien auszuwählen. Beispiel: Ein einzelner Fonds enthält mehrere Länder und Branchen.', 'MSCI World umfasst große und mittelgroße Unternehmen aus Industrieländern. Schwellenländer fehlen. Die Unternehmen sind nicht gleich gewichtet; große Börsenwerte prägen den Index stärker.', 'Verwendet wird ausschließlich die importierte URTH-Monatsrendite in Euro. Ein World-ETF wird nicht als MSCI ACWI (All Country World Index) oder als gesamter Weltmarkt bezeichnet.', 'Auch eine breite Aktienanlage kann deutlich fallen. Industrieländer sind nicht die gesamte Welt.'),
 worldMix:entry('Du verteilst dein Aktienkapital auf Industrieländer und Schwellenländer. Beispiel: Beim 70/30-Lernbeispiel liegen sieben von zehn Teilen im World-ETF und drei in Emerging Markets.', 'Beide Bausteine sind Aktienanlagen. Ein höherer Schwellenländeranteil verändert Regionen und Risiken, ergänzt aber keinen defensiven Zinsbaustein. 70/30 ist ein Lernbeispiel, keine Empfehlung und nicht automatisch die Marktgewichtung eines All-Country-Index.', 'Monatliche Rendite rₚ,ₜ = Σᵢ wᵢ,ₜ rᵢ,ₜ. Die Gewichte driften nach Kursbewegungen: wᵢ,ₜ₊₁ = wᵢ,ₜ(1+rᵢ,ₜ)/(1+rₚ,ₜ). Buy and Hold: keine Rücksetzung der Zielgewichte. Neue Einzahlungen folgen den jeweils aktuellen Anteilen.', 'Die rückblickend erfolgreichste Verteilung ist keine verlässliche Zukunftsempfehlung.'),
 cashMix:entry('Du kombinierst Aktien aus Industrieländern mit einem modellierten Tagesgeldkonto. Beispiel: 25/75 bedeutet ein Viertel Aktien und drei Viertel Tagesgeld.', 'Der Tagesgeldteil folgt deinen eingegebenen Beispielzinsen, nicht einer historischen Bankofferte. Er ist kein Anleihenfonds. Der Aktienanteil schwankt mit den Märkten; Guthabenzinsen können sich ändern.', 'Tagesgeld-Monatszins = (1+Jahreszins)^(1/12)−1. Im Aktionszeitraum gilt der Aktionszins, danach der Anschlusszins. Beide werden ab dem ausgewählten Anlagebeginn gezählt. Die Mischung nutzt monatlich driftende Gewichte und keine Umschichtung (Buy and Hold).', 'Ein modelliertes Zinsszenario ist keine historische Verfügbarkeit. Steuern fehlen; der Aktienbaustein deckt keine Schwellenländer ab.'),
 bondMix:entry('Du kombinierst Aktien aus Industrieländern mit US-Anleihen. Beispiel: 60/40 bedeutet sechs Teile Aktien und vier Teile Anleihen.', 'AGG bündelt US-Dollar-Anleihen, unter anderem Staats- und Unternehmensanleihen sowie hypothekenbesicherte Papiere. Der Fonds kann bei steigenden Zinsen verlieren. Die Umrechnung in Euro beseitigt das Dollar-Währungsrisiko nicht.', 'Die importierten URTH- und AGG-Monatsrenditen sind bereits in Euro umgerechnet. Keine zusätzliche Währungssicherung wird unterstellt. Monatsweise Gewichtsdrift und keine Umschichtung (Buy and Hold) wie bei den anderen festen Mischungen.', 'AGG ist weder Euro-Anleihenfonds noch währungsgesicherter Fonds noch Tagesgeld. Ein MSCI World ersetzt keinen All-Country-Index.'),
 acwi:entry('Ein All-Country-Aktienindex verbindet Unternehmen aus Industrie- und Schwellenländern. Beispiel: Ein einziger ETF kann beide Regionen bündeln.', 'Der Schwellenländeranteil folgt beim Index seinen Regeln und ist nicht automatisch 30 Prozent. Der genaue importierte Fonds entscheidet über die Abdeckung.', 'Nur eine ausdrücklich als ACWI importierte Renditereihe wird verwendet. Es wird keine URTH/IEMG-Ersatzreihe als echter ACWI ausgegeben.', 'Auch globale Aktien verlieren in Markteinbrüchen. Ohne passende Kursdaten wird dieses Portfolio nicht berechnet.'),
 equal:entry('Das Kapital wird bei der Neugewichtung gleich auf die Anlagen verteilt. Beispiel: Bei zehn Anlagen erhält jede zunächst ein Zehntel.', 'Die Regel braucht keine Renditeprognose und bevorzugt keinen ETF. Gleiche Geldanteile bedeuten aber keine gleichen Risikobeiträge.', 'Zielgewicht wᵢ = 1/N. Die importierten Monatsrenditen und Trades bilden die lokale rollierende Umsetzung ab; tatsächliche Gewichte können zwischen Prüfungen abweichen.', 'Viele ETFs können ähnliche Inhalte haben. Gleichgewichtung verhindert weder gemeinsame Verluste noch Branchenkonzentration.'),
 markowitz:entry('Das Modell sucht die höchste geschätzte Rendite bei einer begrenzten Schwankung. Beispiel: Ein ETF mit günstiger Schätzung kann einen großen Anteil erhalten.', 'Die Renditeschätzung und die geschätzten gemeinsamen Bewegungen wirken zusammen. Ein hoher Anteil ist nicht allein aus der letzten Kurssteigerung ableitbar.', 'Lokale Aufgabe: max μᵀw bei wᵀΣw ≤ σ² des breiten Markt-ETF, w ≥ 0 und Σwᵢ = 1. Erwartete Renditen stammen im Standardmodell aus dem CAPM (Capital Asset Pricing Model, einem Modell für erwartete Renditen). Die Website importiert die gelösten Gewichte; sie optimiert nicht neu.', 'Schätzfehler können zu konzentrierten Portfolios führen. Das geschätzte Risiko ist keine garantierte Obergrenze späterer Verluste.'),
 black:entry('Hier nutzt Markowitz eine andere Renditeschätzung: Black-Litterman. Beispiel: Veränderte Erwartungen können andere Anteile ergeben, obwohl die Anlagen gleich bleiben.', 'Die lokale Umsetzung verbindet eine gleichgewichtete neutrale Referenz mit unsicheren CAPM-Renditeschätzungen. Diese modellbasierten Erwartungen sind keine persönlichen Anlegermeinungen. Danach optimiert Markowitz unter derselben VTI-Risikogrenze.', 'Lokale Konstruktion: Gleichgewichtsprämie Π=δΣw_ref mit gleichgewichtetem w_ref; absolute CAPM-Views P=I; τ=1/T und Ω=diag(τΣ). Die resultierenden erwarteten Renditen ersetzen μ in der Markowitz-Aufgabe. Die v1-Datei enthält die Ergebnisse, aber keine vollständigen Posterior-Matrizen zur numerischen Nachprüfung.', 'Eine andere Schätzung muss historisch nicht mehr Rendite liefern. Die Referenz ist kein kapitalisierungsgewichtetes Weltmarktportfolio.'),
 tangent:entry('Das Verfahren sucht ein günstiges Verhältnis zwischen zusätzlicher Rendite und Schwankungen. Beispiel: Zwei Mischungen können trotz unterschiedlicher Renditen ein ähnliches Verhältnis zeigen.', 'Gemessen wird die geschätzte Mehr-Rendite gegenüber dem risikofreien Zins je Einheit Schwankung, die Sharpe Ratio. Das ist kein absoluter Gewinnmaßstab.', 'Ziel: max (μᵀw−rᶠ)/√(wᵀΣw), unter den lokalen Gewichtsbedingungen. Die spätere realisierte Sharpe Ratio verwendet tatsächliche Monatsrenditen und die importierte Zinsreihe.', 'Die geschätzte beste Sharpe Ratio garantiert keine beste spätere Entwicklung. Auch die Zinsannahme beeinflusst das Ergebnis.'),
 minimum:entry('Kann eine Mischung weniger schwanken? Das Verfahren sucht genau dafür eine Verteilung. Beispiel: Eine ruhige Anlage kann einen größeren Anteil erhalten, auch wenn sie weniger Gewinn bringt.', 'Geschätzt werden einzelne Schwankungen und gemeinsame Bewegungen, zusammengefasst in der Kovarianzmatrix. Anlagen können sich gegenseitig stabilisieren. Shrinkage dämpft den Einfluss zufälliger Schätzungen.', 'min wᵀΣ̂w mit w ≥ 0 und Σwᵢ = 1. Shrinkage: Σ̂ₛ=(1−λ)Σ̂+λF. Historisch: Stichprobenkovarianz; Single Index und Fama-French: faktorbasiert. Die Website verwendet die lokal berechneten Gewichte.', 'Geringere geschätzte Schwankungen bedeuten weder Verlustfreiheit noch eine höhere Rendite.'),
 parity:entry('Risk Parity versucht, die Beiträge zum Risiko gleichmäßiger zu verteilen. Beispiel: Eine stärker schwankende Anlage kann weniger Geld erhalten.', 'Gleichmäßige Risikobeiträge sind etwas anderes als gleichmäßige Geldanteile. Die geschätzten Zusammenhänge zwischen Anlagen wirken mit.', 'Risikobeitrag RCᵢ=wᵢ(Σw)ᵢ/√(wᵀΣw). Die lokale Berechnung sucht möglichst gleiche Beiträge unter ihren Gewichtsbedingungen. Im Browser werden nur die importierten Ergebnisse ausgewertet.', 'Die späteren Risikobeiträge können sich ändern. Eine große Zahl von ETFs garantiert keine unabhängigen Risiken.'),
 own:entry('Diese Mischung folgt deinen eigenen Anteilen, nicht einer Optimierung. Beispiel: Du kannst zwei ETFs mit jeweils der Hälfte wählen.', 'Der Vergleich zeigt die gemeinsame Entwicklung deiner Auswahl mit zwischenzeitlich veränderten Anteilen. Nachrichten liefern nur möglichen zeitlichen Hintergrund.', 'Die Website berechnet Monatsrenditen aus Gewichten und ETF-Renditen, driftet Gewichte fort und verzichtet auf Umschichtungen (Buy and Hold).', 'Eine mit Kenntnis vergangener Gewinne gewählte Mischung ist kein unabhängiger Test für künftigen Erfolg.'),
 market:entry('Ein Marktvergleich folgt einem festgelegten Aktienindex. Beispiel: S&P 500 steht für große US-Unternehmen, nicht für die gesamte Welt.', 'Der genaue ETF bestimmt Länder, Branchen und Gewichtung. Börsenwertgewichtete Indizes können stark von wenigen großen Unternehmen geprägt werden.', 'Verwendet werden die importierten ETF-Monatsrenditen und die lokal berechneten Vergleichsgewichte; Renditen sind in Euro.', 'Ein Index ist weder eine Garantie für breite weltweite Streuung noch für geringe Verluste.')
};
export function knowledgeKey(name){if(name.startsWith('Deine Weltaktien'))return 'worldMix';if(name.startsWith('Aktien/Tagesgeld'))return 'cashMix';if(name.startsWith('Aktien/US-Anleihen'))return 'bondMix';if(name.includes('ACWI'))return 'acwi';if(name==='Welt-ETF')return 'world';if(name==='Eigenes Portfolio')return 'own';if(name==='Gleichgewichtung')return 'equal';if(name.includes('Minimum-Varianz'))return 'minimum';if(name.includes('Black-Litterman'))return 'black';if(name==='Markowitz')return 'markowitz';if(name==='Tangentialportfolio')return 'tangent';if(name==='Risk Parity')return 'parity';return 'market';}
export const mixIds=['mix-world','mix-cash','mix-bond'];
export function findAsset(data,symbol){return Object.keys(data.assets).find(n=>data.assets[n].symbol===symbol);}
export function mixSpec(data,id,settings){
 const world=findAsset(data,'URTH'),other=findAsset(data,id==='mix-world'?'IEMG':'AGG');
 if(!world||(id!=='mix-cash'&&!other))return null;
 const p=id==='mix-world'?settings.em: id==='mix-cash'?settings.cashEquity:settings.bondEquity;
 if(!Number.isFinite(p)||p<0||p>100)throw Error('Anteil zwischen null und hundert erforderlich.');
 const weights=id==='mix-world'?{[world]:1-p/100,[other]:p/100}:id==='mix-cash'?{[world]:p/100,Tagesgeld_Szenario:1-p/100}:{[world]:p/100,[other]:1-p/100};
 return {id,name:id==='mix-world'?`Deine Weltaktien-Mischung ${100-p}/${p}`:id==='mix-cash'?`Aktien/Tagesgeld ${p}/${100-p} (Szenario)`:`Aktien/US-Anleihen ${p}/${100-p} (nicht währungsgesichert)`,weights};
}
export function mixSimulation(data,id,settings,start,capital,payment,costs=true){
 const spec=mixSpec(data,id,settings);if(!spec)throw Error('Die passenden ETF-Renditereihen fehlen.');
 let d=data;
 if(id==='mix-cash'){
  for(const k of ['rate','nextRate','rateMonths'])if(!Number.isFinite(settings[k])||settings[k]<0)throw Error('Ungültiges Zinsszenario.');
  const returns=data.dates.map((_,i)=>((1+(i-start<settings.rateMonths?settings.rate:settings.nextRate)/100)**(1/12)-1));
  d={...data,assets:{...data.assets,Tagesgeld_Szenario:{symbol:'CASH-SCENARIO',label:'Tagesgeld – eingegebenes Zinsszenario',description:'Modellierte Guthabenzinsen, kein historisches Bankangebot und kein Anleihenfonds. Steuern und Kontogebühren fehlen.',returns}}};
 }
 const custom=customPortfolio(d,spec.weights,start);
 if(id==='mix-cash'){
  // Nur ETF-Orders kostenpflichtig; die interne Kontoumbuchung ist kostenfrei.
  const entries=Object.entries(spec.weights).filter(([,w])=>w>0);
  custom.costInitial=entries.filter(([n])=>n!=='Tagesgeld_Szenario').map(([,w])=>w);
  custom.costTrades=custom.trades.filter(t=>t.instrument_name!=='Tagesgeld_Szenario');
 }
 const result=simulate(d,spec.name,start,capital,payment,custom,costs);
 return {...result,mixId:id,targetWeights:spec.weights,custom,data:d,scenario:id==='mix-cash',settings:{...settings}};
}

// Geldverlust: tatsächlicher früherer Kontohöchststand minus späterer Tiefstand.
// Zusätzlich ein um externe Einzahlungen bereinigter Nettoindex (zeitgewichtet).
export function learningLoss(result){
 const rows=result.rows;
 const phase=values=>{
  let peak=values[0],peakIndex=0,worst={fraction:0,euro:0,peak:0,trough:0};
  for(let i=1;i<values.length;i++){
   if(values[i]>=peak){peak=values[i];peakIndex=i;}
   const fraction=peak>0?values[i]/peak-1:0;
   if(fraction<worst.fraction)worst={fraction,euro:peak-values[i],peak:peakIndex,trough:i};
  }
  const recovery=worst.fraction<0?values.findIndex((v,i)=>i>worst.trough&&v>=values[worst.peak]):-1;
  return {...worst,recovery,months:recovery>=0?recovery-worst.peak:null};
 };
 const account=phase(rows.map(r=>r.value));
 let index=1,high=1;const indexes=[1],drawdowns=[0];
 for(let i=1;i<rows.length;i++){
  const base=rows[i-1].value+rows[i].paid-rows[i-1].paid;
  // Ohne Anfangskapital und Einzahlung gibt es keinen messbaren Verlauf.
  index*=base>0?rows[i].value/base:1;
  high=Math.max(high,index);indexes.push(index);drawdowns.push(high>0?index/high-1:0);
 }
 return {account,investment:phase(indexes),indexes,drawdowns,measurable:rows.some(r=>r.paid>0)};
}

export function learningExamples(data,settings,start,capital,payment,ownShare=50){
 if(!findAsset(data,'URTH'))return [];
 return [...new Set([25,50,75,ownShare])].map(cashEquity=>{
  const result=mixSimulation(data,'mix-cash',{...settings,cashEquity},start,capital,payment);
  return {...result,share:cashEquity,loss:learningLoss(result)};
 });
}
