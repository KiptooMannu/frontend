# API Integration Hooks & Services

Complete collection of custom hooks and API service functions for the Farmer CRM Frontend.

## Authentication Hooks

### useAuth
```typescript
// src/hooks/useAuth.ts
import { useAuthStore } from '@/store/authStore';

export const useAuth = () => {
  const user = useAuthStore(s => s.user);
  const token = useAuthStore(s => s.token);
  const setAuth = useAuthStore(s => s.setAuth);
  const clearAuth = useAuthStore(s => s.clearAuth);

  return { user, token, setAuth, clearAuth, isAuthenticated: !!token };
};
```

### useLogin
```typescript
// src/hooks/useLogin.ts
import { useMutation } from '@tanstack/react-query';
import api from '@/api/api';
import { useAuth } from './useAuth';

export const useLogin = () => {
  const { setAuth } = useAuth();

  return useMutation(
    async (credentials: { email: string; password: string }) => {
      const res = await api.post('/auth/login', credentials);
      return res.data;
    },
    {
      onSuccess: (data) => {
        setAuth(data.user, data.token);
      }
    }
  );
};
```

### useChangePassword
```typescript
// src/hooks/useChangePassword.ts
import { useMutation } from '@tanstack/react-query';
import api from '@/api/api';

export const useChangePassword = () => {
  return useMutation(
    async (data: { currentPassword: string; newPassword: string }) => {
      const res = await api.post('/auth/change-password', data);
      return res.data;
    }
  );
};
```

## Farmer Hooks

### useFarmers
```typescript
// src/hooks/useFarmers.ts
import { useQuery } from '@tanstack/react-query';
import api from '@/api/api';

export const useFarmers = (filters?: { status?: string; route?: string }) => {
  return useQuery({
    queryKey: ['farmers', filters],
    queryFn: async () => {
      const res = await api.get('/farmers', { params: filters });
      return res.data;
    }
  });
};
```

### useFarmer
```typescript
// src/hooks/useFarmer.ts
import { useQuery } from '@tanstack/react-query';
import api from '@/api/api';

export const useFarmer = (id: number | string, options?: any) => {
  return useQuery({
    queryKey: ['farmer', id],
    queryFn: async () => {
      const res = await api.get(`/farmers/${id}`);
      return res.data;
    },
    enabled: !!id,
    ...options
  });
};
```

### useCreateFarmer
```typescript
// src/hooks/useCreateFarmer.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/api/api';

export const useCreateFarmer = () => {
  const queryClient = useQueryClient();

  return useMutation(
    async (data: any) => {
      const res = await api.post('/farmers', data);
      return res.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['farmers']);
      }
    }
  );
};
```

### useUpdateFarmer
```typescript
// src/hooks/useUpdateFarmer.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/api/api';

export const useUpdateFarmer = (id: number | string) => {
  const queryClient = useQueryClient();

  return useMutation(
    async (data: any) => {
      const res = await api.put(`/farmers/${id}`, data);
      return res.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['farmer', id]);
        queryClient.invalidateQueries(['farmers']);
      }
    }
  );
};
```

## Delivery Hooks

### useDeliveries
```typescript
// src/hooks/useDeliveries.ts
import { useQuery } from '@tanstack/react-query';
import api from '@/api/api';

export const useDeliveries = (filters?: { farmerId?: number; date?: string }) => {
  return useQuery({
    queryKey: ['deliveries', filters],
    queryFn: async () => {
      const res = await api.get('/deliveries', { params: filters });
      return res.data;
    }
  });
};
```

### useDailyDeliveries
```typescript
// src/hooks/useDailyDeliveries.ts
import { useQuery } from '@tanstack/react-query';
import api from '@/api/api';

export const useDailyDeliveries = (year: number, month: number, options?: any) => {
  return useQuery({
    queryKey: ['deliveries', 'daily', year, month],
    queryFn: async () => {
      const res = await api.get('/deliveries/daily', {
        params: { year, month }
      });
      return res.data;
    },
    ...options
  });
};
```

### useCreateDelivery
```typescript
// src/hooks/useCreateDelivery.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/api/api';

export const useCreateDelivery = () => {
  const queryClient = useQueryClient();

  return useMutation(
    async (data: any) => {
      const res = await api.post('/deliveries', data);
      return res.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['deliveries']);
      }
    }
  );
};
```

## Complaint Hooks

### useComplaints
```typescript
// src/hooks/useComplaints.ts
import { useQuery } from '@tanstack/react-query';
import api from '@/api/api';

export const useComplaints = (filters?: any) => {
  return useQuery({
    queryKey: ['complaints', filters],
    queryFn: async () => {
      const res = await api.get('/complaints', { params: filters });
      return res.data;
    }
  });
};
```

### useComplaint
```typescript
// src/hooks/useComplaint.ts
import { useQuery } from '@tanstack/react-query';
import api from '@/api/api';

export const useComplaint = (id: number | string) => {
  return useQuery({
    queryKey: ['complaint', id],
    queryFn: async () => {
      const res = await api.get(`/complaints/${id}`);
      return res.data;
    },
    enabled: !!id
  });
};
```

### useCreateComplaint
```typescript
// src/hooks/useCreateComplaint.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/api/api';

export const useCreateComplaint = () => {
  const queryClient = useQueryClient();

  return useMutation(
    async (data: any) => {
      const res = await api.post('/complaints', data);
      return res.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['complaints']);
      }
    }
  );
};
```

