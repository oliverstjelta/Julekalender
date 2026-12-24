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
            tittel: "Oi nå var det vist desember🎄",
            tekst: `Velkommen til julekalenderen din ❤️

Hver dag frem til julaften åpner det seg en ny luke.
Her er en liten torturial til hvordan det funker:

📸 Noen luker har bilder, sånn som her.

🎶 Noen luker har en sang. Trykk på den røde knappen under for å høre.

🔍 Noen dager er pakken gjemt et sted. Står du fast, kan du trykke på hint, men ikke juks!`,
            bilde: "bilder/eksempel-gave.svg",
            lenke: "https://www.youtube.com/shorts/vOULg1ym-l0",
            lenketekst: "Hør dagens sang på Spotify/youtube",
            hint1: "Her kommer en liten ledetrå.",
            hint2: "Her kommer et veldig bra hint som avslører hvor:)",
        },

        2: {
            tittel: "Din første pakke",
            tekst: "Du har meg allerede hjemme, men der tar jeg altfor stor plass. Nå har jeg krympet, så kan du ta meg med deg når du ut drar!",
            hint1: "Jeg har gjemt meg i noe du bærer med deg ut døra.",
            hint2: "Lykke til med å lete gjennom en av de tusen veskene dine!",
        },

        3: {
            tittel: "Lykke til på presentasjonen",
            tekst: "Du e god som står på, Stolt av deg❤️",
            lenke: "https://open.spotify.com/track/7eetS2lIMnmFCVl08IxwB7?si=t8m5YO_yTZSSwKSpCijOgw&utm_source=copy-link",
            lenketekst: "Denne passe fint idag",
        },

        4: {
            tittel: "God morgen vennen, savne deg allerede🥰",
            tekst: "Før jeg dro fikk jeg gjemt en pakke, men denne letingen upper hakket. pakken ligger nær en felle, men nå i søppelet er denne",
            hint1: "Gaven ligger bak noe",
            hint2: "Du handlet dette på nett, men ikke akkuratt denne, litt skummel og creepy svart og hvitt",
            //lenketekst: "Hør på Spotify",
        },
        5: {
            tittel: "God ettermiddag vennen, håpe dagen på jobb var grei:)",
            tekst: "Gaven er gjemt en plass du legger ''klar'' en viss gjennstand",
            hint1: "Gaven ligger under noe",
            hint2: "hvor befinner nesesprayen seg 90% av tiden?😂",
            //lenketekst: "Hør på Spotify",
        },
        6: {
            tittel: "Good morning sweetheart❤️",
            tekst: "Enda en gave du skal få, men denne henger i en trå?",
            hint1: "Andre vil se denne gaven lettere enn deg, så finn den i en fei",
            hint2: "inntil julepynt den ligger, med en utsikt du digger",
            //lenketekst: "Hør på Spotify",
        },
        7: {
            tittel: "Næmmen e det gave 4 dager på rad?",
            tekst: "Denne blir vanskelig å finne, hvor henn kan pakken forsvinne? Leter du godt ser du den med mindre du e blinde",
            hint1: "Du trenger bare å se rundt om kring, kansje den kamuflerer seg litt?",
            hint2: "hvilken farge har pakkene hatt til nå? lurer på hvilken bakgrunn som matcher grønn🫣",
            //lenketekst: "Hør på Spotify",
        },
        8: {
            tittel: "God morgen vennen, håpe du e klar for ein utfordring!",
            tekst: "Siden du klarte den forgje så lett må denne gjemmes, synlig er den ikke og en vanlig dag vil du neppe her kikke",
            hint1: "synlig den ikke er, men den er ikke blandt klær, men noe annet ligger oppi hær",
            hint2: "varme denne lager, som plater den også lagrer",
            //lenketekst: "Hør på Spotify",
        },
        9: {
            tittel: "God morgen igjen vennen",
            tekst: "Håper du er klar for å lete, gaven er en plass det blese(blåser)",
            hint1: "Ikke direkte med vinden, den gjemmer seg ved svingen",
            hint2: "hvor er det mat lukta må dra? gjerne gjemme røre bak skapdøra?",
            //lenketekst: "Hør på Spotify",
        },
        10: {
            tittel: "God morgen vennen",
            tekst: "Utrolig glad i deg, takk for all støtten og gleden du gir meg i hverdagen! Ikkje glem at du e spesiell❤️ veldig stolt av deg og den du e! ikkje la någen ta ifra deg det❤️",
            //bilde: "bilder/eksempel-gave.svg",
            //lenke: "https://open.spotify.com/",
            //lenketekst: "Hør på Spotify",
        },
        11: {
            tittel: "God morgen beste deg!",
            tekst: "Ha en fin dag på jobb, de e heldige som har deg vennen! Veldig stolt av deg og den du e❤️ Stå på, snart ferie og avslapping med familie🥰",
            //bilde: "bilder/eksempel-gave.svg",
            //lenke: "https://open.spotify.com/",
            //lenketekst: "Hør på Spotify",
        },
        12: {
            tittel: "God morgen vennen, gavene er tilbake🎁",
            tekst: "det er på tide å lete, kansje øynene du må heve",
            hint1: "over skulderhøyde gaven ligger",
            hint2: "med utsikt til kjøkken og fryser den digger. oppå et skap den kansje ligger?",
            //lenketekst: "Hør på Spotify",
        },
        13: {
            tittel: "God morgen søta, fikk gjemt noe før jeg dro på jobb, får se hvor fort du finner denne;)!",
            tekst: "hvor kan nå denne pakken være klemt, kansje den er litt bekvemt?",
            hint1: "tynn denne gaven er, for den er ikke svær",
            hint2: "i en hylle denne gaven er, hvor mellom noe den er",
            //lenketekst: "Hør på Spotify",
        },
        14: {
            tittel: "Godmorgen søtnos, lykke til med hjemmeeksamen",
            tekst: "For et lite avbrekk i lesingen, kan du starte med letingen, gaven i dag ligger begravd, men tvilsomt i noe som går i arv",
            hint1: "du må løfte å riste, da gaven vil falle ut og miste",
            hint2: "minner denne gjenstanden er, under lys og en plante der me e godt vandte.",
            //lenketekst: "Hør på Spotify",
        },
        15: {
            tittel: "Rise and shine, sunshine. God morgen beste deg, du e god🥰",
            tekst: "Masse lykke til på siste innspurt i hjemmeeksamen du e god som står på! Gleder meg masse til kino i dag. Åpne hint knappene for å se dagens gave.",
            hint1: "1 Stor popcorn på deling😂",
            hint2: "1 valgfri brus🤩",
            //lenketekst: "Hør på Spotify",
        },
        16: {
            tittel: "WOHOOO SISTE DAG FØR HJEMREISE",
            tekst: "Så stolt av deg vennen som har stått på med hjemme eksamen! nå kan du endelig nyta juleferie å fri! Kunne ikke tenkt meg någen bedre enn deg å tilbringe juletiden med🥰 Glede meg masse til alt det koselige vi skal gjøre!.",
            hint1: "ble ikke hjemreise i morgen alikevell, men gøy ilag skal vi få til i en smell",
            hint2: "sørlandssenteret der kan vi dra, kjøre litt gokart og spise god mat:)",
            //lenketekst: "Hør på Spotify",
        },
        17: {
            tittel: "God morgen, og god ferie🤩",
            tekst: "Woho endelig gave igjen, og denne er godt gjemt.",
            hint1: "Denne plassen har du neppe letet før, kansje den er i området med en dør?",
            hint2: "Rundt julepynt denne gaven er, kansje nær dine tær",
            //lenketekst: "Hør på Spotify",
        },
        18: {
            tittel: "Mornings, tidligt på an i dag😉",
            tekst: "Denne blir vanskelig i dag også, her har du nok ikke tenkt å lete før",
            hint1: "denne blir ikke brukt mye, er vell mere for å møte synet",
            hint2: "juletradisjon dette er, men knuser du denne er du litt sær",
            //lenketekst: "Hør på Spotify",
        },
        19: {
            tittel: "God Morgen vennen, da var det endelig hjem!",
            tekst: "dagens hint blir litt av det uvanlige, lete i tidligere luker du må klare",
            hint1: "hintet er kombinasjon av Første bokstav i følgende ruter: 18 1. 2. 15. muligt du må stokke litt om",
            hint2: "Et mysterium det var, som vi løste det ganske klart",
            //lenketekst: "Hør på Spotify",
        },
        20: {
            tittel: "God morgen vennen, kos deg masse på trejakt i dag❤️",
            tekst: "Takk for tryggheten du gir meg i hverdagen, sette utrolig stor pris på å vite at du alltid stiller opp om det skulle vært noe! Love u❤️",
            //bilde: "bilder/eksempel-gave.svg",
            lenke: "https://youtu.be/-AUE4ZrMItI?is=Bfw_aMf1OfVuxkff",
            lenketekst: "Enjoy",
        },
        21: {
            tittel: "God morgen, endelig våkner vi igjen ilag🥰",
            tekst: "Ble ikke noe gave som planlagt alikevell, men ble en koselig morning og tur til kvadrat🥰 Veldig takknemlig for deg vennen. Glede meg til frieriet du har planlagt nå😂",
            //bilde: "bilder/eksempel-gave.svg",
            //lenke: "https://open.spotify.com/",
            //lenketekst: "Hør på Spotify",
        },
        22: {
            tittel: "God morgen beste deg, ds var det juleverksted som tradisjon igjen!",
            tekst: "Gleder meg så mye til våre fremtidige tradisjoner med våre fremtidige barm. Super takknemlig for at eg har deg å oppleva fremtiden med og skape våre egne tradisjoner❤️",
            //bilde: "bilder/eksempel-gave.svg",
            //lenke: "https://open.spotify.com/",
            //lenketekst: "Hør på Spotify",
        },
        23: {
            tittel: "Gooood morning vennen, lille julaften allerede tiden går fort!",
            tekst: "takk for den koselige dagen i går. Dagene blir bedre med deg, takk for at du lyser opp dagene med glede og kjerlighet. Hvordan skal jeg klare meg langt vekke fra deg:/ vi får møtes ofte i en fei😂",
            //bilde: "bilder/eksempel-gave.svg",
            //lenke: "https://open.spotify.com/",
            //lenketekst: "Hør på Spotify",
        },
        24: {
            tittel: "God jul! Plutselig var det julaften igjen, tusen takk for et fint år ilag❤️ Kunne ikke vært noen bedre person å tilbringe året med enn deg❤️",
            tekst: "Håper julaften feiringå blir bra på Forsand, gleder meg til når vi skal feire julaften ilag❤️ og for å avslutte årets julekalender kommer det du var så giret på det du egentlig ikke skulle sett før nå😂 Denne fikk meg til å tenke på deg🥰",
            //bilde: "bilder/eksempel-gave.svg",
            lenke: "https://open.spotify.com/track/0T5iIrXA4p5GsubkhuBIKV?si=unaNsXciRGuTAVh7ScUEgA&utm_source=copy-link",
            lenketekst: "Får virkelig tankene på fremtiden ilag",
        },
        
    },
};
