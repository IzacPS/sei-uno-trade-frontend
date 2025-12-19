export const useApi = () => {
  const config = useRuntimeConfig()
  const baseURL = config.public.apiBase

  // Storage keys
  const STORAGE_KEYS = {
    AUTH_TOKEN: 'conectasei_auth_token',
    REFRESH_TOKEN: 'conectasei_refresh_token',
    USER_DATA: 'conectasei_user_data'
  }

  // Get auth token
  const getAuthToken = () => {
    if (process.client) {
      return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN)
    }
    return null
  }

  // Set auth token
  const setAuthToken = (token: string) => {
    if (process.client) {
      localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token)
    }
  }

  // Clear auth tokens
  const clearAuthToken = () => {
    if (process.client) {
      localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN)
      localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN)
      localStorage.removeItem(STORAGE_KEYS.USER_DATA)
    }
  }

  // Build URL with params
  const buildURL = (endpoint: string, params: Record<string, string> = {}) => {
    let url = endpoint
    Object.keys(params).forEach(key => {
      url = url.replace(`{${key}}`, params[key])
    })
    return url
  }

  // Generic request
  const request = async (method: string, endpoint: string, data: any = null, params: Record<string, string> = {}) => {
    const url = buildURL(endpoint, params)
    const token = getAuthToken()

    const headers: Record<string, string> = {
      'Content-Type': 'application/json'
    }

    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }

    const options: any = {
      method,
      headers,
      baseURL
    }

    if (data && ['POST', 'PUT', 'PATCH'].includes(method)) {
      options.body = data
    }

    try {
      const response = await $fetch(url, options)
      return response
    } catch (error: any) {
      if (error.status === 401) {
        clearAuthToken()
        navigateTo('/login')
      }
      throw error
    }
  }

  // API methods
  const api = {
    // Auth
    login: (email: string, password: string) =>
      request('POST', '/auth/login', { email, password }),

    logout: () =>
      request('POST', '/auth/logout'),

    // Processes
    getProcesses: (filters = {}) =>
      request('GET', '/processes', null, filters),

    getProcessDetail: (id: string) =>
      request('GET', '/processes/{id}', null, { id }),

    getProcessDocuments: (id: string) =>
      request('GET', '/processes/{id}/documents', null, { id }),

    getProcessTimeline: (id: string) =>
      request('GET', '/processes/{id}/timeline', null, { id }),

    // Documents
    getDocuments: (filters = {}) =>
      request('GET', '/documents', null, filters),

    downloadDocument: (id: string) => {
      const token = getAuthToken()
      const url = buildURL('/documents/{id}/download', { id })
      const downloadUrl = token ? `${baseURL}${url}?token=${token}` : `${baseURL}${url}`
      window.open(downloadUrl, '_blank')
    },

    // Dashboard
    getDashboardStats: () =>
      request('GET', '/dashboard/stats'),

    getRecentActivity: () =>
      request('GET', '/dashboard/activity'),

    // Notifications
    getNotifications: () =>
      request('GET', '/notifications'),

    markNotificationRead: (id: string) =>
      request('POST', '/notifications/{id}/read', null, { id }),

    // Organs
    getOrgans: () =>
      request('GET', '/organs'),

    syncOrgan: (id: string) =>
      request('POST', '/organs/{id}/sync', null, { id }),

    // User
    getUserProfile: () =>
      request('GET', '/user/profile'),

    updateUserSettings: (settings: any) =>
      request('PUT', '/user/settings', settings)
  }

  return {
    api,
    getAuthToken,
    setAuthToken,
    clearAuthToken
  }
}
