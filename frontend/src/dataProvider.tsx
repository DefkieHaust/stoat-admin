import { DataProvider } from 'react-admin';
import { getToken } from './authProvider';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const getHeaders = (): Record<string, string> => {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `HTTP ${response.status}`);
  }
  const text = await response.text();
  return text ? JSON.parse(text) : null;
};

const convertFiltersToQuery = (filterValues: Record<string, unknown>) => {
  const params = new URLSearchParams();
  Object.entries(filterValues).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      params.append(key, String(value));
    }
  });
  return params.toString();
};

const normalizeId = (record: unknown): any => {
  if (Array.isArray(record)) {
    return record.map(normalizeId);
  }
  if (record && typeof record === 'object') {
    return { ...record, id: (record as any)._id || (record as any).id };
  }
  return record;
};

const filterUsers = (users: any[], filter: Record<string, any>): any[] => {
  if (!filter || Object.keys(filter).length === 0) {
    return users;
  }
  
  return users.filter(user => {
    if (filter.id && filter.id.trim()) {
      const searchId = filter.id.trim().toLowerCase();
      if (!user._id?.toLowerCase().includes(searchId)) {
        return false;
      }
    }
    
    if (filter.email && filter.email.trim()) {
      const searchEmail = filter.email.trim().toLowerCase();
      if (!user.email?.toLowerCase().includes(searchEmail)) {
        return false;
      }
    }
    
    if (filter.verification_status) {
      if (user.verification?.status !== filter.verification_status) {
        return false;
      }
    }
    
    if (filter.status) {
      const isSuspended = filter.status === 'Suspended';
      if (user.disabled !== isSuspended) {
        return false;
      }
    }
    
    return true;
  });
};

const filterServers = (servers: any[], filter: Record<string, any>): any[] => {
  if (!filter || Object.keys(filter).length === 0) {
    return servers;
  }
  
  return servers.filter(server => {
    if (filter.id && filter.id.trim()) {
      const searchId = filter.id.trim().toLowerCase();
      if (!server._id?.toLowerCase().includes(searchId)) {
        return false;
      }
    }
    
    if (filter.name && filter.name.trim()) {
      const searchName = filter.name.trim().toLowerCase();
      if (!server.name?.toLowerCase().includes(searchName)) {
        return false;
      }
    }
    
    if (filter.owner && filter.owner.trim()) {
      const searchOwner = filter.owner.trim().toLowerCase();
      if (!server.owner?.toLowerCase().includes(searchOwner)) {
        return false;
      }
    }
    
    return true;
  });
};

const filterStrikes = (strikes: any[], filter: Record<string, any>): any[] => {
  if (!filter || Object.keys(filter).length === 0) {
    return strikes;
  }
  
  return strikes.filter(strike => {
    if (filter.id && filter.id.trim()) {
      const searchId = filter.id.trim().toLowerCase();
      if (!strike._id?.toLowerCase().includes(searchId)) {
        return false;
      }
    }
    
    if (filter.user_id && filter.user_id.trim()) {
      const searchUserId = filter.user_id.trim().toLowerCase();
      if (!strike.user_id?.toLowerCase().includes(searchUserId)) {
        return false;
      }
    }
    
    if (filter.case_id && filter.case_id.trim()) {
      const searchCaseId = filter.case_id.trim().toLowerCase();
      if (!strike.case_id?.toLowerCase().includes(searchCaseId)) {
        return false;
      }
    }
    
    if (filter.type) {
      if (strike.type !== filter.type) {
        return false;
      }
    }
    
    return true;
  });
};

const filterCases = (cases: any[], filter: Record<string, any>): any[] => {
  if (!filter || Object.keys(filter).length === 0) {
    return cases;
  }
  
  return cases.filter(c => {
    if (filter.id && filter.id.trim()) {
      const searchId = filter.id.trim().toLowerCase();
      if (!c._id?.toLowerCase().includes(searchId)) {
        return false;
      }
    }
    
    if (filter.title && filter.title.trim()) {
      const searchTitle = filter.title.trim().toLowerCase();
      if (!c.title?.toLowerCase().includes(searchTitle)) {
        return false;
      }
    }
    
    if (filter.author && filter.author.trim()) {
      const searchAuthor = filter.author.trim().toLowerCase();
      if (!c.author?.toLowerCase().includes(searchAuthor)) {
        return false;
      }
    }
    
    if (filter.status) {
      if (c.status !== filter.status) {
        return false;
      }
    }
    
    if (filter.category) {
      const categories = c.category || [];
      if (!categories.includes(filter.category)) {
        return false;
      }
    }
    
    return true;
  });
};

