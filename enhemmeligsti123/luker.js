// ============================================================
//  INNHOLDET I LUKENE — det er bare denne fila du trenger å endre
// ============================================================
//
//  Hver luke kan ha:
//    tittel:  overskriften i luka
//    tekst:   teksten. Bruk `backticks` for tekst over flere linjer.
//             En tom linje gir nytt avsnitt.
//    bilde:   et bilde fra bilder-mappa, f.eks. "bilder/3.jpg"
//             (eller flere: ["bilder/3a.jpg", "bilder/3b.jpg"])
//    lenke:   en nettadresse som blir en knapp (f.eks. en Spotify-sang)
//    lenketekst: teksten på knappen (valgfri)
//    hint1:   et hint som vises først når man trykker på "Vis hint 1"
//    hint2:   et hint til — knappen dukker opp etter at hint 1 er åpnet
//
//  Eksempel på en luke med gåte og hint:
//        5: {
//            tittel: "Finn pakken! 🔍",
//            tekst: "Jeg står stille, men går hele dagen. Hvor er jeg?",
//            hint1: "Den tikker.",
//            hint2: "Se på veggen i stua.",
//        },
//
//  Alt er valgfritt — bare tekst, bare bilde, eller begge deler.
//  Luker du ikke har fylt ut ennå viser "Kommer snart".
//
//  Husk komma etter hver } og mellom hver linje inni { }!
// ============================================================

