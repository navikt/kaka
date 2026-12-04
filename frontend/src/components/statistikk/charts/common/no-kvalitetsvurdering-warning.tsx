import { Type } from '@app/components/common-table-components/type';
import { useSakstypeFilter } from '@app/components/filters/hooks/use-query-filter';
import { useFilteredFor2027OrLater } from '@app/components/statistikk/hooks/use-is-2027-or-later';
import { SakstypeEnum } from '@app/types/sakstype';
import { InformationIcon } from '@navikt/aksel-icons';
import { BodyShort, InfoCard, VStack } from '@navikt/ds-react';
import { useMemo } from 'react';
import { Card } from '../../wrappers/wrappers';

export const NoKvalitetsvurderingWarning = () => {
  const types = useSakstypeFilter();
  const is2027OrLater = useFilteredFor2027OrLater();

  const body = useMemo(() => {
    if (is2027OrLater) {
      return (
        <>
          For å se statistikken må du velge kun sakstype <Type type={SakstypeEnum.KLAGE} />.
        </>
      );
    }

    const hasOtherTypes = types.some((type) => type !== SakstypeEnum.KLAGE && type !== SakstypeEnum.ANKE);

    if (hasOtherTypes) {
      return (
        <>
          For å se statistikken må du filtrere vekk øvrige sakstyper som ikke er <Type type={SakstypeEnum.KLAGE} />{' '}
          eller <Type type={SakstypeEnum.ANKE} />.
        </>
      );
    }

    return (
      <>
        For å se statistikken må du velge sakstype <Type type={SakstypeEnum.KLAGE} /> og/eller{' '}
        <Type type={SakstypeEnum.ANKE} />.
      </>
    );
  }, [is2027OrLater, types]);

  return (
    <Card rowSpan={1} colSpan={2}>
      <VStack align="center" justify="center" className="grow">
        <InfoCard data-color="info">
          <InfoCard.Header icon={<InformationIcon aria-hidden />}>
            <InfoCard.Title>
              {is2027OrLater ? (
                <>
                  Kvalitetsvurderingstatistikk er kun tilgjengelig for sakstype <Type type={SakstypeEnum.KLAGE} />
                </>
              ) : (
                <>
                  Kvalitetsvurderingstatistikk er kun tilgjengelig for sakstyper <Type type={SakstypeEnum.KLAGE} /> og{' '}
                  <Type type={SakstypeEnum.ANKE} />
                </>
              )}
            </InfoCard.Title>
          </InfoCard.Header>
          <InfoCard.Content>
            <BodyShort>{body}</BodyShort>
          </InfoCard.Content>
        </InfoCard>
      </VStack>
    </Card>
  );
};
