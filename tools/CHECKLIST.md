# Content-Checkliste für easy Talk

Vor **jedem** Update von Sätzen, Vokabeln, Ablenkern oder Alternativantworten:

```bash
node tools/check_items.js
```

Das Skript muss ohne Flags durchlaufen (`FLAGS 0`, Exit-Code 0). Es prüft:

1. Fehlende Pflichtfelder (`id`, deutsches Prompt, Zieltext).
2. Statische Ablenker (`dist`, Lücken-Optionen), deren Bedeutung schon im deutschen Prompt steht (z. B. *bitte* → *làm ơn*, *ich* → *tôi*, *mehr* → *thêm*).
3. 1:1-Regel: Jedes deutsche Wort muss in der Lösung vorkommen und umgekehrt. „bitte“ nur bei làm ơn / xin / por favor. „Cho tôi X“ wird mit „Gib mir X“ (oder „Zeig mir X“) gespiegelt, nicht mit einem freien „bitte“. Heißer Kaffee/Tee = Tasse, Eiskaffee/Eierkaffee/Bier/Wasser = Glas, jeweils mit *một cốc/ly/bát*.

Kategorie- und Themen-Ablenker, die inhaltlich zum Prompt gehören, filtert das Spiel zur Laufzeit (`js/item_rules.js`, `shouldDropDecoy`). Neue Sätze können akzeptierte Alternativen im Feld `accept` (oder `alt`) tragen; verbotene Ablenker im Feld `banDist`.

Nicht behobene Flags müssen in `tools/check_items.js` unter `JUSTIFY` mit kurzer Begründung stehen.