const KALENDER = {
    aar: 2026,
    overskrift: "Rebekkas julekalender",

    luker: {
        1: {
            tittel: "God første desember! 🎄",
            tekst: `Velkommen til julekalenderen din ❤️

Hver dag frem til julaften åpner det seg en ny luke.
Kos deg!`,
        },

        2: {
            tittel: "Et minne",
            tekst: "Husker du denne dagen?",
            bilde: "bilder/eksempel-gave.svg",
        },

        3: {
            tittel: "Dagens sang 🎶",
            tekst: "Denne fikk meg til å tenke på deg.",
            lenke: "https://open.spotify.com/",
            lenketekst: "Hør på Spotify",
        },

        4: {
            tittel: "Dagens sang 🎶",
            tekst: "Denne fikk meg til å tenke på deg.",
            //bilde: "bilder/eksempel-gave.svg",
            //lenke: "https://open.spotify.com/",
            //lenketekst: "Hør på Spotify",
        },
        5: {
            tittel: "Dagens sang 🎶",
            tekst: "Denne fikk meg til å tenke på deg.",
            //bilde: "bilder/eksempel-gave.svg",
            //lenke: "https://open.spotify.com/",
            //lenketekst: "Hør på Spotify",
        },
        6: {
            tittel: "Dagens sang 🎶",
            tekst: "Denne fikk meg til å tenke på deg.",
            //bilde: "bilder/eksempel-gave.svg",
            //lenke: "https://open.spotify.com/",
            //lenketekst: "Hør på Spotify",
        },
        7: {
            tittel: "Dagens sang 🎶",
            tekst: "Denne fikk meg til å tenke på deg.",
            //bilde: "bilder/eksempel-gave.svg",
            //lenke: "https://open.spotify.com/",
            //lenketekst: "Hør på Spotify",
        },
        8: {
            tittel: "Dagens sang 🎶",
            tekst: "Denne fikk meg til å tenke på deg.",
            //bilde: "bilder/eksempel-gave.svg",
            //lenke: "https://open.spotify.com/",
            //lenketekst: "Hør på Spotify",
        },
        9: {
            tittel: "Dagens sang 🎶",
            tekst: "Denne fikk meg til å tenke på deg.",
            //bilde: "bilder/eksempel-gave.svg",
            //lenke: "https://open.spotify.com/",
            //lenketekst: "Hør på Spotify",
        },
        10: {
            tittel: "Dagens sang 🎶",
            tekst: "Denne fikk meg til å tenke på deg.",
            //bilde: "bilder/eksempel-gave.svg",
            //lenke: "https://open.spotify.com/",
            //lenketekst: "Hør på Spotify",
        },
        11: {
            tittel: "Dagens sang 🎶",
            tekst: "Denne fikk meg til å tenke på deg.",
            //bilde: "bilder/eksempel-gave.svg",
            //lenke: "https://open.spotify.com/",
            //lenketekst: "Hør på Spotify",
        },
        12: {
            tittel: "Dagens sang 🎶",
            tekst: "Denne fikk meg til å tenke på deg.",
            //bilde: "bilder/eksempel-gave.svg",
            //lenke: "https://open.spotify.com/",
            //lenketekst: "Hør på Spotify",
        },
        13: {
            tittel: "Dagens sang 🎶",
            tekst: "Denne fikk meg til å tenke på deg.",
            //bilde: "bilder/eksempel-gave.svg",
            //lenke: "https://open.spotify.com/",
            //lenketekst: "Hør på Spotify",
        },
        14: {
            tittel: "Dagens sang 🎶",
            tekst: "Denne fikk meg til å tenke på deg.",
            //bilde: "bilder/eksempel-gave.svg",
            //lenke: "https://open.spotify.com/",
            //lenketekst: "Hør på Spotify",
        },
        15: {
            tittel: "Dagens sang 🎶",
            tekst: "Denne fikk meg til å tenke på deg.",
            //bilde: "bilder/eksempel-gave.svg",
            //lenke: "https://open.spotify.com/",
            //lenketekst: "Hør på Spotify",
        },
        16: {
            tittel: "Dagens sang 🎶",
            tekst: "Denne fikk meg til å tenke på deg.",
            //bilde: "bilder/eksempel-gave.svg",
            //lenke: "https://open.spotify.com/",
            //lenketekst: "Hør på Spotify",
        },
        17: {
            tittel: "Dagens sang 🎶",
            tekst: "Denne fikk meg til å tenke på deg.",
            //bilde: "bilder/eksempel-gave.svg",
            //lenke: "https://open.spotify.com/",
            //lenketekst: "Hør på Spotify",
        },
        18: {
            tittel: "Dagens sang 🎶",
            tekst: "Denne fikk meg til å tenke på deg.",
            //bilde: "bilder/eksempel-gave.svg",
            //lenke: "https://open.spotify.com/",
            //lenketekst: "Hør på Spotify",
        },
        19: {
            tittel: "Dagens sang 🎶",
            tekst: "Denne fikk meg til å tenke på deg.",
            //bilde: "bilder/eksempel-gave.svg",
            //lenke: "https://open.spotify.com/",
            //lenketekst: "Hør på Spotify",
        },
        20: {
            tittel: "Dagens sang 🎶",
            tekst: "Denne fikk meg til å tenke på deg.",
            //bilde: "bilder/eksempel-gave.svg",
            //lenke: "https://open.spotify.com/",
            //lenketekst: "Hør på Spotify",
        },
        21: {
            tittel: "Dagens sang 🎶",
            tekst: "Denne fikk meg til å tenke på deg.",
            //bilde: "bilder/eksempel-gave.svg",
            //lenke: "https://open.spotify.com/",
            //lenketekst: "Hør på Spotify",
        },
        22: {
            tittel: "Dagens sang 🎶",
            tekst: "Denne fikk meg til å tenke på deg.",
            //bilde: "bilder/eksempel-gave.svg",
            //lenke: "https://open.spotify.com/",
            //lenketekst: "Hør på Spotify",
        },
        23: {
            tittel: "Dagens sang 🎶",
            tekst: "Denne fikk meg til å tenke på deg.",
            //bilde: "bilder/eksempel-gave.svg",
            //lenke: "https://open.spotify.com/",
            //lenketekst: "Hør på Spotify",
        },
        24: {
            tittel: "Dagens sang 🎶",
            tekst: "Denne fikk meg til å tenke på deg.",
            //bilde: "bilder/eksempel-gave.svg",
            //lenke: "https://open.spotify.com/",
            //lenketekst: "Hør på Spotify",
        },
        
    },
};
