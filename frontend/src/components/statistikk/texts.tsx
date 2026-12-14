import { UtfallTag } from '@app/components/utfall-tag/utfall-tag';
import { UtfallEnum } from '@app/types/utfall';

export const OMGJORT_HELP_TEXT_V1_V2 = (
  <>
    Omgjorte saker er saker med utfallene <UtfallTag utfall={UtfallEnum.MEDHOLD} />,{' '}
    <UtfallTag utfall={UtfallEnum.DELVIS_MEDHOLD} /> og <UtfallTag utfall={UtfallEnum.OPPHEVET} />. Ved utregningen av
    omgjøringsprosenten er ikke saker med utfallene <UtfallTag utfall={UtfallEnum.HENLAGT} />,{' '}
    <UtfallTag utfall={UtfallEnum.RETUR} />, <UtfallTag utfall={UtfallEnum.TRUKKET} /> eller{' '}
    <UtfallTag utfall={UtfallEnum.UGUNST} /> med i grunnlaget.
  </>
);

export const OMGJORT_HELP_TEXT_V3 = (
  <>
    Omgjorte saker er saker med utfallene <UtfallTag utfall={UtfallEnum.MEDHOLD} />,{' '}
    <UtfallTag utfall={UtfallEnum.DELVIS_MEDHOLD} />, <UtfallTag utfall={UtfallEnum.OPPHEVET} />,{' '}
    <UtfallTag utfall={UtfallEnum.MEDHOLD_ETTER_FORVALTNINGSLOVEN_35} /> og <UtfallTag utfall={UtfallEnum.UGUNST} />.
    Ved utregningen av omgjøringsprosenten er ikke saker med utfallene <UtfallTag utfall={UtfallEnum.HENLAGT} />,{' '}
    <UtfallTag utfall={UtfallEnum.RETUR} /> eller <UtfallTag utfall={UtfallEnum.TRUKKET} /> med i grunnlaget.
  </>
);
