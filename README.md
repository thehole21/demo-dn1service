# DN1 Service

Eseguire `npm run dev` con Node 22 o successivo e aprire http://127.0.0.1:4186. Per aggiornare l'anteprima dopo modifiche eseguire `npm run build` in un secondo terminale. Nessuna dipendenza da installare.

## Vercel

Importare la radice della repository, preset Other. La configurazione in vercel.json genera le pagine in dist e utilizza la funzione api/contact.js. Il server di anteprima locale usa sempre la modalità bozza.

Per attivare l'invio diretto configurare RESEND_API_KEY e DN1_FROM (indirizzo del mittente su un dominio verificato in Resend) nelle variabili di ambiente di Vercel e ridistribuire. Il destinatario è commerciale@dn1service.it. Verificare la consegna in produzione prima di promuovere il sito. Senza configurazione o se il provider non conferma la richiesta, il modulo propone una bozza nel client di posta.

Prima della pubblicazione definitiva verificare con DN1 l'informativa privacy, la conservazione dei messaggi, la protezione antispam e l'approvazione del marchio tipografico proposto. Le foto sono rappresentazioni illustrative generate per la demo.

## Contenuti

content.js contiene i sei servizi, le sintesi dei tre articoli e il collegamento al PDF originale di settembre 2025. La brochure e il video di presentazione restano sul dominio originale. Se il sito sostituirà quello attuale, trasferire questi contenuti prima di cambiare DNS e aggiornare i collegamenti in content.js e build.js.

Controlli automatici locali con `npm test`. Nessun messaggio viene spedito dalle prove.
