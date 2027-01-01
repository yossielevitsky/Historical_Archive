/**
 * Jewish Antwerp Historical Archive
 * Interactive Historical Map of Jewish Heide, Kalmthout
 * Street network and railway geometry projected directly from real OpenStreetMap
 * WGS84 coordinates (true 1:1 North-up projection, cos(51.37 deg) scaled).
 * Cartographic base data: © OpenStreetMap contributors (ODbL).
 */

document.addEventListener('DOMContentLoaded', () => {
    const mount = document.getElementById('heide-interactive-map');
    if (!mount) return;

    const lang = document.documentElement.lang || 'en';
    const isSubLang = window.location.pathname.includes('/nl/') ||
                      window.location.pathname.includes('/fr/') ||
                      window.location.pathname.includes('/he/') ||
                      ['nl', 'fr', 'he'].includes(lang);
    const imgBase = isSubLang ? '../../images/' : '../images/';

    // True-scale WGS84 projected street & rail layers for Heide, Kalmthout
    // Viewport: lat 51.3612..51.3782 N, lon 4.44865..4.48495 E (640 x 480, ~2.52 km x 1.89 km)
    const osmLayers = {
        minor: "M 141 570 L 73 527 L 17 492 L 11 471 M 218 510 L 196 550 L 185 569 M 252 528 L 247 525 M 230 516 L 230 513 L 220 475 L 220 472 L 220 469 L 235 441 M 278 463 L 244 447 L 235 441 M 200 380 L 200 378 L 200 377 L 201 376 L 204 367 M 305 101 L 305 101 L 306 101 L 307 101 M 231 187 L 232 185 L 262 97 M 258 206 L 256 204 L 231 187 L 210 173 L 182 154 L 176 150 L 150 132 L 136 124 M 365 75 L 367 48 L 367 47 M 389 33 L 386 68 M 365 47 L 364 48 L 341 58 M 332 -13 L 344 -18 L 352 -19 L 356 -20 L 392 -29 L 404 -33 M 112 107 L 157 80 L 190 61 L 197 57 M 846 27 L 711 -9 L 707 -9 L 703 -9 L 673 -1 L 671 12 L 670 19 L 667 24 L 666 27 L 666 30 L 669 47 L 668 49 L 667 51 L 666 53 L 662 54 L 616 68 M 547 -46 L 548 -45 L 548 -45 L 561 -21 L 572 -2 L 572 -1 L 573 0 L 584 18 L 589 26 M 569 418 L 568 418 L 519 441 M 585 452 L 584 453 L 559 460 L 531 467 M 559 460 L 580 507 L 600 552 M 62 571 L -22 514 M -22 514 L 7 471 M 7 471 L -9 469 M -9 469 L -9 466 L -16 458 L -19 453 L -20 447 L -19 443 M 332 -13 L 330 5 L 329 12 L 328 18 M 356 -20 L 358 -11 L 359 -6 L 363 1 L 371 17 L 371 18 M 371 18 L 371 19 L 370 19 L 364 21 L 361 22 L 360 23 L 359 24 L 359 26 L 358 27 L 358 28 L 356 29 L 354 30 L 334 37 M 341 83 L 341 58 L 341 55 L 334 37 L 330 28 L 330 26 L 330 25 L 331 19 L 331 17 L 332 16 L 332 15 L 333 15 L 351 6 M 330 87 L 341 83 L 344 82 L 365 75 L 386 68 L 432 53 L 435 52 L 436 52 L 437 53 L 438 53 M 367 41 L 369 39 L 376 37 L 389 33 M 469 -26 L 471 -24 L 471 -24 L 477 -11 L 487 29 L 504 49 L 506 51 L 526 66 M 404 141 L 405 142 L 440 154 L 477 168 M 483 163 L 536 123 L 540 120 L 543 116 L 550 106 M 452 95 L 436 91 L 427 87 L 425 86 M 487 29 L 482 35 L 460 64 L 459 67 L 452 95 M 526 66 L 519 75 L 518 76 L 517 77 L 511 79 L 509 81 L 507 82 L 469 125 L 468 125 L 467 125 L 447 117 L 445 116 M 448 245 L 446 247 L 430 253 L 370 278 L 346 288 M 429 204 L 524 256 L 527 263 M 354 268 L 313 240 L 270 211 M 263 241 L 307 255 M 509 81 L 531 99 M 589 26 L 564 46 L 559 50 M 235 441 L 234 439 L 224 411 L 224 410 M 178 264 L 196 288 L 201 296 L 204 302 L 207 309 L 209 317 L 209 321 L 209 325 L 209 329 L 208 333 L 208 336 L 207 338 L 206 340 M 178 264 L 180 262 M 212 342 L 209 341 L 209 341 L 206 340 M 134 -88 L 135 -85 L 151 -59 L 161 -42 L 163 -39 L 200 4 L 210 14 L 218 24 L 231 37 M 197 57 L 203 54 L 231 37 M 231 37 L 245 29 L 259 21 L 303 -1 L 326 -11 M 526 66 L 540 78 L 547 83 M 574 101 L 582 105 L 585 108 L 587 110 L 672 220 M 559 91 L 563 83 M 615 69 L 628 90 L 658 125 L 706 181 L 719 190 L 732 196 M 445 116 L 441 114 M 212 342 L 217 328 L 220 321 L 222 313 L 228 297 M 149 547 L 156 527 L 157 524 L 158 520 L 171 483 L 188 434 L 201 394 M 519 441 L 483 366 L 463 322 M 358 431 L 364 435 M 358 431 L 354 430 M 434 581 L 397 506 M 510 577 L 509 575 L 502 562 L 467 485 M 375 350 L 375 373 L 376 375 L 389 402 L 432 496 M 352 136 L 397 154 L 399 155 M 257 367 L 258 368 L 258 368 L 263 381 L 265 386 L 266 388 M 519 441 L 531 467 M 542 569 L 499 476 L 432 332 M 87 394 L 83 407 L 83 410 L 84 413 L 94 437 M 180 262 L 205 244 L 220 233 M 254 413 L 252 408 L 250 407 L 244 405 M 111 -78 L 120 -55 L 108 -35 L 93 -14 M 164 35 L 170 27 L 171 26 L 170 24 L 169 23 L 122 -25 L 108 -35 M 363 260 L 370 278 L 386 311 L 388 314 M 421 230 L 430 253 L 449 292 M 445 116 L 449 108 M 504 49 L 477 81 M 450 104 L 452 95 M 201 394 L 201 393 L 201 392 L 200 391 L 199 391 L 198 391 L 197 391 L 192 393 M 166 366 L 166 365 L 170 355 L 177 332 L 177 331 M 214 124 L 235 82 M 138 317 L 146 293 L 150 286 L 157 281 L 178 264 M 387 184 L 293 140 M 171 483 L 130 461 L 94 440 L 92 437 M 233 280 L 230 277 L 227 274 L 216 260 L 205 244 M 157 524 L 94 488 L 61 469 L 55 453 M 40 371 L -17 338 L -82 302 M -17 438 L -15 435 L -13 431 L -12 426 L -11 421 L -11 416 L -11 411 L -14 406 L -16 403 L -19 401 L -22 400 L -27 399 L -30 398 L -34 395 L -75 315 L -78 310 L -82 302 L -90 287 L -90 285 L -90 283 L -89 281 M 162 238 L 171 251 L 180 262 M -22 400 L -20 398 L 15 383 L 38 372 L 40 371 L 41 369 L 55 330 M 373 218 L 328 194 M 104 346 L 116 310 L 129 269 L 134 261 L 140 255 L 162 238 M 104 346 L 95 371 L 87 394 M 278 188 L 322 214 L 365 240 M 116 310 L 127 314 L 138 317 L 166 327 L 177 331 M 293 140 L 307 101 M 149 412 L 135 418 L 94 437 L 92 437 L 55 453 L 40 460 L 17 470 L 14 471 L 11 471 L 7 471 M 237 310 L 279 337 L 280 338 M 87 394 L 18 426 L -13 441 L -16 442 L -19 443 M 0 33 L -1 32 M 73 527 L 83 510 L 94 488 M 178 540 L 196 550 M 432 496 L 397 506 M 432 496 L 467 572 M 255 532 L 253 531 L 252 528 M 397 506 L 371 450 M 330 416 L 341 387 M 244 405 L 246 401 L 247 396 L 248 396 L 255 393 M 244 405 L 244 407 L 239 405 L 237 405 L 229 408 L 224 410 M 224 410 L 220 397 M 230 516 L 218 510 M 218 510 L 177 486 M 326 -11 L 328 -12 L 329 -12 L 331 -13 L 332 -13 M 307 101 L 308 101 L 326 104 L 352 108 L 355 108 L 360 108 L 378 105 L 394 103 L 398 101 L 401 99 L 405 97 L 408 94 L 410 93 L 421 89 L 422 89 L 423 90 M 328 194 L 283 169 M 8 38 L 4 35 L 2 34 L 0 33 M 29 51 L 27 50 L 24 48 L 21 46 L 18 44 L 18 44 L 16 43 L 12 40 L 12 40 L 9 38 L 8 38 M 220 233 L 252 210 L 257 211 M 202 207 L 228 189 L 231 187 M 194 215 L 202 207 M 220 233 L 202 207 M 589 26 L 615 69 M 477 168 L 486 172 L 626 223 L 628 230 M 570 78 L 573 78 L 595 75 L 602 73 L 613 70 L 615 69 M 467 485 L 401 342 L 388 316 L 388 314 M 467 485 L 432 496 M 371 450 L 364 435 M 364 435 L 363 433 L 362 430 L 361 429 L 359 430 L 358 431 M 245 524 L 234 518 L 230 516 M 266 388 L 271 399 M 228 297 L 233 282 L 233 280 L 257 211 L 258 206 M 463 322 L 432 332 L 401 342 L 375 350 M 463 322 L 449 292 M 389 33 L 392 32 L 432 18 M 432 18 L 450 13 L 451 13 L 452 13 L 453 14 M 192 393 L 189 395 L 184 396 M 184 396 L 173 402 L 159 408 L 149 412 M 220 397 L 216 388 L 216 387 L 215 385 M 155 551 L 163 528 L 177 486 L 186 461 L 202 415 L 203 413 L 208 402 M 616 68 L 615 69 M 303 -1 L 317 31 M 15 383 L 0 370 M 326 104 L 325 88 M 209 325 L 217 328 M 206 340 L 177 331 M 204 367 L 204 366 L 208 356 L 209 353 L 212 343 L 212 342 M -9 469 L -44 466 M 367 47 L 367 46 L 368 42 L 367 41 L 366 40 L 366 41 L 365 41 L 364 42 L 364 43 L 365 46 L 365 47 L 367 47 M 563 83 L 565 81 L 567 80 L 570 78 M 547 83 L 559 91 M 559 91 L 574 101 M 550 106 L 556 97 L 559 91 M 247 525 L 245 524 M 162 238 L 189 218 L 194 215 M 165 367 L 166 366 M 354 430 L 330 416 M 531 467 L 574 561 M 531 467 L 499 476 L 467 485 M 477 168 L 483 163 M 112 107 L 107 104 L 90 92 M 90 92 L 69 78 L 38 57 L 34 54 L 31 52 L 29 51 M 136 124 L 118 111 L 112 107 M 260 426 L 258 423 L 254 413 M 421 626 L 286 550 L 255 532",
        highlight: "M 197 57 L 203 61 L 235 82 L 251 95 L 262 97 L 285 100 L 290 100 L 294 99 L 302 100 M 378 208 L 405 222 M 359 256 L 361 256 L 363 254 L 405 222 M 531 333 L 544 362 L 556 390 M 501 273 L 501 274 L 515 303 L 516 304 L 531 333 M 198 365 L 195 373 L 195 374 M 198 365 L 203 367 L 204 367 M 198 365 L 184 360 L 181 359 L 170 355 M 492 206 L 490 206 L 487 204 L 483 202 L 473 196 L 453 186 M 135 15 L 104 54 M 194 377 L 194 379 L 194 380 L 191 389 L 191 390 L 191 392 L 192 393 M 274 359 L 273 357 L 273 356 L 280 338 L 292 300 L 307 255 L 313 240 L 322 214 L 328 194 M 585 452 L 594 471 L 609 502 L 618 522 L 629 545 M 571 422 L 578 436 L 585 452 M 556 390 L 569 418 L 571 422 M 75 -29 L 91 -18 L 93 -14 M 93 -14 L 135 15 L 160 32 L 164 35 L 192 54 L 197 57 M 405 222 L 421 230 L 448 245 L 498 271 L 501 273 M 405 222 L 429 204 L 453 186 L 472 172 L 477 168 M 160 32 L 131 59 M 181 359 L 178 368 L 177 371 M 302 100 L 302 100 L 304 101 L 305 101 M 195 374 L 194 377",
        tertiary: "M 104 346 L 55 330 L 24 318 L -88 282 L -89 281 M 200 380 L 202 382 L 203 384 L 204 385 L 205 385 M 328 336 L 332 334 L 348 328 M 205 385 L 207 386 L 208 386 L 209 386 L 210 386 L 211 386 L 212 386 M 165 367 L 177 371 L 194 377 M 348 328 L 388 314 M 274 359 L 276 358 L 321 338 L 328 336 M 215 385 L 217 384 L 230 378 L 256 367 L 257 367 L 261 365 L 274 359 M 628 230 L 645 225 L 672 220 L 697 216 M 449 292 L 501 273 L 524 265 L 527 263 L 560 252 L 565 251 L 628 230 M 127 354 L 115 350 L 104 346 M 165 367 L 146 360 L 137 357 L 133 356 L 127 354 M 194 377 L 197 378 L 200 380 M 212 386 L 213 386 L 214 385 L 215 385 M 388 314 L 398 310 L 401 309 L 426 300 L 428 299 L 449 292",
        major: "M 425 86 L 423 90 M 423 90 L 421 96 L 404 141 L 403 143 L 399 155 M 399 155 L 387 184 L 378 208 M 302 400 L 313 374 L 315 368 L 323 348 L 325 342 M -9 54 L -8 53 L -7 51 L -5 48 L -4 46 L -3 44 L -2 43 L -2 42 L -1 40 M 6 15 L 5 17 L 3 20 L 2 23 L 1 27 L -1 32 L -2 34 L -3 37 L -3 39 L -4 41 L -4 42 L -6 47 L -7 49 L -9 53 L -9 54 M -1 40 L -1 38 L 0 33 L 1 30 L 4 24 L 5 20 L 6 17 L 6 15 M 302 400 L 300 406 M 285 443 L 278 463 L 253 525 L 252 528 M 464 -62 L 464 -45 L 462 -33 L 462 -29 L 462 -28 L 461 -25 L 461 -22 L 458 -1 L 457 3 L 455 10 L 453 14 L 452 17 L 450 22 L 438 53 L 436 57 L 428 78 L 425 86 M 378 208 L 373 218 M 373 218 L 365 240 L 359 256 L 354 268 L 346 288 L 329 332 L 328 336 M 252 528 L 248 537 M 248 537 L 230 584 L 228 589 L 226 593 M 8 10 L 33 -54 M -10 56 L -9 54 M 6 15 L 8 10 M 328 336 L 325 342 M 300 406 L 291 429 L 285 443 M -28 106 L -20 84 L -13 66 L -10 56",
        rail: "M 325 -174 L 329 -65 L 329 -55 L 330 -49 L 330 -39 L 330 -33 L 330 -26 L 330 -25 L 330 -23 L 329 -17 L 329 -12 L 329 -8 L 328 -1 L 328 0 L 327 8 L 327 15 L 325 24 L 324 31 L 322 40 L 321 47 L 319 56 L 317 62 L 315 71 L 313 78 L 310 86 L 308 93 L 305 101 L 219 354 L 208 386 L 201 409 L 80 764 M 79 763 L 200 409 L 207 386 L 218 353 L 304 101 L 307 92 L 309 86 L 312 77 L 314 71 L 316 62 L 318 55 L 320 47 L 321 40 L 323 31 L 324 24 L 326 15 L 326 8 L 327 0 L 327 -1 L 328 -8 L 328 -12 L 328 -17 L 329 -23 L 329 -25 L 329 -26 L 329 -33 L 329 -39 L 329 -49 L 328 -55 L 328 -65 L 324 -174"
    };

    const ui = {
        en: {
            all: 'All Sites',
            religious: 'Synagogue & Yeshiva',
            hospitality: 'Hotels & Pensions',
            community: 'Homes & Transport',
            legendVerified: 'Verified exact address / landmark',
            legendApprox: 'Verified street or estate; exact plot/number uncertain',
            footnote: 'True-scale street layout oriented North, projected from OpenStreetMap data (© OpenStreetMap contributors). Exact addresses are explicitly distinguished from streets and unbuilt plots still under verification.',
            period: 'Period of significance',
            address: 'Historical address',
            sources: 'Sources',
            openOsm: 'View verified coordinates on OpenStreetMap',
            precisionExact: 'Verified exact location',
            precisionStreet: 'Street verified; exact house number under research',
            precisionPlot: 'Approximate historical plot (unbuilt)'
        },
        nl: {
            all: 'Alle locaties',
            religious: 'Synagoge & Jesjiva',
            hospitality: 'Hotels & Pensions',
            community: 'Woningen & Spoorweg',
            legendVerified: 'Geverifieerd exact adres / herkenningspunt',
            legendApprox: 'Straat of domein bevestigd; exact nummer/perceel onzeker',
            footnote: 'Stratenplan op ware schaal (noordgericht), geprojecteerd op basis van OpenStreetMap-gegevens (© OpenStreetMap-bijdragers). Geverifieerde adressen worden uitdrukkelijk onderscheiden van straten waar het exacte nummer nog wordt onderzocht.',
            period: 'Periode van belang',
            address: 'Historisch adres',
            sources: 'Bronnen',
            openOsm: 'Bekijk geverifieerde coördinaten op OpenStreetMap',
            precisionExact: 'Exacte locatie geverifieerd',
            precisionStreet: 'Straat bevestigd; exact huisnummer in onderzoek',
            precisionPlot: 'Benaderend historisch perceel (niet voltooid)'
        },
        he: {
            all: 'כל האתרים',
            religious: 'בית הכנסת והישיבה',
            hospitality: 'מלונות ופנסיונים',
            community: 'בתים ורכבת',
            legendVerified: 'כתובת מדויקת / אתר מאומת',
            legendApprox: 'רחוב או אחוזה מאומתים; מספר בית/מגרש מדויק בבדיקה',
            footnote: 'מפת רחובות מדויקת בקנה מידה אמיתי ומכוונת לצפון על בסיס נתוני OpenStreetMap (© תורמי OpenStreetMap). כתובות מאומתות מובחנות במפורש מאתרים שבהם רק הרחוב מתועד.',
            period: 'תקופת פעילות',
            address: 'כתובת היסטורית',
            sources: 'מקורות',
            openOsm: 'צפה בקואורדינטות מאומתות ב-OpenStreetMap',
            precisionExact: 'מיקום מדויק מאומת',
            precisionStreet: 'רחוב מאומת; מספר בית מדויק במחקר',
            precisionPlot: 'מגרש היסטורי משוער (לא נבנה)'
        },
        fr: {
            all: 'Tous les sites',
            religious: 'Synagogue & Yeshiva',
            hospitality: 'Hôtels & Pensions',
            community: 'Maisons & Gare',
            legendVerified: 'Adresse exacte / repère vérifié',
            legendApprox: 'Rue ou domaine vérifié ; numéro/parcelle exact incertain',
            footnote: 'Plan des rues à l’échelle réelle orienté au nord, projeté à partir des données OpenStreetMap (© contributeurs OpenStreetMap). Les adresses vérifiées sont distinguées des emplacements approximatifs.',
            period: 'Période d’importance',
            address: 'Adresse historique',
            sources: 'Sources',
            openOsm: 'Voir les coordonnées vérifiées sur OpenStreetMap',
            precisionExact: 'Emplacement exact vérifié',
            precisionStreet: 'Rue vérifiée ; numéro exact en cours de recherche',
            precisionPlot: 'Parcelle historique approximative (inachevée)'
        }
    };

    const t = ui[lang] || ui.en;

    const locations = [
        {
            num: 1,
            id: 'synagogue',
            category: 'religious',
            precision: 'exact',
            x: 314,
            y: 253,
            coords: { lat: 51.369236, lon: 4.466430 },
            name: {
                en: 'Heide Synagogue',
                nl: 'Synagoge van Heide',
                he: 'בית הכנסת של היידה',
                fr: 'Synagogue de Heide'
            },
            address: 'Leopoldstraat 58, 2920 Kalmthout (Heide)',
            period: '1927–1929 (built & inaugurated); protected monument since 2007',
            desc: {
                en: 'Belgium’s only surviving rural synagogue built outside a major city. Designed by local architect Jan Frans Beirens and financed primarily by diamond merchant Mendel Kornreich alongside eight co-founders. Preserved and being restored by VZW Synagoge Heide.',
                nl: 'De enige bewaard gebleven plattelandssynagoge van België buiten een grote stad. Ontworpen door architect Jan Frans Beirens en vooral gefinancierd door diamantair Mendel Kornreich en acht mede-oprichters. Beschermd monument (2007), bewaard door vzw Synagoge Heide.',
                he: 'בית הכנסת הכפרי היחיד ששרד בבלגיה מחוץ לערים הגדולות. תוכנן בידי האדריכל יאן פראנס בירנס ומומן בעיקר על ידי סוחר היהלומים מנדל קורנרייך ושמונה שותפים. מוגן כאנדרטה משנת 2007 ומשוקם בידי עמותת VZW Synagoge Heide.',
                fr: 'La seule synagogue rurale de Belgique conservée hors d’une grande ville. Conçue par l’architecte Jan Frans Beirens et financée principalement par Mendel Kornreich et huit cofondateurs. Monument protégé depuis 2007.'
            },
            photos: [
                { src: imgBase + 'old-heide-synagogue.jpeg', caption: 'Historical view of Heide Synagogue (c. 1928–1930s)' },
                { src: imgBase + 'synagoge_heide_kalmthout.jpeg', caption: 'Heide Synagogue facade (© Marleen Van Landeghem)' }
            ],
            sources: 'VZW Synagoge Heide (synagogeheide.be); Flemish Inventory of Immovable Heritage; Marleen Van Landeghem.'
        },
        {
            num: 2,
            id: 'planned-campus',
            category: 'religious',
            precision: 'plot',
            x: 268,
            y: 265,
            coords: null,
            name: {
                en: 'Planned Yeshivat Eitz Chaim Campus (1936–1938)',
                nl: 'Geplande Jesjiva-campus Ets Chajiem (1936–1938)',
                he: 'מגרש קמפוס ישיבת עץ חיים המתוכנן (1936–1938)',
                fr: 'Campus projeté de la Yeshiva Ets Chaim (1936–1938)'
            },
            address: 'Plot between Leopoldstraat and the Antwerp–Roosendaal railway line (approximate position)',
            period: '1936 (building permit) – 1938 (cornerstone laid) – 1940 (halted by WWII)',
            desc: {
                en: 'As enrollment rose to approximately 120–140 students, Yeshivat Eitz Chaim commissioned architects Ratzersdorfer-Hornick to design a permanent campus on land between Leopoldstraat and the railway line. Kalmthout granted a building permit in 1936 and the foundation stone was laid in 1938, but the May 1940 German invasion permanently halted construction.',
                nl: 'Toen het leerlingenaantal steeg tot circa 120 à 140 studenten, liet Jesjiva Ets Chajiem een eigen complex ontwerpen door architecten Ratzersdorfer-Hornick tussen de Leopoldstraat en de spoorlijn. De bouwvergunning volgde in 1936 en de eerste steen in 1938, maar de Duitse inval van mei 1940 legde de bouw definitief stil.',
                he: 'עם גידול מספר התלמידים ל-120–140 בקירוב, תוכנן קמפוס קבוע בידי האדריכלים רצסדורפר-הורניק בין רחוב לאופולד למסילת הרכבת. היתר בנייה ניתן ב-1936 ואבן פינה הונחה ב-1938, אך הפלישה הגרמנית במאי 1940 עצרה את הבנייה לצמיתות.',
                fr: 'Face à l’essor des effectifs (120 à 140 élèves), les architectes Ratzersdorfer-Hornick conçurent un campus entre la Leopoldstraat et la voie ferrée. Permis accordé en 1936, première pierre posée en 1938 ; travaux interrompus par l’invasion de mai 1940.'
            },
            photos: [
                { src: imgBase + '1938. yeshiva heide.PNG', caption: 'Yeshivat Eitz Chaim students in Heide, 1938' }
            ],
            sources: 'VZW Synagoge Heide; Kalmthout municipal building permit records (1936) cited in regional heritage histories.'
        },
        {
            num: 3,
            id: 'wachstock',
            category: 'religious',
            precision: 'street',
            x: 425,
            y: 202,
            coords: null,
            name: {
                en: 'Shaul Wachstock’s House (First Yeshiva & Early Prayers)',
                nl: 'Woning van Shaul Wachstock (Eerste Jesjiva & Gebedsdiensten)',
                he: 'בית שאול ווכשטוק (ראשית הישיבה והתפילות)',
                fr: 'Maison de Shaul Wachstock (Premiers cours et prières)'
            },
            address: 'Thillostraat, Heide (exact house number not yet verified)',
            period: 'Late 1920s – August 1929',
            desc: {
                en: 'Early Jewish prayer gatherings prior to the synagogue’s completion and the very first Talmudic classes of Yeshivat Eitz Chaim in August 1929 were hosted in Shaul Wachstock’s house on Thillostraat before the yeshiva expanded to Heidestatiestraat.',
                nl: 'Vroege Joodse gebedsdiensten vóór de bouw van de synagoge en de allereerste lessen van Jesjiva Ets Chajiem in augustus 1929 vonden plaats in de woning van Shaul Wachstock aan de Thillostraat, voordat de school uitbreidde naar de Heidestatiestraat.',
                he: 'מנייני תפילה מוקדמים לפני חנוכת בית הכנסת והשיעורים הראשונים של ישיבת עץ חיים באוגוסט 1929 התקיימו בביתו של שאול ווכשטוק ברחוב טילוסטראט, לפני שהישיבה התרחבה לרחוב היידסטאטיסטראט.',
                fr: 'Les premières prières avant l’ouverture de la synagogue ainsi que les premiers cours de la yeshiva Ets Chaim en août 1929 se tinrent chez Shaul Wachstock, Thillostraat.'
            },
            photos: [],
            sources: 'VZW Synagoge Heide; regional history of Kalmthout and Yeshivat Eitz Chaim.'
        },
        {
            num: 4,
            id: 'hotel-station',
            category: 'hospitality',
            precision: 'street',
            x: 238,
            y: 368,
            coords: null,
            name: {
                en: 'Hotel de la Station (Yeshiva Quarters & Hospitality)',
                nl: 'Hotel de la Station (Huisvesting Jesjiva & Hotel)',
                he: 'מלון דה לה סטסיון (מעונות ולימודי הישיבה)',
                fr: 'Hôtel de la Station (Logement de la Yeshiva)'
            },
            address: 'Heidestatiestraat, opposite Heide Railway Station (exact plot under research)',
            period: '1930s',
            desc: {
                en: 'Located directly across from Heide Railway Station along Heidestatiestraat, Hotel de la Station served as student accommodation and study rooms for Yeshivat Eitz Chaim as the academy grew in the 1930s.',
                nl: 'Gelegen tegenover het station van Heide aan de Heidestatiestraat. Hotel de la Station deed in de jaren 1930 dienst als verblijf- en lesruimte voor de groeiende studentenpopulatie van Jesjiva Ets Chajiem.',
                he: 'שכן מול תחנת הרכבת של היידה ברחוב היידסטאטיסטראט, ושימש בשנות ה-30 למגורים ולכיתות לימוד עבור תלמידי ישיבת עץ חיים עם התרחבות המוסד.',
                fr: 'Situé face à la gare de Heide sur la Heidestatiestraat, l’Hôtel de la Station accueillit les élèves et les cours de la yeshiva Ets Chaim durant les années 1930.'
            },
            photos: [],
            sources: 'VZW Synagoge Heide; BinKalmthout local heritage archive.'
        },
        {
            num: 5,
            id: 'hotel-meyer',
            category: 'hospitality',
            precision: 'street',
            x: 274,
            y: 354,
            coords: null,
            name: {
                en: 'Hotel Meyer (Early Yeshiva Quarters & Resort Hotel)',
                nl: 'Hotel Meyer (Vroege Jesjiva-huisvesting & Hotel)',
                he: 'מלון מאייר (מגורי ישיבה מוקדמים ומלון נופש)',
                fr: 'Hôtel Meyer (Premiers locaux de la Yeshiva)'
            },
            address: 'Heidestatiestraat, Heide (established c. 1912; exact house number under research)',
            period: 'c. 1912 – 1930s',
            desc: {
                en: 'Established around 1912 by F.W. Meyer-Blanckaert along Heidestatiestraat, Hotel Meyer became one of the primary buildings rented to house and teach students of Yeshivat Eitz Chaim after it outgrew Shaul Wachstock’s home.',
                nl: 'Opgericht rond 1912 door F.W. Meyer-Blanckaert aan de Heidestatiestraat. Hotel Meyer werd een van de voornaamste panden waar de studenten van Jesjiva Ets Chajiem werden gehuisvest nadat de woning van Wachstock te klein werd.',
                he: 'נוסד בסביבות 1912 בידי פ.וו. מאייר-בלנקארט ברחוב היידסטאטיסטראט, ושימש אחד המבנים העיקריים למגורי ולימודי תלמידי ישיבת עץ חיים לאחר שבית ווכשטוק צר מלהכילם.',
                fr: 'Fondé vers 1912 par F.W. Meyer-Blanckaert sur la Heidestatiestraat, l’Hôtel Meyer hébergea les élèves et les classes de la yeshiva après le départ de la maison Wachstock.'
            },
            photos: [],
            sources: 'BinKalmthout local archive; VZW Synagoge Heide.'
        },
        {
            num: 6,
            id: 'nid-aiglons',
            category: 'hospitality',
            precision: 'street',
            x: 346,
            y: 326,
            coords: null,
            name: {
                en: 'Le Nid d’Aiglons / Kapelhof Estate',
                nl: 'Le Nid d’Aiglons / Landgoed Kapelhof',
                he: 'לה ני ד׳איגלון / אחוזת קאפלהוף',
                fr: 'Le Nid d’Aiglons / Domaine Kapelhof'
            },
            address: 'Kapellensteenweg, near Beauvoislaan & Drie Boomkenskapel, Heide',
            period: '1930s – World War II',
            desc: {
                en: 'Located on the former Van Damme estate (Kapelhof) near Kapellensteenweg and the Drie Boomkenskapel. Known as a French-language boarding school (École Nouvelle), local historical documentation also records that a portion of the Yeshivat Eitz Chaim boarding quarters was housed on the estate, and that it sheltered children during WWII.',
                nl: 'Gelegen op het voormalige landgoed Kapelhof (familie Van Damme) nabij de Kapellensteenweg en het Drie Boomkenskapelleke. Bekend als Franstalig internaat (École Nouvelle); lokale historische bronnen vermelden tevens dat een deel van het internaat van Jesjiva Ets Chajiem er was ondergebracht en dat het tijdens WO II onderdak bood aan kinderen.',
                he: 'שכן באחוזת קאפלהוף לשעבר (משפחת ואן דאמה) סמוך לקאפלנשטיינווג ולקפלת שלושת העצים. שימש כפנימייה צרפתית, ומקורות מקומיים מתעדים כי חלק מפנימיית ישיבת עץ חיים התאכסן במקום, וכן כי שימש מחסה לילדים במלחמת העולם השנייה.',
                fr: 'Situé sur l’ancien domaine Kapelhof (famille Van Damme) près de la Kapellensteenweg et de la chapelle Drie Boomkens. Internat francophone (École Nouvelle) ayant également hébergé une partie des pensionnaires de la yeshiva et abrité des enfants durant la guerre.'
            },
            photos: [],
            sources: 'BinKalmthout; Joods Actueel; regional heritage records of Kalmthout.'
        },
        {
            num: 7,
            id: 'heide-station',
            category: 'community',
            precision: 'exact',
            x: 210,
            y: 379,
            coords: { lat: 51.36479, lon: 4.46057 },
            name: {
                en: 'Heide Railway Station',
                nl: 'Station Heide',
                he: 'תחנת הרכבת היידה',
                fr: 'Gare de Heide'
            },
            address: 'Heidestatieplein, Heide, Kalmthout',
            period: 'Late 19th century – present',
            desc: {
                en: 'The vital rail link on Line 12 (Antwerp–Roosendaal) that transformed Heide into an accessible Jewish summer resort and commuter enclave. Jewish diamond merchants commuted daily to Antwerp while their families spent the summer months in the pine forests.',
                nl: 'De cruciale spoorverbinding op Spoorlijn 12 (Antwerpen–Roosendaal) die van Heide een bereikbaar Joods zomerverblijf en woonoord maakte. Joodse diamantairs pendelden dagelijks naar Antwerpen terwijl hun gezinnen de zomer doorbrachten in de dennenbossen.',
                he: 'קו הרכבת החיוני (קו 12, אנטוורפן–רוסנדאל) שהפך את היידה לאתר נופש ומגורים נגיש. סוחרי יהלומים נסעו מדי יום לעבודה באנטוורפן בעוד משפחותיהם שהו בקיץ ביערות האורנים.',
                fr: 'Liaison ferroviaire essentielle sur la ligne 12 (Anvers–Roosendaal) qui permit aux diamantaires juifs de faire la navette quotidienne vers Anvers tandis que leurs familles passaient l’été à Heide.'
            },
            photos: [],
            sources: 'Daisy Lieberman memoir (Jewish Antwerp Historical Archive); VZW Synagoge Heide; OpenStreetMap.'
        },
        {
            num: 8,
            id: 'pension-brunner',
            category: 'hospitality',
            precision: 'street',
            x: 377,
            y: 214,
            coords: null,
            name: {
                en: 'Pension Brunner & Acaciahof (Kosher Pensions)',
                nl: 'Pension Brunner & Acaciahof (Koosjere pensions)',
                he: 'פנסיון ברונר ואקאציהוף (פנסיונים כשרים)',
                fr: 'Pension Brunner & Acaciahof (Pensions cacher)'
            },
            address: 'Kapellensteenweg (corner Rodeweg / Diesterweg area), Heide',
            period: '1920s – 1940',
            desc: {
                en: 'Among the best-known kosher boarding houses serving Orthodox holidaymakers in Heide. Operated under rabbinical supervision; historical documentation connects Acaciahof with both the Mangel/Luftig family and the Brunner-Hollander family (Rifka Hollander and Baruch Brunner), who later expanded Pension Brunner on Kapellensteenweg.',
                nl: 'Tot de bekendste koosjere pensions voor orthodoxe vakantiegangers in Heide, uitgebaat onder rabbinaal toezicht. Historische bronnen verbinden het Acaciahof met de families Mangel/Luftig en Brunner-Hollander (Rifka Hollander en Baruch Brunner), die later Pension Brunner aan de Kapellensteenweg uitbouwden.',
                he: 'מן הפנסיונים הכשרים הידועים בהיידה שפעלו תחת השגחה רבנית. תיעוד מקומי קושר את אקאציהוף למשפחות מנגל/לופטיג ולמשפחת ברונר-הולנדר (רבקה הולנדר וברוך ברונר), שהרחיבו בהמשך את פנסיון ברונר.',
                fr: 'Parmi les pensions cacher les plus réputées de Heide sous surveillance rabbinique, liées aux familles Mangel/Luftig et Brunner-Hollander (Rifka Hollander et Baruch Brunner).'
            },
            photos: [],
            sources: 'Marleen Van Landeghem (marleenvanlandeghem.be); BinKalmthout.'
        },
        {
            num: 9,
            id: 'villa-felicie-helene',
            category: 'community',
            precision: 'street',
            x: 298,
            y: 298,
            coords: null,
            name: {
                en: 'Villa Felicie Helene (Wolfsberg, Mangel & Luftig Families)',
                nl: 'Villa Felicie Helene (Families Wolfsberg, Mangel & Luftig)',
                he: 'וילה פליסי הלן (משפחות וולפסברג, מנגל ולופטיג)',
                fr: 'Villa Felicie Helene (Familles Wolfsberg, Mangel & Luftig)'
            },
            address: 'Leopoldstraat, Heide (exact house number under research)',
            period: 'Interwar period – 1942',
            desc: {
                en: 'Hotel/villa on Leopoldstraat operated by Izak Wolfsberg and Frida Mangel (daughter of Regina Luftig). Elderly merchants Mozes Luftig (72) and Bleina Taub (67) also resided here. Members of the Wolfsberg, Mangel, and Luftig families were deported and murdered during the 1942 roundups.',
                nl: 'Hotel/villa in de Leopoldstraat, uitgebaat door Izak Wolfsberg en Frida Mangel (dochter van Regina Luftig). Ook Mozes Luftig (72) en Bleina Taub (67) verbleven hier. Leden van de families Wolfsberg, Mangel en Luftig werden bij de razzia’s van 1942 gedeporteerd en vermoord.',
                he: 'וילה ומלון ברחוב לאופולד שנוהלו בידי יצחק וולפסברג ופרידה מנגל (בתה של רגינה לופטיג). במקום התגוררו גם משה לופטיג (72) ובליינה טאוב (67). בני המשפחות גורשו ונרצחו בגל המעצרים של 1942.',
                fr: 'Villa-hôtel de la Leopoldstraat tenue par Izak Wolfsberg et Frida Mangel (fille de Regina Luftig), où résidaient également Mozes Luftig et Bleina Taub avant les déportations de 1942.'
            },
            photos: [],
            sources: 'Marleen Van Landeghem (marleenvanlandeghem.be); Heide-Kalmthout Victims Database (heide_victims.csv).'
        },
        {
            num: 10,
            id: 'villa-vinkenhof',
            category: 'community',
            precision: 'street',
            x: 255,
            y: 81,
            coords: null,
            name: {
                en: 'Villa Vinkenhof (Mendel Kornreich Residence)',
                nl: 'Villa Vinkenhof (Woning Mendel Kornreich)',
                he: 'וילה פינקנהוף (בית מנדל קורנרייך)',
                fr: 'Villa Vinkenhof (Résidence de Mendel Kornreich)'
            },
            address: 'Kinderwelzijnstraat, Heide (exact house number under research)',
            period: 'Interwar period – 1942',
            desc: {
                en: 'Residence of Polish-born diamond merchant Mendel Kornreich, the chief initiator, chair, and primary private benefactor behind the construction of the Heide Synagogue in 1927–1929. Kornreich was deported during the Holocaust at age 74.',
                nl: 'Woning van de in Polen geboren diamantair Mendel Kornreich, de voornaamste initiatiefnemer, voorzitter en financier van de synagoge van Heide (1927–1929). Kornreich werd tijdens de Holocaust op 74-jarige leeftijd gedeporteerd en vermoord.',
                he: 'ביתו של סוחר היהלומים יליד פולין מנדל קורנרייך, היוזם, היו"ר והמממן העיקרי של בניית בית הכנסת בהיידה (1927–1929). קורנרייך גורש ונרצח בשואה בגיל 74.',
                fr: 'Résidence du diamantaire Mendel Kornreich, principal initiateur et mécène de la synagogue de Heide (1927–1929), déporté et assassiné durant la Shoah à l’âge de 74 ans.'
            },
            photos: [],
            sources: 'Marleen Van Landeghem (marleenvanlandeghem.be); Heide-Kalmthout Victims Database.'
        }
    ];

    let activeCategory = 'all';
    let selectedId = 'synagogue';

    const precisionLabel = (p) => {
        if (p === 'exact') return t.precisionExact;
        if (p === 'plot') return t.precisionPlot;
        return t.precisionStreet;
    };

    function render() {
        const visible = locations.filter(l => activeCategory === 'all' || l.category === activeCategory);
        if (!visible.find(l => l.id === selectedId) && visible.length) {
            selectedId = visible[0].id;
        }
        const active = locations.find(l => l.id === selectedId) || locations[0];

        mount.innerHTML = `
            <div class="heide-map-shell">
                <div class="heide-map-toolbar">
                    <div class="heide-map-filters" role="group" aria-label="Filter map locations">
                        <button type="button" class="heide-map-filter-btn ${activeCategory === 'all' ? 'active' : ''}" data-cat="all">${t.all}</button>
                        <button type="button" class="heide-map-filter-btn ${activeCategory === 'religious' ? 'active' : ''}" data-cat="religious">${t.religious}</button>
                        <button type="button" class="heide-map-filter-btn ${activeCategory === 'hospitality' ? 'active' : ''}" data-cat="hospitality">${t.hospitality}</button>
                        <button type="button" class="heide-map-filter-btn ${activeCategory === 'community' ? 'active' : ''}" data-cat="community">${t.community}</button>
                    </div>
                    <div class="heide-map-legend">
                        <span><span class="legend-dot verified"></span>${t.legendVerified}</span>
                        <span><span class="legend-dot approximate"></span>${t.legendApprox}</span>
                    </div>
                </div>

                <div class="heide-map-grid">
                    <div class="heide-map-canvas-wrap">
                        <svg class="heide-map-svg" viewBox="0 0 640 480" role="img" aria-label="True-scale historical map of Jewish sites in Heide, Kalmthout">
                            <defs>
                                <pattern id="heideGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                                    <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(197,160,89,0.05)" stroke-width="1"/>
                                </pattern>
                                <clipPath id="heideViewport">
                                    <rect x="0" y="0" width="640" height="480"/>
                                </clipPath>
                            </defs>

                            <!-- Background & Heathland Woodland Zone (West of railway) -->
                            <rect width="640" height="480" fill="#151719"/>
                            <rect width="640" height="480" fill="url(#heideGrid)"/>
                            <g clip-path="url(#heideViewport)">
                                <path d="M 0 0 L 235 0 L 185 260 L 155 480 L 0 480 Z" fill="rgba(44, 68, 48, 0.18)"/>

                                <!-- Authentic OpenStreetMap Street & Railway Network -->
                                <!-- Minor residential streets -->
                                <path d="${osmLayers.minor}" fill="none" stroke="rgba(220,220,220,0.14)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                <!-- Tertiary connecting roads (Heidestatiestraat, Beauvoislaan, Max Temmermanlaan) -->
                                <path d="${osmLayers.tertiary}" fill="none" stroke="rgba(235,230,218,0.34)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
                                <!-- Secondary arterials (Kapellensteenweg, Putsesteenweg) -->
                                <path d="${osmLayers.major}" fill="none" stroke="rgba(240,230,210,0.44)" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
                                <!-- Highlighted Jewish-heritage streets (Leopoldstraat, Thillostraat, Kinderwelzijnstraat, Rodeweg, Acacialaan) -->
                                <path d="${osmLayers.highlight}" fill="none" stroke="rgba(197,160,89,0.58)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>

                                <!-- Antwerp - Roosendaal Railway (Line 12) -->
                                <path d="${osmLayers.rail}" fill="none" stroke="#8a7449" stroke-width="4"/>
                                <path d="${osmLayers.rail}" fill="none" stroke="#151719" stroke-width="2" stroke-dasharray="7 7"/>
                            </g>

                            <!-- Cartographic Labels placed directly along true OSM streets -->
                            <text x="16" y="42" fill="rgba(170,198,166,0.55)" font-size="11.5" font-family="Playfair Display, serif" font-style="italic">Kalmthoutse Heide</text>
                            <text x="16" y="57" fill="rgba(170,198,166,0.38)" font-size="9.5" font-family="Inter, sans-serif">(Pine Forests &amp; Heathland)</text>

                            <text x="290" y="24" fill="#b89f6d" font-size="9.5" font-family="Inter, sans-serif">↑ Kalmthout / Roosendaal</text>
                            <text x="190" y="468" fill="#b89f6d" font-size="9.5" font-family="Inter, sans-serif">↓ Antwerp (c. 20 km)</text>

                            <text x="128" y="64" fill="rgba(240,230,210,0.72)" font-size="9.5" font-family="Inter, sans-serif" transform="rotate(24 128 64)">Kinderwelzijnstraat</text>
                            <text x="319" y="232" fill="rgba(240,230,210,0.85)" font-size="9.5" font-weight="600" font-family="Inter, sans-serif" transform="rotate(-71 319 232)">Leopoldstraat</text>
                            <text x="415" y="138" fill="rgba(240,230,210,0.75)" font-size="10" font-family="Inter, sans-serif" transform="rotate(-68 415 138)">Kapellensteenweg</text>
                            <text x="430" y="183" fill="rgba(240,230,210,0.75)" font-size="9.5" font-family="Inter, sans-serif" transform="rotate(-36 430 183)">Thillostraat</text>
                            <text x="492" y="318" fill="rgba(224,224,224,0.58)" font-size="9.5" font-family="Inter, sans-serif" transform="rotate(42 492 318)">Rodeweg</text>
                            <text x="435" y="287" fill="rgba(224,224,224,0.62)" font-size="9.5" font-family="Inter, sans-serif" transform="rotate(-19 435 287)">Beauvoislaan</text>
                            <text x="235" y="396" fill="rgba(240,230,210,0.78)" font-size="9.5" font-family="Inter, sans-serif" transform="rotate(-22 235 396)">Heidestatiestraat</text>
                            <text x="64" y="352" fill="rgba(224,224,224,0.58)" font-size="9.5" font-family="Inter, sans-serif" transform="rotate(20 64 352)">Max Temmermanlaan</text>

                            <!-- Compass Rose -->
                            <g transform="translate(596, 46)">
                                <circle cx="0" cy="0" r="18" fill="rgba(21,23,25,0.82)" stroke="rgba(197,160,89,0.45)" stroke-width="1"/>
                                <path d="M 0 -11 L 4 3 L 0 0 L -4 3 Z" fill="#c5a059"/>
                                <text x="0" y="13" text-anchor="middle" fill="#c5a059" font-size="9" font-weight="600" font-family="Inter, sans-serif">N</text>
                            </g>

                            <!-- True Scale Bar (500 m = 127 px at 2520 m / 640 px) -->
                            <g transform="translate(490, 456)">
                                <line x1="0" y1="0" x2="127" y2="0" stroke="rgba(197,160,89,0.75)" stroke-width="2"/>
                                <line x1="0" y1="-4" x2="0" y2="4" stroke="rgba(197,160,89,0.75)" stroke-width="1.5"/>
                                <line x1="127" y1="-4" x2="127" y2="4" stroke="rgba(197,160,89,0.75)" stroke-width="1.5"/>
                                <text x="63" y="-6" text-anchor="middle" fill="rgba(240,230,210,0.68)" font-size="9" font-family="Inter, sans-serif">500 m</text>
                            </g>

                            <!-- Interactive Pins -->
                            ${visible.map(loc => {
                                const isSel = loc.id === active.id;
                                const isExact = loc.precision === 'exact';
                                return `
                                    <g class="map-pin-group ${isSel ? 'selected' : ''}" data-loc-id="${loc.id}" tabindex="0" role="button" aria-label="${loc.num}. ${loc.name[lang] || loc.name.en}">
                                        <circle cx="${loc.x}" cy="${loc.y}" r="22" fill="transparent"/>
                                        ${isSel ? `<circle cx="${loc.x}" cy="${loc.y}" r="19" fill="rgba(197,160,89,0.22)" stroke="#c5a059" stroke-width="1.5"/>` : ''}
                                        <circle class="map-pin-circle" cx="${loc.x}" cy="${loc.y}" r="12"
                                                fill="${isExact ? '#c5a059' : '#232629'}"
                                                stroke="${isExact ? '#ffffff' : '#c5a059'}"
                                                stroke-width="2"
                                                ${isExact ? '' : 'stroke-dasharray="4 2"'} />
                                        <text class="map-pin-label" x="${loc.x}" y="${loc.y + 4}" text-anchor="middle"
                                              fill="${isExact ? '#1a1a1a' : '#f0e6d2'}"
                                              font-size="10.5" font-weight="700" font-family="Inter, sans-serif">${loc.num}</text>
                                    </g>
                                `;
                            }).join('')}
                        </svg>
                        <div class="heide-map-footnote">${t.footnote}</div>
                    </div>

                    <div class="heide-map-panel" aria-live="polite">
                        <div class="map-detail-badge-row">
                            <span class="map-list-num">${active.num}</span>
                            <span class="map-precision-badge ${active.precision === 'exact' ? 'exact' : 'street'}">${precisionLabel(active.precision)}</span>
                        </div>
                        <h3>${active.name[lang] || active.name.en}</h3>
                        <div class="map-detail-meta">
                            <div><strong>${t.address}:</strong> ${active.address}</div>
                            <div><strong>${t.period}:</strong> ${active.period}</div>
                        </div>
                        ${active.photos.length ? `
                            <div class="map-detail-photos">
                                ${active.photos.map(ph => `
                                    <img src="${ph.src}" alt="${ph.caption}" class="lightbox-trigger" data-caption="${ph.caption}">
                                `).join('')}
                            </div>
                        ` : ''}
                        <p class="map-detail-desc">${active.desc[lang] || active.desc.en}</p>
                        ${active.coords ? `
                            <div>
                                <a href="https://www.openstreetmap.org/?mlat=${active.coords.lat}&mlon=${active.coords.lon}#map=17/${active.coords.lat}/${active.coords.lon}"
                                   target="_blank" rel="noopener noreferrer"
                                   style="color:var(--color-gold); font-size:0.86rem; text-decoration:underline;">
                                    ${t.openOsm} (${active.coords.lat.toFixed(4)}° N, ${active.coords.lon.toFixed(4)}° E) ↗
                                </a>
                            </div>
                        ` : ''}
                        <div class="map-detail-sources">
                            <strong>${t.sources}:</strong> ${active.sources}
                        </div>
                    </div>
                </div>

                <div class="heide-map-location-list">
                    ${visible.map(loc => `
                        <button type="button" class="map-list-btn ${loc.id === active.id ? 'active' : ''} ${loc.precision !== 'exact' ? 'approx-marker' : ''}" data-loc-id="${loc.id}">
                            <span class="map-list-num">${loc.num}</span>
                            <span>${loc.name[lang] || loc.name.en}</span>
                        </button>
                    `).join('')}
                </div>
            </div>
        `;

        mount.querySelectorAll('.heide-map-filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                activeCategory = btn.getAttribute('data-cat');
                render();
            });
        });

        const selectHandler = (id) => {
            selectedId = id;
            render();
        };

        mount.querySelectorAll('.map-pin-group').forEach(el => {
            el.addEventListener('click', () => selectHandler(el.getAttribute('data-loc-id')));
            el.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    selectHandler(el.getAttribute('data-loc-id'));
                }
            });
        });

        mount.querySelectorAll('.map-list-btn').forEach(btn => {
            btn.addEventListener('click', () => selectHandler(btn.getAttribute('data-loc-id')));
        });

        mount.querySelectorAll('.map-detail-photos img.lightbox-trigger').forEach(img => {
            img.addEventListener('click', () => {
                const lb = document.getElementById('lightbox');
                const lbImg = document.getElementById('lightbox-img');
                const lbCap = document.getElementById('lightbox-caption');
                if (lb && lbImg && lbCap) {
                    lb.style.display = 'block';
                    lbImg.src = img.src;
                    lbCap.textContent = img.dataset.caption || img.alt;
                    document.body.style.overflow = 'hidden';
                }
            });
        });
    }

    render();
});
