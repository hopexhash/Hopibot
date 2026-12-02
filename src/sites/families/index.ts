import type { Family } from "./kit";
import { aerden } from "./aerden";
import { ambacht } from "./ambacht";
import { atlas } from "./atlas";
import { antipode } from "./antipode";
import { brasa } from "./brasa";
import { forge } from "./forge";
import { helder } from "./helder";
import { kade } from "./kade";
import { lune } from "./lune";
import { meridiaan } from "./meridiaan";
import { noord } from "./noord";
import { obsidian } from "./obsidian";
import { ostara } from "./ostara";
import { puur } from "./puur";
import { sage } from "./sage";
import { veldwerk } from "./veldwerk";
import { zondag } from "./zondag";
import { vesper } from "./vesper";
import { velours } from "./velours";
import { pulse } from "./pulse";
import { flora } from "./flora";
import { frame } from "./frame";
import { shiro } from "./shiro";
import { torque } from "./torque";
import { ledger } from "./ledger";
import { kiosk } from "./kiosk";
import { apex } from "./apex";
import { nimbus } from "./nimbus";
import { vigor } from "./vigor";
import { cutline } from "./cutline";
import { serene } from "./serene";
import { fjord } from "./fjord";
import { ivoor } from "./ivoor";
import { aurum } from "./aurum";
import { etoile } from "./etoile";
import { skyline } from "./skyline";
import { linnen } from "./linnen";
import { monolith } from "./monolith";
import { beton } from "./beton";
import { stroom } from "./stroom";
import { maison } from "./maison";
import { voyage } from "./voyage";
import { kinetik } from "./kinetik";
import { vow } from "./vow";
import { lexis } from "./lexis";
import { snuf } from "./snuf";
import { elan } from "./elan";
import { noire } from "./noire";
import { casaverde } from "./casaverde";
import { veloce } from "./veloce";
import { aura } from "./aura";
import { atelier } from "./atelier";
import { pulseclub } from "./pulseclub";
import { haven } from "./haven";
import { brewhaus } from "./brewhaus";
import { lumiere } from "./lumiere";
import { forma } from "./forma";
import { bloom } from "./bloom";
import { vitalis } from "./vitalis";
import { nomad } from "./nomad";
import { studio09 } from "./studio09";
import { petco } from "./petco";
import { goldenhour } from "./goldenhour";
import { solaris } from "./solaris";
import { legalis } from "./legalis";
import { sweettheory } from "./sweettheory";

/**
 * The template families: the demo websites of the portfolio, as templates the website
 * builder fills with a real business's verified content. The key of a family is the key of
 * its design (src/sites/designs.ts) and the slug of its demo (/demos/<key>).
 */
export const FAMILIES: Record<string, Family> = {
  vesper,
  sage,
  kade,
  meridiaan,
  obsidian,
  forge,
  aerden,
  lune,
  helder,
  ostara,
  veldwerk,
  antipode,
  brasa,
  noord,
  ambacht,
  zondag,
  velours,
  pulse,
  atlas,
  puur,
  flora,
  frame,
  shiro,
  torque,
  ledger,
  kiosk,
  apex,
  nimbus,
  vigor,
  cutline,
  serene,
  fjord,
  ivoor,
  aurum,
  etoile,
  skyline,
  linnen,
  monolith,
  beton,
  stroom,
  maison,
  voyage,
  kinetik,
  vow,
  lexis,
  snuf,
  elan,
  noire,
  casaverde,
  veloce,
  aura,
  atelier,
  pulseclub,
  haven,
  brewhaus,
  lumiere,
  forma,
  bloom,
  vitalis,
  nomad,
  studio09,
  petco,
  goldenhour,
  solaris,
  legalis,
  sweettheory,
};

export const familyOf = (designKey: string | undefined): Family | undefined => (designKey ? FAMILIES[designKey] : undefined);
