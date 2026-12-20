/* ====== Einstellungen: hier lassen sich die Suchregionen der Karte anpassen ====== */

// Stufen der Karte
const LEVELS = {
  kern:      { label: "Kerngebiet",               text: "Hier suchen wir aktiv." },
  interesse: { label: "Interessant",              text: "Passende Objekte prüfen wir gern." },
  einzel:    { label: "Einzelfall",               text: "Wir prüfen nur besondere Objekte." },
  keiner:    { label: "Derzeit kein Schwerpunkt", text: "Hier suchen wir derzeit nicht gezielt." }
};
const ORDER = ["kern", "interesse", "einzel", "keiner"];

// Suchregionen. Nicht genannte Gebiete gelten als "keiner" (derzeit kein Schwerpunkt):
// Berlin, Brandenburg, Mecklenburg-Vorpommern, Sachsen, Sachsen-Anhalt, Thüringen
// und Niedersachsen westlich von Oldenburg.
// Stufen ohne Region (aktuell "kern") werden in der Legende automatisch ausgeblendet.
// Optional pro Region: note: "Kurzer Hinweis, der neben der Karte erscheint"
const REGIONEN = {
  // Interessant
  "Nordrhein-Westfalen":                    { level: "interesse" },
  "Schleswig-Holstein":                     { level: "interesse" },
  "Hamburg":                                { level: "interesse" },
  "Bremen":                                 { level: "interesse" },
  "Niedersachsen (östlich von Oldenburg)":  { level: "interesse" },
  // Einzelfall
  "Bayern":                                 { level: "einzel" },
  "Rheinland-Pfalz":                        { level: "einzel" },
  "Hessen":                                 { level: "einzel" },
  "Saarland":                               { level: "einzel" },
  "Baden-Württemberg":                      { level: "einzel" }
};