const filterReports = (reports: any[], filter: Record<string, any>): any[] => {
  if (!filter || Object.keys(filter).length === 0) {
    return reports;
  }
  
  return reports.filter(r => {
    if (filter.id && filter.id.trim()) {
      const searchId = filter.id.trim().toLowerCase();
      if (!r._id?.toLowerCase().includes(searchId)) {
        return false;
      }
    }
    
    if (filter.author_id && filter.author_id.trim()) {
      const searchAuthorId = filter.author_id.trim().toLowerCase();
      if (!r.author_id?.toLowerCase().includes(searchAuthorId)) {
        return false;
      }
    }
    
    if (filter.content_id && filter.content_id.trim()) {
      const searchContentId = filter.content_id.trim().toLowerCase();
      if (!r.content?.id?.toLowerCase().includes(searchContentId)) {
        return false;
      }
    }
    
    if (filter.report_reason && filter.report_reason.trim()) {
      const searchReason = filter.report_reason.trim().toLowerCase();
      if (!r.content?.report_reason?.toLowerCase().includes(searchReason)) {
        return false;
      }
    }
    
    if (filter.type) {
      if (r.content?.type !== filter.type) {
        return false;
      }
    }
    
    return true;
  });
};

export const dataProvider: DataProvider = {
  getList: async (resource, { filter, pagination }) => {
    let url = `${API_URL}/api/${resource}`;
    
    if (resource === 'users' || resource === 'servers' || resource === 'strikes' || resource === 'cases' || resource === 'reports') {
      const query = new URLSearchParams();
      query.set('limit', '100');
      url = `${url}?${query.toString()}`;
    } else {
      const query = new URLSearchParams();
      query.set('limit', String(pagination.perPage));
      query.set('skip', String((pagination.page - 1) * pagination.perPage));

      const filterParams = convertFiltersToQuery(filter);
      if (filterParams) {
        query.set('filter', filterParams);
      }

      url = `${url}?${query.toString()}`;
    }
    
    const response = await fetch(url, { headers: getHeaders() });
    let data = await handleResponse(response);

    let items = Array.isArray(data) ? data : data.data || [];
    
    if (resource === 'users' && filter && Object.keys(filter).length > 0) {
      items = filterUsers(items, filter);
    }
    
    if (resource === 'servers' && filter && Object.keys(filter).length > 0) {
      items = filterServers(items, filter);
    }
    
    if (resource === 'strikes' && filter && Object.keys(filter).length > 0) {
      items = filterStrikes(items, filter);
    }
    
    if (resource === 'cases' && filter && Object.keys(filter).length > 0) {
      items = filterCases(items, filter);
    }
    
    if (resource === 'reports' && filter && Object.keys(filter).length > 0) {
      items = filterReports(items, filter);
    }

    return {
      data: normalizeId(items) as any,
      total: items.length,
    };
  },

  getOne: async (resource, { id }) => {
    const response = await fetch(`${API_URL}/api/${resource}/${id}`, {
      headers: getHeaders(),
    });
    const result = await handleResponse(response);
    return { data: normalizeId(result) as any };
  },

  getMany: async (resource, { ids }) => {
    const promises = ids.map((id) =>
      fetch(`${API_URL}/api/${resource}/${id}`, { headers: getHeaders() }).then(handleResponse)
    );
    const results = await Promise.all(promises);
    return { data: normalizeId(results) as any };
  },

  getManyReference: async (resource, { target, id, pagination }) => {
    const query = new URLSearchParams();
    query.set(target, String(id));
    query.set('limit', String(pagination.perPage));
    query.set('skip', String((pagination.page - 1) * pagination.perPage));

    const url = `${API_URL}/api/${resource}?${query.toString()}`;
    const response = await fetch(url, { headers: getHeaders() });
    const data = await handleResponse(response);

    const items = Array.isArray(data) ? data : data.data || [];
    return {
      data: normalizeId(items) as any,
      total: data.total || data.length || 0,
    };
  },

  create: async (resource, { data }) => {
    const response = await fetch(`${API_URL}/api/${resource}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getHeaders() },
      body: JSON.stringify(data),
    });
    const result = await handleResponse(response);
    return { data: result };
  },

  update: async (resource, { id, data }) => {
    const response = await fetch(`${API_URL}/api/${resource}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...getHeaders() },
      body: JSON.stringify(data),
    });
    const result = await handleResponse(response);
    return { data: result };
  },

  updateMany: async (resource, { ids, data }) => {
    const promises = ids.map((id) =>
      fetch(`${API_URL}/api/${resource}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', ...getHeaders() },
        body: JSON.stringify(data),
      }).then(handleResponse)
    );
    await Promise.all(promises);
    return { data: ids };
  },

  delete: async (resource, { id }) => {
    const response = await fetch(`${API_URL}/api/${resource}/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    await handleResponse(response);
    return { data: { id } as any };
  },

  deleteMany: async (resource, { ids }) => {
    const promises = ids.map((id) =>
      fetch(`${API_URL}/api/${resource}/${id}`, {
        method: 'DELETE',
        headers: getHeaders(),
      }).then(handleResponse)
    );
    await Promise.all(promises);
    return { data: ids };
  },
};