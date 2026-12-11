import { useSakstypeFilter } from '@app/components/filters/hooks/use-query-filter';
import { InfoBox } from '@app/components/info-box/info-box';
import { sortSakstype } from '@app/domain/sort-sakstype';
import { useSakstyper } from '@app/hooks/use-kodeverk-value';
import { SakstypeEnum } from '@app/types/sakstype';

const uncapitalize = (str: string) => str.charAt(0).toLowerCase() + str.slice(1);
const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);

const useIdToName = () => {
  const { data: sakstyper = [] } = useSakstyper();

  return (sakstype: SakstypeEnum) => uncapitalize(sakstyper.find(({ id }) => id === sakstype)?.navn ?? sakstype);
};

export const TypeWarning = () => {
  const filteredSakstyper = useSakstypeFilter();
  const sakstypeToName = useIdToName();

  const hasKvalitetsvurdering = filteredSakstyper.filter(
    (type) => type === SakstypeEnum.KLAGE || type === SakstypeEnum.ANKE,
  );

  const noKvalitetsvurdering = filteredSakstyper.filter(
    (type) => type === SakstypeEnum.BEHANDLING_ETTER_TR_OPPHEVET || type === SakstypeEnum.OMGJØRINGSKRAV,
  );

  if (hasKvalitetsvurdering.length === 0 || noKvalitetsvurdering.length === 0) {
    return null;
  }

  const kvalitetsvurderingNames = hasKvalitetsvurdering.toSorted(sortSakstype).map(sakstypeToName).join(' og ');
  const noKvalitetsvurderingNames = noKvalitetsvurdering.toSorted(sortSakstype).map(sakstypeToName).join(' og ');

  return (
    <InfoBox variant="warning">
      Du har valgt å kombinere statistikk for <b>{kvalitetsvurderingNames}</b> sammen med{' '}
      <b>{noKvalitetsvurderingNames}</b>. {capitalize(kvalitetsvurderingNames)} <i>har</i> kvalitetsvurderinger, mens{' '}
      {noKvalitetsvurderingNames} <i>ikke</i> har det. Derfor vil kun {kvalitetsvurderingNames} bli tatt med i
      kvalitetsvurderingstatistikken.
    </InfoBox>
  );
};
