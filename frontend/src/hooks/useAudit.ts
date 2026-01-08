import { useQuery } from '@tanstack/react-query';
import { auditApi } from '../api/audit';

interface AuditFilters {
  actorEmail?: string;
  action?: string;
  startDate?: string;
  endDate?: string;
}

export const useAuditLogs = (page = 0, size = 20, filters?: AuditFilters) => {
  return useQuery({
    queryKey: ['audit-logs', page, size, filters],
    queryFn: () => auditApi.listSystemLogs(page, size, filters),
  });
};