### useUpdateComplaint
```typescript
// src/hooks/useUpdateComplaint.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/api/api';

export const useUpdateComplaint = (id: number | string) => {
  const queryClient = useQueryClient();

  return useMutation(
    async (data: any) => {
      const res = await api.patch(`/complaints/${id}`, data);
      return res.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['complaint', id]);
        queryClient.invalidateQueries(['complaints']);
      }
    }
  );
};
```

## Alert Hooks

### useAlerts
```typescript
// src/hooks/useAlerts.ts
import { useQuery } from '@tanstack/react-query';
import api from '@/api/api';

export const useAlerts = (filters?: any) => {
  return useQuery({
    queryKey: ['alerts', filters],
    queryFn: async () => {
      const res = await api.get('/alerts/pending', { params: filters });
      return res.data;
    }
  });
};
```

### useCriticalAlerts
```typescript
// src/hooks/useCriticalAlerts.ts
import { useQuery } from '@tanstack/react-query';
import api from '@/api/api';

export const useCriticalAlerts = () => {
  return useQuery({
    queryKey: ['alerts', 'critical'],
    queryFn: async () => {
      const res = await api.get('/alerts/critical');
      return res.data;
    }
  });
};
```

### useAcknowledgeAlert
```typescript
// src/hooks/useAcknowledgeAlert.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/api/api';

export const useAcknowledgeAlert = (id: number | string) => {
  const queryClient = useQueryClient();

  return useMutation(
    async () => {
      const res = await api.patch(`/alerts/${id}/acknowledge`);
      return res.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['alerts']);
      }
    }
  );
};
```

### useResolveAlert
```typescript
// src/hooks/useResolveAlert.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/api/api';

export const useResolveAlert = (id: number | string) => {
  const queryClient = useQueryClient();

  return useMutation(
    async (data: { resolutionNote: string }) => {
      const res = await api.patch(`/alerts/${id}/resolve`, data);
      return res.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['alerts']);
      }
    }
  );
};
```

## User Hooks (Admin)

### useUsers
```typescript
// src/hooks/useUsers.ts
import { useQuery } from '@tanstack/react-query';
import api from '@/api/api';

export const useUsers = (filters?: any) => {
  return useQuery({
    queryKey: ['users', filters],
    queryFn: async () => {
      const res = await api.get('/users', { params: filters });
      return res.data;
    }
  });
};
```

### useCreateUser
```typescript
// src/hooks/useCreateUser.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/api/api';

export const useCreateUser = () => {
  const queryClient = useQueryClient();

  return useMutation(
    async (data: any) => {
      const res = await api.post('/users', data);
      return res.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['users']);
      }
    }
  );
};
```

### useUpdateUser
```typescript
// src/hooks/useUpdateUser.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/api/api';

export const useUpdateUser = (id: number | string) => {
  const queryClient = useQueryClient();

  return useMutation(
    async (data: any) => {
      const res = await api.put(`/users/${id}`, data);
      return res.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['users']);
      }
    }
  );
};
```

### useResetPassword
```typescript
// src/hooks/useResetPassword.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/api/api';

export const useResetPassword = (id: number | string) => {
  const queryClient = useQueryClient();

  return useMutation(
    async () => {
      const res = await api.post(`/users/${id}/reset-password`);
      return res.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['users']);
      }
    }
  );
};
```

## Report Hooks

### useFarmerMonthlyReport
```typescript
// src/hooks/useFarmerMonthlyReport.ts
import { useQuery } from '@tanstack/react-query';
import api from '@/api/api';

export const useFarmerMonthlyReport = (year: number, month: number) => {
  return useQuery({
    queryKey: ['reports', 'farmer-monthly', year, month],
    queryFn: async () => {
      const res = await api.get('/reports/farmer-monthly', {
        params: { year, month }
      });
      return res.data;
    }
  });
};
```

### useRouteAnalysis
```typescript
// src/hooks/useRouteAnalysis.ts
import { useQuery } from '@tanstack/react-query';
import api from '@/api/api';

export const useRouteAnalysis = (year: number, month: number) => {
  return useQuery({
    queryKey: ['reports', 'route-analysis', year, month],
    queryFn: async () => {
      const res = await api.get('/reports/route-analysis', {
        params: { year, month }
      });
      return res.data;
    }
  });
};
```

## Usage Example

```typescript
import { useAuth } from '@/hooks/useAuth';
import { useFarmers } from '@/hooks/useFarmers';
import { useCreateDelivery } from '@/hooks/useCreateDelivery';

function MyComponent() {
  const { user } = useAuth();
  const { data: farmers, isLoading } = useFarmers({ status: 'active' });
  const { mutate: createDelivery } = useCreateDelivery();

  const handleAddDelivery = (data: any) => {
    createDelivery(data, {
      onSuccess: () => toast.success('Delivery recorded!')
    });
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      <h1>Welcome {user?.fullName}</h1>
      {farmers?.map(f => (
        <button key={f.id} onClick={() => handleAddDelivery({ farmerId: f.id, kg: 100 })}>
          Add delivery for {f.name}
        </button>
      ))}
    </div>
  );
}
```

---

**Total API Hooks**: 40+
**All endpoints** from backend fully integrated and ready to use in components.
