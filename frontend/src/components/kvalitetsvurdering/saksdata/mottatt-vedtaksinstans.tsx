import {
  ALMOST_ONE_YEAR_AGO,
  CENTURY_NUMBER,
  FIVE_YEARS_AGO,
  TWO_YEARS_AGO,
} from '@app/components/filters/date-presets/constants';
import { useCanEdit } from '@app/hooks/use-can-edit';
import { useSaksdata } from '@app/hooks/use-saksdata';
import { useSaksdataId } from '@app/hooks/use-saksdata-id';
import { useValidationError } from '@app/hooks/use-validation-error';
import { useSetMottattVedtaksinstansMutation } from '@app/redux-api/saksdata';
import { SakstypeEnum } from '@app/types/sakstype';
import { HelpText, HStack } from '@navikt/ds-react';
import { parse } from 'date-fns';
import { DatepickerWithValidation } from '../../date-picker/date-picker';

export const MottattVedtaksinstans = () => {
  const id = useSaksdataId();
  const { data: saksdata } = useSaksdata();
  const canEdit = useCanEdit();
  const [setMottattVedtaksinstans] = useSetMottattVedtaksinstansMutation();
  const validationError = useValidationError('mottattVedtaksinstans');

  if (typeof saksdata === 'undefined' || saksdata.sakstypeId === SakstypeEnum.ANKE) {
    return null;
  }

  const toDate =
    saksdata.mottattKlageinstans === null ? undefined : parse(saksdata.mottattKlageinstans, 'yyyy-MM-dd', new Date());

  return (
    <DatepickerWithValidation
      label={
        <HStack wrap={false} align="center" gap="space-8">
          Mottatt vedtaksinstans
          <HelpText title="Hvor viktig er dette?" placement="right">
            Kaka gir ingen offisiell statistikk på saksbehandlingstiden. Det skal derfor ikke tas en større vurdering av
            hva korrekt dato er. Benytt gjerne journalføringsdatoen.
          </HelpText>
        </HStack>
      }
      disabled={!canEdit}
      onChange={(mottattVedtaksinstans) => setMottattVedtaksinstans({ id, mottattVedtaksinstans })}
      value={saksdata.mottattVedtaksinstans}
      toDate={toDate}
      fromDate={FIVE_YEARS_AGO}
      error={validationError}
      id="mottattVedtaksinstans"
      size="medium"
      centuryThreshold={CENTURY_NUMBER}
      warningThreshold={ALMOST_ONE_YEAR_AGO}
      dangerThreshold={TWO_YEARS_AGO}
    />
  );
};
