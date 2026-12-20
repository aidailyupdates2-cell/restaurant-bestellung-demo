/* Zugangsdaten des Supabase-Projekts (Project Settings > API Keys).
   Der "publishable" Key ist für den Browser gedacht und darf öffentlich sein.
   Bleiben die Werte leer, speichert die Seite Bestellungen nur im jeweiligen Browser. */
window.DEMO_CONFIG = {
  supabaseUrl: 'https://jdysuzansribssumeyvy.supabase.co',
  supabaseAnonKey: 'sb_publishable_htFEyyNEBj7j2KaFch35Hg_I5FZuAxT',
  /* Demo: Bestellungen rund um die Uhr erlauben, unabhängig von den Öffnungszeiten. Für den echten Betrieb auf false setzen. */
  demoJederzeit: true,
  /* Handynummer per SMS-Code bestätigen (Supabase Auth > Phone mit Twilio). 'demo' = Code erscheint auf dem Bildschirm, keine echte SMS. false = ohne Bestätigung. */
  smsOtp: 'demo'
};
