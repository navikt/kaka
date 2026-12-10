import { SakstypeEnum } from '@app/types/sakstype';

const ORDER: SakstypeEnum[] = [
  SakstypeEnum.KLAGE,
  SakstypeEnum.OMGJØRINGSKRAV,
  SakstypeEnum.ANKE_AFTER_2027,
  SakstypeEnum.ANKE,
  SakstypeEnum.BEGJÆRING_OM_GJENOPPTAK_AFTER_2027,
  SakstypeEnum.BEGJÆRING_OM_GJENOPPTAK,
  SakstypeEnum.BEHANDLING_ETTER_TR_OPPHEVET,
  SakstypeEnum.ANKE_I_TR_AFTER_2027,
  SakstypeEnum.ANKE_I_TRYGDERETTEN,
  SakstypeEnum.BEGJÆRING_OM_GJENOPPTAK_I_TR_AFTER_2027,
  SakstypeEnum.BEGJÆRING_OM_GJENOPPTAK_I_TR,
];

export const sortSakstype = (a: SakstypeEnum, b: SakstypeEnum): number => getSakstypeOrder(a) - getSakstypeOrder(b);

const getSakstypeOrder = (sakstype: SakstypeEnum): number => {
  const index = ORDER.indexOf(sakstype);

  return index === -1 ? ORDER.length : index;
};
