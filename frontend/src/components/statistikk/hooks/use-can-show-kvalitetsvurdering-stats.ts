import { useSakstypeFilter } from '@app/components/filters/hooks/use-query-filter';
import { useFilteredFor2027OrLater } from '@app/components/statistikk/hooks/use-is-2027-or-later';
import { SakstypeEnum } from '@app/types/sakstype';

export const useCanShowKvalitetsvurderingStats = (): boolean => {
  const types = useSakstypeFilter();
  const is2027OrLater = useFilteredFor2027OrLater();

  return is2027OrLater
    ? types.length > 0 && types.every((type) => type === SakstypeEnum.KLAGE)
    : types.length > 0 && types.every((type) => type === SakstypeEnum.KLAGE || type === SakstypeEnum.ANKE);
};
