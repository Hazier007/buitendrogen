import Link from "next/link";
﻿import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Over | Buitendrogen.be',
};

export default function Page() {
  return (
    <main className="info"><h1>Over ons</h1><article><p className="intro">De handdoeken zijn gewassen. Hang je ze nog buiten, of haal je ze straks even nat weer binnen?</p>
        <p>Met Buitendrogen.be schat je gratis hoe lang je was buiten nodig heeft. Kies je gemeente en het soort was. Je ziet meteen wat het lokale weer voor je waslijn betekent.</p>
        <h2>Wat telt mee aan de waslijn?</h2>
        <dl className="factors">{[['Wind','Een bries voert vochtige lucht tussen je kleren weg.'],['Luchtvochtigheid','Droge lucht neemt makkelijker vocht uit de stof op.'],['Warmte en zon','Temperatuur en bewolking helpen inschatten hoe snel water verdampt.']].map(([label,detail])=><div key={label}><dt>{label}</dt><dd>{detail}</dd></div>)}</dl>
        <h2>Waarom je handdoek langer nat blijft</h2>
        <p>Een dikke handdoek houdt meer water vast dan een dun hemd. Hangen ze samen buiten? Kies dan de instelling voor dikke was als je wilt weten wanneer de hele lading droog kan zijn.</p>
        <aside><strong>De droogtijd is een schatting.</strong> We gebruiken actuele weergegevens van OpenWeather voor je gemeente. Een beschutte koer krijgt minder wind dan een open tuin. Kijk ook naar de buienverwachting voor je de was ophangt.</aside>
        <h2>Wie maakt Buitendrogen.be?</h2>
        <p>Ik ben <Link href="/over-mij">Bart Deblock</Link>, de maker van Buitendrogen.be. Met <a href="https://hazier.be">Hazier</a> bouw ik gratis hulpmiddelen voor alledaagse vragen. Heb je een tip of wijkt de droogtijd bij jou sterk af? <Link href="/contact">Vertel het me</Link> of mail naar <a href="mailto:info@hazier.be">info@hazier.be</a>.</p>
        <div className="actions"><Link href="/">Bereken je droogtijd →</Link><Link href="/gids">Lees de droogtips</Link></div></article></main>
  );
}
