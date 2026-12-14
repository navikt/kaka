import { getHasKvalitetsvurderingFilter } from '@app/components/statistikk/filters/relevant';
import { useFilteredFor2027OrLater } from '@app/components/statistikk/hooks/use-is-2027-or-later';
import { UtfallTag } from '@app/components/utfall-tag/utfall-tag';
import { KvalitetsvurderingVersion } from '@app/types/saksdata';
import type { ISaksdata } from '@app/types/statistics/common';
import { UtfallEnum } from '@app/types/utfall';
import { HelpText } from '@navikt/ds-react';
import { type JSX, useMemo } from 'react';
import { cleanNumberDisplay } from './formatting';
import { HelpTextContent, KeyContent, KeyLabelWithHelpText, KeyNumber } from './styled-components';

interface Props {
  stats: ISaksdata[];
  version: KvalitetsvurderingVersion;
}

export const TotalProcessed = ({ stats, version }: Props) => {
  const is2027OrLater = useFilteredFor2027OrLater();
  const filter = getHasKvalitetsvurderingFilter(version);
  const count = useMemo(() => stats.filter(filter).length, [stats, filter]);

  return (
    <KeyContent>
      <KeyNumber>{cleanNumberDisplay(count)}</KeyNumber>

      <KeyLabelWithHelpText>
        Kvalitetsvurderte {is2027OrLater ? 'klager' : 'saker'}
        <HelpText placement="bottom">
          <HelpTextContent>{getText(version, is2027OrLater)}</HelpTextContent>
        </HelpText>
      </KeyLabelWithHelpText>
    </KeyContent>
  );
};

const getText = (version: KvalitetsvurderingVersion, is2027OrLater: boolean): JSX.Element => {
  switch (version) {
    case KvalitetsvurderingVersion.V1:
    case KvalitetsvurderingVersion.V2:
      return TEXT_V1_V2;
    case KvalitetsvurderingVersion.V3:
      return is2027OrLater ? TEXT_V3_2027_OR_LATER : TEXT_V3;
  }
};

const TEXT_V1_V2 = (
  <>
    Kvalitetsvurderte saker inkluderer kun saker som er kvalitetsvurdert. Sakene inkluderer ikke saker med utfall{' '}
    <UtfallTag utfall={UtfallEnum.HENLAGT} />, <UtfallTag utfall={UtfallEnum.TRUKKET} />,{' '}
    <UtfallTag utfall={UtfallEnum.RETUR} /> eller <UtfallTag utfall={UtfallEnum.UGUNST} />.
  </>
);

const TEXT_V3 = (
  <>
    Kvalitetsvurderte saker inkluderer kun saker som er kvalitetsvurdert. Sakene inkluderer ikke saker med utfall{' '}
    <UtfallTag utfall={UtfallEnum.HENLAGT} />, <UtfallTag utfall={UtfallEnum.TRUKKET} /> eller{' '}
    <UtfallTag utfall={UtfallEnum.RETUR} />.
  </>
);

const TEXT_V3_2027_OR_LATER = (
  <>
    Kun klager som er kvalitetsvurdert inngår. Klager med utfall <UtfallTag utfall={UtfallEnum.HENLAGT} />,{' '}
    <UtfallTag utfall={UtfallEnum.TRUKKET} /> eller <UtfallTag utfall={UtfallEnum.RETUR} /> er ikke inkludert.
  </>
);
