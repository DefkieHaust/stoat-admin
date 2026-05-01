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

export const dataProvider: DataProvider = {
  getList: async (resource, { filter, pagination }) => {
    const query = new URLSearchParams();
    query.set('limit', String(pagination.perPage));
    query.set('skip', String((pagination.page - 1) * pagination.perPage));

    const filterParams = convertFiltersToQuery(filter);
    if (filterParams) {
      query.set('filter', filterParams);
    }

    const url = `${API_URL}/api/${resource}?${query.toString()}`;
    const response = await fetch(url, { headers: getHeaders() });
    const data = await handleResponse(response);

    const items = Array.isArray(data) ? data : data.data || [];
    return {
      data: normalizeId(items) as any,
      total: data.total || data.length || 0,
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