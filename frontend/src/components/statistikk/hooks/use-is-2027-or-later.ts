import {
  useFromDateQueryFilter,
  useFromMonthQueryFilter,
  useToDateQueryFilter,
  useToMonthQueryFilter,
} from '@app/components/filters/hooks/use-query-filter';
import { useMatch } from 'react-router';

export const useFilteredFor2027OrLater = (): boolean => {
  const isLederstatistikk = useMatch('/statistikk/leder') !== null;
  const fromDate = useFromDateQueryFilter();
  const toDate = useToDateQueryFilter();
  const fromMonth = useFromMonthQueryFilter();
  const toMonth = useToMonthQueryFilter();

  const from = isLederstatistikk ? fromMonth : fromDate;
  const to = isLederstatistikk ? toMonth : toDate;

  return new Date(from).getFullYear() >= 2027 && new Date(to).getFullYear() >= 2027;
};
