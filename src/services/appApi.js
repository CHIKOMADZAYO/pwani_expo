import { apiRequest, getList } from './api.js';

export async function listBookings() {
  return getList(await apiRequest('/api/v1/bookings/'));
}

export function createBooking(payload) {
  return apiRequest('/api/v1/bookings/', { method: 'POST', body: payload });
}

export function acceptBooking(bookingId) {
  return apiRequest(`/api/v1/bookings/${bookingId}/accept/`, { method: 'POST', body: {} });
}

export function rejectBooking(bookingId) {
  return apiRequest(`/api/v1/bookings/${bookingId}/reject/`, { method: 'POST', body: {} });
}

export function cancelBooking(bookingId) {
  return apiRequest(`/api/v1/bookings/${bookingId}/cancel/`, { method: 'POST', body: {} });
}

export function completeBooking(bookingId) {
  return apiRequest(`/api/v1/bookings/${bookingId}/complete/`, { method: 'POST', body: {} });
}

export function sendBookingMessage(bookingId, message) {
  return apiRequest(`/api/v1/bookings/${bookingId}/message/`, {
    method: 'PATCH',
    body: { message },
  });
}

export async function listFavorites() {
  return getList(await apiRequest('/auth/favorites/'));
}

export function addFavorite(boatId, boatTitle) {
  return apiRequest('/auth/favorites/', {
    method: 'POST',
    body: { boat_id: boatId, boat_title: boatTitle },
  });
}

export function removeFavorite(boatId) {
  return apiRequest(`/auth/favorites/${encodeURIComponent(boatId)}/`, {
    method: 'DELETE',
  });
}

export async function listProviderApplications() {
  return getList(await apiRequest('/api/v1/providers/applications/'));
}

export function submitProviderApplication(payload) {
  return apiRequest('/api/v1/providers/applications/', {
    method: 'POST',
    body: payload,
  });
}

export function getAIDemandOverview(days = 30) {
  return apiRequest(`/api/v1/ai/demand/?days=${encodeURIComponent(days)}`);
}

export function getAIDemandForecast(days = 7) {
  return apiRequest(`/api/v1/ai/demand/forecast/?days=${encodeURIComponent(days)}`);
}

export function getAIProviderMap(filters = {}) {
  const params = new URLSearchParams();
  if (filters.destination) params.set('destination', filters.destination);
  if (filters.experienceType) params.set('experience_type', filters.experienceType);
  const query = params.toString();
  return apiRequest(`/api/v1/ai/providers/map/${query ? `?${query}` : ''}`);
}

export async function getAIAllocationRecommendations() {
  return getList(await apiRequest('/api/v1/ai/allocation/recommendations/'));
}

export function generateAIAllocations(days = 30) {
  return apiRequest('/api/v1/ai/allocation/generate/', {
    method: 'POST',
    body: { days },
  });
}

export async function listProviderAvailability() {
  return getList(await apiRequest('/api/v1/providers/availability/'));
}

export async function listProviderAllocations() {
  return getList(await apiRequest('/api/v1/providers/allocations/'));
}

export function createProviderAvailability(payload) {
  return apiRequest('/api/v1/providers/availability/', { method: 'POST', body: payload });
}

export function acceptProviderAllocation(id) {
  return apiRequest(`/api/v1/providers/allocations/${id}/accept/`, { method: 'POST', body: {} });
}

export function declineProviderAllocation(id, note = '') {
  return apiRequest(`/api/v1/providers/allocations/${id}/decline/`, {
    method: 'POST',
    body: { note },
  });
}

export function approveProviderAllocation(id) {
  return apiRequest(`/api/v1/providers/allocations/${id}/approve/`, { method: 'POST', body: {} });
}

export function rejectProviderAllocation(id, note = '') {
  return apiRequest(`/api/v1/providers/allocations/${id}/reject/`, {
    method: 'POST',
    body: { note },
  });
}

export async function listGuideInquiries() {
  return getList(await apiRequest('/api/v1/guides/inquiries/'));
}

export function submitGuideInquiry(guide) {
  return apiRequest('/api/v1/guides/inquiries/', {
    method: 'POST',
    body: {
      guide_id: guide.id,
      guide_name: guide.name,
      destination: guide.destination,
    },
  });
}
