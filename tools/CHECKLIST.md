# Content-Checkliste für easy Talk

Vor **jedem** Update von Sätzen, Vokabeln, Ablenkern oder Alternativantworten:

```bash
node tools/check_items.js
```

Das Skript muss ohne Flags durchlaufen (`FLAGS 0`, Exit-Code 0). Es prüft:

1. Fehlende Pflichtfelder (`id`, deutsches Prompt, Zieltext).
2. Statische Ablenker (`dist`, Lücken-Optionen), deren Bedeutung schon im deutschen Prompt steht (z. B. *bitte* → *làm ơn*, *ich* → *tôi*, *mehr* → *thêm*).
3. Offensichtliche Abweichungen zwischen deutschem Prompt und Lösung. Das typische nordvietnamesische Muster „Cho tôi X“ / „X, bitte.“ gilt als passend (Bitte wird als Bitte-Rahmen realisiert, nicht als *làm ơn*).

Kategorie- und Themen-Ablenker, die inhaltlich zum Prompt gehören, filtert das Spiel zur Laufzeit (`js/item_rules.js`, `shouldDropDecoy`). Neue Sätze können akzeptierte Alternativen im Feld `accept` (oder `alt`) tragen; verbotene Ablenker im Feld `banDist`.

Nicht behobene Flags müssen in `tools/check_items.js` unter `JUSTIFY` mit kurzer Begründung stehen.
